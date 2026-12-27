import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadHost } from '../scripts/host-api-loader.mjs';

const host = await loadHost();

function account(overrides = {}) {
	return {
		name: 'probe', email: 'sender@example.test', displayName: '发件人', _default: true, signature: '',
		imap: { host: 'imap.example.test', port: 993, encryption: 'ssl', mechanism: 'login', login: 'sender@example.test', password: 'imap-test-password', idAuto: true },
		smtp: { host: 'smtp.example.test', port: 465, encryption: 'ssl', login: 'sender@example.test', password: 'smtp-test-password' },
		...overrides,
	};
}

test('package manifest, exports and locale follow the DSH bundle conventions', () => {
	const root = new URL('../', import.meta.url);
	const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
	assert.equal(pkg.name, '@ander_kim/dsh-mail');
	assert.equal(pkg.license, 'SEE LICENSE IN LICENSE');
	assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
	assert.equal(pkg.dsh?.client?.platform, 'web');
	assert.equal(pkg.exports?.['./icon'], './icon.svg');
	assert.equal(pkg.exports?.['./locale/*.json'], './locale/*.json');
	assert.ok(pkg.files.includes('LICENSE'));
	assert.match(pkg.engines?.dsh || '', /^>=?0\.3\.0-rc\.5/);
	const licenseText = readFileSync(new URL('LICENSE', root), 'utf8');
	assert.match(licenseText, /^MIT \+ NO CLAUDE License \(MITNC-1\.0\)/);
	assert.match(licenseText, /SPDX-License-Identifier: LicenseRef-MITNC-1\.0/);
	assert.match(licenseText, /Copyright \(c\) 2026 ander_kim/);
	assert.match(licenseText, /Anthropic, PBC/);
	assert.match(licenseText, /Claude Code/);
	assert.match(licenseText, /NO CLAUDE EXCLUSION/);
	const en = JSON.parse(readFileSync(new URL('locale/en.json', root), 'utf8'));
	const zh = JSON.parse(readFileSync(new URL('locale/zh.json', root), 'utf8'));
	assert.equal(en.meta.title, 'Mail');
	assert.ok(en.meta.description && zh.meta.title && zh.meta.description);
	assert.match(readFileSync(new URL('lib/client.js', root), 'utf8'), /id: "@ander_kim\/dsh-mail"/);
	assert.match(readFileSync(new URL('cordis.patch.yml', root), 'utf8'), /name: '@ander_kim\/dsh-mail'/);
});

test('encryption modes generate valid himalaya v2 server URLs and round-trip', () => {
	const cases = [
		{ enc: 'ssl', imapPort: 993, smtpPort: 465, imapPrefix: 'imaps://imap.example.test:993', smtpPrefix: 'smtps://smtp.example.test:465', starttls: false },
		{ enc: 'starttls', imapPort: 143, smtpPort: 587, imapPrefix: 'imap://imap.example.test:143', smtpPrefix: 'smtp://smtp.example.test:587', starttls: true },
		{ enc: 'none', imapPort: 1143, smtpPort: 1025, imapPrefix: 'imap://imap.example.test:1143', smtpPrefix: 'smtp://smtp.example.test:1025', starttls: false },
	];
	for (const c of cases) {
		const acc = account({
			imap: { ...account().imap, port: c.imapPort, encryption: c.enc },
			smtp: { ...account().smtp, port: c.smtpPort, encryption: c.enc },
		});
		const toml = host.buildConfigToml([acc]);
		assert.ok(toml.includes(`server = "${c.imapPrefix}"`), `${c.enc}: ${toml}`);
		assert.ok(toml.includes(`server = "${c.smtpPrefix}"`), `${c.enc}: ${toml}`);
		assert.equal((toml.match(/^starttls = true$/gm) || []).length, c.starttls ? 2 : 0);
		assert.ok(!toml.includes('tls = {}'));
		const [parsed] = host.parseConfigToml(toml);
		assert.equal(parsed.imap.encryption, c.enc);
		assert.equal(parsed.smtp.encryption, c.enc);
		assert.equal(parsed.imap.host, 'imap.example.test');
		assert.equal(parsed.imap.port, c.imapPort);
		assert.equal(parsed.smtp.host, 'smtp.example.test');
		assert.equal(parsed.smtp.port, c.smtpPort);
		assert.equal(parsed.imap.login, 'sender@example.test');
		assert.equal(parsed.smtp.login, 'sender@example.test');
		assert.equal(parsed.imap.password, 'imap-test-password');
		assert.equal(parsed.smtp.password, 'smtp-test-password');
	}
});

