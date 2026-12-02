// Turns the single-chunk build in dist-artifact/ into one self-contained page
// for a Claude artifact: CSS and JS inlined, and no <html>/<head>/<body> tags,
// because the artifact viewer wraps the page in its own skeleton.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist-artifact'
const html = readFileSync(join(dist, 'index.html'), 'utf8')

const cssFiles = [...html.matchAll(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g)].map((m) => m[1])
const jsFiles = [...html.matchAll(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/g)].map((m) => m[1])
if (jsFiles.length !== 1) throw new Error(`Expected one JS bundle, found ${jsFiles.length}`)

const read = (f) => readFileSync(join(dist, f), 'utf8')
// Keep the inlined code from closing its own <script>/<style> tag early
const css = cssFiles.map(read).join('\n').replace(/<\/style/gi, '<\\/style')
const js = read(jsFiles[0]).replace(/<\/script/gi, '<\\/script')

const page = `<title>Cube Explorer</title>
<meta name="description" content="Explore a 3D cube: click a face or pick it from the list to read about it.">
<style>
${css}
</style>
<div id="root"></div>
<script type="module">
${js}
</script>
`

mkdirSync('artifact', { recursive: true })
writeFileSync('artifact/index.html', page)
console.log(`artifact/index.html written (${(page.length / 1024).toFixed(0)} KB)`)
