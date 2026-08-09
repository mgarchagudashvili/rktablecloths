# RK Tablecloths — Website Redesign Requirements

**Client:** RK Tablecloths
**Current site:** http://rktablecloths.com/ (redirects to www.rktablecloths.com)
**Prepared:** August 2026
**Purpose:** Full audit of the existing site plus requirements for a new, unique, handcrafted-feeling website design for a Jewish-owned business selling fine table linens and wedding/simcha essentials.

---

## 1. Executive Summary

The current site is a template-based GoDaddy "Website Builder" page (circa 2018 engine, last published March 2022). It is a static brochure site with no e-commerce, inconsistent and often amateur product photography, a dated clip-art-style logo, and no content that speaks to the client's actual community and craft story. The business itself — a Brooklyn/Lakewood purveyor of linen table linens imported directly from Austria — has real substance (heritage import relationship, breadth of pattern collections, two physical locations in major Orthodox Jewish communities) that the current site does not communicate at all. This is a strong opportunity for a from-scratch, boutique-feeling redesign.

---

## 2. Current Site Audit

### 2.1 Technical platform
- Built on **GoDaddy Website Builder** ("Starfield" engine, v7.0.5350), a legacy drag-and-drop template system with absolute-positioned elements.
- No responsive design — the site instead offers a separate degraded "View on Mobile" link rather than adapting.
- Dozens of decorative Google Fonts are preloaded (Allura, Pacifico, Sacramento, etc.) but not obviously used consistently — this is boilerplate from the template, not a deliberate type system.
- No e-commerce, cart, or checkout; no CMS the client can easily self-edit content in (locked to the GoDaddy builder).
- No analytics/social integration found; no Facebook/Instagram links anywhere on the site.
- Raw HTML of all 6 pages saved to `assets/site-backup-html/` for reference.

### 2.2 Sitemap (existing)
| Page | File | Notes |
|---|---|---|
| Home | home.html | Hero text + tagline |
| Our Services | our-services.html | "About Us" / value prop copy |
| Gallery | gallery.html | ~24 named product photos in a grid |
| Casual Ensembles | casual-ensembles.html | **Empty placeholder** — title only, no content |
| Contact Us | contact-us.html | Two addresses, phone numbers, contact form |
| How to Order | how-to-order.html | Repeats contact info + embedded Google Map; no actual online ordering mechanism |

### 2.3 Content inventory (verbatim)

**Tagline (site-wide):** "THE HOME OF FINE TABLECLOTHS"

**Home page hero copy:**
> "Roll out the welcome mat; it's time to entertain! From tablecloths to napkins, we have the keys to playing host. The doormat is optional, but table linens are a great foundation for any spread. To set the stage, lay down a tablecloth and runner. For the finishing touch use a coordinating set of napkins to elevate the presentation."

**Meta description (SEO tag):** "located in Brooklyn NY offers a variety of cotton/linen table linens in a wide range of colors and styles."

**Our Services / About Us copy:**
> "Discover the superior quality of our cotton/linen table linens."
> "Our newly launched website now affords you the opportunity to shop for table linens from the convenience of your home. Choose from a range of hues - from bright primary colors to muted shades."
> "We customize table linens to suit your needs and fulfill your dreams. Select your size, and we will carry forth."
> "Check out our 'To Order' page and place your order today!"
> "What We Offer — RK Tablecloths, located in Brooklyn, NY, offers a variety of cotton/linen table linens in a wide range of colors and styles. **We are an exclusive carrier of Linens imported directly from Austria.**"

**Contact information:**
- Brooklyn address: 5025 Old New Utrecht Road, Brooklyn, NY 11204 — Phone (917) 748-5754
- Lakewood address: 118 Harvard Street, Lakewood, NJ 08701 — Phone (732) 730-1329
- Fax: 718-854-0128
- Email: info@rktablecloths.com
- Contact form fields: Name, Email, Subject, Message. Auto-reply promises response "within 48-72 hours."

