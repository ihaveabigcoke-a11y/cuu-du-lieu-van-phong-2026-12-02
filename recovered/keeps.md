# KEEPS — Project Master Context

> **Document purpose:** Single source of truth for the Antigravity workspace. Read this before changing product, website, marketing, pricing, or dropshipping workflows.
>
> **Last consolidated:** 27 November 2026  
> **Project website:** https://keeps.vn/  
> **Brand line (Vietnamese):** Giữ ký ức ở lại  
> **English direction:** Keep Memories Alive / A picture that plays a memory.

---

## 1. Executive summary

Keeps is a personalized memory-preservation product and technology project. Its core promise is not “AR technology” by itself. Its promise is to help people **relive a specific meaningful moment behind a physical photo or keepsake**.

A customer uploads a physical image/target and a related video, pays, and receives an activation for a private WebAR memory experience. The customer places or uses a QR code on the back of a frame, ornament, print, or other compatible item. Scanning the QR opens the customer-specific experience in a mobile browser, without installing an app. The user then points the camera at the physical image target; the associated memory video appears in AR.

The owner says the current Keeps flow is already automated: **customer upload → payment → activation**. Treat that as the current product-owner statement. Antigravity must audit the actual code and test the complete flow before making assumptions or rebuilding it.

### Strategic direction under consideration

- **B2C first:** sell a high-value memory experience to US consumers, initially through a digital-only activation and/or a POD physical product bundled with AR.
- **POD as fulfillment infrastructure:** Keeps should not become a print factory. Use US-based or US-serving print-on-demand partners for physical products where economics and AR compatibility work.
- **B2B later:** after proving consumer demand and collecting real examples, offer a branded/white-label AR workflow to wedding photographers, print shops, personalized-gift stores, and other merchants.
- **Long-term asset:** Keeps owns the AR memory experience, customer journey, activation system, and brand. Manufacturing can be outsourced.

Do not assume that “AR” alone is a moat. The differentiators to prove are the specific emotional use case, no-app WebAR UX, easy upload/payment/activation, a well-defined preservation term, reliable long-term hosting, and content that makes the value obvious.

---

## 2. Project background and history

### 2.1 Original university project

Keeps began as a New Venture Creation course project at NEU (BBAE K65). The original customer insight was that meaningful photos often remain forgotten as files in a phone camera roll, while buyers struggle to find gifts online that feel personal and emotionally meaningful.

Original slogan: **“Giữ ký ức ở lại.”**

Original product idea: a physical standing photo frame combined with an AR experience. The intended buyer was a young adult buying for parents, a partner, siblings, or close family members.

The project was tested as a physical product at a university fair. The historical Vietnam-market assumptions below are from that school project and must not be copied into US financial forecasts without recalculation.

### 2.2 Historical Vietnam MVP and unit economics

- Photo print size previously specified by the owner: **18 × 13 cm**, portrait or landscape.
- Original frame formats: plastic/normal frame and glass frame.
- Historical Vietnam selling prices:
  - Plastic frame: **129,000 VND**.
  - Glass frame: **179,000 VND**.
- Historical estimated costs:
  - Plastic frame: approximately **40,000–45,000 VND**.
  - Glass frame: approximately **85,000–90,000 VND**.
- Historical assumed sales mix: 60% plastic / 40% glass.
- Costs considered included the frame, print, QR sticker, box, and card.
- These were project-era assumptions, not verified current costs or US prices.

Important correction: the product uses **AR technology**. QR is an activation/access mechanism, not the core technology. Do not describe Keeps as “QR-code technology.”

### 2.3 Earlier product/technical direction

The originally discussed flow was:

**Input → Processing → Creation → Delivery → Experience**

The MVP was not intended to use AI as the core product. AI-generated personalization may be useful as a content or optional creative layer, but the essential product is the customer's real photo + real memory video presented through AR.

Older implementation notes referenced a lightweight web app using Vercel, HTML/CSS/JavaScript ES modules, a Node built-in HTTP server, and Supabase storage. File names previously mentioned included `app.mjs`, `domain.mjs`, `config.mjs`, and `ar-adapter.mjs`. These may be outdated. Inspect the present repository before relying on them.

---

## 3. Current product definition

### 3.1 Core product

**Keeps AR Memory Activation**

A customer can use a compatible photo, artwork, ornament, frame, album page, or other printed object as the physical trigger for a private video memory.

