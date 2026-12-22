import fs from "node:fs"
import path from "node:path"
import { blogData } from "@/data/blogData"
import { isBlogReleased } from "@/data/blogSchedule"

// Built once at build time from data/llms.txt. Edit that file, not this route.
// Lines that link a scheduled blog are left out until the post is released.
export const dynamic = "force-static"

const BLOG_LINK = /\/blogs\/([a-z0-9-]+)\)/

export function GET() {
  const source = fs.readFileSync(path.join(process.cwd(), "data", "llms.txt"), "utf8")
  const body = source
    .split("\n")
    .filter((line) => {
      const match = BLOG_LINK.exec(line)
      return !match || isBlogReleased(match[1])
    })
    .join("\n")
    .replace("{{GUIDE_COUNT}}", String(blogData.length))
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
