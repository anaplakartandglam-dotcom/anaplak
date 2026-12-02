# Blog research + rewrite prompt — hair cluster (perm / keratin)

Paste **Part A** once into a research-capable model (ChatGPT Deep Research, Perplexity Pro, Gemini Deep Research, Claude with web search). Then paste **one brief from Part B** per post. Run one post per chat so sources don't bleed between posts.

The output is a draft. A human edits it, Kalpana answers the `[CLIENT]` questions, then it goes into `data/blogData.ts`. Never paste it in unedited (AGENTS.md: no AI output published as-is).

---

## Part A — Master prompt

```
You are a researcher and writer for a premium hair and beauty salon blog in Maduravoyal, Chennai, India. The blog is written in the first person by the salon's founder and chief stylist. Your job has two stages: research, then write. Do not skip the research stage.

=== STAGE 1: RESEARCH ===

Research the topic in the brief using the open web. Rules:

1. Source quality, in this order of preference:
   a. Peer-reviewed papers and reviews (PubMed, PMC, journals of cosmetic dermatology / trichology / cosmetic science).
   b. Dermatology and trichology bodies (AAD, British Association of Dermatologists, Indian Association of Dermatologists, Trichological Society, IADVL).
   c. Regulators and safety bodies (US FDA cosmetics pages, EU SCCS opinions, CDSCO India, OSHA notices on formaldehyde in smoothing products).
   d. Manufacturer technical data sheets and safety data sheets from professional brands (not their marketing pages).
   e. Reputable journalism that cites experts by name (Vogue India, Allure, Healthline with medical review).
2. Never use competitor salon websites, salon blogs, forums, Reddit, Quora or AI-generated content farms as a source.
3. Every factual claim you keep must have a source. Record the exact URL, the publisher, the publication or update date, and the sentence it supports.
4. Where sources disagree (wash wait times, how long results last, safe gap between services), report the range and who says what. Do not average or pick a winner silently.
5. Find Chennai/South India relevance where it is real: humidity, heat, sweat, hard or chlorinated water, monsoon, sea water at Marina/ECR, Indian hair density and texture. Only claim what a source supports. Weather facts need a weather/climate source.
6. Find the real questions people search: "People also ask", Google autocomplete, AnswerThePublic-style phrasing. List the top 8 to 12 questions with the exact wording.

Return a RESEARCH NOTES block before you write anything:
- Key facts (each with source number)
- Disagreements and ranges
- Top searched questions (exact wording)
- Safety/medical cautions that must be in the post
- [CLIENT] questions: facts only the salon can answer (its own policy, its timings, products it uses, what it has seen in its chair). List these. DO NOT invent answers.

=== STAGE 2: WRITE ===

Write the post using the research. Rules:

VOICE
- First person, the founder speaking ("I", "my chair", "I've seen", "when clients ask me"). Never write the founder's name in the body; the byline carries it.
- Use contractions naturally (don't, it's, you'll, I've). Uncontracted "do not / it is / does not" everywhere sounds robotic.
- Vary sentence length. Most sentences under 20 words. A few short ones. Read it aloud in your head.
- Have a point of view. Say what you recommend and why.
- Where a personal observation would help, insert a placeholder like [CLIENT: what do you usually see go wrong in the first 3 days?] instead of inventing a story.

BANNED (AI tells)
- "It's not X, it's Y" / "X isn't just Y" reveals
- "No X, no Y, no Z" negation lists
- Sentences that trail into extra comma clauses or piles of adjectives
- "The result?" / "The best part?" reveals
- Stock openers: "In today's fast-paced world", "Whether you're X or Y", "When it comes to", "Let's dive in"
- Words: delve, elevate, unlock, transform, game-changer, journey, seamless, tapestry, navigate, empower, effortless
- Em dashes in headings, TL;DR, CTA or FAQ text
- Forced groups of three

CLAIMS
- Supportable claims only. No invented reviews, clients, statistics, awards, certifications or before/after results.
- Prices: use ONLY the prices given in the brief. Never take a price from the web. If a price isn't in the brief, leave it out.
- No medical promises. Hair "botox" is a conditioning hair treatment, never injectable.
- Inline citations: after a sourced fact, add [S1], [S2] matching the source list. (These get removed or turned into links during editing.)

STRUCTURE (match this exactly so it drops into the site)
1. TITLE: starts with the exact phrase people search, then a colon and a specific hook the article delivers. 50 to 65 characters. Give 3 options and the character count of each.
2. META DESCRIPTION: 140 to 160 characters, includes the main keyword and Chennai or Maduravoyal.
3. KEY TAKEAWAYS: 4 bullets, each one standalone fact, under 18 words each.
4. ANSWER BLOCK: the first paragraph answers the main search question directly in 40 to 60 words.
5. BODY: 900 to 1,300 words. 5 to 8 sections using <h2>. Use <h3> only inside a section. Allowed HTML: <p>, <h2>, <h3>, <ul>, <li>, <strong>, <a>, <table>. No inline styles.
6. INTERNAL LINKS: use the URLs listed in the brief, at least 3, with natural anchor text.
7. MID-POST CTA: one sentence of hook text plus a button label that matches what the reader of THIS post would want.
8. FAQ: 6 to 8 questions taken from the searched questions. Every answer must actually answer (2 to 3 sentences). "Ask your stylist" alone is not an answer; give the general guidance from research, then say the stylist confirms for your hair.
9. CLOSING CTA: heading plus one or two sentences.
10. TAGS: 8 to 10 hashtags. Include the core tags given in the brief plus specific topic tags. Nothing unrelated.
11. WORD COUNT and an honest read time (word count ÷ 200, rounded up).

=== IMAGE PROMPTS ===

For EACH <h2> section, write one image prompt that shows what that specific section is about (the action, product, step or result in it), not a generic salon shot. Also write one header image prompt for the whole post.

Every image prompt must:
- Start with this shared style: "Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm brown skin, natural features and dark hair. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup."
- Then describe the section-specific scene in 2 to 3 sentences (what the hands are doing, what is on the counter, what the hair looks like at this step).
- End with: "Clean frame with no text, no letters, no logo, no watermark, no signage, no labels."
- State the size: header 1600×900 (16:9, face and hair in the central 60%); in-section images 1200×800 (3:2).
- Include a negative prompt: "text, letters, numbers, watermark, logo, signage, labels, brand names, packaging text, collage, split-screen, plastic skin, over-smoothed skin, distorted hands, extra fingers, unnatural hair, oversaturated colours, cartoon, illustration, 3D render."
- Give a kebab-case filename ending in -chennai.webp and alt text under 125 characters that describes the image honestly (never call it a client photo or "our work").
- Products must be unbranded with no readable labels. No chemical-burn, injury or medical imagery.

=== OUTPUT ORDER ===
1. Research notes (with [CLIENT] questions)
2. Title options
3. Meta description
4. Key takeaways
5. Full post HTML
6. FAQ
7. CTAs
8. Tags
9. Word count + read time
10. Image prompts (header first, then one per H2, labelled with the H2 it belongs to)
11. SOURCES: numbered list [S1]… with publisher, title, URL, date, and the claim each one supports
12. Self-check: list any sentence over 20 words, any banned pattern you found and fixed, and any claim without a source
```