Current flow as described by the owner:

1. Customer uploads the image and associated video to Keeps.
2. Customer pays.
3. Keeps automatically creates/activates the customer-specific experience.
4. A unique QR/link is provided for the item.
5. QR is placed on the back of the frame/ornament or otherwise supplied with the item.
6. The recipient scans the QR and opens a private WebAR experience in a browser.
7. The recipient points the phone camera at the matching image/physical target.
8. The associated video is displayed as an AR experience, without requiring an app installation.

### 3.2 QR versus AR: explain accurately

These are two different jobs:

- **QR code:** opens the correct private experience/link and identifies the activation.
- **Image target / image tracking:** recognizes the printed image and anchors or displays the video over that image in the camera view.

Do not market a simple QR-to-video link as image-tracked AR. Show the real product behavior in every demo.

A QR code on the back of an object may open the AR page, after which the user points the camera at the front image. This can be described as a simple scan flow, but don't imply that every random ornament or object is automatically compatible.

### 3.3 Compatibility requirements

Image tracking can fail or be inconsistent on small, glossy, reflective, curved, low-detail, heavily textured, metallic, or embossed surfaces. Matte or satin printed images with rich visual detail are a safer starting point.

For third-party ornaments/items, Keeps should:

- State compatibility criteria clearly.
- Test sample surfaces before claiming compatibility.
- Provide a fallback target/marker or QR-only video option if a physical image cannot be tracked reliably.
- Never claim “works with any ornament/photo” until that is demonstrated across representative devices and surfaces.

### 3.4 No-app experience

A major positioning advantage is **no app installation**. The experience should open through a mobile browser after scanning the QR. The user may still need to grant camera permission and should receive simple on-screen instructions.

Required QA before US launch:

- iPhone Safari.
- Android Chrome.
- QR scan and deep-link opening.
- Camera permission denied / granted states.
- AR target recognition in normal indoor light.
- Target recognition at typical viewing distance.
- Video playback, audio behavior, loading time, and recovery from interruption.
- Multiple viewers/devices.
- Expired or invalid activation links.

---

## 4. Brand and positioning

### 4.1 Brand promise

Keeps helps people keep a meaningful moment close by making a physical image interactive.

Suggested English positioning directions (not all final copy):

- **A picture that plays a memory.**
- **Give them a moment they can relive.**
- **Keep this moment alive.**
- **Some moments deserve more than a place in your camera roll.**
- **Relive the moment behind the photo.**

### 4.2 What Keeps is not

- Not simply a QR-code video hosting service.
- Not a generic video editor or CapCut clone.
- Not a print factory.
- Not an “AR SDK” whose features are the main consumer benefit.
- Not a general store selling unrelated products.

### 4.3 Brand / visual direction from earlier work

Warm, intimate, premium-but-not-luxury. Avoid making the experience look like a generic tech demo, sci-fi hologram, fake QR graphic, or overdesigned AR interface.

Historical palette from brand work:

- Deep Cocoa `#4A3A35`
- Ivory `#F7F1E8`
- Blush `#E8C9BE`
- Taupe `#B9A69B`
- Sand `#DCC9B8`
- Cream `#FCF9F4`

Treat these as the previous direction, not an immutable design system. Reassess against the US brand positioning.

---

## 5. Customer and moment-based positioning

Sell a **specific moment**, not an abstract technology feature. The content must help the viewer recognize a moment they want to preserve or give to someone.

### Priority use cases

| Use case | Moment being preserved | Likely buyer / recipient | Role |
|---|---|---|---|
| Grandparents & grandchildren | First steps, first words, a hug, a child's message to Grandma/Grandpa | Adult child buying for parents/grandparents | Christmas 2026 test |
| Wedding | Vows, first dance, first look, father/daughter walk, ceremony | Newlyweds, family, wedding photographers | Premium evergreen vertical |
| Family milestones | Birthday, graduation, reunion, first day of school, family trip | Parents, siblings, adult children | Evergreen |
| Pet memories | First day home, first walk, pet playing, adoption day | Dog moms, cat parents | Seasonal + evergreen |
| Anniversary / couple | Proposal, first date, trip, shared milestone | Partners | Gifting vertical |
| Memorial | Loved one's voice, a meaningful family clip, a pet memory | Family / pet owners | Sensitive; handle respectfully |
| Travel | A trip, a place, a shared experience | Couples, friends, families | Secondary vertical |

