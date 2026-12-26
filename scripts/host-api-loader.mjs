/** Load the host module and expose internal pure helpers for tests without changing its public exports. */
import { readFile } from 'node:fs/promises';

export async function loadHost() {
	const source = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
	const names = ['buildConfigToml', 'parseConfigToml', 'buildMime', 'sanitizeAttachments', 'sendMessage', 'upsertAccount'];
	const dataUrl = 'data:text/javascript;base64,' + Buffer.from(source + `\nexport { ${names.join(', ')} };`).toString('base64');
	return import(dataUrl);
}