> Note: Both listed addresses (Boro Park, Brooklyn and Lakewood, NJ) are centers of Orthodox Jewish community life. This strongly confirms the client's core customer base even though the current site text never mentions religion, Shabbos, Yom Tov, or simchas explicitly — a clear gap and opportunity for the new site's voice.

### 2.4 Product / collection names found in the Gallery
The gallery lists **24 named items**, indicating pattern "collections" of imported linen, plus companion pieces (table runners, placemats, napkins). No pricing, sizing, or fabric-composition detail is given per item — just a photo and a name:

- CLEOPATRA #1–#5, CLEOPATRA Placemats and Napkins
- ACANTHUS #1, #2, ACANTHUS Placemats and Napkins
- FANTASIA #1–#3
- ARABESCO #1, #2
- ASTRA #1, #2
- CAPRICO #1, CAPRICO Table Runner #1, #2
- CORDAS
- RENAISSANCE, RENAISSANCE Light Blue
- MODERNA #1, #2

"Casual Ensembles" is referenced in the nav as its own category but the page is empty — likely intended as a lighter/everyday line distinct from the more formal patterns above.

### 2.5 Photography audit
128 unique images were downloaded from the live site into `assets/original-site/` (`img_001.jpg`–`img_128.jpg`) for reference. Quality is **highly inconsistent**:
- A handful are clean, well-lit product shots on white backgrounds (e.g. `img_075.jpg`).
- Many are casual snapshots of tablecloths draped over ordinary home dining tables, shot on carpet, with visible clutter and inconsistent lighting (e.g. `img_002.jpg`).
- Several are tiny, low-resolution thumbnails not fit for a modern retina display (e.g. `img_010.jpg`, ~130px wide).
- The current logo (`img_034.jpg`) is a dated purple gradient/bevel "RK" monogram badge — the kind of clip-art logo produced by an old logo-maker tool, not a designed brand mark.

**Recommendation:** the new site needs a proper photography plan — either a professional re-shoot (styled Shabbos/Yom Tov tables, natural light, consistent backdrops) or, at minimum, careful curation/retouching of the best existing shots, supplemented by lifestyle photography that reflects real simcha/holiday table settings.

### 2.6 What's missing entirely from the current site
- Any storytelling about the business's history, the family/craftsmanship behind it, or the Austria-import relationship (this is a genuine differentiator, currently a single throwaway sentence).
- Any content addressing weddings, simchas, or wedding "essentials" beyond tablecloths (per the client brief, the business also sells other wedding essentials — not represented on the current site at all).
- Fabric/care information (composition, washing instructions, sizes/dimensions available).
- Pricing or even a "starting at" indication.
- A real ordering flow — "To Order" is just contact info, not a form, catalog request, or cart.
- Testimonials/reviews, trust signals, or a look-book of finished table settings.
- Social proof / social media links.
- Mobile-responsive design.

---

## 3. Existing Brand Exploration Found in Project Folder

Four mockup images were already present in this project folder (`1.png`–`4.png`) before this audit began. They appear to be an aspirational branding direction — a refined serif "RK" wordmark under "HOUSE OF FINE TABLE LINENS," a soft sage-green palette, and premium packaging (ribboned gift box, tissue-lined presentation box) plus a styled shot of a Pesach-embroidered cloth and a garden clothesline of floral-print linens. These read as a strong, deliberate contrast to the current dated logo/photography and are a good jumping-off point for the new visual direction — worth confirming with the client whether these are their own commissioned concepts (from a prior branding effort) or inspiration pulled from elsewhere, since that changes whether they can be used directly.

---

## 4. Design & Content Direction for the New Site

