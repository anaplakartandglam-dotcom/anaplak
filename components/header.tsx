"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  ChevronDown,
} from "lucide-react"
import { businessInfo } from "@/data/businessInfo"
import TrackLink from "@/components/track-link"
import { pushEvent } from "@/lib/gtm"
import {
  AcademyPanel,
  BlogsPanel,
  MenuMenu,
  MobileAcademy,
  MobileBlogs,
  MobileServices,
  ServicesPanel,
  useRecentBlogs,
  type MenuKey,
} from "@/components/nav-menus"

type NavItem = { label: string; href: string; menu?: MenuKey }

// Panel widths in px. Wide panels centre on the page; narrow ones open under their label.
const PANEL_WIDTH: Record<MenuKey, number> = {
  services: 1080,
  academy: 860,
  menu: 620,
  blogs: 860,
}
const MENU_KEYS: MenuKey[] = ["services", "academy", "menu", "blogs"]

export default function Header() {
  const [isSticky, setSticky] = useState(false)
  const [open, setOpen] = useState(false)
  // Desktop dropdown that is open, and the mobile accordion section that is expanded.
  const [menu, setMenu] = useState<MenuKey | null>(null)
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null)
  const pathname = usePathname() ?? "/"
  const recentBlogs = useRecentBlogs()
  const headerRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | null>(null)
  // When hover opened a menu just before a click on its toggle, the click must not close it again.
  const hoverOpenedAt = useRef(0)
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({})
  const itemRefs = useRef<Partial<Record<MenuKey, HTMLDivElement | null>>>({})
  const [panelLeft, setPanelLeft] = useState<Partial<Record<MenuKey, number>>>({})

  const navItems: NavItem[] = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", menu: "services" },
    { label: "Academy", href: "/academy", menu: "academy" },
    { label: "Menu", href: "/menu", menu: "menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blogs", href: "/blogs", menu: "blogs" },
    { label: "Contact", href: "/contact" },
  ]

  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = null
  }, [])
  const openMenu = useCallback((key: MenuKey) => {
    cancelClose()
    // Place the panel under its label, kept 16px inside the viewport.
    const item = itemRefs.current[key]
    if (item) {
      const vw = window.innerWidth
      const width = Math.min(PANEL_WIDTH[key], vw - 32)
      const rect = item.getBoundingClientRect()
      const centred = width >= 800 ? (vw - width) / 2 : rect.left + rect.width / 2 - width / 2
      setPanelLeft((prev) => ({ ...prev, [key]: Math.max(16, Math.min(centred, vw - width - 16)) }))
    }
    setMenu(key)
  }, [cancelClose])
  // A short delay lets the pointer cross the gap between the label and the panel.
  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setMenu(null), 160)
  }, [cancelClose])
  const closeAll = useCallback(() => {
    cancelClose()
    setMenu(null)
    setOpen(false)
  }, [cancelClose])

  // Close everything when the route changes (including back/forward).
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenu(null)
    setOpen(false)
  }

  // Escape closes the dropdown and returns focus to its toggle; clicks outside close it.
  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerRefs.current[menu]?.focus()
        setMenu(null)
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [menu])

  // Escape also closes the mobile drawer.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  // The panels sit at the end of the header, so keyboard focus is routed by hand:
  // Tab from an open toggle enters its panel, and leaving the panel returns to the nav.
  const focusables = (root: Element | null | undefined) =>
    root ? Array.from(root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")) : []
  const onTriggerKeyDown = (key: MenuKey) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Tab" && !e.shiftKey && menu === key) {
      const first = focusables(document.getElementById(`nav-panel-${key}`))[0]
      if (first) {
        e.preventDefault()
        first.focus()
      }
    }
  }
  const onPanelKeyDown = (key: MenuKey) => (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return
    const items = focusables(e.currentTarget)
    const trigger = triggerRefs.current[key]
    if (e.shiftKey && document.activeElement === items[0]) {
      e.preventDefault()
      trigger?.focus()
    } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
      const navItems = focusables(headerRef.current?.querySelector("nav[aria-label=Main]"))
      const next = trigger ? navItems[navItems.indexOf(trigger) + 1] : undefined
      e.preventDefault()
      setMenu(null)
      next?.focus()
    }
  }

  const isSectionActive = (item: NavItem) =>
    pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`))

  const PRIMARY = "#53675C"
  const TOPBAR_HEIGHT = 46

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 60)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* --------------------------------------------------
           TOP BAR
      -------------------------------------------------- */}
      <div
        className="
          flex w-full items-center justify-center
          border-b border-white/10 backdrop-blur-xl
        "
        style={{
          background: `${PRIMARY}ee`,
          height: TOPBAR_HEIGHT,
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 50,
        }}
      >
        <div className="w-full px-4 flex justify-between items-center">

          {/* Mobile Number */}
          <TrackLink kind="phone_click" href={businessInfo.phone.primaryHref} className="flex md:hidden min-h-11 items-center gap-2 text-white text-xs tracking-wide hover:text-[#F8C8DC] transition">
            <Phone size={15} />
            <span>{businessInfo.phone.primaryDisplay.replace("+91 ", "+91-")}</span>
          </TrackLink>

          {/* Desktop Numbers */}
          <div className="hidden md:flex items-center gap-6 text-white text-sm tracking-wide">
            <TrackLink kind="phone_click" href={businessInfo.phone.primaryHref} className="flex min-h-11 items-center gap-1 hover:text-[#F8C8DC] transition">
              <Phone size={15} /> {businessInfo.phone.primaryDisplay.replace("+91 ", "+91-")}
            </TrackLink>
            <TrackLink kind="phone_click" href={businessInfo.phone.secondaryHref} className="flex min-h-11 items-center gap-1 hover:text-[#F8C8DC] transition">
              <Phone size={15} /> {businessInfo.phone.secondaryDisplay.replace("+91 ", "+91-")}
            </TrackLink>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-1 md:gap-6 text-white">
            <a href={businessInfo.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="inline-flex h-11 w-8 items-center justify-center">
              <Image src="/images/brand/instagram-icon.webp" alt="Instagram" width={18} height={18} className="w-[18px] h-[18px]" />
            </a>
            <a href={businessInfo.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="inline-flex h-11 w-8 items-center justify-center">
              <Image src="/images/brand/facebook-icon.webp" alt="Facebook" width={18} height={18} className="w-[18px] h-[18px]" />
            </a>
            {/* WhatsApp icon intentionally hidden in the top bar */}
            <a href={businessInfo.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="Subscribe to our YouTube channel" className="inline-flex h-11 w-8 items-center justify-center">
              <Image src="/images/brand/youtube-icon.webp" alt="YouTube" width={18} height={18} className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>
      {/* --------------------------------------------------
           MAIN NAVBAR
      -------------------------------------------------- */}
      <header
        ref={headerRef}
        className={`
          fixed left-0 w-full z-60 transition-all duration-500 shadow-lg`}
        style={{
          top: TOPBAR_HEIGHT,
          borderBottom: "none",
        }}
      >
        {/* The bar's blur lives on its own layer: a backdrop-filter on <header> itself would
            stop the dropdown panels (its children) from blurring the page behind them. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[rgba(0,0,0,0.25)] backdrop-blur-lg" />
        <div className="w-full px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 md:gap-4" style={{ marginTop: '13px' }}>
            <div className="w-[160px] md:w-[200px] lg:w-[165px] xl:w-[200px] h-auto flex items-center justify-center mb-2 relative" style={{ height: '60px' }}>
              <Image
                src="/images/brand/anaplak-art-and-glam-logo.webp"
                alt="Anaplak Art and Glam Salon"
                fill
                sizes="(max-width: 768px) 160px, 200px"
                priority
                style={{
                  objectFit: 'contain',
                  objectPosition: '52% center'
                }}
              />
            </div>
          </Link>

          {/* Desktop Menu (FIXED) */}
          <nav aria-label="Main" className="hidden lg:flex gap-1.5 xl:gap-3 2xl:gap-6 items-center">
            {navItems.map((item) => {
              const active = isSectionActive(item)
              const labelClass = `py-3 text-[12px] xl:text-[14px] 2xl:text-[15px] font-bold tracking-[1px] xl:tracking-[2px] 2xl:tracking-[3px] uppercase transition ${
                active || menu === item.menu ? "text-[#F8C8DC]" : "text-white/90 hover:text-[#F8C8DC]"
              }`
              if (!item.menu) {
                return (
                  <Link key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={labelClass}>
                    {item.label}
                  </Link>
                )
              }
              const key = item.menu
              const isOpen = menu === key
              return (
                <div
                  key={item.label}
                  ref={(el) => {
                    itemRefs.current[key] = el
                  }}
                  className="flex items-center"
                  onMouseEnter={() => {
                    if (menu !== key) hoverOpenedAt.current = Date.now()
                    openMenu(key)
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={labelClass}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    ref={(el) => {
                      triggerRefs.current[key] = el
                    }}
                    onClick={() => {
                      if (isOpen && Date.now() - hoverOpenedAt.current > 500) setMenu(null)
                      else openMenu(key)
                    }}
                    onKeyDown={onTriggerKeyDown(key)}
                    aria-expanded={isOpen}
                    aria-controls={`nav-panel-${key}`}
                    aria-label={`${isOpen ? "Hide" : "Show"} ${item.label} menu`}
                    className="inline-flex h-8 w-4 xl:w-5 2xl:w-6 items-center justify-center rounded text-white/70 hover:text-[#F8C8DC] focus-visible:outline-2 focus-visible:outline-[#F8C8DC]"
                  >
                    <ChevronDown size={15} aria-hidden="true" className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-[#F8C8DC]" : ""}`} />
                  </button>
                </div>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-6 cursor-pointer">
            <Link
              href={businessInfo.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => pushEvent("booking_click", { link_url: e.currentTarget.href, page_path: window.location.pathname })}
            >
              <span
                className="px-4 xl:px-6 py-3.5 xl:py-4 rounded-md text-white text-xs xl:text-sm tracking-wider uppercase flex items-center gap-2 transition-all duration-400 cursor-pointer font-bold"
                style={{ backgroundColor: PRIMARY }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#F8C8DC"
                  e.currentTarget.style.color = PRIMARY
                  e.currentTarget.style.transform = "translateY(-3px)"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = PRIMARY
                  e.currentTarget.style.color = "#FFF"
                  e.currentTarget.style.transform = "translateY(0px)"
                }}
              >
                <span className="xl:hidden">Book Now</span>
                <span className="hidden xl:inline">Book An Appointment</span>
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(true)} className="-m-2 inline-flex h-11 w-11 items-center justify-center lg:hidden text-white"
            aria-label="Open menu"
            aria-controls="mobile-menu"
            aria-expanded={open}
          >
            <Menu size={26} />
            <span className="sr-only">Open menu</span>
          </button>
        </div>

        {/* DESKTOP DROPDOWN PANELS: always in the HTML for crawlers, hidden and inert when closed */}
        {MENU_KEYS.map((key) => {
          const isOpen = menu === key
          return (
            <div
              key={key}
              id={`nav-panel-${key}`}
              role="region"
              aria-label={`${navItems.find((n) => n.menu === key)?.label ?? key} links`}
              inert={!isOpen}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              onKeyDown={onPanelKeyDown(key)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node) && !headerRef.current?.querySelector("nav")?.contains(e.relatedTarget as Node)) {
                  setMenu(null)
                }
              }}
              style={{
                width: `min(${PANEL_WIDTH[key]}px, calc(100vw - 2rem))`,
                left: panelLeft[key] ?? `calc(50% - min(${PANEL_WIDTH[key] / 2}px, 50vw - 1rem))`,
              }}
              className={`absolute top-full hidden lg:block pt-2 transition-all duration-200 ease-out motion-reduce:transition-none ${
                isOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[rgba(14,14,14,0.72)] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                {key === "services" && <ServicesPanel pathname={pathname} onNavigate={closeAll} />}
                {key === "academy" && <AcademyPanel pathname={pathname} onNavigate={closeAll} />}
                {key === "blogs" && <BlogsPanel blogs={recentBlogs} onNavigate={closeAll} />}
                {key === "menu" && <MenuMenu pathname={pathname} onNavigate={closeAll} variant="desktop" />}
              </div>
            </div>
          )
        })}
      </header>

      {/* --------------------------------------------------
           MOBILE MENU
      -------------------------------------------------- */}
      <div
        id="mobile-menu"
        className={`
          fixed top-0 right-0 w-full h-full bg-[#0F0F0F]
          p-8 flex flex-col gap-8 z-[70] overflow-y-auto overscroll-contain
          transition-transform duration-[650ms] ease-[cubic-bezier(0.77,0,0.175,1)]
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        inert={!open}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-8 right-4 inline-flex h-11 w-11 items-center justify-center text-white"
          aria-label="Close menu"
          aria-controls="mobile-menu"
          aria-expanded={open}
        >
          <X size={26} />
          <span className="sr-only">Close menu</span>
        </button>

        {/* Mobile Logo */}
        <div className="w-[150px] h-auto mt-6 relative" style={{ height: '50px' }}>
          <Image
            src="/images/brand/anaplak-art-and-glam-logo.webp"
            alt="Anaplak Art and Glam Salon"
            fill
            sizes="150px"
            loading="eager"
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* MOBILE NAV LINKS */}
        <nav aria-label="Mobile" className="flex flex-col mt-6 divide-y divide-white/10 border-y border-white/10">
          {navItems.map((item) => {
            const active = isSectionActive(item)
            const labelClass = `flex-1 py-4 uppercase tracking-[4px] text-sm font-bold transition ${
              active ? "text-[#F8C8DC]" : "text-white/90 hover:text-[#F8C8DC]"
            }`
            if (!item.menu) {
              return (
                <Link key={item.label} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={labelClass}>
                  {item.label}
                </Link>
              )
            }
            const key = item.menu
            const expanded = mobileSection === key
            return (
              <div key={item.label}>
                <div className="flex items-center">
                  <Link href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={labelClass}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileSection(expanded ? null : key)}
                    aria-expanded={expanded}
                    aria-controls={`mobile-section-${key}`}
                    aria-label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/5 hover:text-[#F8C8DC]"
                  >
                    <ChevronDown size={20} aria-hidden="true" className={`transition-transform duration-300 ${expanded ? "rotate-180 text-[#F8C8DC]" : ""}`} />
                  </button>
                </div>
                <div
                  id={`mobile-section-${key}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  inert={!expanded}
                >
                  <div className="overflow-hidden">
                    <div className="pb-5 pt-1">
                      {key === "services" && <MobileServices pathname={pathname} onNavigate={closeAll} />}
                      {key === "academy" && <MobileAcademy pathname={pathname} onNavigate={closeAll} />}
                      {key === "blogs" && <MobileBlogs blogs={recentBlogs} onNavigate={closeAll} />}
                      {key === "menu" && <MenuMenu pathname={pathname} onNavigate={closeAll} variant="mobile" />}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        {/* Mobile CTA */}
        <div className="mt-4">
          <Link
            href={businessInfo.bookingUrl}
            target="_blank"
              rel="noopener noreferrer"
            onClick={(e) => pushEvent("booking_click", { link_url: e.currentTarget.href, page_path: window.location.pathname })}
          >
            <span
              className="w-full py-3 rounded-md text-white text-sm tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              style={{ backgroundColor: PRIMARY }}
              >
              Book An Appointment <ArrowRight size={14} />
            </span>
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-2 text-white items-center justify-center">
          <a href={businessInfo.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="inline-flex h-11 w-11 items-center justify-center">
            <Image src="/images/brand/instagram-icon.webp" alt="Instagram" width={24} height={24} className="w-[24px] h-[24px]" />
          </a>
          <a href={businessInfo.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="inline-flex h-11 w-11 items-center justify-center">
            <Image src="/images/brand/facebook-icon.webp" alt="Facebook" width={24} height={24} className="w-[24px] h-[24px]" />
          </a>
          {/* WhatsApp icon intentionally hidden in the top bar */}
          <a href={businessInfo.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="Subscribe to our YouTube channel" className="inline-flex h-11 w-11 items-center justify-center">
            <Image src="/images/brand/youtube-icon.webp" alt="YouTube" width={24} height={24} className="w-[24px] h-[24px]" />
          </a>
        </div>
      </div>
    </>
  )
}
