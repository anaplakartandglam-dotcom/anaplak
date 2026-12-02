# Blog header image prompts — 5 hair posts

Use these with an image model that supports reference-free photorealistic people. Generate one image per post.

## Technical spec

- **Size:** 1600 × 900 px (16:9). The blog hero crops to about 1000 × 450, so keep the face and hair inside the middle 60% vertically.
- **Format:** WebP or JPG, sRGB, high quality.
- **No text anywhere:** no letters, numbers, logos, signage, labels, watermarks or graphics.
- **Consistency:** same lighting, colour grade and salon set across all five.

## Shared style (paste into every prompt)

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm d skin, natural features and dark hair. Calm, confident expression. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup, high-end salon campaign photography. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9 composition, subject slightly off-centre, face and hair inside the central safe area.

## Shared negative prompt

> text, letters, numbers, typography, watermark, logo, signage, labels, brand names, packaging text, UI, graphic overlays, split-screen borders, collage, frames, low resolution, plastic skin, over-smoothed skin, distorted hands, extra fingers, unnatural hair, oversaturated colours, heavy yellow cast, cartoon, illustration, 3D render.

---

## 1. Hair Perming in Chennai

**Prompt**

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm dusky skin, natural features and dark hair with soft bouncy curls. She sits in a premium salon chair while a stylist's hands arrange the curls at the side of her head. A salon trolley with clean perm rods sits in soft focus behind her. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup. Calm, confident expression. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9, 1600×900, subject slightly off-centre, face and hair in the central safe area.

**Save as:** `public/images/blog/blog-24/hair-perming-chennai-2026.webp`  
**Alt text:** `Indian woman with soft curls after a hair perm at Anaplak salon in Chennai`

---

## 2. Partial vs Full Keratin

**Prompt**

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm light brown skin and smooth, glossy dark hair. A stylist sections the top layer of her hair with a fine comb while she looks into a large salon mirror. The hair looks natural at the ends. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup. Calm, confident expression. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9, 1600×900, subject slightly off-centre, face and hair in the central safe area.

**Save as:** `public/images/blog/blog-23/partial-vs-full-keratin-chennai-2026.webp`  
**Alt text:** `Stylist sectioning smooth hair during a keratin consultation in Chennai`

---

## 3. Keratin Aftercare

**Prompt**

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm light brown skin and smooth, glossy dark hair, at home in soft morning light. She runs her fingers through the ends of her hair. On a marble counter beside her: a folded white towel, a wooden comb and one unbranded amber glass bottle with no label. Warm neutral interior, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup. Calm, relaxed expression. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9, 1600×900, face and hair in the central safe area.

**Save as:** `public/images/blog/blog-22/keratin-aftercare-chennai-2026.webp`  
**Alt text:** `Woman caring for smooth hair at home after a keratin treatment`

---

## 4. Keratin on Coloured Hair

**Prompt**

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm light brown skin and dark hair with warm caramel balayage, finished with a smooth glossy blow-dry. A stylist checks the hair near her shoulder with both hands. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, shallow depth of field, 85mm lens, realistic skin texture, natural makeup. Calm, confident expression. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9, 1600×900, subject slightly off-centre, face and hair in the central safe area.

**Save as:** `public/images/blog/blog-21/keratin-coloured-hair-chennai-2026.webp`  
**Alt text:** `Indian woman with caramel-coloured hair after a keratin treatment in Chennai`

---

## 5. Perm vs Curling Tong

**Prompt**

> Editorial beauty photograph for a premium Indian hair salon blog. South Indian woman in her late 20s with warm light brown skin and dark hair styled in defined curls, seated at a premium salon station. In the foreground on the dark marble counter: a professional curling tong and a neat set of clean perm rods, both unbranded. The woman's face and curls are sharp; the tools are slightly soft in the foreground. Warm neutral salon interior with black, beige and muted rose tones. Soft diffused window light, 85mm lens, realistic skin texture, natural makeup. Calm, confident expression. Clean frame with no text, no letters, no logo, no watermark, no signage, no labels. Horizontal 16:9, 1600×900, face and hair in the central safe area.

**Save as:** `public/images/blog/blog-20/perm-vs-curling-tong-chennai-2026.webp`  
**Alt text:** `Curling tong and perm rods beside a woman with curls at a Chennai salon`

---

## After generating

- [ ] Indian model, warm light brown skin, natural features.
- [ ] No text, letters, numbers, logos, signage, labels or watermarks.
- [ ] No split-screen or collage borders.
- [ ] Hands are correct: five fingers, no extra joints.
- [ ] Hair matches the post: curls for perming, smooth for keratin, coloured for the colour post.
- [ ] Face and hair sit inside the middle 60% of the frame.
- [ ] Colour grade matches the site: warm neutrals, muted rose, black.
- [ ] Export WebP and update the `image` field in `data/blogData.ts`.