### 4.1 Brand tone
Position RK as a **house of fine table linens** — heritage, imported craftsmanship, and a warm, personal family business — rather than a generic tablecloth retailer. Lean into:
- The Austria-import heritage as a real point of pride (imagery/copy around craftsmanship, weaving, embroidery).
- The simcha/Yom Tov use-case: Shabbos tables, Pesach, Sukkos, weddings, bar/bat mitzvahs — since the client explicitly sells "wedding essentials" beyond tablecloths.
- A boutique, handcrafted feel: softer palette, elegant serif type for headlines, generous whitespace, and photography styled like a beautifully set table rather than a product-on-a-table snapshot.

### 4.2 Recommended sitemap
1. **Home** — hero styled table image, tagline, brief story teaser, featured collections, CTA to request a catalog/quote.
2. **Our Story / About** — the Austria import relationship, family business history, craftsmanship values.
3. **Collections / Gallery** — the ~24 patterns reorganized into clear categories (e.g., Formal Tablecloths, Table Runners, Placemats & Napkins, Casual Ensembles), each with several photos, and ideally fabric/size/care info once available from the client.
4. **Wedding & Simcha Essentials** — new section per client's actual business scope; showcase whatever additional wedding-related products they carry.
5. **How to Order** — a real explanation of the ordering process (showroom visit, phone, custom sizing, lead time) — even without full e-commerce, this should feel like an actual guided flow, not a repeated address block.
6. **Contact / Visit Us** — both locations with map embeds, hours, phone/fax/email, and a proper contact form.

### 4.3 Functional requirements
- Fully responsive/mobile-first (the current "View on Mobile" fallback approach should be retired).
- Click-to-call phone numbers and a WhatsApp contact option (common and expected in this customer community).
- Simple, editable CMS so the client can add new patterns/photos without a developer.
- Clear map + directions for both the Boro Park and Lakewood locations.
- Contact form retained, with the same 48–72 hour response expectation communicated clearly.
- Decide with the client whether to introduce real e-commerce (cart/checkout) or keep it a lead-gen/showroom model with a "Request a Quote" flow — the current site's "To Order" page suggests they may prefer the latter, but this should be confirmed rather than assumed.

### 4.4 Photography plan
- Recommend a professional photo shoot: styled table settings (Shabbos, Yom Tov, wedding/simcha), plus clean flat-lay/detail shots of fabric texture, lace trim, and embroidery.
- At minimum, re-shoot or heavily retouch the existing 24 gallery patterns against a consistent neutral backdrop.
- Reuse the sage-green premium packaging concept from `1.png`/`2.png`/`4.png` in the project folder as a look-book/hero style reference if the client confirms it's usable.

---

## 5. Open Questions for the Client
1. Are the `1.png`–`4.png` brand mockups already in this folder from a prior designer/branding effort the client owns, or reference inspiration? This determines whether we can build directly on that direction.
Answer: Yes
2. What specific "other wedding essentials" products should be represented beyond tablecloths/napkins/runners?
Just this for now. 
3. Does the client want real online ordering/e-commerce, or a "request a quote / visit our showroom" model?
request a quote, but I think open for real ecommerce. so lets show full version and quick version.
4. Can the client provide sizing, fabric composition, and pricing (even ranges) per collection?
I think so.
5. Is a professional photo shoot budget available, or should the redesign work from curated/retouched versions of existing photos?
yes photoshoot will be done
6. Should the new site explicitly reference Jewish holidays/Shabbos/simchas in its copy and imagery, or keep language neutral while letting photography carry that tone?
lets leave neutral 

---

## 6. Assets Collected in This Folder
- `assets/original-site/` — all 128 images scraped from the live site (`img_001.jpg` – `img_128.jpg`), for reference and possible reuse/retouching.
- `assets/site-backup-html/` — raw HTML backup of all 6 existing pages (Home, Our Services, Gallery, Casual Ensembles, Contact Us, How to Order).
- `1.png`, `2.png`, `3.png`, `4.png` — pre-existing brand/packaging mockups found in this folder, referenced above as a possible design direction.
