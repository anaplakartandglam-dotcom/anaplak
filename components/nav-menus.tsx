"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Clock, Droplets, GraduationCap, Hand, Scissors, Sparkles } from "lucide-react"
import { ACADEMY_COURSES, MENU_SECTIONS, SERVICE_GROUPS, type NavBlog, type NavGroup } from "@/data/navigation"
import { businessInfo, whatsappDeepLink } from "@/data/businessInfo"
import TrackLink from "@/components/track-link"

export type MenuKey = "services" | "academy" | "menu" | "blogs"

const GROUP_ICONS: Record<NavGroup["icon"], typeof Sparkles> = {
  makeup: Sparkles,
  scissors: Scissors,
  drop: Droplets,
  hand: Hand,
}

/** Loads the three newest posts once, after the page is idle. */
export function useRecentBlogs() {
  const [blogs, setBlogs] = useState<NavBlog[] | null>(null)
  useEffect(() => {
    let cancelled = false
    const load = () =>
      fetch("/api/recent-blogs")
        .then((res) => (res.ok ? res.json() : []))
        .then((data: NavBlog[]) => !cancelled && setBlogs(data))
        .catch(() => !cancelled && setBlogs([]))
    const idle = typeof window !== "undefined" && "requestIdleCallback" in window
    const handle = idle ? window.requestIdleCallback(load, { timeout: 2500 }) : window.setTimeout(load, 1200)
    return () => {
      cancelled = true
      if (idle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
    }
  }, [])
  return blogs
}

function isActive(pathname: string, href: string) {
  return pathname === href
}

const panelLink =
  "group/link flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[14px] text-white/80 transition-colors hover:bg-white/[0.06] hover:text-[#F8C8DC] focus-visible:bg-white/[0.06] focus-visible:text-[#F8C8DC] focus-visible:outline-none"

const footerLink =
  "inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#F8C8DC] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"

/* ------------------------------------------------------------------ */
/* Desktop panels                                                      */
/* ------------------------------------------------------------------ */

export function ServicesPanel({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-2 p-5 xl:gap-4 xl:p-6">
        {SERVICE_GROUPS.map((group) => {
          const Icon = GROUP_ICONS[group.icon]
          return (
            <div key={group.title} className="min-w-0">
              <div className="mb-2 flex items-center gap-2.5 px-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#53675C]/30 text-[#F8C8DC]">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold uppercase tracking-[1.5px] text-white">{group.title}</p>
                  <p className="truncate text-[12px] text-white/50">{group.description}</p>
                </div>
              </div>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                      className={`${panelLink} ${isActive(pathname, link.href) ? "text-[#F8C8DC]" : ""}`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-6 py-4">
        <p className="text-[13px] text-white/70">
          Not sure what to book? <span className="text-white">Message us and we&apos;ll help you choose.</span>
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/services" onClick={onNavigate} className={footerLink}>
            All services <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/menu" onClick={onNavigate} className={footerLink}>
            Price menu <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <TrackLink
            kind="whatsapp_click"
            href={whatsappDeepLink("Hi, I'd like help choosing a service at Anaplak.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#53675C] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#F8C8DC] hover:text-black"
          >
            Ask on WhatsApp
          </TrackLink>
        </div>
      </div>
    </div>
  )
}

export function AcademyPanel({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div>
      <ul className="grid grid-cols-3 gap-3 p-5">
        {ACADEMY_COURSES.map((course) => (
          <li key={course.href}>
            <Link
              href={course.href}
              onClick={onNavigate}
              aria-current={isActive(pathname, course.href) ? "page" : undefined}
              className="group/card flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#F8C8DC]/50 hover:bg-white/[0.06] focus-visible:border-[#F8C8DC] focus-visible:outline-none"
            >
              <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#53675C]/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#d9e6de]">
                <Clock size={12} aria-hidden="true" /> {course.duration}
              </span>
              <span className="text-[15px] font-semibold leading-snug text-white group-hover/card:text-[#F8C8DC]">{course.label}</span>
              <span className="mt-1.5 text-[13px] leading-relaxed text-white/60">{course.hint}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-[#F8C8DC]">
                View course <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover/card:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-6 py-4">
        <p className="flex items-center gap-2 text-[13px] text-white/70">
          <GraduationCap size={16} aria-hidden="true" className="text-[#F8C8DC]" /> Hands-on courses at our Maduravoyal salon
        </p>
        <Link href="/academy" onClick={onNavigate} className={footerLink}>
          Explore the Academy <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function BlogSkeleton() {
  return (
    <li className="animate-pulse" aria-hidden="true">
      <div className="aspect-[16/10] rounded-lg bg-white/10" />
      <div className="mt-3 h-3 w-1/3 rounded bg-white/10" />
      <div className="mt-2 h-4 w-full rounded bg-white/10" />
      <div className="mt-1.5 h-4 w-2/3 rounded bg-white/10" />
    </li>
  )
}

export function BlogsPanel({ blogs, onNavigate }: { blogs: NavBlog[] | null; onNavigate: () => void }) {
  return (
    <div>
      <ul className="grid grid-cols-3 gap-4 p-5">
        {blogs === null && [0, 1, 2].map((i) => <BlogSkeleton key={i} />)}
        {blogs?.map((blog) => (
          <li key={blog.href}>
            <Link
              href={blog.href}
              onClick={onNavigate}
              className="group/blog block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8C8DC]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white/5">
                <Image
                  src={blog.image}
                  alt=""
                  fill
                  sizes="260px"
                  className="object-cover transition-transform duration-500 group-hover/blog:scale-105"
                />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#9fd8b2]">{blog.category}</p>
              <p className="mt-1 line-clamp-2 text-[14px] font-semibold leading-snug text-white group-hover/blog:text-[#F8C8DC]">
                {blog.title}
              </p>
              <p className="mt-1.5 text-[12px] text-white/50">
                {blog.date} · {blog.readTime}
              </p>
            </Link>
          </li>
        ))}
        {blogs?.length === 0 && (
          <li className="col-span-3 py-6 text-center text-sm text-white/60">Recent posts could not load. Browse them all on the blog.</li>
        )}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-6 py-4">
        <p className="text-[13px] text-white/70">Bridal, hair and skin advice from our salon</p>
        <Link href="/blogs" onClick={onNavigate} className={footerLink}>
          Browse all articles <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile accordion content                                            */
/* ------------------------------------------------------------------ */

const mobileLink =
  "flex min-h-11 items-center rounded-lg px-3 text-[15px] text-white/80 transition-colors hover:bg-white/[0.06] hover:text-[#F8C8DC]"

export function MobileServices({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {SERVICE_GROUPS.map((group) => {
        const Icon = GROUP_ICONS[group.icon]
        return (
          <div key={group.title}>
            <p className="mb-1 flex items-center gap-2 px-3 text-[12px] font-bold uppercase tracking-[2px] text-[#F8C8DC]">
              <Icon size={14} aria-hidden="true" /> {group.title}
            </p>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={isActive(pathname, link.href) ? "page" : undefined}
                    className={`${mobileLink} ${isActive(pathname, link.href) ? "text-[#F8C8DC]" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <div className="flex flex-wrap gap-x-6 gap-y-1 px-3 sm:col-span-2">
        <Link href="/services" onClick={onNavigate} className={`${footerLink} min-h-11`}>
          All services <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href="/menu" onClick={onNavigate} className={`${footerLink} min-h-11`}>
          Price menu <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export function MobileAcademy({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div>
      <ul className="space-y-2">
        {ACADEMY_COURSES.map((course) => (
          <li key={course.href}>
            <Link
              href={course.href}
              onClick={onNavigate}
              aria-current={isActive(pathname, course.href) ? "page" : undefined}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-[#F8C8DC]/50"
            >
              <span className="text-[15px] font-medium text-white">{course.label}</span>
              <span className="shrink-0 rounded-full bg-[#53675C]/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#d9e6de]">
                {course.duration}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/academy" onClick={onNavigate} className={`${footerLink} mt-2 min-h-11 px-3`}>
        Explore the Academy <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

export function MobileBlogs({ blogs, onNavigate }: { blogs: NavBlog[] | null; onNavigate: () => void }) {
  return (
    <div>
      <ul className="space-y-3">
        {blogs === null &&
          [0, 1, 2].map((i) => (
            <li key={i} className="flex animate-pulse gap-3" aria-hidden="true">
              <div className="h-16 w-20 shrink-0 rounded-lg bg-white/10" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-3 w-full rounded bg-white/10" />
                <div className="h-3 w-2/3 rounded bg-white/10" />
              </div>
            </li>
          ))}
        {blogs?.map((blog) => (
          <li key={blog.href}>
            <Link href={blog.href} onClick={onNavigate} className="group flex gap-3 rounded-lg p-1 hover:bg-white/[0.04]">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-white/5">
                <Image src={blog.image} alt="" fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-white group-hover:text-[#F8C8DC]">{blog.title}</p>
                <p className="mt-1 text-[12px] text-white/50">
                  {blog.date} · {blog.readTime}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/blogs" onClick={onNavigate} className={`${footerLink} mt-2 min-h-11 px-3`}>
        Browse all articles <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Price menu: one component that lays itself out for the desktop     */
/* panel or the mobile drawer.                                         */
/* ------------------------------------------------------------------ */

type Variant = "desktop" | "mobile"
type PanelProps = { pathname: string; onNavigate: () => void; variant: Variant }

function PanelFooter({ variant, children }: { variant: Variant; children: React.ReactNode }) {
  return variant === "desktop" ? (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-5 py-3.5">{children}</div>
  ) : (
    <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 px-3">{children}</div>
  )
}

export function MenuMenu({ onNavigate, variant }: PanelProps) {
  const desktop = variant === "desktop"
  return (
    <div>
      {desktop && <p className="px-5 pt-4 text-[12px] font-bold uppercase tracking-[2px] text-[#F8C8DC]">Jump to prices</p>}
      <ul className={desktop ? "grid grid-cols-3 gap-x-2 gap-y-0.5 p-3" : "grid grid-cols-2 gap-x-2"}>
        {MENU_SECTIONS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className={desktop ? panelLink : mobileLink}>
              <span>{link.label}</span>
              {desktop && (
                <ArrowRight size={14} aria-hidden="true" className="shrink-0 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" />
              )}
            </Link>
          </li>
        ))}
      </ul>
      <PanelFooter variant={variant}>
        <Link href="/menu" onClick={onNavigate} className={`${footerLink} min-h-11`}>
          See the full price menu <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <TrackLink
          kind="booking_click"
          href={businessInfo.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center rounded-full bg-[#53675C] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#F8C8DC] hover:text-black"
        >
          Book online
        </TrackLink>
      </PanelFooter>
    </div>
  )
}
