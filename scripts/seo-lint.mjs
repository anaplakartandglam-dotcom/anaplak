/**
 * Crawl-based SEO lint.
 *
 * Start the built site first, then run:
 *   npm run build
 *   npm start
 *   npm run check:titles
 *
 * Set SEO_BASE_URL to lint a preview instead of localhost.
 */
const baseUrl = (process.env.SEO_BASE_URL || process.env.npm_config_base || "http://localhost:3000").replace(/\/$/, "")

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x2F;/g, "/")
    .replace(/&nbsp;/g, " ")
}

function stripTags(value) {
  return decodeEntities(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim()
}

async function getSitemapPaths() {
  const response = await fetch(`${baseUrl}/sitemap.xml`)
  if (!response.ok) throw new Error(`sitemap returned ${response.status}`)
  const xml = await response.text()
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => decodeEntities(match[1]))
  return urls.map((url) => {
    try {
      const parsed = new URL(url)
      return parsed.pathname || "/"
    } catch {
      return url
    }
  })
}

function analyzeHtml(html) {
  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").trim()
  const description = decodeEntities(
    (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"]*)["']/i) || [])[1] || ""
  ).trim()

  const headings = [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: stripTags(match[2]).slice(0, 80),
  }))

  const h1Count = headings.filter((heading) => heading.level === 1).length
  const skipped = []
  let previous = 0
  for (const heading of headings) {
    if (previous > 0 && heading.level > previous + 1) {
      skipped.push(`h${previous} -> h${heading.level} (${heading.text || "untitled"})`)
    }
    previous = heading.level
  }

  return { title, description, h1Count, skipped }
}

async function main() {
  let paths
  try {
    paths = await getSitemapPaths()
  } catch (error) {
    console.error(`Could not read ${baseUrl}/sitemap.xml: ${error.message}`)
    console.error("Build and start the site first, or set SEO_BASE_URL.")
    process.exit(1)
  }

  const issues = []
  const results = []

  for (const path of [...new Set(paths)]) {
    let response
    try {
      response = await fetch(`${baseUrl}${path}`)
    } catch (error) {
      issues.push({ path, type: "fetch", detail: error.message })
      continue
    }

    if (!response.ok) {
      issues.push({ path, type: "status", detail: String(response.status) })
      continue
    }

    const { title, description, h1Count, skipped } = analyzeHtml(await response.text())
    results.push({ path, title: title.length, description: description.length, h1Count })

    if (title.length === 0) issues.push({ path, type: "title", detail: "missing" })
    else if (title.length > 60) issues.push({ path, type: "title", detail: `${title.length} chars: ${title}` })

    if (!description) issues.push({ path, type: "description", detail: "missing" })
    else if (description.length > 160) issues.push({ path, type: "description", detail: `${description.length} chars` })
    else if (description.length < 70) issues.push({ path, type: "description", detail: `${description.length} chars (short)` })

    if (h1Count === 0) issues.push({ path, type: "h1", detail: "no H1" })
    else if (h1Count > 1) issues.push({ path, type: "h1", detail: `${h1Count} H1s` })

    for (const skip of skipped) issues.push({ path, type: "heading", detail: skip })
  }

  for (const issue of issues) {
    console.log(`${issue.type.toUpperCase().padEnd(11)} ${issue.path} — ${issue.detail}`)
  }

  console.log(`\nChecked ${results.length} pages. ${issues.length} issue(s).`)
  process.exit(issues.length === 0 ? 0 : 1)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
