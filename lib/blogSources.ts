export interface BlogSource {
  label: string
  note?: string
  url?: string
}

export interface BlogSectionSources {
  heading: string
  /** Text from the paragraph the sources back up. Defaults to the section's first paragraph. */
  anchor?: string
  sources: BlogSource[]
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function renderContainer(sources: BlogSource[]): string {
  const items = sources
    .map((source) => {
      const label = escapeHtml(source.label)
      const title = source.url
        ? `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : label
      return source.note ? `${title}, ${escapeHtml(source.note)}` : title
    })
    .join("; ")

  return `<p class="blog-source"><em>${sources.length > 1 ? "Sources" : "Source"}: ${items}</em></p>`
}

export function injectSectionSources(html: string, groups?: BlogSectionSources[]): string {
  if (!groups?.length) return html

  let output = html

  for (const group of groups) {
    if (!group.sources.length) continue

    const headingPattern = new RegExp(
      `<h2[^>]*>\\s*${escapeRegExp(group.heading)}\\s*</h2>`,
      "i",
    )
    const headingMatch = output.match(headingPattern)
    if (!headingMatch || headingMatch.index === undefined) continue

    // Place the box directly under the section's first paragraph (the claim the
    // source supports). Fall back to the end of the section if it has none.
    const afterHeading = headingMatch.index + headingMatch[0].length
    const nextHeadingOffset = output.slice(afterHeading).search(/<h2\b/i)
    const sectionEnd = nextHeadingOffset === -1 ? output.length : afterHeading + nextHeadingOffset
    const section = output.slice(afterHeading, sectionEnd)
    const anchorAt = group.anchor ? section.indexOf(group.anchor) : 0
    const paragraphEnd = anchorAt === -1 ? -1 : section.slice(anchorAt).search(/<\/p>/i)
    const insertAt =
      paragraphEnd === -1 ? sectionEnd : afterHeading + anchorAt + paragraphEnd + "</p>".length

    output = `${output.slice(0, insertAt)}${renderContainer(group.sources)}${output.slice(insertAt)}`
  }

  return output
}