test('legacy generated config with bare SSL server and tls table still parses', () => {
	const legacy = [
		'[accounts.legacy]', 'default = true', 'email = "legacy@example.test"', '',
		'[accounts.legacy.smtp]', 'server = "smtp.example.test:465"', 'tls = {}', '',
		'[accounts.legacy.smtp.sasl.plain]', 'username = "legacy@example.test"', 'password.raw = "test"', '',
	].join('\n');
	const [parsed] = host.parseConfigToml(legacy);
	assert.equal(parsed.smtp.encryption, 'ssl');
	assert.equal(parsed.smtp.host, 'smtp.example.test');
	assert.equal(parsed.smtp.port, 465);
});

test('buildMime keeps Bcc in the raw draft for delivery envelope handling and normalizes headers', () => {
	const raw = host.buildMime({ from: 'sender@example.test', displayName: '发件人', to: 'Alice <alice@example.test>', cc: 'carol@example.test', bcc: 'secret@example.test', subject: '测试主题', body: '你好', attachments: [] });
	assert.match(raw, /^From: .+<sender@example\.test>\r$/m);
	assert.match(raw, /^To: Alice <alice@example\.test>\r$/m);
	assert.match(raw, /^Bcc: secret@example\.test\r$/m);
	assert.match(raw, /^Content-Type: text\/plain; charset="UTF-8"\r$/m);
	assert.ok(raw.endsWith('\r\n'));
});

test('sanitizeAttachments accepts data URLs and rejects invalid base64', () => {
	const good = host.sanitizeAttachments([{ filename: 'note.txt', contentType: 'text/plain', contentBase64: 'data:text/plain;base64,aGVsbG8=' }]);
	assert.equal(good.ok, true);
	assert.equal(good.attachments[0].contentBase64, 'aGVsbG8=');
	const bad = host.sanitizeAttachments([{ filename: 'bad.bin', contentBase64: 'not*base64!' }]);
	assert.equal(bad.ok, false);
});

