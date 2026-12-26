import { readFile, writeFile, copyFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const esbuildBin = fileURLToPath(new URL("../node_modules/esbuild/bin/esbuild", import.meta.url));
try {
	execFileSync(esbuildBin, [
		fileURLToPath(new URL("../src/client.js", import.meta.url)),
		"--bundle", "--format=cjs", "--platform=browser", "--target=es2022",
		"--charset=utf8", "--jsx=automatic", "--loader:.js=jsx",
		"--external:react", "--external:react-dom", "--external:react-dom/client",
		"--outfile=lib/client.raw.cjs",
	], { cwd: root, stdio: "inherit" });
} catch (error) {
	console.error("esbuild 失败，请先在仓库根目录运行 npm ci：", error?.message ?? error);
	process.exit(1);
}
const raw = await readFile(new URL("../lib/client.raw.cjs", import.meta.url), "utf8");
await rm(new URL("../lib/client.raw.cjs", import.meta.url));
await writeFile(
	new URL("../lib/client.js", import.meta.url),
	`window.__ModuleLoader__.load({\n\tid: ${JSON.stringify(pkg.name)},\n\tfactory: (require) => {\n\t\tvar module = { exports: {} };\n\t\t(function (module, exports) {\n${raw}\t\t})(module, module.exports);\n\t\treturn module.exports;\n\t},\n});\n`,
);
await copyFile(new URL("../src/index.js", import.meta.url), new URL("../lib/index.js", import.meta.url));
console.log(`built ${pkg.name}: lib/client.js + lib/index.js`);
