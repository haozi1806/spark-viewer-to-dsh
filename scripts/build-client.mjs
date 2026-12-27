import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const result = await build({
  entryPoints: [resolve(root, 'src/client/index.tsx')],
  absWorkingDir: root,
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome100', 'safari15.4', 'firefox115'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  loader: { '.css': 'text' },
  external: ['react'],
  minify: false,
  legalComments: 'none',
  logLevel: 'info',
})

const code = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({
  id: 'spark-viewer-to-dsh',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
${code}
    return module.exports;
  },
});
`

await writeFile(resolve(root, 'client.js'), wrapped)
console.log(`client.js written (${(Buffer.byteLength(wrapped) / 1024).toFixed(1)} KiB)`)

// Keep the source visible beside the built artifact for easier review.
const source = await readFile(resolve(root, 'client.js'), 'utf8')
if (!source.includes("id: 'spark-viewer-to-dsh'")) {
  throw new Error('client.js is missing the module registration')
}