test('account writes refuse malformed config and symlink targets without overwriting', async () => {
	const tmp = mkdtempSync(join(tmpdir(), 'dsh-mail-test-'));
	const previousHome = process.env.DSH_HOME;
	try {
		process.env.DSH_HOME = tmp;
		const dir = join(tmp, 'mail');
		mkdirSync(dir, { recursive: true, mode: 0o700 });
		const cfg = join(dir, 'config.toml');
		writeFileSync(cfg, '[[malformed', { mode: 0o600 });
		const accountInput = { name: 'new', email: 'new@example.test', imap: { host: 'imap.example.test' }, smtp: { host: 'smtp.example.test' } };
		const malformed = await host.upsertAccount({ isNew: true, account: accountInput });
		assert.equal(malformed.ok, false);
		assert.equal(readFileSync(cfg, 'utf8'), '[[malformed');
		const victim = join(tmp, 'victim.txt');
		writeFileSync(victim, 'do-not-touch');
		rmSync(cfg);
		symlinkSync(victim, cfg);
		const linked = await host.upsertAccount({ isNew: true, account: accountInput });
		assert.equal(linked.ok, false);
		assert.equal(readFileSync(victim, 'utf8'), 'do-not-touch');
		assert.ok(readFileSync(cfg, 'utf8').length > 0, 'symlink should still point at victim');
	} finally {
		if (previousHome === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = previousHome;
		rmSync(tmp, { recursive: true, force: true });
	}
});

const version = spawnSync('himalaya', ['--version'], { encoding: 'utf8', timeout: 5000 });
const versionMatch = `${version.stdout || ''}${version.stderr || ''}`.match(/himalaya\s+v?(\d+)\.(\d+)\.(\d+)/i);
const safeHimalaya = !version.error && version.status === 0 && versionMatch && (Number(versionMatch[1]) > 2 || (Number(versionMatch[1]) === 2 && (Number(versionMatch[2]) > 2 || (Number(versionMatch[2]) === 2 && Number(versionMatch[3]) >= 1))));

test('sendMessage uses SMTP, delivers Bcc recipients, and strips Bcc from transmitted DATA', { skip: safeHimalaya ? false : 'himalaya >= 2.2.1 not available' }, async () => {
	const seen = { rcpts: [], data: '' };
	const server = net.createServer((socket) => {
		socket.setEncoding('utf8');
		let buf = '', inData = false;
		socket.write('220 localhost ESMTP test\r\n');
		socket.on('data', (chunk) => {
			buf += chunk;
			while (true) {
				if (inData) {
					const end = buf.indexOf('\r\n.\r\n');
					if (end < 0) break;
					seen.data += buf.slice(0, end);
					buf = buf.slice(end + 5); inData = false;
					socket.write('250 queued\r\n');
					continue;
				}
				const nl = buf.indexOf('\r\n');
				if (nl < 0) break;
				const line = buf.slice(0, nl); buf = buf.slice(nl + 2);
				if (/^EHLO/i.test(line)) socket.write('250-localhost\r\n250 AUTH PLAIN\r\n');
				else if (/^AUTH\b/i.test(line)) socket.write('235 2.7.0 authenticated\r\n');
				else if (/^MAIL FROM:/i.test(line)) socket.write('250 2.1.0 ok\r\n');
				else if (/^RCPT TO:/i.test(line)) { seen.rcpts.push(line); socket.write('250 2.1.5 ok\r\n'); }
				else if (/^DATA/i.test(line)) { inData = true; socket.write('354 end with dot\r\n'); }
				else if (/^QUIT/i.test(line)) { socket.write('221 bye\r\n'); socket.end(); }
				else socket.write('250 ok\r\n');
			}
		});
	});
	await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
	const tmp = mkdtempSync(join(tmpdir(), 'dsh-mail-send-'));
	const previousHome = process.env.DSH_HOME;
	try {
		process.env.DSH_HOME = tmp;
		const port = server.address().port;
		const dir = join(tmp, 'mail');
		mkdirSync(dir, { recursive: true, mode: 0o700 });
		const acc = account({
			imap: { ...account().imap, host: '127.0.0.1', port: 1, encryption: 'none' },
			smtp: { ...account().smtp, host: '127.0.0.1', port, encryption: 'none' },
		});
		writeFileSync(join(dir, 'config.toml'), host.buildConfigToml([acc]), { mode: 0o600 });
		const result = await host.sendMessage({ account: 'probe', to: 'alice@example.test', cc: 'carol@example.test', bcc: 'secret@example.test', subject: 'Bcc regression probe', body: 'hello' });
		assert.deepEqual(result, { ok: true });
		assert.deepEqual(seen.rcpts, ['RCPT TO:<alice@example.test>', 'RCPT TO:<carol@example.test>', 'RCPT TO:<secret@example.test>']);
		const headerEnd = seen.data.indexOf('\r\n\r\n');
		assert.ok(headerEnd > 0, 'SMTP DATA should contain a header block');
		const headers = seen.data.slice(0, headerEnd);
		assert.match(headers, /^To: alice@example\.test\r$/m);
		assert.match(headers, /^Cc: carol@example\.test\r$/m);
		assert.doesNotMatch(headers, /^Bcc:/im);
		assert.doesNotMatch(seen.data, /secret@example\.test/i);
		assert.equal(seen.data.split('\r\n\r\n')[1].trim(), 'hello');
	} finally {
		if (previousHome === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = previousHome;
		await new Promise((resolve) => server.close(resolve));
		rmSync(tmp, { recursive: true, force: true });
	}
});
