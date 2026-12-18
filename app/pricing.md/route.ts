import { MENU_CATEGORIES, SALON_PACKAGES, type PriceItem } from "@/data/menuData"
import { businessInfo } from "@/data/businessInfo"

// Built once at build time from the same data that renders /menu, so the two never disagree.
export const dynamic = "force-static"

const SITE = "https://anaplakartandglamsalon.com"

const rupees = (value: string) => `₹${value.replace(/\s/g, "").replace(/^(\d+)(\d{3})$/, "$1,$2")}`

function line(item: PriceItem): string {
    const note = item.note ? ` (${item.note})` : ""
    if (typeof item.price === "string") return `- ${item.name}: ${rupees(item.price)}${note}`
    return `- ${item.name}: women ${rupees(item.price.women)}, men ${rupees(item.price.men)}${note}`
}

export function GET() {
    const parts: string[] = [
        `# Price list: ${businessInfo.legalName}, Maduravoyal, Chennai`,
        "",
        `Salon prices in Indian rupees (INR), taken from the live menu at ${SITE}/menu.`,
        "\"onwards\" means the starting price; the final price depends on hair length, products or the look chosen.",
        "",
        `- Book online: ${businessInfo.bookingUrl}`,
        `- Phone / WhatsApp: ${businessInfo.phone.primaryDisplay}`,
        `- Services and details: ${SITE}/services`,
        "",
    ]

    for (const category of MENU_CATEGORIES) {
        parts.push(`## ${category.title}${category.subtitle ? ` (${category.subtitle})` : ""}`, "")
        if (category.title.startsWith("Styling")) {
            parts.push("Haircut prices depend on the stylist level (Premier Stylist, Top Stylist, Salon Director). Grooming and extras follow.", "")
        }
        for (const item of category.items) parts.push(line(item))
        parts.push("")
    }

    parts.push("## Salon packages", "")
    for (const pkg of SALON_PACKAGES) {
        parts.push(`- ${pkg.title}: ${rupees(pkg.offerPrice)} (regular ${rupees(pkg.originalPrice)}). Includes ${pkg.services.join(", ")}.`)
    }
    parts.push("")

    return new Response(parts.join("\n"), {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "X-Robots-Tag": "noindex",
        },
    })
}
