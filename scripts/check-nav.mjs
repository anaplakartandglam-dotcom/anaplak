// Fails if a navbar dropdown link in data/navigation.ts has no matching page in app/,
// or if a hash link (e.g. /menu#hair-colour) has no matching id on that page.
import { readFileSync, existsSync } from "node:fs"
import { join } from "node:path"

const src = readFileSync("data/navigation.ts", "utf8")
const hrefs = [...src.matchAll(/href: "(\/[^"]*)"/g)].map((m) => m[1])
const problems = []

for (const href of hrefs) {
  const [path, hash] = href.split("#")
  const page = join("app", path, "page.tsx")
  if (!existsSync(page)) {
    problems.push(`${href}: no page`)
    continue
  }
  if (hash && !readFileSync(page, "utf8").includes(`id="${hash}"`)) problems.push(`${href}: no id="${hash}" on the page`)
}

const images = [...src.matchAll(/"(\/images\/[^"]+)"/g)].map((m) => m[1])
for (const img of images) if (!existsSync(join("public", img))) problems.push(`${img}: image missing`)

if (problems.length) {
  console.error(`Navbar check failed:\n  ${problems.join("\n  ")}`)
  process.exit(1)
}
console.log(`Navbar check passed: ${hrefs.length} dropdown links and ${images.length} images all exist.`)