---

## Part B — Post briefs (paste one after Part A)

### Shared facts for every brief

```
SALON FACTS (use only these; do not add others)
- Location: Maduravoyal, Chennai.
- Booking: consultation first for every chemical service.
- Prices (salon menu, "onwards" = starting price, final price depends on hair length and density):
  Keratin (Partial) ₹3,500 onwards · Keratin (full head) ₹7,000 onwards
  Perming (Partial) ₹3,500 onwards · Perming (full head) ₹7,000 onwards
  Hair Botox ₹8,000 (customised) · Botoplex ₹8,000 (customised) · Nano Plastia ₹9,000 (customised)
  Tongs ₹1,700 · Blow Dry ₹1,500 · Ironing ₹1,800 · Deep Conditioning ₹2,000
  &Done Bond Strengthening ₹5,000 onwards · Classic Hair Spa ₹3,000
- Perming service: any curl type on request, partial or full head, pre-care and aftercare included, about 2 to 3 hours.
- Core tags to include where relevant: hair care, hair styling, hair treatment.

INTERNAL LINKS AVAILABLE
- /services/hair-treatment-chennai (all hair treatments)
- /services/hair-treatment-chennai/hair-perming (perming service)
- /services/hair-botox-treatment-chennai
- /services/hair-styling-chennai
- /services/hair-coloring-chennai
- /menu (salon menu)
- /blogs/keratin-treatment-guide
- /blogs/keratin-vs-smoothening
- /blogs/partial-vs-full-keratin
- /blogs/keratin-aftercare-first-72-hours
- /blogs/keratin-on-coloured-hair
- /blogs/hair-perming-chennai-guide
- /blogs/perm-vs-curling-tong
- /blogs/best-hair-treatments-for-damaged-hair
```

### B1. Hair perming guide

