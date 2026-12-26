import { spawn, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import {
	accessSync,
	chmodSync,
	constants as C,
	createReadStream,
 	lstatSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	renameSync,
	rmSync,
	statSync,
	unlinkSync,
	writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, join, resolve as resolvePath, sep } from "node:path";

const name = "dsh-mail";
// webServer 用于确认有 Web 载体；connection 提供已认证的 /api 桥。
const inject = ["webServer", "connection"];

const ROUTE_PREFIX = "/api/dsh-mail";
const MAX_STDOUT_BYTES = 50 * 1024 * 1024; // 50 MB
const MAX_STDERR_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_ATTACHMENTS = 20;
const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024; // 单附件 25 MB
const MAX_TOTAL_ATTACHMENT_BYTES = 35 * 1024 * 1024; // 总附件 35 MB
const MAX_INLINE_IMAGE_BYTES = 5 * 1024 * 1024; // 单张内联图渲染上限 5 MB
const MAX_TOTAL_INLINE_BYTES = 15 * 1024 * 1024; // 内联图渲染总上限 15 MB
const VALID_ACCOUNT_RE = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
const SAFE_INLINE_IMAGE_MIMES = new Set([
	"image/png",
	"image/jpeg",
	"image/jpg",
	"image/gif",
	"image/webp",
	"image/bmp",
	"image/x-icon",
	"image/vnd.microsoft.icon",
	"image/avif",
]);

function dshHome() {
	return process.env.DSH_HOME || join(homedir(), ".dsh");
}
function mailRoot() {
	return join(dshHome(), "mail");
}
function configPath() {
	return join(mailRoot(), "config.toml");
}
function whitelistPath() {
	return join(mailRoot(), "image-whitelist.json");
}

function writeFileAtomic(filePath, content) {
	ensureMailRoot();
	assertRegularWritableTarget(filePath);
	const tmp = `${filePath}.tmp.${process.pid}.${randomBytes(4).toString("hex")}`;
	try {
		writeFileSync(tmp, content, { mode: 0o600 });
		try { chmodSync(tmp, 0o600); } catch { /* ignore */ }
		renameSync(tmp, filePath);
	} catch (error) {
		try { unlinkSync(tmp); } catch { /* ignore */ }
		throw error;
	}
}

function ensureMailRoot() {
	const root = mailRoot();
	let st = null;
	try { st = lstatSync(root); } catch (error) { if (error?.code !== "ENOENT") throw error; }
	if (st) {
		if (st.isSymbolicLink() || !st.isDirectory()) throw new Error("邮件配置目录不安全：不是普通目录");
	} else {
		mkdirSync(root, { recursive: true, mode: 0o700 });
	}
	try { chmodSync(root, 0o700); } catch { /* ignore */ }
}

function assertRegularWritableTarget(filePath) {
	try {
		const st = lstatSync(filePath);
		if (st.isSymbolicLink() || !st.isFile()) throw new Error(`拒绝写入非普通文件: ${basename(filePath)}`);
	} catch (error) {
		if (error?.code !== "ENOENT") throw error;
	}
}

function hasControlChars(str) {
	return /[\x00-\x1f\x7f]/.test(str);
}

function validateFolder(folder) {
	const f = String(folder ?? "").trim();
	if (!f || f.length > 256 || hasControlChars(f)) return null;
	return f;
}

function validateMessageId(id) {
	const s = String(id ?? "").trim();
	if (!s || s.length > 512 || hasControlChars(s)) return null;
	return s;
}

function validateAccountName(account) {
	if (account === undefined || account === null || account === "") return "";
	const s = String(account).trim();
	if (!VALID_ACCOUNT_RE.test(s)) return null;
	return s;
}

// ───────────────────────────── himalaya 定位与执行 ─────────────────────────────

const HIMALAYA_CANDIDATES = [
	process.env.DSH_HIMALAYA_BIN,
	"/opt/homebrew/bin/himalaya",
	"/usr/local/bin/himalaya",
	join(homedir(), ".cargo", "bin", "himalaya"),
	join(homedir(), ".local", "bin", "himalaya"),
	"/usr/bin/himalaya",
];

let cachedBin;
function resolveHimalaya() {
	if (cachedBin) return cachedBin;
	for (const candidate of HIMALAYA_CANDIDATES) {
		if (!candidate) continue;
		try {
			accessSync(candidate, C.X_OK);
			cachedBin = candidate;
			return candidate;
		} catch {
			/* 继续探测 */
		}
	}
	cachedBin = "himalaya";
	return cachedBin;
}

/** himalaya 2.2.1 修复了 Bcc 头随 SMTP DATA 外泄的问题；发送前强制确认版本。 */
function checkSendCapability() {
	const bin = resolveHimalaya();
	const result = spawnSync(bin, ["--version"], { encoding: "utf8", timeout: 5000 });
	if (result.error || result.status !== 0) {
		return { ok: false, error: "无法确认 himalaya 版本；为避免 Bcc 泄露，已取消发送（需要 himalaya >= 2.2.1）" };
	}
	const output = `${result.stdout || ""}\n${result.stderr || ""}`;
	const match = output.match(/himalaya\s+v?(\d+)\.(\d+)\.(\d+)/i);
	if (!match) return { ok: false, error: "无法识别 himalaya 版本；已取消发送（需要 himalaya >= 2.2.1）" };
	const [major, minor, patch] = match.slice(1).map(Number);
	const safe = major > 2 || (major === 2 && (minor > 2 || (minor === 2 && patch >= 1)));
	if (!safe) {
		return { ok: false, error: `himalaya ${major}.${minor}.${patch} 存在 Bcc 泄露风险，请升级到 >= 2.2.1 后再发送` };
	}
	return { ok: true, version: `${major}.${minor}.${patch}` };
}

/**
 * 执行 himalaya。始终带 `--config` 指向插件配置，以及全局 `--json`
 * 以获得机器可读输出（注意：--json 是全局标志，须在子命令之前）。
 */
function runHimalaya(args, { input, timeoutMs = 60000, json = true, account, configFile } = {}) {
	const acct = validateAccountName(account);
	if (acct === null) {
		return Promise.resolve({ ok: false, code: -4, stdout: "", stderr: "无效的账户名" });
	}
	const bin = resolveHimalaya();
	const globalArgs = ["--config", configFile || configPath()];
	if (acct) globalArgs.push("-a", acct);
	if (json) globalArgs.push("--json");
	const argv = [...globalArgs, ...args];
	return new Promise((resolve) => {
		let child;
		try {
			child = spawn(bin, argv, { stdio: ["pipe", "pipe", "pipe"] });
		} catch (error) {
			resolve({ ok: false, code: -1, stdout: "", stderr: String(error?.message ?? error) });
			return;
		}
		const stdoutChunks = [];
		const stderrChunks = [];
		let stdoutBytes = 0;
		let stderrBytes = 0;
		let settled = false;
		const finish = (ok, code, extraStderr = "") => {
			if (settled) return;
			settled = true;
			clearTimeout(timer);
			const stdout = Buffer.concat(stdoutChunks).toString("utf8");
			const stderr = Buffer.concat(stderrChunks).toString("utf8") + extraStderr;
			resolve({ ok, code, stdout, stderr });
		};
		const timer = setTimeout(() => {
			try { child.kill("SIGKILL"); } catch { /* ignore */ }
			finish(false, -2, "\n[超时]");
		}, timeoutMs);

		child.stdout.on("data", (chunk) => {
			if (settled) return;
			stdoutBytes += chunk.length;
			if (stdoutBytes > MAX_STDOUT_BYTES) {
				try { child.kill("SIGKILL"); } catch { /* ignore */ }
				finish(false, -5, "\n[输出超出大小限制]");
				return;
			}
			stdoutChunks.push(chunk);
		});
		child.stderr.on("data", (chunk) => {
			if (settled) return;
			if (stderrBytes < MAX_STDERR_BYTES) {
				stderrBytes += chunk.length;
				stderrChunks.push(chunk);
			}
		});
		child.stdin.on("error", () => { /* 防止子进程提前退出引发 EPIPE 未捕获异常 */ });
		child.on("error", (error) => finish(false, -3, "\n" + String(error?.message ?? error)));
		child.on("close", (code) => finish(code === 0, code ?? -1));
		try {
			if (input !== undefined) child.stdin.write(input);
			child.stdin.end();
		} catch { /* stdin 可能已关闭 */ }
	});
}

// ───────────────────────────── 账户配置（TOML）管理（多账户） ─────────────────────────────
// 账户模型：{ name, displayName, email, color?,
//   imap:{host,port,encryption,mechanism,login,password,idAuto?}, smtp:{...}, signature }
// 密码明文存放在 0600 权限的 config.toml（himalaya password.raw），仅本机可读。
// 支持多账户：config.toml 中含多个 [accounts.<name>] 块。

function tomlString(value) {
	// TOML 基本字符串：用 JSON 转义兼容双引号与控制字符。
	return JSON.stringify(String(value ?? ""));
}

function serverUri(kind, host, port, encryption = "ssl") {
	const h = String(host ?? "").trim();
	const p = Number(port);
	const formattedHost = h.includes(":") && !h.startsWith("[") ? `[${h}]` : h;
	const scheme = `${kind}${encryption === "ssl" ? "s" : ""}`;
	return `${scheme}://${formattedHost}:${Number.isFinite(p) && p > 0 ? p : ""}`;
}

function parseServerUri(str) {
	let s = String(str ?? "").trim();
	if (!s) return { host: "", port: 0, scheme: "" };
	let scheme = "";
	const urlMatch = s.match(/^([a-z][a-z0-9+.-]*):\/\/(.*)$/i);
	if (urlMatch) { scheme = urlMatch[1].toLowerCase(); s = urlMatch[2]; }
	s = s.replace(/\/.*$/, "");
	if (s.startsWith("[")) {
		const close = s.indexOf("]");
		if (close > 0) {
			const host = s.slice(1, close);
			const rest = s.slice(close + 1);
			const port = rest.startsWith(":") ? Number(rest.slice(1)) || 0 : 0;
			return { host, port, scheme };
		}
	}
	const idx = s.lastIndexOf(":");
	if (idx > 0) {
		return { host: s.slice(0, idx), port: Number(s.slice(idx + 1)) || 0, scheme };
	}
	return { host: s, port: 0, scheme };
}

function sanitizeAccountName(raw, fallbackEmail = "") {
	const source = String(raw || "").trim() || String(fallbackEmail || "").trim().split("@")[0] || "account";
	const cleaned = source
		.replace(/[^a-zA-Z0-9_-]+/g, "-")
		.replace(/-{2,}/g, "-")
		.replace(/^[-_]+|[-_]+$/g, "")
		.slice(0, 48);
	return cleaned || "account";
}

function uniqueAccountName(base, existingNames) {
	if (!existingNames.has(base)) return base;
	for (let i = 2; i < 1000; i++) {
		const candidate = `${base.slice(0, 44)}-${i}`;
		if (!existingNames.has(candidate)) return candidate;
	}
	return `${base.slice(0, 40)}-${randomBytes(3).toString("hex")}`;
}

/** 生成单个账户的 TOML 片段。 */
function buildAccountToml(a, isDefault) {
	const lines = [];
	lines.push("[accounts." + a.name + "]");
	if (isDefault) lines.push("default = true");
	lines.push("email = " + tomlString(a.email || ""));
	if (a.displayName) lines.push("display-name = " + tomlString(a.displayName));
	if (a.color) lines.push("color = " + tomlString(a.color));
	if (a.signature) lines.push("signature = " + tomlString(a.signature));
	lines.push("");

	// 若为本地 maildir 账户且未配置 IMAP，保留 maildir 节。
	if (a._maildirRoot && !a.imap?.host) {
		lines.push("[accounts." + a.name + ".maildir]");
		lines.push("root = " + tomlString(a._maildirRoot));
		lines.push("");
		return lines.join("\n");
	}

	// 网易系（163/126/yeah）需要：IMAP ID 命令 + LOGIN 机制（AUTHENTICATE PLAIN 会被拒）。
	const netease = /(^|\.)(163|126|yeah)\.(com|net)$/i.test(a.imap?.host || "");
	const imapSasl = a.imap?.mechanism === "login" || netease ? "login" : "plain";
	const imapEnc = a.imap?.encryption === "none" ? "none" : a.imap?.encryption === "starttls" ? "starttls" : "ssl";
	const smtpEnc = a.smtp?.encryption === "ssl" ? "ssl" : a.smtp?.encryption === "none" ? "none" : "starttls";

	// IMAP
	lines.push("[accounts." + a.name + ".imap]");
	lines.push("server = " + tomlString(serverUri("imap", a.imap?.host || "", a.imap?.port || (imapEnc === "ssl" ? 993 : 143), imapEnc)));
	// himalaya v2：裸 host 或 imaps:// 为隐式 TLS；imap:// 为明文，starttls=true 才升级。
	if (imapEnc === "starttls") lines.push("starttls = true");
	// 网易系要求客户端先发送 IMAP ID（RFC 2971），否则 SELECT 时报 "Unsafe Login"。
	if (a.imap?.idAuto || netease) {
		lines.push("id.auto = true");
		lines.push("id.fields.name = true");
		lines.push("id.fields.version = true");
	}
	lines.push("");
	lines.push("[accounts." + a.name + ".imap.sasl." + imapSasl + "]");
	lines.push("username = " + tomlString(a.imap?.login || a.email || ""));
	lines.push("password.raw = " + tomlString(a.imap?.password || ""));
	lines.push("");

	// SMTP
	lines.push("[accounts." + a.name + ".smtp]");
	lines.push("server = " + tomlString(serverUri("smtp", a.smtp?.host || "", a.smtp?.port || (smtpEnc === "ssl" ? 465 : 587), smtpEnc)));
	// 只有显式 smtp:// 才允许 STARTTLS；smtps:// 走隐式 TLS。
	if (smtpEnc === "starttls") lines.push("starttls = true");
	lines.push("");
	lines.push("[accounts." + a.name + ".smtp.sasl.plain]");
	lines.push("username = " + tomlString(a.smtp?.login || a.email || ""));
	lines.push("password.raw = " + tomlString(a.smtp?.password || ""));
	lines.push("");

	// 网易系等未提供标准 role 的账户：显式指定各用途邮箱，保证删除/存档/草稿到正确文件夹。
	if (netease) {
		lines.push("[accounts." + a.name + ".mailbox.alias]");
		lines.push('inbox = "Inbox"');
		lines.push('sent = "已发送"');
		lines.push('drafts = "草稿箱"');
		lines.push('trash = "已删除"');
		lines.push('junk = "垃圾邮件"');
		lines.push("");
	}
	return lines.join("\n");
}

/** 生成完整的多账户 config.toml。尊重 _default 标记。 */
function buildConfigToml(accounts) {
	const list = (Array.isArray(accounts) ? accounts : [accounts]).filter((a) => a && a.name);
	const lines = ["# 由 dsh-mail 插件自动生成，请勿手工编辑（改设置请用邮件应用设置页）。", ""];
	const defIdx = list.findIndex((a) => a._default);
	const activeDef = defIdx >= 0 ? defIdx : 0;
	for (let i = 0; i < list.length; i++) {
		lines.push(buildAccountToml(list[i], i === activeDef));
	}
	return lines.join("\n");
}

function newAccountTemplate(accName) {
	return {
		name: accName || "default",
		displayName: "",
		email: "",
		color: "",
		imap: { host: "", port: 993, encryption: "ssl", mechanism: "", login: "", password: "", idAuto: false },
		smtp: { host: "", port: 587, encryption: "starttls", login: "", password: "" },
		signature: "",
	};
}

/** 极简 TOML 解析：识别插件生成的多个 [accounts.<name>] 块。 */
function parseConfigToml(text) {
	const accounts = [];
	let section = "";
	let current = null;
	let lastBackend = null; // "imap" | "smtp" | "maildir"
	const ensure = (accName) => {
		let acc = accounts.find((x) => x.name === accName);
		if (!acc) { acc = newAccountTemplate(accName); accounts.push(acc); }
		return acc;
	};
	for (const rawLine of String(text || "").split(/\r?\n/)) {
		const line = rawLine.trim();
		if (!line || line.startsWith("#")) continue;
		const secMatch = line.match(/^\[(.+)\]$/);
		if (secMatch) {
			section = secMatch[1].trim();
			const top = section.match(/^accounts\.([^.]+)$/);
			if (top) { current = ensure(top[1]); lastBackend = null; continue; }
			const be = section.match(/^accounts\.([^.]+)\.(imap|smtp)$/);
			if (be) {
				current = ensure(be[1]);
				lastBackend = be[2];
				// 进入后端节时先置为 none，若出现 tls/starttls 再覆盖，避免 encryption="none" 丢失。
				current[lastBackend].encryption = "none";
				continue;
			}
			const sasl = section.match(/^accounts\.([^.]+)\.(imap|smtp)\.sasl\.(plain|login)$/);
			if (sasl) {
				current = ensure(sasl[1]);
				lastBackend = sasl[2];
				if (lastBackend === "imap") current.imap.mechanism = sasl[3];
				continue;
			}
			const md = section.match(/^accounts\.([^.]+)\.maildir$/);
			if (md) { current = ensure(md[1]); lastBackend = "maildir"; continue; }
			lastBackend = null;
			continue;
		}
		const eq = line.indexOf("=");
		if (eq < 0) continue;
		const key = line.slice(0, eq).trim();
		const rawVal = line.slice(eq + 1).trim();
		let str;
		if (rawVal.startsWith('"')) {
			try { str = JSON.parse(rawVal); } catch { str = rawVal.replace(/^"|"$/g, ""); }
		} else {
			str = rawVal;
		}
		if (!current) continue;
		if (/^accounts\.[^.]+$/.test(section)) {
			if (key === "email") current.email = str;
			else if (key === "display-name") current.displayName = str;
			else if (key === "color") current.color = str;
			else if (key === "signature") current.signature = str;
			else if (key === "default") current._default = (str === "true");
		} else if ((lastBackend === "imap" || lastBackend === "smtp") && section.endsWith(`.${lastBackend}`)) {
			const bk = current[lastBackend];
			if (key === "server") {
				const { host, port, scheme } = parseServerUri(str);
				bk.host = host;
				if (port) bk.port = port;
				if (scheme === "smtps" || scheme === "imaps") bk.encryption = "ssl";
				else if (scheme === "smtp" || scheme === "imap") bk.encryption = "none";
			} else if (key === "tls") {
				bk.encryption = "ssl";
			} else if (key === "starttls" && str === "true") {
				bk.encryption = "starttls";
			} else if (key === "id.auto" && lastBackend === "imap") {
				bk.idAuto = (str === "true");
			}
		} else if ((lastBackend === "imap" || lastBackend === "smtp") && /\.sasl\.(plain|login)$/.test(section)) {
			const bk = current[lastBackend];
			if (key === "username") bk.login = str;
			else if (key === "password.raw") bk.password = str;
		} else if (lastBackend === "maildir" && section.endsWith(".maildir")) {
			if (key === "root" || key === "root-dir") current._maildirRoot = str;
		}
	}
	return accounts;
}

function readAccounts() {
	try {
		return parseConfigToml(readFileSync(configPath(), "utf8"));
	} catch {
		return [];
	}
}

/** 写入账户前严格读取现有配置；文件损坏或不是普通文件时拒绝覆盖。 */
function readAccountsForWrite() {
	try {
		assertRegularWritableTarget(configPath());
		const raw = readFileSync(configPath(), "utf8");
		const list = parseConfigToml(raw);
		if (raw.trim() && list.length === 0) throw new Error("配置内容无法解析");
		return list;
	} catch (error) {
		if (error?.code === "ENOENT") return [];
		throw new Error(`无法安全读取邮件配置，已取消写入：${String(error?.message ?? error).slice(0, 200)}`);
	}
}

function writeAccounts(accounts) {
	writeFileAtomic(configPath(), buildConfigToml(accounts));
}

function hasAccount() {
	const list = readAccounts();
	return list.some((a) => (a.imap?.host && a.email) || a._maildirRoot);
}

// ───────────────────────────── 发件人图片白名单 ─────────────────────────────
// 结构：{ "alwaysShowImages": false, "senders": ["a@b.com", "@example.com"] }
// 支持完整地址与域名（以 @ 开头，如 "@example.com" 匹配该域全部）。

function readWhitelist() {
	try {
		const v = JSON.parse(readFileSync(whitelistPath(), "utf8"));
		return {
			alwaysShowImages: v.alwaysShowImages === true,
			senders: Array.isArray(v.senders) ? v.senders.filter((x) => typeof x === "string") : [],
		};
	} catch {
		return { alwaysShowImages: false, senders: [] };
	}
}

function writeWhitelist(data) {
	writeFileAtomic(
		whitelistPath(),
		JSON.stringify(
			{
				alwaysShowImages: data.alwaysShowImages === true,
				senders: Array.isArray(data.senders) ? data.senders : [],
			},
			null,
			2,
		),
	);
}

/** 提取邮箱地址（"Name <a@b.com>" → "a@b.com"）。 */
function extractEmail(addr) {
	if (!addr) return "";
	const m = String(addr).match(/<([^>]+)>/);
	return (m ? m[1] : String(addr)).trim().toLowerCase();
}

/** 新增白名单条目（完整地址或 @域名）；去重。 */
function addWhitelistEntry(payload) {
	const raw = String(payload?.sender || "").trim();
	if (!raw) return { ok: false, error: "缺少发件人" };
	const entry = raw.startsWith("@") ? ("@" + raw.slice(1).trim().toLowerCase()) : extractEmail(raw);
	if (!entry || entry === "@" || !entry.includes("@") || hasControlChars(entry)) {
		return { ok: false, error: "无效的发件人地址" };
	}
	const data = readWhitelist();
	if (!data.senders.some((s) => s.toLowerCase() === entry)) data.senders.push(entry);
	writeWhitelist(data);
	return { ok: true, whitelist: data };
}

function removeWhitelistEntry(payload) {
	const entry = String(payload?.sender || "").trim().toLowerCase();
	const data = readWhitelist();
	data.senders = data.senders.filter((s) => s.toLowerCase() !== entry);
	writeWhitelist(data);
	return { ok: true, whitelist: data };
}

function setWhitelistAlways(payload) {
	const data = readWhitelist();
	data.alwaysShowImages = payload?.always === true;
	writeWhitelist(data);
	return { ok: true, whitelist: data };
}

/** 对外暴露的账户列表（隐去密码）。 */
function publicAccounts() {
	const list = readAccounts();
	const hasExplicitDef = list.some((a) => a._default);
	return list.map((acc, idx) => {
		const mask = (p) => (p ? "********" : "");
		return {
			name: acc.name,
			displayName: acc.displayName,
			email: acc.email,
			color: acc.color || "",
			isDefault: hasExplicitDef ? Boolean(acc._default) : idx === 0,
			imap: { ...acc.imap, password: mask(acc.imap.password) },
			smtp: { ...acc.smtp, password: mask(acc.smtp.password) },
			signature: acc.signature || "",
		};
	});
}

// ───────────────────────────── himalaya 输出解析 ─────────────────────────────

function parseJson(text) {
	const trimmed = String(text || "").trim();
	if (!trimmed) return null;
	try { return JSON.parse(trimmed); } catch { /* 尝试每行 */ }
	for (const line of trimmed.split(/\r?\n/)) {
		const l = line.trim();
		if (l.startsWith("{") || l.startsWith("[")) {
			try { return JSON.parse(l); } catch { /* skip */ }
		}
	}
	return null;
}

function cleanError(result) {
	// himalaya 的错误优先以 JSON {"error":...} 输出到 stdout
	const parsed = parseJson(result.stdout);
	if (parsed && parsed.error) {
		const src = Array.isArray(parsed.sources) ? " " + parsed.sources.join("; ") : "";
		return String(parsed.error + src).slice(0, 800);
	}
	const msg = (result.stderr || result.stdout || "himalaya 执行失败").trim();
	return msg.split(/\r?\n/).slice(-6).join("\n").slice(0, 800);
}

function envFlagRaw(flag) {
	if (!flag) return "";
	if (typeof flag === "string") return flag;
	return flag.raw || (flag.iana ? String(flag.iana) : "");
}
function envIsUnread(env) {
	const flags = (env.flags || []).map((f) => envFlagRaw(f).toLowerCase());
	return !flags.some((f) => f === "seen" || f === "\\seen");
}
function envIsFlagged(env) {
	const flags = (env.flags || []).map((f) => envFlagRaw(f).toLowerCase());
	return flags.some((f) => f === "flagged" || f === "\\flagged");
}
function addrList(arr) {
	if (!Array.isArray(arr)) return String(arr || "");
	return arr
		.map((a) => (a && a.name && a.email ? `${a.name} <${a.email}>` : (a && a.email) || ""))
		.filter(Boolean)
		.join(", ");
}
function firstFrom(env) {
	const from = env.from || [];
	if (!Array.isArray(from) || from.length === 0) return "";
	const a = from[0];
	return a && a.name && a.email ? `${a.name} <${a.email}>` : (a && a.email) || "";
}

function normalizeEnvelope(env) {
	return {
		id: String(env.id ?? ""),
		subject: env.subject || "",
		from: firstFrom(env),
		to: addrList(env.to),
		date: env.date || "",
		unread: envIsUnread(env),
		flagged: envIsFlagged(env),
		hasAttachment: env["has-attachment"] === true || Boolean(env.attachments?.length),
	};
}

// ───────────────────────────── 业务方法 ─────────────────────────────

const FOLDER_PRIORITY = {
	inbox: 0,
	"收件箱": 0,
	sent: 1,
	"sent items": 1,
	"sent messages": 1,
	"已发送": 1,
	drafts: 2,
	"草稿箱": 2,
	"草稿": 2,
	archive: 3,
	"归档": 3,
	junk: 4,
	spam: 4,
	"垃圾邮件": 4,
	trash: 5,
	deleted: 5,
	"deleted items": 5,
	"已删除": 5,
};

function folderRank(f) {
	const r1 = FOLDER_PRIORITY[String(f.desc || "").toLowerCase()];
	if (r1 !== undefined) return r1;
	const r2 = FOLDER_PRIORITY[String(f.name || "").toLowerCase()];
	if (r2 !== undefined) return r2;
	return 100;
}

async function listFolders({ account } = {}) {
	const result = await runHimalaya(["mailbox", "list"], { timeoutMs: 30000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	const data = parseJson(result.stdout);
	const rows = Array.isArray(data?.mailboxes) ? data.mailboxes : [];
	const seen = new Set();
	const folders = [];
	for (const m of rows) {
		const fname = String(m?.name || m?.id || (typeof m === "string" ? m : "")).trim();
		if (!fname || seen.has(fname)) continue;
		seen.add(fname);
		folders.push({ name: fname, desc: String(m?.role || "").toLowerCase() || fname });
	}
	if (folders.length === 0) {
		folders.push({ name: "INBOX", desc: "inbox" });
	} else if (!folders.some((f) => f.name.toLowerCase() === "inbox" || f.desc.toLowerCase() === "inbox")) {
		folders.unshift({ name: "INBOX", desc: "inbox" });
	}
	folders.sort((a, b) => folderRank(a) - folderRank(b));
	return { ok: true, folders };
}

const SEARCH_UNRELIABLE_HOST_RE = /(^|\.)(163|126|yeah)\.(com|net)$/i;

function isSearchUnreliableAccount(accountName) {
	const acc = pickAccount(accountName);
	const host = acc?.imap?.host || "";
	return Boolean(host && SEARCH_UNRELIABLE_HOST_RE.test(host));
}

function sanitizeSearchTerm(raw) {
	return String(raw ?? "").replace(/[\x00-\x1f\x7f]/g, " ").trim().slice(0, 200);
}

/**
 * 将用户输入转成 himalaya v2.2+ `envelope search` 查询语句。
 * 支持 `from:` / `to:` / `subject:` / `body:` 前缀，其余作为 subject/from/to 模糊匹配。
 */
function buildHimalayaSearchQuery(query, unreadOnly) {
	const term = sanitizeSearchTerm(query);
	const clauses = [];
	if (term) {
		const prefixed = term.match(/^(from|to|subject|body):\s*(.+)$/i);
		if (prefixed && prefixed[2].trim()) {
			const field = prefixed[1].toLowerCase();
			const val = JSON.stringify(prefixed[2].trim());
			clauses.push(`${field} ${val}`);
		} else {
			const val = JSON.stringify(term);
			clauses.push(`(subject ${val} or from ${val} or to ${val})`);
		}
	}
	if (unreadOnly) {
		clauses.push("not flag seen");
	}
	if (clauses.length === 0) return "";
	return `${clauses.join(" and ")} order by date desc`;
}

function filterItemsLocally(items, query, unreadOnly) {
	let out = items;
	if (unreadOnly) out = out.filter((it) => it.unread);
	const term = sanitizeSearchTerm(query).toLowerCase();
	if (!term) return out;
	const prefixed = term.match(/^(from|to|subject|body):\s*(.+)$/i);
	if (prefixed && prefixed[2].trim()) {
		const field = prefixed[1].toLowerCase();
		const q = prefixed[2].trim();
		if (field === "from") return out.filter((it) => it.from.toLowerCase().includes(q));
		if (field === "to") return out.filter((it) => it.to.toLowerCase().includes(q));
		if (field === "subject") return out.filter((it) => it.subject.toLowerCase().includes(q));
		// envelope 不含正文，body: 前缀降级按主题/发件人/收件人匹配关键词本身。
		return out.filter((it) =>
			it.subject.toLowerCase().includes(q)
			|| it.from.toLowerCase().includes(q)
			|| it.to.toLowerCase().includes(q),
		);
	}
	return out.filter((it) =>
		it.subject.toLowerCase().includes(term)
		|| it.from.toLowerCase().includes(term)
		|| it.to.toLowerCase().includes(term),
	);
}

async function listEnvelopes({ folder = "INBOX", page = 1, pageSize = 30, query, unreadOnly = false, account } = {}) {
	const validFolder = validateFolder(folder);
	if (!validFolder) return { ok: false, error: "无效的文件夹名称" };
	const pSize = Math.min(200, Math.max(1, Number(pageSize) || 30));
	const pNum = Math.max(1, Number(page) || 1);
	const cleanQuery = sanitizeSearchTerm(query);
	const onlyUnread = unreadOnly === true;

	const fetchLocalFallback = async (priorErrorResult) => {
		const fallbackArgs = ["envelope", "list", `--mailbox=${validFolder}`, "-s", String(pSize), "-p", String(pNum)];
		const fbResult = await runHimalaya(fallbackArgs, { timeoutMs: 45000, account });
		if (!fbResult.ok) return { ok: false, error: cleanError(priorErrorResult || fbResult) };
		const fbData = parseJson(fbResult.stdout);
		const rawItems = (Array.isArray(fbData?.envelopes) ? fbData.envelopes : []).map(normalizeEnvelope);
		const filtered = filterItemsLocally(rawItems, cleanQuery, onlyUnread);
		return {
			ok: true,
			items: filtered,
			page: pNum,
			pageSize: pSize,
			hasMore: rawItems.length >= pSize,
			serverSearch: false,
			searchFallback: true,
		};
	};

	const searchExpr = buildHimalayaSearchQuery(cleanQuery, onlyUnread);
	if (searchExpr) {
		// 网易系（163/126/yeah Coremail）IMAP SEARCH 对 himalaya 查询恒返回成功但 0 条，直接走本地筛选免去无效往返与假空。
		if (isSearchUnreliableAccount(account)) {
			return fetchLocalFallback(null);
		}

		const searchArgs = ["envelope", "search", `--mailbox=${validFolder}`, "-s", String(pSize), "-p", String(pNum), "--", searchExpr];
		let result = await runHimalaya(searchArgs, { timeoutMs: 45000, account });
		// 部分 IMAP 服务器不支持复杂 OR / 多字段组合查询，降级到单 subject 查询再试一次。
		if (!result.ok && cleanQuery && !/^(from|to|subject|body):/i.test(cleanQuery)) {
			const simpleExpr = onlyUnread
				? `subject ${JSON.stringify(cleanQuery)} and not flag seen order by date desc`
				: `subject ${JSON.stringify(cleanQuery)} order by date desc`;
			result = await runHimalaya(["envelope", "search", `--mailbox=${validFolder}`, "-s", String(pSize), "-p", String(pNum), "--", simpleExpr], { timeoutMs: 45000, account });
		}
		if (result.ok) {
			const data = parseJson(result.stdout);
			const items = (Array.isArray(data?.envelopes) ? data.envelopes : []).map(normalizeEnvelope);
			if (items.length > 0) {
				return {
					ok: true,
					items,
					page: pNum,
					pageSize: pSize,
					hasMore: items.length >= pSize,
					serverSearch: true,
					searchFallback: false,
				};
			}
			// 服务端返回「成功但 0 条」时防假空（如未在域名名单中的 Coremail/企业邮）：抽检同页本地过滤。
			const fb = await fetchLocalFallback(null);
			if (fb.ok && fb.items.length > 0) return fb;
			return {
				ok: true,
				items: [],
				page: pNum,
				pageSize: pSize,
				hasMore: false,
				serverSearch: true,
				searchFallback: false,
			};
		}
		// 若服务端报错不支持 SEARCH，平滑降级为 envelope list + 本地过滤，确保搜索不崩溃。
		return fetchLocalFallback(result);
	}

	const args = ["envelope", "list", `--mailbox=${validFolder}`, "-s", String(pSize), "-p", String(pNum)];
	const result = await runHimalaya(args, { timeoutMs: 45000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	const data = parseJson(result.stdout);
	const items = (Array.isArray(data?.envelopes) ? data.envelopes : []).map(normalizeEnvelope);
	return {
		ok: true,
		items,
		page: pNum,
		pageSize: pSize,
		hasMore: items.length >= pSize,
		serverSearch: false,
		searchFallback: false,
	};
}

/** 提取单个 part 的 header 映射（小写键）。 */
function partHeaderMap(part) {
	const idx = new Map();
	for (const h of part?.headers || []) {
		const key = String(h?.name || "").toLowerCase();
		if (key && !idx.has(key)) idx.set(key, h.value);
	}
	return idx;
}

/** 优先从根 part 汇总邮件头（避免嵌套 message/rfc822 污染顶层头）。 */
function buildHeaderIndex(parts) {
	const idx = new Map();
	if (!Array.isArray(parts) || parts.length === 0) return idx;
	for (const h of parts[0]?.headers || []) {
		const key = String(h?.name || "").toLowerCase();
		if (key && !idx.has(key)) idx.set(key, h.value);
	}
	if (idx.size > 0) return idx;
	for (const p of parts) {
		for (const h of p?.headers || []) {
			const key = String(h?.name || "").toLowerCase();
			if (key && !idx.has(key)) idx.set(key, h.value);
		}
	}
	return idx;
}

function headerText(idx, key) {
	const v = idx.get(key);
	if (!v) return "";
	if (typeof v === "string") return v;
	if (v.Text !== undefined) return String(v.Text);
	if (Array.isArray(v.TextList)) return v.TextList.map(String).join(" ");
	return "";
}

function normalizeMessageIds(raw) {
	if (!raw) return "";
	const tokens = Array.isArray(raw) ? raw : String(raw).split(/\s+/);
	return tokens
		.map((t) => String(t || "").trim())
		.filter(Boolean)
		.map((t) => (t.startsWith("<") && t.endsWith(">") ? t : `<${t.replace(/^<|>$/g, "")}>`))
		.join(" ");
}

function headerMessageId(idx, key) {
	const v = idx.get(key);
	if (!v) return "";
	if (typeof v === "string") return normalizeMessageIds(v);
	if (v.Text !== undefined) return normalizeMessageIds(v.Text);
	if (Array.isArray(v.TextList)) return normalizeMessageIds(v.TextList);
	return "";
}

function headerAddress(idx, key) {
	const v = idx.get(key);
	if (!v) return "";
	const list = v.Address?.List || v.Address;
	if (!Array.isArray(list)) return typeof list === "string" ? list : "";
	return list
		.map((a) => (a && a.name && a.address ? `${a.name} <${a.address}>` : (a && a.address) || ""))
		.filter(Boolean)
		.join(", ");
}

function headerDate(idx, key) {
	const v = idx.get(key);
	if (!v) return "";
	if (typeof v === "string") return v;
	const dt = v.DateTime;
	if (dt && typeof dt === "object") {
		const pad = (n) => String(n ?? 0).padStart(2, "0");
		const base = `${dt.year}-${pad(dt.month)}-${pad(dt.day)}T${pad(dt.hour)}:${pad(dt.minute)}:${pad(dt.second)}`;
		if (dt.tz_hour !== undefined || dt.tz_minute !== undefined) {
			const tzH = Number(dt.tz_hour) || 0;
			const tzM = Number(dt.tz_minute) || 0;
			if (tzH === 0 && tzM === 0) return `${base}Z`;
			const sign = dt.tz_before_gmt ? "-" : "+";
			return `${base}${sign}${pad(tzH)}:${pad(tzM)}`;
		}
		return base;
	}
	if (v.Text !== undefined) return String(v.Text);
	return "";
}

function partContentType(hMap) {
	const ct = hMap.get("content_type") || hMap.get("content-type");
	if (ct && ct.ContentType) {
		const main = String(ct.ContentType.c_type || "").toLowerCase();
		const sub = String(ct.ContentType.c_subtype || "").toLowerCase();
		const attrs = Array.isArray(ct.ContentType.attributes) ? ct.ContentType.attributes : [];
		const nameAttr = attrs.find((a) => String(a?.name || "").toLowerCase() === "name");
		return {
			mime: main && sub ? `${main}/${sub}` : main || "application/octet-stream",
			name: nameAttr?.value ? String(nameAttr.value) : "",
		};
	}
	return { mime: "application/octet-stream", name: "" };
}

function partDisposition(hMap) {
	const cd = hMap.get("content_disposition") || hMap.get("content-disposition");
	if (cd && cd.ContentType) {
		const type = String(cd.ContentType.c_type || "").toLowerCase();
		const attrs = Array.isArray(cd.ContentType.attributes) ? cd.ContentType.attributes : [];
		const fnAttr = attrs.find((a) => String(a?.name || "").toLowerCase() === "filename");
		return { type, filename: fnAttr?.value ? String(fnAttr.value) : "" };
	}
	return { type: "", filename: "" };
}

function partBodyBuffer(part) {
	const body = part?.body;
	if (!body) return null;
	if (Array.isArray(body.Binary)) return Buffer.from(body.Binary);
	if (typeof body.Binary === "string") return Buffer.from(body.Binary, "base64");
	if (typeof body.Text === "string") return Buffer.from(body.Text, "utf8");
	if (typeof body.Html === "string") return Buffer.from(body.Html, "utf8");
	return null;
}

function partBodyByteLength(part) {
	const body = part?.body;
	if (!body) return 0;
	if (Array.isArray(body.Binary)) return body.Binary.length;
	if (typeof body.Binary === "string") return Math.floor((body.Binary.length * 3) / 4);
	if (typeof body.Text === "string") return Buffer.byteLength(body.Text, "utf8");
	if (typeof body.Html === "string") return Buffer.byteLength(body.Html, "utf8");
	return 0;
}

/** 严格按 kind ("Text" | "Html") 提取正文，绝不混淆纯文本与 HTML，且排除附件 part。 */
function collectBodies(parts, indices, kind) {
	const pick = (part) => {
		const body = part?.body;
		if (!body) return "";
		if (kind === "Text" && typeof body.Text === "string") return body.Text;
		if (kind === "Html" && typeof body.Html === "string") return body.Html;
		return "";
	};
	if (Array.isArray(indices) && indices.length > 0) {
		const joined = indices.map((i) => pick(parts[i])).filter(Boolean).join("\n");
		if (joined) return joined;
	}
	for (const p of parts) {
		const disp = partDisposition(partHeaderMap(p));
		if (disp.type === "attachment") continue;
		const s = pick(p);
		if (s) return s;
	}
	return "";
}

/** 解析内联 cid 图片（转 data URI 替换进 HTML）与普通附件元数据列表。 */
function extractAttachmentsAndInline(parts, attachmentIndices, rawHtml) {
	const attSet = new Set(Array.isArray(attachmentIndices) ? attachmentIndices : []);
	const cidDataMap = new Map();
	const inlineIndices = new Set();
	let totalInlineBytes = 0;

	for (let i = 0; i < parts.length; i++) {
		const p = parts[i];
		if (!p) continue;
		const hMap = partHeaderMap(p);
		const cidRaw = headerText(hMap, "content_id") || headerText(hMap, "content-id");
		const cid = cidRaw.trim().replace(/^<|>$/g, "").toLowerCase();
		if (!cid) continue;
		const { mime } = partContentType(hMap);
		if (!SAFE_INLINE_IMAGE_MIMES.has(mime)) continue;
		const size = partBodyByteLength(p);
		if (size <= 0 || size > MAX_INLINE_IMAGE_BYTES || totalInlineBytes + size > MAX_TOTAL_INLINE_BYTES) continue;
		const buf = partBodyBuffer(p);
		if (!buf) continue;
		totalInlineBytes += buf.length;
		cidDataMap.set(cid, `data:${mime};base64,${buf.toString("base64")}`);
		inlineIndices.add(i);
	}

	let html = rawHtml || "";
	const referencedCids = new Set();
	if (html && cidDataMap.size > 0) {
		html = html.replace(/(src\s*=\s*["'])\s*cid:([^"'\s>]+)(["'])/gi, (match, pre, cidRef, suf) => {
			let key = cidRef.trim().replace(/^<|>$/g, "").toLowerCase();
			try { key = decodeURIComponent(key); } catch { /* ignore */ }
			const dataUri = cidDataMap.get(key);
			if (!dataUri) return match;
			referencedCids.add(key);
			return `${pre}${dataUri}${suf}`;
		});
	}

	const attachments = [];
	for (let i = 0; i < parts.length; i++) {
		const p = parts[i];
		if (!p) continue;
		const hMap = partHeaderMap(p);
		const disp = partDisposition(hMap);
		const ct = partContentType(hMap);
		const cidRaw = (headerText(hMap, "content_id") || headerText(hMap, "content-id")).trim().replace(/^<|>$/g, "").toLowerCase();
		const isUsedInline = inlineIndices.has(i) && cidRaw && referencedCids.has(cidRaw);
		if (isUsedInline) continue;
		if (!attSet.has(i) && disp.type !== "attachment") continue;
		const filename = disp.filename || ct.name || `attachment-${i}`;
		attachments.push({
			index: i,
			filename,
			contentType: ct.mime,
			size: partBodyByteLength(p),
		});
	}

	return { html, attachments };
}

async function readMessage({ folder = "INBOX", id, account } = {}) {
	const validId = validateMessageId(id);
	if (!validId) return { ok: false, error: "缺少或无效的邮件 id" };
	const validFolder = validateFolder(folder);
	if (!validFolder) return { ok: false, error: "无效的文件夹名称" };
	// message read --json 输出 MessageView：
	//  { html_body:[partIdx...], text_body:[partIdx...], attachments:[...],
	//    parts:[{ headers:[{name,value}], body:{Text|Html|Binary}, ... }] }
	const result = await runHimalaya(["message", "read", `--mailbox=${validFolder}`, "--", validId], { timeoutMs: 45000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	const view = parseJson(result.stdout) || {};
	const parts = Array.isArray(view.parts) ? view.parts : [];
	const headerIndex = buildHeaderIndex(parts);
	const text = collectBodies(parts, view.text_body, "Text");
	const rawHtml = collectBodies(parts, view.html_body, "Html");
	const { html, attachments } = extractAttachmentsAndInline(parts, view.attachments, rawHtml);
	const header = {
		id: validId,
		messageId: headerMessageId(headerIndex, "message_id") || headerMessageId(headerIndex, "message-id"),
		references: headerMessageId(headerIndex, "references"),
		subject: headerText(headerIndex, "subject") || "",
		from: headerAddress(headerIndex, "from"),
		to: headerAddress(headerIndex, "to"),
		cc: headerAddress(headerIndex, "cc"),
		date: headerDate(headerIndex, "date"),
		hasAttachment: attachments.length > 0,
		attachments,
	};
	return { ok: true, message: { ...header, text, html } };
}

/** 流式读取本地文件并编码为 base64（按 3 字节边界拼接，避免中间填充 `=` 与整包 JSON 膨胀）。 */
function streamFileToBase64(filePath, maxBytes) {
	return new Promise((resolve, reject) => {
		const parts = [];
		let remainder = Buffer.alloc(0);
		let totalBytes = 0;
		const rs = createReadStream(filePath, { highWaterMark: 3 * 64 * 1024 });
		rs.on("data", (chunk) => {
			totalBytes += chunk.length;
			if (totalBytes > maxBytes) {
				rs.destroy(new Error("FILE_TOO_LARGE"));
				return;
			}
			const combined = remainder.length > 0 ? Buffer.concat([remainder, chunk]) : chunk;
			const remLen = combined.length % 3;
			const encLen = combined.length - remLen;
			if (encLen > 0) parts.push(combined.subarray(0, encLen).toString("base64"));
			remainder = remLen > 0 ? Buffer.from(combined.subarray(encLen)) : Buffer.alloc(0);
		});
		rs.on("error", (err) => reject(err));
		rs.on("end", () => {
			if (remainder.length > 0) parts.push(remainder.toString("base64"));
			resolve({ base64: parts.join(""), size: totalBytes });
		});
	});
}

async function downloadAttachment({ folder = "INBOX", id, index, account } = {}) {
	const validId = validateMessageId(id);
	if (!validId) return { ok: false, error: "缺少或无效的邮件 id" };
	const validFolder = validateFolder(folder);
	if (!validFolder) return { ok: false, error: "无效的文件夹名称" };
	const partIdx = Number(index);
	if (!Number.isInteger(partIdx) || partIdx < 0) return { ok: false, error: "无效的附件索引" };

	// 优先走 himalaya attachment download 落盘临时目录再流式读取，避免 message read --json 把整封大附件展开为 JSON 字节数组。
	// 注意：message read 的 parts 是 0-based，himalaya attachment download 的 ATTACHMENT-ID 为 1-based。
	const tmpDir = mkdtempSync(join(tmpdir(), "dsh-mail-att-"));
	try {
		try { chmodSync(tmpDir, 0o700); } catch { /* ignore */ }
		const attId = String(partIdx + 1);
		const dlRes = await runHimalaya(
			["attachment", "download", `--mailbox=${validFolder}`, "-d", tmpDir, "--", validId, attId],
			{ timeoutMs: 120000, account },
		);
		if (dlRes.ok) {
			const data = parseJson(dlRes.stdout) || {};
			const info = Array.isArray(data.attachments) ? data.attachments[0] : null;
			const resolvedTmp = resolvePath(tmpDir);
			let targetPath = info?.path ? resolvePath(String(info.path)) : "";
			if (!targetPath || !(targetPath === resolvedTmp || targetPath.startsWith(resolvedTmp + sep))) {
				const files = readdirSync(tmpDir);
				if (files.length > 0) targetPath = resolvePath(tmpDir, files[0]);
				else targetPath = "";
			}
			if (targetPath && targetPath.startsWith(resolvedTmp + sep)) {
				const st = statSync(targetPath);
				if (st.size > MAX_ATTACHMENT_BYTES) {
					return { ok: false, error: "附件超过 25MB 限制" };
				}
				const { base64, size } = await streamFileToBase64(targetPath, MAX_ATTACHMENT_BYTES);
				return {
					ok: true,
					filename: info?.filename || basename(targetPath) || `attachment-${partIdx}`,
					contentType: info?.mime || "application/octet-stream",
					size,
					contentBase64: base64,
					streamed: true,
				};
			}
		}
	} catch (err) {
		if (err?.message === "FILE_TOO_LARGE") {
			return { ok: false, error: "附件超过 25MB 限制" };
		}
		/* 回退到 message read */
	} finally {
		try { rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
	}

	// 回退路径：部分非标准 MIME 结构或后端异常时仍可经 message read 提取。
	const result = await runHimalaya(["message", "read", `--mailbox=${validFolder}`, "--", validId], { timeoutMs: 60000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	const view = parseJson(result.stdout) || {};
	const parts = Array.isArray(view.parts) ? view.parts : [];
	const part = parts[partIdx];
	if (!part) return { ok: false, error: "附件不存在" };
	const buf = partBodyBuffer(part);
	if (!buf) return { ok: false, error: "无法读取附件内容" };
	if (buf.length > MAX_ATTACHMENT_BYTES) return { ok: false, error: "附件超过 25MB 限制" };
	const hMap = partHeaderMap(part);
	const disp = partDisposition(hMap);
	const ct = partContentType(hMap);
	return {
		ok: true,
		filename: disp.filename || ct.name || `attachment-${partIdx}`,
		contentType: ct.mime,
		size: buf.length,
		contentBase64: buf.toString("base64"),
		streamed: false,
	};
}

// ───────────────────────────── MIME 组装（正文 + 附件 + 内联图片） ─────────────────────────────

function rndBoundary(prefix) {
	return `${prefix}_${randomBytes(12).toString("hex")}`;
}

function stripHeaderCrlf(value) {
	return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

function qpEncodeUtf8(str) {
	// 按 RFC 2045 §6.7 将文本按 UTF-8 字节做 quoted-printable 编码：
	// 1) 行尾空白(=20/=09)编码防止传输中丢失；2) 行首句点(=2E)防 dot-stuffing 风险；3) 软换行 <= 75 字符。
	const normalized = String(str ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
	const bytes = Buffer.from(normalized, "utf8");
	let out = "";
	let lineLen = 0;
	for (let i = 0; i < bytes.length; i++) {
		const b = bytes[i];
		if (b === 0x0a) {
			out += "\r\n";
			lineLen = 0;
			continue;
		}
		const isEol = i + 1 >= bytes.length || bytes[i + 1] === 0x0a;
		const isLeadingDot = lineLen === 0 && b === 0x2e;
		const isTrailingWs = isEol && (b === 0x20 || b === 0x09);
		let token;
		if (!isLeadingDot && !isTrailingWs && ((b >= 33 && b <= 126 && b !== 61) || b === 32 || b === 9)) {
			token = String.fromCharCode(b);
		} else {
			token = "=" + b.toString(16).toUpperCase().padStart(2, "0");
		}
		if (lineLen + token.length > 74) {
			out += "=\r\n";
			lineLen = 0;
			if (b === 0x2e) token = "=2E";
		}
		out += token;
		lineLen += token.length;
	}
	return out;
}

/** 按 RFC 2047 分段编码非 ASCII 邮件头（每段 <= 45 UTF-8 字节，避免超出 75 字符限制）。 */
function encodeHeaderWords(value) {
	const s = stripHeaderCrlf(value);
	if (!s || /^[\x20-\x7e]*$/.test(s)) return s;
	const chunks = [];
	let cur = "";
	let curBytes = 0;
	for (const ch of s) {
		const b = Buffer.byteLength(ch, "utf8");
		if (curBytes + b > 45 && cur) {
			chunks.push(cur);
			cur = ch;
			curBytes = b;
		} else {
			cur += ch;
			curBytes += b;
		}
	}
	if (cur) chunks.push(cur);
	return chunks.map((c) => `=?UTF-8?B?${Buffer.from(c, "utf8").toString("base64")}?=`).join("\r\n ");
}

/** 编码收件人列表中的非 ASCII 显示名，同时剥离 CRLF 防止头注入。 */
function encodeAddressList(raw) {
	const clean = stripHeaderCrlf(raw);
	if (!clean) return "";
	return clean
		.split(",")
		.map((part) => {
			const item = part.trim();
			if (!item) return "";
			const m = item.match(/^(.+?)\s*<([^<>\s]+)>$/);
			if (m) {
				const disp = m[1].replace(/^"|"$/g, "").trim();
				const addr = m[2].trim();
				return disp ? `${encodeHeaderWords(disp)} <${addr}>` : `<${addr}>`;
			}
			return item;
		})
		.filter(Boolean)
		.join(", ");
}

function formatMimeParamFilename(paramName, filename) {
	const safe = stripHeaderCrlf(filename || "attachment").replace(/["\\]/g, "_");
	if (/^[\x20-\x7e]*$/.test(safe)) {
		return `${paramName}="${safe}"`;
	}
	// RFC 2047 + RFC 2231 双写，兼顾老旧客户端与现代客户端对中文文件名的解析。
	const encoded2047 = encodeHeaderWords(safe).replace(/\r\n /g, " ");
	const encoded2231 = encodeURIComponent(safe).replace(/['()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
	return `${paramName}="${encoded2047}"; ${paramName}*=UTF-8''${encoded2231}`;
}

function b64Lines(b64) {
	return (String(b64).match(/.{1,76}/g) || []).join("\r\n");
}

function htmlEscape(str) {
	return String(str ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

/** 把纯文本正文转成 HTML；若存在内联图片，将 `[图片: name]` / `[Image: name]` 替换为 <img src="cid:...">。 */
function bodyToHtml(text, inline) {
	const queues = new Map();
	const used = new Set();
	for (const a of inline) {
		const cid = stripHeaderCrlf(a.cid || a.filename || "img");
		if (!queues.has(a.filename)) queues.set(a.filename, []);
		queues.get(a.filename).push({ cid, filename: a.filename });
	}
	const lines = String(text || "").split(/\r?\n/);
	const htmlLines = lines.map((line) => {
		const m = line.match(/^\[(?:图片|Image):\s*(.+?)\]$/);
		if (m && queues.has(m[1]) && queues.get(m[1]).length > 0) {
			const item = queues.get(m[1]).shift();
			used.add(item.cid);
			return `<p><img src="cid:${htmlEscape(item.cid)}" alt="${htmlEscape(item.filename)}" style="max-width:100%"/></p>`;
		}
		return htmlEscape(line) + "<br/>";
	});
	// 若正文里删掉了占位符，把剩余内联图片附在末尾以免丢失。
	for (const a of inline) {
		const cid = stripHeaderCrlf(a.cid || a.filename || "img");
		if (!used.has(cid)) {
			htmlLines.push(`<p><img src="cid:${htmlEscape(cid)}" alt="${htmlEscape(a.filename)}" style="max-width:100%"/></p>`);
		}
	}
	return `<!doctype html><html><body style="font-family:-apple-system,Segoe UI,sans-serif;font-size:14px;line-height:1.6">${htmlLines.join("\n")}</body></html>`;
}

/** 组装完整 RFC5322 邮件；attachments 元素：{filename,contentType,contentBase64,inline,cid} */
function buildMime({ from, displayName, to, cc, bcc, subject, body, inReplyTo, references, attachments }) {
	const cleanFrom = stripHeaderCrlf(from);
	const cleanDisplay = stripHeaderCrlf(displayName);
	const cleanTo = encodeAddressList(to);
	const cleanCc = encodeAddressList(cc);
	const cleanBcc = encodeAddressList(bcc);
	const cleanInReplyTo = normalizeMessageIds(stripHeaderCrlf(inReplyTo));
	const cleanRefs = normalizeMessageIds(stripHeaderCrlf(references));
	const fromDomain = (cleanFrom.split("@")[1] || "dsh-mail.local").replace(/[^a-zA-Z0-9.-]/g, "") || "dsh-mail.local";

	const headers = [];
	headers.push(`From: ${cleanDisplay ? `${encodeHeaderWords(cleanDisplay)} <${cleanFrom}>` : cleanFrom}`);
	if (cleanTo) headers.push(`To: ${cleanTo}`);
	if (cleanCc) headers.push(`Cc: ${cleanCc}`);
	if (cleanBcc) headers.push(`Bcc: ${cleanBcc}`);
	headers.push(`Subject: ${encodeHeaderWords(subject)}`);
	if (cleanInReplyTo) headers.push(`In-Reply-To: ${cleanInReplyTo}`);
	if (cleanRefs) headers.push(`References: ${cleanRefs}`);
	headers.push(`Message-ID: <${Date.now().toString(36)}.${randomBytes(8).toString("hex")}@${fromDomain}>`);
	headers.push("MIME-Version: 1.0");
	headers.push("Date: " + new Date().toUTCString());

	const atts = Array.isArray(attachments) ? attachments.filter((a) => a && a.contentBase64) : [];
	const inline = atts.filter((a) => a.inline);
	const regular = atts.filter((a) => !a.inline);

	const textPart = [
		'Content-Type: text/plain; charset="UTF-8"',
		"Content-Transfer-Encoding: quoted-printable",
		"",
		qpEncodeUtf8(body || ""),
	].join("\r\n");

	// 正文实体：无内联图片 → 纯文本；有内联图片 → multipart/related[ multipart/alternative[text,html], images ]
	let bodyEntity = null;
	let bodyTopType = 'text/plain; charset="UTF-8"';
	if (inline.length > 0) {
		const altB = rndBoundary("alt");
		const relB = rndBoundary("rel");
		const htmlPart = [
			'Content-Type: text/html; charset="UTF-8"',
			"Content-Transfer-Encoding: quoted-printable",
			"",
			qpEncodeUtf8(bodyToHtml(body || "", inline)),
		].join("\r\n");
		const altEntity = `--${altB}\r\n${textPart}\r\n--${altB}\r\n${htmlPart}\r\n--${altB}--`;
		const altBlock = `Content-Type: multipart/alternative; boundary="${altB}"\r\n\r\n${altEntity}`;

		const relParts = [altBlock];
		for (const a of inline) {
			const ct = stripHeaderCrlf(a.contentType || "image/png").replace(/;.*/, "") || "image/png";
			const cid = stripHeaderCrlf(a.cid || a.filename || "img").replace(/[<>]/g, "");
			relParts.push([
				`Content-Type: ${ct}; ${formatMimeParamFilename("name", a.filename || "image")}`,
				"Content-Transfer-Encoding: base64",
				`Content-ID: <${cid}>`,
				`Content-Disposition: inline; ${formatMimeParamFilename("filename", a.filename || "image")}`,
				"",
				b64Lines(a.contentBase64),
			].join("\r\n"));
		}
		bodyEntity = `--${relB}\r\n` + relParts.join(`\r\n--${relB}\r\n`) + `\r\n--${relB}--`;
		bodyTopType = `multipart/related; type="multipart/alternative"; boundary="${relB}"`;
	}

	// 有普通附件 → 外层 multipart/mixed
	if (regular.length > 0) {
		const mixB = rndBoundary("mix");
		const parts = [];
		if (inline.length > 0) {
			parts.push(`Content-Type: ${bodyTopType}\r\n\r\n${bodyEntity}`);
		} else {
			parts.push(textPart);
		}
		for (const a of regular) {
			const ct = stripHeaderCrlf(a.contentType || "application/octet-stream").replace(/;.*/, "") || "application/octet-stream";
			parts.push([
				`Content-Type: ${ct}; ${formatMimeParamFilename("name", a.filename || "file")}`,
				"Content-Transfer-Encoding: base64",
				`Content-Disposition: attachment; ${formatMimeParamFilename("filename", a.filename || "file")}`,
				"",
				b64Lines(a.contentBase64),
			].join("\r\n"));
		}
		headers.push(`Content-Type: multipart/mixed; boundary="${mixB}"`);
		return headers.join("\r\n") + `\r\n\r\n--${mixB}\r\n` + parts.join(`\r\n--${mixB}\r\n`) + `\r\n--${mixB}--\r\n`;
	}
	if (inline.length > 0) {
		headers.push(`Content-Type: ${bodyTopType}`);
		return headers.join("\r\n") + "\r\n\r\n" + bodyEntity + "\r\n";
	}
	// 纯文本邮件必须声明 Content-Type 与 Content-Transfer-Encoding，否则 UTF-8 quoted-printable 会乱码。
	return headers.join("\r\n") + "\r\n" + textPart + "\r\n";
}

function sanitizeAttachments(list) {
	if (!Array.isArray(list) || list.length === 0) return { ok: true, attachments: [] };
	if (list.length > MAX_ATTACHMENTS) {
		return { ok: false, error: `附件数量不能超过 ${MAX_ATTACHMENTS} 个` };
	}
	const out = [];
	let totalBytes = 0;
	for (const a of list) {
		if (!a || !a.contentBase64) continue;
		const cleanB64 = String(a.contentBase64).replace(/^data:[^,]*,/, "").replace(/\s+/g, "");
		if (!cleanB64 || !/^[A-Za-z0-9+/=]+$/.test(cleanB64)) {
			return { ok: false, error: `无效的附件编码: ${String(a.filename || "attachment")}` };
		}
		const decodedBytes = Math.floor((cleanB64.length * 3) / 4);
		if (decodedBytes > MAX_ATTACHMENT_BYTES) {
			return { ok: false, error: `附件 ${String(a.filename || "")} 超过 25MB 限制` };
		}
		totalBytes += decodedBytes;
		if (totalBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
			return { ok: false, error: "所有附件总大小不能超过 35MB" };
		}
		out.push({
			filename: stripHeaderCrlf(a.filename || "attachment") || "attachment",
			contentType: stripHeaderCrlf(a.contentType || "application/octet-stream") || "application/octet-stream",
			contentBase64: cleanB64,
			inline: a.inline === true,
			cid: a.cid ? stripHeaderCrlf(a.cid) : undefined,
		});
	}
	return { ok: true, attachments: out };
}

async function sendMessage({ to, cc, bcc, subject, body, inReplyTo, references, attachments, account: accountName } = {}) {
	if (!String(to || "").trim() && !String(cc || "").trim() && !String(bcc || "").trim()) {
		return { ok: false, error: "缺少收件人" };
	}
	const account = pickAccount(accountName);
	if (!account) return { ok: false, error: "尚未配置账户" };
	const sendCapability = checkSendCapability();
	if (!sendCapability.ok) return { ok: false, error: sendCapability.error };
	const attRes = sanitizeAttachments(attachments);
	if (!attRes.ok) return attRes;
	const raw = buildMime({
		from: account.email || "",
		displayName: account.displayName || "",
		to,
		cc,
		bcc,
		subject,
		body,
		inReplyTo,
		references,
		attachments: attRes.attachments,
	});
	// 账户同时声明 imap 与 smtp 时，共享命令默认会选中 imap；显式固定 SMTP 才能发送。
	const result = await runHimalaya(["-b", "smtp", "message", "send"], { input: raw, timeoutMs: 180000, account: account.name });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	return { ok: true };
}

async function saveDraft({ to, cc, bcc, subject, body, attachments, account: accountName } = {}) {
	const account = pickAccount(accountName);
	if (!account) return { ok: false, error: "尚未配置账户" };
	const attRes = sanitizeAttachments(attachments);
	if (!attRes.ok) return attRes;
	const raw = buildMime({
		from: account.email || "",
		displayName: account.displayName || "",
		to,
		cc,
		bcc,
		subject,
		body,
		attachments: attRes.attachments,
	});
	let draftFolder = "Drafts";
	const listed = await listFolders({ account: account.name });
	if (listed.ok) {
		const byRole = listed.folders.find((f) => String(f.desc || "").toLowerCase() === "drafts" || /^(drafts|草稿箱|草稿)$/i.test(String(f.name || "").trim()));
		if (byRole) draftFolder = byRole.name;
	}
	const result = await runHimalaya(["message", "save", "-m", draftFolder, "-f", "draft"], { input: raw, timeoutMs: 60000, account: account.name });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	return { ok: true };
}

const FLAG_MAP = { seen: "seen", flagged: "flagged", answered: "answered", draft: "draft" };

async function setFlags({ folder = "INBOX", id, action = "add", kind = "seen", account } = {}) {
	const validId = validateMessageId(id);
	if (!validId) return { ok: false, error: "缺少或无效的邮件 id" };
	const validFolder = validateFolder(folder);
	if (!validFolder) return { ok: false, error: "无效的文件夹名称" };
	const verb = action === "remove" ? "remove" : "add";
	const flag = FLAG_MAP[kind] || "seen";
	const result = await runHimalaya(["flag", verb, "-f", flag, `--mailbox=${validFolder}`, "--", validId], { timeoutMs: 30000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	return { ok: true };
}

async function moveMessage({ folder = "INBOX", id, target, account } = {}) {
	const validId = validateMessageId(id);
	const validFolder = validateFolder(folder);
	const validTarget = validateFolder(target);
	if (!validId || !validFolder || !validTarget) return { ok: false, error: "缺少或无效的参数" };
	const result = await runHimalaya(["message", "move", `--from=${validFolder}`, `--to=${validTarget}`, "--", validId], { timeoutMs: 30000, account });
	if (!result.ok) return { ok: false, error: cleanError(result) };
	return { ok: true };
}

const TRASH_CANDIDATES = [
	"trash",
	"已删除",
	"deleted",
	"deleted messages",
	"deleted items",
	"bin",
	"[gmail]/trash",
	"[gmail]/bin",
	"gmail/trash",
	"inbox.trash",
	"inbox/trash",
	"垃圾箱",
	"废纸篓",
	"回收站",
];

function findTrashFolder(folders) {
	if (!Array.isArray(folders) || folders.length === 0) return null;
	const byRole = folders.find((f) => String(f?.desc || "").toLowerCase() === "trash");
	if (byRole) return byRole;
	for (const candidate of TRASH_CANDIDATES) {
		const hit = folders.find((f) => String(f?.name || "").trim().toLowerCase() === candidate);
		if (hit) return hit;
	}
	return folders.find((f) =>
		/(?:^|[./])(trash|bin|deleted(?:\s+(?:items|messages))?|已删除|垃圾箱|废纸篓|回收站)$/i.test(String(f?.name || "").trim()),
	) || null;
}

async function deleteMessage({ folder = "INBOX", id, account } = {}) {
	const validId = validateMessageId(id);
	if (!validId) return { ok: false, error: "缺少或无效的邮件 id" };
	const validFolder = validateFolder(folder);
	if (!validFolder) return { ok: false, error: "无效的文件夹名称" };
	const result = await runHimalaya(["message", "delete", `--mailbox=${validFolder}`, "--", validId], { timeoutMs: 30000, account });
	if (result.ok) return { ok: true };

	// 轻量兜底：非网易系 IMAP 若未暴露 \Trash 角色导致 himalaya 无法定位垃圾箱，动态探测现存 Trash 文件夹并执行 move（已在垃圾箱内则不强删）。
	const errMsg = cleanError(result);
	if (/trash|cannot determine.*mailbox/i.test(errMsg)) {
		const listed = await listFolders({ account });
		if (listed.ok) {
			const trashFolder = findTrashFolder(listed.folders);
			if (trashFolder && trashFolder.name.toLowerCase() !== validFolder.toLowerCase()) {
				const moved = await moveMessage({ folder: validFolder, id: validId, target: trashFolder.name, account });
				if (moved.ok) return { ok: true, movedToTrash: trashFolder.name };
			}
		}
	}
	return { ok: false, error: errMsg };
}

async function testConnection({ account, originalName } = {}) {
	// 支持直接传入未保存的账户对象进行 dry-run 测试（写入临时 0600 配置后删除，不污染已保存账户）。
	if (account && typeof account === "object") {
		const list = readAccounts();
		const prior = originalName ? list.find((a) => a.name === originalName) : (account.name ? list.find((a) => a.name === account.name) : null);
		const probeName = sanitizeAccountName(account.name || prior?.name || "probe", account.email);
		const sanitized = sanitizeAccount({ ...account, name: probeName }, prior);
		if (!sanitized.imap.host || !sanitized.email) {
			return { ok: false, error: "IMAP 服务器与邮箱地址为必填项" };
		}
		ensureMailRoot();
		const tmpCfg = join(mailRoot(), `.probe-${process.pid}-${randomBytes(4).toString("hex")}.toml`);
		try {
			writeFileSync(tmpCfg, buildConfigToml([{ ...sanitized, _default: true }]), { mode: 0o600 });
			try { chmodSync(tmpCfg, 0o600); } catch { /* ignore */ }
			const result = await runHimalaya(["account", "check"], { timeoutMs: 30000, account: probeName, configFile: tmpCfg });
			if (!result.ok) return { ok: false, error: cleanError(result) };
			const data = parseJson(result.stdout) || {};
			const backends = Array.isArray(data.backends) ? data.backends : [];
			const failed = backends.filter((b) => !b.ok);
			if (failed.length === 0) return { ok: true, backends };
			return { ok: false, error: failed.map((b) => `${b.backend}: ${b.error}`).join("; ").slice(0, 600), backends };
		} finally {
			try { unlinkSync(tmpCfg); } catch { /* ignore */ }
		}
	}

	if (!hasAccount()) return { ok: false, error: "尚未配置账户", hasAccount: false };
	const result = await runHimalaya(["account", "check"], { timeoutMs: 30000, account });
	if (!result.ok) return { ok: false, error: cleanError(result), hasAccount: true };
	const data = parseJson(result.stdout) || {};
	const backends = Array.isArray(data.backends) ? data.backends : [];
	const failed = backends.filter((b) => !b.ok);
	if (failed.length === 0) return { ok: true, backends };
	return { ok: false, error: failed.map((b) => `${b.backend}: ${b.error}`).join("; ").slice(0, 600), backends };
}

/** 取指定账户（名称缺省时取 default/第一个）。 */
function pickAccount(accName) {
	const list = readAccounts();
	if (list.length === 0) return null;
	if (accName) return list.find((a) => a.name === accName) || null;
	return list.find((a) => a._default) || list[0];
}

function sanitizeAccount(incoming, prior) {
	const mergePwd = (next, prev) => {
		if (!next || next === "********") return prev || "";
		return String(next);
	};
	const cleanEnc = (val, fallback) => {
		return val === "ssl" || val === "starttls" || val === "none" ? val : fallback;
	};
	const imapEnc = cleanEnc(incoming.imap?.encryption, prior?.imap?.encryption ?? "ssl");
	const smtpEnc = cleanEnc(incoming.smtp?.encryption, prior?.smtp?.encryption ?? "starttls");
	const email = String(incoming.email ?? prior?.email ?? "").trim();
	return {
		name: incoming.name,
		displayName: String(incoming.displayName ?? prior?.displayName ?? "").trim(),
		email,
		color: String(incoming.color ?? prior?.color ?? "").trim(),
		imap: {
			host: String(incoming.imap?.host ?? prior?.imap?.host ?? "").trim(),
			port: Number(incoming.imap?.port) || prior?.imap?.port || (imapEnc === "ssl" ? 993 : 143),
			encryption: imapEnc,
			mechanism: String(incoming.imap?.mechanism ?? prior?.imap?.mechanism ?? "").trim(),
			idAuto: incoming.imap?.idAuto ?? prior?.imap?.idAuto ?? false,
			login: String(incoming.imap?.login || email || prior?.imap?.login || "").trim(),
			password: mergePwd(incoming.imap?.password, prior?.imap?.password),
		},
		smtp: {
			host: String(incoming.smtp?.host ?? prior?.smtp?.host ?? "").trim(),
			port: Number(incoming.smtp?.port) || prior?.smtp?.port || (smtpEnc === "ssl" ? 465 : 587),
			encryption: smtpEnc,
			login: String(incoming.smtp?.login || email || prior?.smtp?.login || "").trim(),
			password: mergePwd(incoming.smtp?.password, prior?.smtp?.password),
		},
		signature: String(incoming.signature ?? prior?.signature ?? ""),
		_maildirRoot: incoming._maildirRoot ?? prior?._maildirRoot,
		_default: prior?._default,
	};
}

/** 新增或更新一个账户。name 自动清洗且唯一；新增时遇到同名自动加后缀，避免静默覆盖。 */
async function upsertAccount(payload) {
	const incoming = payload?.account || payload || {};
	const isNew = payload?.isNew === true || !String(incoming.name || "").trim();
	let list;
	try { list = readAccountsForWrite(); } catch (error) { return { ok: false, error: String(error?.message ?? error) }; }
	const existingNames = new Set(list.map((a) => a.name));

	let accName;
	let idx = -1;
	if (!isNew) {
		const rawName = String(incoming.name || "").trim();
		idx = list.findIndex((a) => a.name === rawName);
		accName = idx >= 0 ? list[idx].name : sanitizeAccountName(rawName, incoming.email);
	} else {
		const base = sanitizeAccountName(incoming.name, incoming.email);
		accName = uniqueAccountName(base, existingNames);
	}

	const prior = idx >= 0 ? list[idx] : null;
	const account = sanitizeAccount({ ...incoming, name: accName }, prior);
	if (!account.imap.host || !account.email) {
		return { ok: false, error: "IMAP 服务器与邮箱地址为必填项" };
	}
	if (idx >= 0) list[idx] = { ...list[idx], ...account };
	else list.push(account);
	if (!list.some((a) => a._default)) list[0]._default = true;
	writeAccounts(list);
	const probe = await testConnection({ account: account.name });
	return { ok: true, connected: probe.ok, probeError: probe.ok ? undefined : probe.error, accounts: publicAccounts() };
}

/** 删除账户。不允许删到空（至少保留一个）。 */
function removeAccount(payload) {
	const accName = String(payload?.name || "").trim();
	let list;
	try { list = readAccountsForWrite(); } catch (error) { return { ok: false, error: String(error?.message ?? error) }; }
	if (!accName) return { ok: false, error: "缺少账户名" };
	if (list.length <= 1) return { ok: false, error: "至少需要保留一个账户" };
	const next = list.filter((a) => a.name !== accName);
	if (next.length === list.length) return { ok: false, error: "账户不存在: " + accName };
	if (!next.some((a) => a._default)) next[0]._default = true;
	writeAccounts(next);
	return { ok: true, accounts: publicAccounts() };
}

/** 将某账户设为默认。 */
function setDefaultAccount(payload) {
	const accName = String(payload?.name || "").trim();
	let list;
	try { list = readAccountsForWrite(); } catch (error) { return { ok: false, error: String(error?.message ?? error) }; }
	if (!list.some((a) => a.name === accName)) return { ok: false, error: "账户不存在" };
	for (const a of list) a._default = a.name === accName;
	writeAccounts(list);
	return { ok: true, accounts: publicAccounts() };
}

// ───────────────────────────── 路由（经已认证 /api 桥） ─────────────────────────────

function registerApiRoute(connection, endpoint, handler) {
	return connection.fetch.register({
		path: `${ROUTE_PREFIX}/${endpoint}`,
		methods: ["POST"],
		requestBody: "buffered",
		async fetch(request) {
			let envelope;
			try {
				envelope = await request.json();
			} catch {
				return Response.json({
					type: "server-response",
					rpcId: null,
					result: { ok: false, error: { code: "invalid", message: "invalid JSON", details: {} } },
				});
			}
			const rpcId = envelope?.rpcId ?? null;
			// 契约：connection 桥只接受 {ok:true,value} 或 {ok:false,error:{code,message,details}}。
			let result;
			try {
				const data = await handler(envelope?.payload ?? {}, request);
				if (data && data.ok === false) {
					result = { ok: false, error: { code: "failed", message: String(data.error ?? "失败"), details: { ...data } } };
				} else {
					result = { ok: true, value: data };
				}
			} catch (error) {
				result = { ok: false, error: { code: "internal", message: String(error?.message ?? error).slice(0, 600), details: {} } };
			}
			return Response.json({ type: "server-response", rpcId, result });
		},
	});
}

function apply(ctx) {
	const connection = ctx.get("connection");

	ctx.effect(() => {
		if (!connection || typeof connection.fetch?.register !== "function") {
			ctx.logger?.warn?.("dsh-mail: connection.fetch 不可用，跳过 /api 路由注册");
			return () => {};
		}
		const routes = {
			status: async () => ({
				ok: true,
				hasAccount: hasAccount(),
				himalaya: basename(resolveHimalaya()),
				accounts: publicAccounts(),
				whitelist: readWhitelist(),
			}),
			accounts: async () => ({ ok: true, accounts: publicAccounts() }),
			folders: async (p) => listFolders({ account: p.account }),
			list: async (p) => listEnvelopes({ folder: p.folder, page: p.page, pageSize: p.pageSize, query: p.query, unreadOnly: p.unreadOnly, account: p.account }),
			read: async (p) => readMessage({ folder: p.folder, id: p.id, account: p.account }),
			attachment: async (p) => downloadAttachment({ folder: p.folder, id: p.id, index: p.index, account: p.account }),
			send: async (p) => sendMessage(p),
			draft: async (p) => saveDraft(p),
			flag: async (p) => setFlags(p),
			move: async (p) => moveMessage(p),
			delete: async (p) => deleteMessage(p),
			test: async (p) => testConnection({ account: p.account, originalName: p.originalName }),
			account: async (p) => upsertAccount(p),
			"account-remove": async (p) => removeAccount(p),
			"account-default": async (p) => setDefaultAccount(p),
			whitelist: async () => ({ ok: true, whitelist: readWhitelist() }),
			"whitelist-add": async (p) => addWhitelistEntry(p),
			"whitelist-remove": async (p) => removeWhitelistEntry(p),
			"whitelist-always": async (p) => setWhitelistAlways(p),
		};
		const disposers = Object.entries(routes).map(([endpoint, handler]) => registerApiRoute(connection, endpoint, handler));
		return () => disposers.forEach((d) => { try { d(); } catch { /* ignore */ } });
	}, "dsh-mail: routes");
}

const Config = undefined;

export { apply, inject, name, Config };
