"use client"

import { useState, useMemo, useEffect, useRef } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import BlogSearch from "@/components/blog/BlogSearch"
import BlogList from "@/components/blog/BlogList"
import BlogPagination from "@/components/blog/BlogPagination"
import { blogData, getAllCategories, searchBlogs, getBlogsByCategory, BLOGS_PER_PAGE } from "@/data/blogData"
import { BlogSort, sortBlogs } from "@/lib/blogSort"

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<BlogSort>("newest")
  const [currentPage, setCurrentPage] = useState(1)
  const listTopRef = useRef<HTMLDivElement>(null)

  const categories = useMemo(() => getAllCategories(), [])

  const filteredBlogs = useMemo(() => {
    let blogs = blogData

    if (activeCategory) {
      blogs = getBlogsByCategory(activeCategory)
    }

    if (searchQuery) {
      blogs = searchBlogs(searchQuery)
    }

    return sortBlogs(blogs, sortBy)
  }, [searchQuery, activeCategory, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE))

  const displayedBlogs = useMemo(() => {
    const start = (currentPage - 1) * BLOGS_PER_PAGE
    return filteredBlogs.slice(start, start + BLOGS_PER_PAGE)
  }, [filteredBlogs, currentPage])

  // Keep the page number in the URL (?page=2) so a refresh or a shared link opens the same page.
  useEffect(() => {
    const page = Number(new URLSearchParams(window.location.search).get("page"))
    if (Number.isInteger(page) && page > 1) setCurrentPage(page)
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    if (currentPage > 1) url.searchParams.set("page", String(currentPage))
    else url.searchParams.delete("page")
    window.history.replaceState(window.history.state, "", url)
  }, [currentPage])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleCategoryFilter = (category: string | null) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handleSortChange = (sort: BlogSort) => {
    setSortBy(sort)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <main className="min-h-screen bg-black mt-10 md:mt-25">
      <Header />

      <PageHeader
        label="Our Blogs"
        title="Beauty"
        titleAccent="Insights"
        description="Practical guides on hair treatments, hair colour, skincare and bridal makeup from our salon in Maduravoyal. Each post covers what to expect, what it costs and how to care for the result."
      />

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <BlogSearch
            onSearch={handleSearch}
            onCategoryFilter={handleCategoryFilter}
            categories={categories}
            activeCategory={activeCategory}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />

          <div ref={listTopRef} className="scroll-mt-28" />

          <BlogList
            blogs={displayedBlogs}
            priorityFirst={currentPage === 1}
            loading={false}
            skeletonCount={BLOGS_PER_PAGE}
          />

          <BlogPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredBlogs.length}
            pageSize={BLOGS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      <Footer />
    </main>
  )
}