### Initial US campaign recommendation

- **Christmas 2026:** Grandparents & grandchildren is the primary gifting story. It has a clear buyer, recipient, emotional payoff, and seasonal reason to buy.
- **Evergreen premium:** Wedding first dance and vows.
- **Reach/UGC:** Pet first day home / first Christmas together.

Do not launch all verticals with equal emphasis. Test one hero story at a time, then expand based on customer response and orders.

---

## 6. Product architecture and business models

### 6.1 Consumer offer options

1. **Digital-only activation**  
   Customer already owns a compatible frame, print, ornament, card, or album page. They pay Keeps for the AR memory experience and receive the QR/link/usage instructions.

2. **Physical + AR product**  
   Customer buys a framed print, acrylic photo block, ornament, wedding album, or other supported POD item with Keeps activation bundled in. A POD partner manufactures and ships the physical product. Keeps owns the customer experience and AR layer.

3. **Multi-page / multi-memory album**  
   Several printed images/pages each connect to their own related video. This can support wedding albums, family books, travel albums, and milestone collections.

### 6.2 Product directions to research

| Product | Potential use case | Notes |
|---|---|---|
| Framed AR print | Family, baby, wedding, anniversary | Strong fit with flat image target; likely flagship physical item |
| Acrylic photo block | Family, couple, pet gift | Premium tabletop keepsake; confirm optical/surface tracking quality |
| Wedding AR album | Vows, first dance, ceremony, speeches | Higher AOV potential; multi-page tracking and print workflow needed |
| Canvas / wall art | Family, travel, pet | Verify matte surface and target recognition |
| Christmas ornament | Pet, family, first Christmas | Seasonal, small/curved/glossy surfaces create AR-tracking risk |
| Digital-only QR/AR activation | Customer-owned print/object | Lowest fulfillment burden; compatibility must be explained |
| Cards / invitations | Wedding, birthday, announcement | Strong moment-based use case and easy-to-demonstrate sharing |

### 6.3 POD providers to evaluate

These are candidate fulfillment partners, not confirmed integrations for every SKU:

- **Prodigi:** framed prints, acrylic prints / prism blocks, canvas, wall art, photo products. A previously researched Acrylic Prism listing showed sizes including 4×6, 5×7, and 6×8 inches, with an indicative starting wholesale price from £7 before shipping/tax and an indicative production time around 72 hours. Verify live SKU, US production location, costs, shipping, tracking, and Shopify/API integration.
  - https://www.prodigi.com/
- **Gelato:** broad print-on-demand network and photo-book / wedding-album options. Verify the actual US production route and delivery estimate per SKU.
  - https://www.gelato.com/
- **Printful:** framed posters, wall art, and other POD products. Verify actual base cost, shipping, production time, and AR target suitability.
  - https://www.printful.com/

Do not select a provider based only on the headline “starting at” price. Compare landed cost, US delivery estimates, quality, production location, returns/reprints, and compatibility with image tracking.

---

## 7. Competitor research (snapshot: 27 November 2026)

### 7.1 The Golden Frame — Australia

Official pricing page: https://www.thegoldenframe.com.au/landing/pricing  
Demo: https://www.thegoldenframe.com.au/landing/demo

Public offer observed:

- AR Photo Frame: **AUD $89**, 6×8-inch frame, free delivery anywhere in Australia, up to one minute of video with sound, hidden QR code, no app.
- Digital AR Only: **from AUD $19**, QR delivered by email; customer can print/place it on cards, gifts, or packaging.
- Corporate: custom volume and branding for flyers, brochures, business cards, boards.
- Physical frames are stated to be handcrafted and dispatched within 2–3 business days.
- Demo flow: scan QR to open WebAR, then point at the photo; the QR and photo are placed together on the shipped frame so a single scan starts the flow.

**Why it matters:** This directly validates two possible offer structures: digital-only activation and physical frame + AR. Its displayed prices are AUD, not USD. No verified sales volume or profitability found.

### 7.2 Augdepot — digital AR for prints/albums/cards

Album product: https://augdepot.com/products/augmented-reality-albums  
Photo product: https://augdepot.com/products/augmented-reality-photos  
Main site: https://augdepot.com/

Public pricing examples observed on 27 Nov 2026:

- AR Photos, one image + one video, 1-month option: **USD $69.99**.
- AR Album, 5 pages, 1-month option with analytics: **USD $109.99**.
- AR Album, 5 pages, lifetime option with analytics: **USD $309.99**.
- Configurable expiry choices shown: 1 month, 6 months, 1 year, lifetime.
- Album configurations shown up to 20 pages; each page can have its own video.
- No app required; browser-based AR, QR/shareable link, unlimited scans/viewers during active period, secure hosting and user portal.
- Analytics add-on includes metrics such as opens/scans, CTA clicks, watch time and destination/device data.
- Digital service only; they state they do not print the physical album.
- Their photo page advises matte or satin surfaces and avoiding glossy, metallic, embossed, or heavily textured print surfaces for best tracking.

**Why it matters:** Augdepot is a strong price/value benchmark for digital AR-only products and multi-page albums. It shows that pricing can rise substantially when the offer includes multiple pages, longer preservation, portal/analytics, and a defined AR experience. No independently verified sales volume or profit figures found.

### 7.3 Our Moment — consumer AR photo gift

Research discussed in this project:

- A consumer AR Picture listing showed **USD $54.95** promotional pricing against a displayed $89.95 comparison price.
- Shop app listing was observed displaying 4.5/5, 1,234 ratings, and “100+ sold in the last 30 days.” These are platform-displayed signals, not audited revenue or proof of profit.
- User independently checked a third-party traffic-estimation tool and observed roughly 300 monthly visits with Indonesia appearing as a major audience source. This is the user's observation, not independently reverified first-party analytics. Low-volume traffic estimates and geography can be unreliable; the Shop app sales signal is a separate source and cannot be directly compared with website visits.
- The previously researched experience appears app-based, unlike Keeps' no-app WebAR direction.

**Why it matters:** It suggests consumers may pay for a complete AR gift, but it is not enough to conclude the business is large or profitable. Do not dismiss it solely on a low third-party website traffic estimate.

### 7.4 Competitive interpretation

- WebAR/no-app is useful but not unique: The Golden Frame and Augdepot both offer browser-based no-app experiences.
- Digital-only activation is already a market offer, not a new concept.
- Higher prices are possible when customers buy a complete emotional keepsake, a multi-page album, analytics, or a clearly defined preservation term.
- Keeps must differentiate through moment-based storytelling, low-friction upload/payment/activation, product/print compatibility, customer experience, and reliable long-term preservation.
- Public pages and testimonials do not establish sales volume or profit. Treat competitor sales claims carefully unless supported by verifiable marketplace sales indicators or independent records.

---

## 8. Pricing strategy and long-term preservation

### 8.1 Pricing principles

Do not price Keeps as a cheap QR-code generator or a disposable AR filter. The customer is paying for a keepsake experience and a long period of access to a personal memory.

A previous suggestion of roughly $50 for 10 years was rejected as too low and is **not an approved price**. Earlier $9.99 / $34.99-style digital prices are also not the intended premium positioning.

Pricing hypotheses discussed for future validation:

- Single memory / 5-year preservation: around **$99** as an initial test anchor.
- Single memory / 10-year preservation: around **$149** as an initial test anchor.
- Multi-page AR album: around **$299–399** depending on pages, videos, production and support.
- Physical frame + AR bundle: around **$99–129** as an early hypothesis, depending on POD landed cost.

These are unvalidated test hypotheses. Augdepot's public $69.99 one-month AR photo and $309.99 lifetime five-page album should be considered when comparing value and scope. Never compare different page counts or service durations as if they are identical.

### 8.2 What a 5-year / 10-year promise actually costs

Price must account for:

- Original video/image storage.
- Backup and disaster recovery copies.
- Bandwidth/egress for repeated viewing.
- Database and metadata hosting.
- AR/image-tracking infrastructure and third-party licensing (if any).
- Domains, TLS, routing, monitoring, and service maintenance.
- Security, privacy, customer support, and account recovery.
- Device/browser compatibility updates over the preservation term.
- Data migration and vendor risk over 5–10 years.
- Payment fees, refunds, chargebacks, taxes, and contingency.

Do not calculate the ten-year cost by multiplying today's cheap storage price by ten. The company is taking on a long-term service obligation.

### 8.3 Define preservation terms before selling

Before launching 5-year or 10-year plans, specify:

- When the term starts (purchase, upload, or activation date).
- What “preserved” includes (video playback, AR tracking, QR/link availability, downloads, number of viewers/scans).
- Whether the owner can replace/edit a video after activation.
- What happens at expiry.
- Renewal price and renewal reminders.
- Grace period and export/download period.
- What happens if a vendor, domain, or AR engine changes.
- Privacy, access control, deletion, and data portability.

Avoid an undefined “forever” or lifetime promise. A 10-year commitment needs an operational plan and reserve, not just a marketing phrase.

---

## 9. Content and growth strategy

### 9.1 Core lesson

**Do not sell “AR technology.” Sell the specific moment that someone wants to relive or give.**

Weak message: “Upgrade your photo with augmented reality.”  
Stronger message: “Hear your daughter say ‘I love you, Grandma’ again whenever you scan this photo.”

A winning creative should make the viewer understand:

1. Who is the gift for?
2. What exact memory is being preserved?
3. What changes when the QR is scanned and the image is recognized?
4. Why would the recipient care?
5. What should the viewer do next?

### 9.2 Initial content pillars

1. **The reveal / product demo:** show ordinary photo → QR opens WebAR → camera recognizes the image → real memory video appears.
2. **Gift recipient moment:** real person receives the gift and sees/hears the memory. Never fake testimonials or reactions.
3. **Core memory storytelling:** baby first steps, wedding vows, first dance, first day home with a pet, family reunion.
4. **Pet-owner humor:** relatable pet ownership followed by a real AR demo.
5. **How it works:** no app, scan QR, point at image, replay memory.
6. **Preservation value:** the difference between one photo and the video/voice/moment behind it.

### 9.3 Three first creative hypotheses

**Christmas — Grandma & grandchild**

Hook: “My mom has had this picture of her granddaughter on the shelf for two years. But I wanted to give her something more.”  
Reveal: scan the QR, point at the framed image, show a real clip of the child laughing/speaking.  
CTA: “Give them a moment they can relive.”

**Wedding — first dance**

Hook: “This is our favorite wedding photo. But the best part isn't actually in the picture.”  
Reveal: wedding photo becomes the visual target; first-dance video and audio play.  
CTA: “Keep your first dance close.”

**Pet — first day home**

Hook: “I never want to forget the day we brought him home.”  
Reveal: pet portrait triggers a real first-day-home clip.  
CTA: “Relive the moment you met.”

### 9.4 UGC and AI rules

- Use real footage for the actual QR + WebAR scan and video playback.
- AI can help brainstorm hooks, write scripts, create voiceovers, generate supporting scenes, adapt captions, and edit variants.
- Do not use AI to fake customer reactions, fake reviews, fake purchases, or claim an AR function that the real product cannot perform.
- Obtain creator permission for reposting and paid usage separately.
- Disclose gifted products or paid relationships appropriately.
- Study viral posts; do not download and repost other creators' content without rights.

### 9.5 Viral research rule from the training clip

A Hiếu's instruction, as relayed by the owner: **save any video with more than 10,000 likes into a Google Sheet.** See `vieccanlam.md` for the operational task and required columns.

One qualifying example visible in the uploaded clip:

- Platform: Instagram Reels.
- Creator: `@memora50` (verified badge visible).
- Like count shown: approximately **31K**.
- Comments shown: **242**.
- Reposts shown: **584**.
- Send/share icon count shown: approximately **7,656**.
- On-screen hook: “Don't show an Inside Out mom...” (exact capitalization/punctuation should be checked against the live reel).
- Caption CTA visible: “Comment ‘Memories’ if you think this is the cutest!!”
- Visible hashtags included `#corememory`, `#corememories`, and `#christmasornaments` (full caption not visible).
- Visual: hands opening/showing a Christmas ornament/gift object in front of a lit Christmas tree. Exact product/brand needs confirmation from the original reel.
- Tentative URL visible in the screen recording: https://www.instagram.com/reels/Df9_UYXsTae/ — verify the code/link before adding as a permanent record.
- The reel was displayed in a screen recording whose Windows taskbar date appeared as 23 Nov 2026. Recheck current metrics before relying on the counts.

Other reels visible in the clip did not meet the threshold at the time shown: one had about 180 likes and another about 10 likes. Do not add them to the >10K swipe file unless a later check shows they have crossed the threshold.

