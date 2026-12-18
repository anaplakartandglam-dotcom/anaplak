/**
 * The live salon menu. This is the only source for prices on the site:
 * it renders on /menu and generates /pricing.md. Edit prices here only.
 */

export interface PriceItem {
    name: string
    price: string | { men: string; women: string }
    note?: string
}

export interface PriceCategory {
    title: string
    subtitle?: string
    items: PriceItem[]
}

export interface SalonPackage {
    title: string
    services: string[]
    originalPrice: string
    offerPrice: string
    featured: boolean
}

export const MENU_CATEGORIES: PriceCategory[] = [
    {
        title: "Styling — Men",
        items: [
            // { name: "Senior Stylist", price: "700" },
            { name: "Premier Stylist", price: "900" },
            { name: "Top Stylist", price: "1100" },
            { name: "Salon Director", price: "1300" },
            { name: "Beard Trim", price: "200" },
            { name: "Beard Design", price: "400" },
            { name: "Executive Shave", price: "400" },
            { name: "Kids Cut (Below 7 Years)", price: "650" },
            { name: "Moustache Colour", price: "250" },
            { name: "Beard Colour", price: "400" },
            { name: "Beard & Moustache Colour", price: "600" },
            { name: "Oil Massage", price: "1000" },
        ],
    },
    {
        title: "Styling — Women",
        items: [
            // { name: "Senior Stylist", price: "900" },
            { name: "Premier Stylist", price: "1200" },
            { name: "Top Stylist", price: "1500" },
            { name: "Salon Director", price: "1800" },
            { name: "Hair Trim", price: "1000" },
            { name: "Kids (Below 7 Years)", price: "750" },
            { name: "Hair Wash & Conditioning", price: "1000" },
            { name: "Oil Massage", price: "1500" },
        ],
    },
    {
        title: "Blow Dry",
        items: [
            { name: "Blow Dry", price: "1500" },
            { name: "Tongs", price: "1700" },
            { name: "Ironing", price: "1800" },
            { name: "EPRES (Add On)", price: "2000" },
            { name: "Deep Conditioning", price: "2000" },
        ],
    },
    {
        title: "Hair Colour",
        subtitle: "Men / Women",
        items: [
            {
                name: "Root Touch Up",
                price: { men: "1,800", women: "2,000" },
            },
            {
                name: "Ammonia Free (Root Touch Up)",
                price: { men: "2,000", women: "2,200" },
            },
            {
                name: "Global Colour",
                price: { men: "3,500", women: "4,500" },
            },
            {
                name: "Ammonia Free (Global Colour)",
                price: { men: "4,000", women: "5,000" },
            },
            { name: "Fashion (price onwards)", price: { men: "5,000", women: "7,000" } },
            { name: "Partial Head Highlight (price onwards)", price: { men: "3,000", women: "4,500" } },
            { name: "Full Head Highlight (price onwards)", price: { men: "5,000", women: "6,000" } },
            { name: "Colour Refresh (price onwards)", price: { men: "3,000", women: "4,000" } },
            { name: "Creative Colour (price onwards)", price: { men: "5,000", women: "7,000" } },
            { name: "Per Streak", price: { men: "400", women: "500" } },
        ],
    },
    {
        title: "Texture & Smoothing",
        items: [
            { name: "Perming (Partial)", price: "3,500", note: "onwards" },
            { name: "Keratin (Partial)", price: "3,500", note: "onwards" },
            { name: "Perming", price: "7,000", note: "onwards" },
            { name: "Keratin", price: "7,000", note: "onwards" },
            { name: "Botox", price: "8,000", note: "customised" },
            { name: "Botoplex", price: "8,000", note: "customised" },
            { name: "Nano Plastia", price: "9,000", note: "customised" },
        ],
    },
    {
        title: "Hair Treatment",
        items: [
            { name: "Classic Hair Spa", price: "3,000" },
            { name: "Shea Hair Spa", price: "4,000", note: "onwards" },
            { name: "3TENX Hair Spa", price: "4,000", note: "onwards" },
            { name: "Dandruff Treatment", price: "4,000", note: "onwards" },
            { name: "&Done Bond Strengthening", price: "5,000", note: "onwards" },
        ],
    },
    {
        title: "Hair Extension",
        items: [
            { name: "Tape Hair Extension", price: "30,000", note: "100g onwards" },
            { name: "Nano Hair Extension", price: "30,000", note: "100g onwards" },
            { name: "Mens Patch", price: "25,000", note: "100g onwards" },
            { name: "Clip & Go", price: "20,000", note: "100g onwards" },
            { name: "Maintenance", price: "10,000" },
        ],
    },
    {
        title: "Pedicure",
        items: [
            { name: "Classic Pedicure", price: "1,000" },
            { name: "Spa Pedicure", price: "1,700" },
            { name: "Heel Peel", price: "2,000" },
            { name: "Signature Pedicure", price: "2,500" },
            { name: "Anaplak Signature Pedicure", price: "3,000" },
        ],
    },
    {
        title: "Manicure",
        items: [
            { name: "Classic Manicure", price: "800" },
            { name: "Spa Manicure", price: "1,500" },
            { name: "Signature Manicure", price: "2,000" },
            { name: "Anaplak Signature Manicure", price: "2,500" },
        ],
    },
    {
        title: "Nail Extension",
        items: [
            { name: "Cut & File", price: "150" },
            { name: "Gel Polish", price: "1,000" },
            { name: "Gel Extension", price: "2,500" },
            { name: "Soft Gel Extension", price: "2,500" },
            { name: "Acrylic Extensions", price: "2,700" },
            { name: "Poly Gel Extensions", price: "3,000" },
            { name: "Overlay", price: "2,000" },
            { name: "Temp Extensions + Gel Polish", price: "1,500" },
            { name: "Press On Nails", price: "1,300" },
            { name: "Tip Repair (Per Finger)", price: "500" },
            { name: "Refill", price: "2,000" },
            { name: "Extensions Removal", price: "1,500" },
            { name: "Gel Polish Removal", price: "1,000" },
        ],
    },
    {
        title: "Nail Art",
        items: [
            { name: "Basic Nail Art", price: "500" },
            { name: "French Nail Art (Fingers)", price: "800" },
            { name: "French Nail Art (Toes)", price: "800" },
            { name: "Cat Eye", price: "1,300" },
            { name: "Galaxy with Gel", price: "1,200" },
            { name: "Chrome Art", price: "1,000" },
            { name: "Creative Nail Design", price: "1,500" },
            { name: "Ombre Nail Art", price: "1,000" },
            { name: "Neon Art", price: "700" },
            { name: "3D Art", price: "1,200" },
            { name: "Marble Nail Art", price: "1,000" },
            { name: "Bridal Customised Nail Art", price: "1,500", note: "onwards" },
        ],
    },
    {
        title: "Threading",
        items: [
            { name: "Eyebrow", price: "130" },
            { name: "Upper Lip", price: "100" },
            { name: "Chin", price: "100" },
            { name: "Forehead", price: "100" },
            { name: "Neck", price: "150" },
            { name: "Sides Face", price: "300" },
            { name: "Full Face", price: "700" },
        ],
    },
    {
        title: "Waxing",
        items: [
            { name: "Under Arms", price: "300" },
            { name: "Half Hands", price: "400" },
            { name: "Full Hands", price: "800" },
            { name: "Half Legs", price: "400" },
            { name: "Full Legs", price: "800" },
            { name: "Half Back", price: "500" },
            { name: "Full Back", price: "1,000" },
            { name: "Full Face", price: "1,000" },
            { name: "Abdomen", price: "700" },
            { name: "Full Body", price: "4,500" },
        ],
    },
    {
        title: "Facials",
        items: [
            { name: "Classic Cleanup", price: "2,000" },
            { name: "Skin Brightening", price: "3,000" },
            { name: "Skin Miracle Facial", price: "4,000" },
            { name: "Furutsu Avocado Facial", price: "4,000" },
            { name: "Glutathione Facial", price: "5,000" },
            { name: "Anaplak Gensly Facial", price: "5,000" },
            { name: "Bride & Groom Spl", price: "6,000" },
            { name: "Casmara Facial", price: "7,000" },
        ],
    },
    {
        title: "Detan",
        items: [
            { name: "Face / Neck Detan", price: "1,300" },
            { name: "Under Arms Detan", price: "400" },
            { name: "Half Arms Detan", price: "500" },
            { name: "Full Arms Detan", price: "700" },
            { name: "Half Legs Detan", price: "700" },
            { name: "Full Legs Detan", price: "1,100" },
            { name: "Half Back Detan", price: "600" },
            { name: "Full Back Detan", price: "1,000" },
            { name: "Feet Detan", price: "400" },
        ],
    },
    {
        title: "Bridal Makeup",
        items: [
            { name: "Bridal Classic Makeup", price: "15,000" },
            { name: "HD Makeup", price: "18,000" },
            { name: "Glossy Makeup", price: "22,000" },
            { name: "Air Brush", price: "30,000" },
            { name: "Groom (Men's)", price: "6,000" },
            { name: "Bridesmaids Makeup", price: "7,000" },
            { name: "Party Makeup", price: "10,000" },
            { name: "Kids Makeup (Below 15)", price: "3,000" },
            { name: "Saree Draping", price: "2,000" },
            { name: "Hair Style", price: "3,000" },
            { name: "Trial Makeup", price: "3,000" },
            { name: "Outdoor Charges", price: "3,000" },
        ],
    },
]

export const SALON_PACKAGES: SalonPackage[] = [
    {
        title: "Classic Package — Men",
        services: ["Top Stylist", "Beard Trim", "Classic Hair Spa", "Classic Pedicure", "Face & Neck Detan"],
        originalPrice: "6,800",
        offerPrice: "4,999",
        featured: false,
    },
    {
        title: "Classic Package — Women",
        services: ["Top Stylist", "Classic Hair Spa", "Classic Pedicure", "Eyebrow Threading", "Clean Up"],
        originalPrice: "7,630",
        offerPrice: "5,999",
        featured: false,
    },
    {
        title: "Premium Package — Men",
        services: ["Top Stylist", "Beard Trim", "L'Oréal Hair Spa", "Spa Pedicure", "Spa Manicure", "Skin Miracle Facial"],
        originalPrice: "11,000",
        offerPrice: "7,999",
        featured: true,
    },
    {
        title: "Premium Package — Women",
        services: ["Top Stylist", "L'Oréal Hair Spa", "Spa Pedicure", "Spa Manicure", "Gel Polish", "Eyebrow Threading", "Skin Miracle Facial"],
        originalPrice: "13,030",
        offerPrice: "8,999",
        featured: true,
    },
]