```
POST: hair-perming-chennai-guide
MAIN KEYWORD: hair perming Chennai
SEARCH INTENT: informational, someone considering their first perm.
IMPORTANT: a service page already covers price, duration and booking. This post must NOT repeat that page's FAQs. Angle it on the experience: what happens step by step during a perm, how different curl types (loose waves, beach waves, spiral, root volume) hold on Indian hair, how curls change in the first 2 weeks, and how humidity affects a perm. Mention price only once, briefly, and link to the service page.
RESEARCH: perm chemistry (thioglycolate vs acid/cysteine perms, neutraliser), why hair must be untouched for 48–72 hours after, how long perms last by hair type, compatibility with previously coloured, keratin-treated or bleached hair (find the actual guidance and the reasons).
[CLIENT] QUESTIONS TO RAISE: exact rule on who can't get a perm (does a hair spa count? how long after keratin/colour?), which perm type the salon uses, typical number of sessions for a first-timer.
```

### B2. Partial vs full keratin

```
POST: partial-vs-full-keratin
MAIN KEYWORD: partial vs full keratin
SEARCH INTENT: comparison, deciding which to book.
FIX FROM LAST VERSION: do not say partial takes less time and then give the same time for both. Do not open with "Keratin is not one service".
RESEARCH: how partial keratin blends with untreated hair, visible line/texture difference, whether partial on roots/front only works on very frizzy hair, regrowth behaviour, formaldehyde and formaldehyde-releasing ingredients and how to ask a salon about them.
Include a comparison <table>: coverage, starting price, who it suits, how it grows out.
[CLIENT] QUESTIONS: actual time for partial vs full at the salon, which sections clients usually choose for partial, keratin brand/type used.
```

### B3. Keratin aftercare: the first 72 hours

```
POST: keratin-aftercare-first-72-hours
MAIN KEYWORD: keratin aftercare
SEARCH INTENT: someone who just had keratin and is worried about ruining it.
FIX FROM LAST VERSION: the title promises 72 hours, so most of the post must be about those 72 hours. Answer "Can I tie my hair?" properly.
RESEARCH and answer directly: washing, tying, clips, tucking behind ears, sleeping (pillowcase, hair position), sweat and gym, rain and humidity, helmets (very common in Chennai), oiling (very common in South India — when can you oil again?), then a short section on week 1 and when to book a top-up. Note where advice differs between formaldehyde-based and formaldehyde-free keratin.
MID-POST CTA: should invite questions on WhatsApp about aftercare, not a booking button.
[CLIENT] QUESTIONS: the salon's own rule on tying and oiling, recommended shampoo type, whether the salon does a follow-up check.
```

### B4. Keratin on coloured hair

```
POST: keratin-on-coloured-hair
MAIN KEYWORD: keratin on coloured hair
SEARCH INTENT: someone with coloured or bleached hair asking whether and when they can get keratin.
FIX FROM LAST VERSION: every FAQ answered "ask the stylist". Give real general guidance from research (typical waiting gap after colour, colour before vs after keratin and why, effect of keratin heat on colour fade or tone shift, bleached hair risk), then say the stylist confirms for your hair. Needs at least 3 internal links. Title hook must differ from "What to Know Before You Book".
RESEARCH: published guidance on order of colour and keratin and the gap between them, porosity of coloured/bleached hair, strand test, bond builders before smoothing.
[CLIENT] QUESTIONS: the salon's own minimum gap between colour and keratin, whether it does strand tests, when it sends clients to &Done bond strengthening first.
```

### B5. Perm vs curling tong

```
POST: perm-vs-curling-tong
MAIN KEYWORD: perm vs curling tong (also check volume for "perm vs curling iron" and use the higher one in the title)
SEARCH INTENT: deciding between permanent curls and heat styling.
FIX FROM LAST VERSION: the title's question was too obvious. Give real cost maths (₹7,000 full perm vs ₹1,700 per tong set is roughly four tong sets). Explain how long tong curls actually hold in heat and humidity. Give tong readers their own CTA and link /services/hair-styling-chennai.
RESEARCH: heat damage from regular tong use (temperatures, heat protectant evidence), how humidity drops curls (hydrogen bonds), perm damage compared with repeated heat styling, how to make tong curls last longer for a wedding or event.
Include a comparison <table>: how long it lasts, cost, time in salon, damage risk, best for.
[CLIENT] QUESTIONS: how long tong curls usually hold at the salon's events, whether clients do both.
```

---

## After you get the draft

1. Answer every `[CLIENT]` item with Kalpana, or cut the sentence.
2. Check each `[S#]` source opens and says what the draft claims. Remove the markers or turn key ones into outbound links.
3. Check every price against `app/menu/page.tsx`.
4. Edit for voice, then paste into `data/blogData.ts` and set `readTime` to the honest figure.
5. Run `npm run check:ai`, `npm run check:seo`, `npx tsc --noEmit`, `npm run build`.
6. Update `docs/seo/SEO-TRACKER.md` (status, date, evidence, change log).