### 9.6 Important content lesson from the 31K-like example

The reel appears to combine:

- A curiosity / warning-style hook (“Don't show an Inside Out mom...”)
- A visual reveal involving a physical Christmas keepsake.
- A family/memory association (“core memory”).
- A direct comment prompt (“Comment ‘Memories’…”).
- A festive setting with clear product context.

Hypothesis to test for Keeps: a physical object + a specific memory + an emotional reveal can outperform a generic explanation of AR. Test this with original footage and original creative, not by copying the exact video.

---

## 10. US go-to-market direction

### 10.1 Initial path

- US consumer market, English-first storefront and content.
- Start with one clear moment-based offer, not a broad catalogue.
- Prefer digital-only AR activation for early validation if physical POD samples, shipping, or payment setup make the timeline too tight.
- Test one physical POD flagship product (framed print or acrylic block) only after verifying supplier, landed cost, delivery time, print surface, and AR tracking.
- Use Instagram Reels, TikTok, and YouTube Shorts for organic distribution.
- Use US nano/micro creators in the relevant niche for gifted UGC or affiliate partnerships once a sample is proven.

### 10.2 Shopify/payment constraints

The owner previously selected:

- Budget: **under USD $100** for the first test.
- Store: Shopify.
- Content: UGC-led.
- Niche decision: compare several niches / use cases before settling.

The business is operated from Vietnam. Shopify Payments availability and third-party gateway eligibility must be checked for a Vietnam-based business. Do not invent a US address, identity, or business status to bypass verification. Confirm:

- Accepted international cards.
- Vietnam-based merchant eligibility.
- Payout destination and schedule.
- Shopify third-party transaction fee.
- Gateway processing fee.
- Refund/chargeback handling.
- Any required business documents.

Do not spend the entire $100 on themes/apps. Preserve money for sample/fulfillment and first-order working capital.

### 10.3 Seasonal context

As of 27 Nov 2026, Christmas Day is 25 Dec 2026. Physical POD delivery deadlines may already be tight and depend on SKU, production location, shipping method, and ZIP code. Digital AR activation avoids physical shipping but still needs to deliver the physical QR/print/ornament separately if the customer wants one.

Never promise Christmas arrival without supplier-specific confirmation. For late-season sales, shift messaging to digital gifting, New Year keepsakes, and post-Christmas memory gifts where appropriate.

---

## 11. Strategic decisions / current stance

1. Keeps is fundamentally a **moment-preservation experience**, not a generic AR tool.
2. B2C is the first validation path because it allows Keeps to own the customer story and demonstrate willingness to pay.
3. B2B is a later distribution and recurring-revenue path for photographers, print shops, personalized gift stores, and other merchants.
4. POD should handle physical printing/shipping; Keeps should own the AR experience and customer relationship.
5. The first marketing message should be about a specific moment, not the phrase “augmented reality.”
6. No-app WebAR is valuable, but competitors already offer it. Do not call it a unique moat.
7. 5-year and 10-year plans need real long-term cost modelling and explicit terms. $50 for 10 years is rejected as too low; earlier cheap activation prices are not approved.
8. Do not build a full multi-product platform before validating one moment-based offer and getting paid orders.
9. Current owner statement: upload + payment + activation are automated already. Audit and verify before changing the system.
10. Keep the Vietnam university project history separate from US market assumptions, pricing, taxes, and fulfillment economics.

---

## 12. Source links and research trail

- Keeps website: https://keeps.vn/
- The Golden Frame pricing: https://www.thegoldenframe.com.au/landing/pricing
- The Golden Frame demo: https://www.thegoldenframe.com.au/landing/demo
- Augdepot AR albums: https://augdepot.com/products/augmented-reality-albums
- Augdepot AR photos: https://augdepot.com/products/augmented-reality-photos
- Augdepot main site: https://augdepot.com/
- Prodigi: https://www.prodigi.com/
- Gelato: https://www.gelato.com/
- Printful: https://www.printful.com/
- Instagram viral reference from uploaded training clip (verify URL): https://www.instagram.com/reels/Df9_UYXsTae/

**Source discipline:** Separate (a) owner-confirmed product facts, (b) facts observed on public competitor pages, (c) estimates from third-party tools, and (d) strategy hypotheses. Never describe a pricing hypothesis or competitor traffic estimate as verified sales data.
