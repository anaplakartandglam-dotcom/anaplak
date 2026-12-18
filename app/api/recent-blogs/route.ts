import { blogData } from "@/data/blogData"
import { sortBlogs } from "@/lib/blogSort"
import type { NavBlog } from "@/data/navigation"

// Built once at build time: the navbar fetches this small list instead of
// bundling every blog post into the header on every page.
export const dynamic = "force-static"

export function GET() {
  const recent: NavBlog[] = sortBlogs(blogData, "newest")
    .slice(0, 3)
    .map((blog) => ({
      title: blog.title,
      href: `/blogs/${blog.id}`,
      image: blog.image,
      category: blog.category,
      date: new Date(blog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      readTime: blog.readTime,
    }))
  return Response.json(recent)
}
