# VIEC CAN LAM — Antigravity Task Queue

> Workspace handoff for Antigravity. Read `keeps.md` first.  
> Last updated: 27 November 2026.  
> Main goal: prepare Keeps for US consumer validation and dropshipping/POD research, while collecting viral content references systematically.

## Operating rules for Antigravity

1. Read `keeps.md` and inspect the current project/repository before editing anything.
2. Do not rebuild working functionality just because it is unfamiliar. Audit the existing upload → payment → activation flow first.
3. Preserve existing architecture unless there is a demonstrated technical reason to change it.
4. Separate verified facts, third-party estimates, assumptions, and recommendations.
5. Do not claim that every ornament/print is AR-compatible. Verify target-image requirements and physical surfaces.
6. Do not copy or repost creators' videos without rights. Save references and create original adaptations.
7. Keep the first experiment within the owner's initial budget of **under USD $100**. No paid ads or paid creator packages before validation.

---

## P0 — Audit current Keeps system and US readiness

### Tasks

- [ ] Inspect the current repository, README, `AGENTS.md`, `CLAUDE.md`, environment/config files, deployment configuration, and existing tests.
- [ ] Map the actual end-to-end customer journey: upload → payment → AR target/media processing → activation → QR/link delivery → end-user scan.
- [ ] Verify the owner's statement that upload, payment, and activation are already automated. Identify exactly which steps are automated and which still require manual review.
- [ ] Test one complete order in a safe test environment; do not create a real paid order unless explicitly authorized.
- [ ] Confirm whether the current customer QR opens a private AR page and then activates image tracking, or whether it only opens a video. Document the actual flow.
- [ ] Confirm whether one activation supports one image + one video, or multiple images/videos.
- [ ] Record current upload limits: video size, video duration, image size, supported formats, resolution, and any compression/transcoding behavior.
- [ ] Confirm current hosting/storage cost per active memory per month and estimate 5-year and 10-year cost, including backups, bandwidth, database, monitoring, domain, AR vendor costs, and support.
- [ ] Test iPhone Safari and Android Chrome: QR scan, camera permissions, image tracking, video playback/audio, retry behavior, and poor-light conditions.
- [ ] Verify privacy/security: private links, access controls, URL guessing, customer media ownership, deletion, export, backup, and data-retention behavior.
- [ ] Identify whether a QR sticker on the back is needed, or whether a QR can be provided as a printable file.

### Deliverables

- [ ] `docs/current-system-audit.md` — actual architecture and end-to-end flow.
- [ ] `docs/ar-compatibility.md` — surfaces, image-target requirements, device/browser test matrix.
- [ ] `docs/preservation-cost-model.md` — cost per activation over 1, 5, and 10 years.
- [ ] List blockers that prevent US customers from uploading, paying, and activating without human help.

---

## P0 — Research and build the viral-content Google Sheet

### Requirement from A Hiếu

**Any video with more than 10,000 likes must be saved into Google Sheets.** Treat this as a strict threshold: likes must be greater than 10,000. A video with 10,000 or fewer likes does not qualify unless it later crosses the threshold.

### Sheet to create

Suggested file/tab name: **Keeps — US Viral Content Swipe File**.

Create one row per qualifying video. Track the source link and observed metrics; do not merely paste screenshots without analysis.

### Required columns

1. Date added.
2. Date metrics checked.
3. Platform (Instagram Reels / TikTok / Facebook Reels / YouTube Shorts).
4. Original post URL.
5. Creator / account handle.
6. Creator country or audience market, if verifiable.
7. Follower count, if visible.
8. Views, if visible.
9. Likes.
10. Comments.
11. Shares / reposts / sends, if visible.
12. Video duration.
13. Product / category shown.
14. Occasion or moment (Christmas, wedding, baby milestone, pet memory, anniversary, memorial, etc.).
15. Opening hook / on-screen text.
16. Caption and CTA.
17. Video structure with timestamps (hook → setup → reveal/demo → emotional payoff → CTA).
18. Core emotion (nostalgia, surprise, humor, joy, grief, family bond, etc.).
19. Content format (UGC, unboxing, product demo, POV, before/after, storytelling, reaction, tutorial, aesthetic montage).
20. Why it may have performed well (hypothesis, not fact).
21. Relevance to Keeps.
22. Original Keeps adaptation idea (new concept, not a copy).
23. US market relevance.
24. Rights status (reference only / creator permission requested / usage license received).
25. Screenshot or evidence location.
26. Notes / next action.

### Strict collection workflow

- [ ] Search Instagram, TikTok, Facebook Reels, and YouTube Shorts for content in relevant US gifting and memory niches.
- [ ] Relevant search themes: personalized Christmas ornaments, Christmas memory keepsakes, core memory gifts, family photo gifts, grandparents gifts, wedding first dance, wedding vows, baby first steps, pet first day home, pet memorial gifts, AR photo frames, photo-to-video gifts, personalized photo albums.
- [ ] Only add videos with **more than 10K likes**.
- [ ] Record likes and other visible metrics as displayed on the capture date. Metrics change; do not treat them as permanent.
- [ ] Save a screenshot showing the like count and account name.
- [ ] Verify the post link opens the original video. If the URL is unclear or inaccessible, mark it `LINK NEEDS VERIFICATION`; do not guess.
- [ ] Analyze the hook, story, product reveal, emotional payoff, and CTA.
- [ ] Do not confuse views with likes. The rule is based on likes.
- [ ] Do not infer sales from likes. This is a creative-research sheet, not a sales database.
- [ ] Never download/repost copyrighted content without permission. The sheet is a swipe file for research and original creative adaptation.

### Seed record from the uploaded clip

The uploaded video `KEEPS REVIEW DROPSHIPPING.mp4` is a 166-second screen recording of a Facebook Live / browser walkthrough. The current extraction is from visible screens and on-screen text; the live narration has not been fully transcribed. Do not infer extra rules from the speaker unless confirmed separately. The opening seconds show the Keeps homepage and its moment categories (Travel, Anniversary, Timeline, Memories, Family, Friends).

The clip contains an Instagram Reel from verified account `@memora50` that visibly meets the threshold.

| Field | Observation in the clip |
|---|---|
| Platform | Instagram Reels |
| Account | `@memora50` (verified badge visible) |
| Likes | Approximately **31K** |
| Comments | 242 |
| Reposts | 584 |
| Sends/share icon | Approximately 7,656 |
| On-screen hook | “Don't show an Inside Out mom...” (verify exact wording on original post) |
| Visible caption CTA | “Comment ‘Memories’ if you think this is the cutest!!” |
| Visible hashtags | `#corememory`, `#corememories`, `#christmasornaments` (caption is truncated) |
| Visual | Hands reveal/open a Christmas ornament or memory keepsake in front of a lit Christmas tree; exact product and brand need verification |
| Approximate screen-recording date | Windows taskbar in clip appears to show 23 Nov 2026; verify if possible |
| Tentative URL | `https://www.instagram.com/reels/Df9_UYXsTae/` — verify before treating as exact |
| Keeps learning | Curiosity hook + physical keepsake reveal + “core memory” emotion + comment CTA. Test this structure with original Keeps AR footage, not a copy. |

**Important:** Counts above are observations from the uploaded screen recording, not current metrics. Re-open the source post and refresh the row before using it in a report.

### Non-qualifying examples visible in the clip

- One Instagram Reel showed about 180 likes and the hook “Which one are you right now? Be honest!!!” — below the 10K threshold at the time of the recording.
- Another Reel showed about 10 likes and “POV: Perfect Christmas Gift” with a small purple consumer device — below the threshold at the time of the recording.
- Do not add these to the qualifying sheet unless a later check confirms they have passed 10K likes.

### Deliverables

- [ ] Create the Google Sheet and add the seed `@memora50` record after verifying its URL and current metrics.
- [ ] Add a filter/view for `Likes > 10,000`.
- [ ] Add a column/tag for `Keeps relevance`: High / Medium / Low.
- [ ] Add a separate tab for content concepts derived from the swipe file, with original Keeps hooks and scripts.
- [ ] Provide the Google Sheet link in the final handoff.

---

## P1 — US POD supplier and product research

### Goal

Keep owns AR and customer experience. A print-on-demand partner makes and ships the physical item. Do not turn Keeps into a print factory.

### Providers to compare

- Prodigi — https://www.prodigi.com/
- Gelato — https://www.gelato.com/
- Printful — https://www.printful.com/

### Product categories to research

- [ ] Framed prints / photo frames.
- [ ] Acrylic photo blocks / acrylic prisms.
- [ ] Canvas and wall art.
- [ ] Wedding albums / photo books.
- [ ] Christmas ornaments.
- [ ] Cards / invitations.
- [ ] Pet/family keepsakes.

### Comparison fields

For each exact SKU, capture:

- Product URL and provider.
- US production location / fulfillment route.
- Base product price.
- Shipping to at least 2 US ZIP codes (one East Coast, one West Coast).
- Total landed cost before customer pays.
- Production time and carrier estimate.
- Shopify/API integration method.
- Personalization/image upload workflow.
- Returns/reprints policy.
- Packaging and gift options.
- Print surface: matte, satin, glossy, metallic, textured, acrylic, glass, ceramic.
- Whether Keeps image tracking works reliably on a sample of that surface.
- Sample cost and shipping cost.

Do not treat an entire provider as “AR compatible.” Compatibility must be validated per SKU/surface/size.

### Initial priority

1. Framed photo print — likely easiest to align with flat image tracking.
2. Acrylic photo block — potentially premium, but test tracking/reflections.
3. Wedding album — higher-value multi-page use case; more implementation and QA.
4. Ornament — strong seasonal content; small/curved/glossy surfaces need careful testing.

### Deliverables

- [ ] `research/us-pod-provider-comparison.md`.
- [ ] Spreadsheet with exact SKU-level landed-cost comparison.
- [ ] One recommended sample SKU, with justification and no unsupported delivery claims.

---

## P1 — Validate US consumer offer and pricing

### Customer segments to test

- Grandparents receiving family/baby memories.
- Wedding couples receiving first dance / vow memories.
- Pet owners preserving the first day home / first Christmas.

### Landing-page angle tests

- [ ] “Give Grandma a moment she can relive.”
- [ ] “Keep your first dance close.”
- [ ] “Relive the day you brought them home.”

### Pricing research

- [ ] Benchmark exact product scope and preservation term against The Golden Frame and Augdepot.
- [ ] Distinguish one image/one video from multi-page albums.
- [ ] Calculate unit economics at 5-year and 10-year preservation.
- [ ] Model storage, bandwidth, backups, AR provider/license, support, migrations, payment fees, refunds, and contingency.
- [ ] Test willingness to pay; do not adopt the earlier $50 / 10-year idea.
- [ ] Treat $99 / 5-year, $149 / 10-year, and $299–399 album as hypotheses only until validated.
- [ ] Avoid “lifetime” until the legal/operational scope is clear.

### Payment and storefront readiness

- [ ] Confirm a payment gateway accepts a Vietnam-based business selling to US consumers.
- [ ] Confirm USD checkout, international cards, payout destination, transaction fees, refunds and chargebacks.
- [ ] Use the real business location and documents. Do not fabricate US credentials.
- [ ] Build US English product page, FAQ, privacy policy, terms, refund policy, preservation-term explanation, and contact details.
- [ ] Clearly say no app is required, but camera permission is needed for WebAR.
- [ ] Clearly explain QR activation versus image tracking.

---

## P1 — US UGC / organic content production

### First three hero creatives

1. **Christmas / Grandma & grandchild** — “My mom has had this picture of her granddaughter on the shelf for two years. But I wanted to give her something more.” Show the actual QR/WebAR flow and the child's real memory video.
2. **Wedding / first dance** — “This is our favorite wedding photo. But the best part isn't actually in the picture.” Show the actual first-dance video appearing over the photo.
3. **Pet / first day home** — “I never want to forget the day we brought him home.” Show the actual memory video over a pet portrait/ornament.

### Production rules

- [ ] Use real footage of a person scanning QR and opening the live Keeps AR experience.
- [ ] Use a real compatible image target and a real video uploaded through the Keeps flow.
- [ ] Capture screen/camera view so viewers understand what changes.
- [ ] Use AI for script variants, subtitles, voiceovers, supporting scenes, and edit suggestions.
- [ ] Do not use AI-generated fake reactions, fake testimonials, or fabricated reviews.
- [ ] Contact nano/micro creators in the US with relevant audiences; gifted collaborations or affiliate deals first, not paid packages.
- [ ] Obtain explicit content reuse permission and separate paid-ad usage rights.
- [ ] Check creator disclosure requirements for gifted/affiliate content.
- [ ] Post organic versions and compare watch retention, shares, profile visits, product clicks, checkout starts, and purchases.

### Content testing cadence

Start with 1–2 posts/day across TikTok, Instagram Reels, and YouTube Shorts. Recut only after identifying promising hooks. A high-view video without product clicks or purchase intent is not automatically a winning ad.

---

## P2 — B2B pilot after B2C proof

Potential partners:

- Wedding photographers and studios.
- Photo print shops.
- Personalized gift shops / Etsy sellers.
- Pet portrait businesses.
- Wedding album makers.
- Event invitation and stationery businesses.

Potential B2B value proposition:

> “Keeps turns your existing photo products into no-app AR memory experiences, without you building AR infrastructure.”

Possible feature set to validate:

- Merchant dashboard.
- White-label customer experience.
- API / Shopify app or simple order integration.
- Batch creation of AR experiences.
- Unique QR/link generation.
- Usage analytics.
- Merchant-managed customer support / permissions.

Do not build the full SaaS dashboard before 3–5 businesses have agreed to test and at least a few have paid. First test a manually assisted pilot using existing automation.

---

## Suggested Antigravity execution order

1. Complete P0 system audit and AR compatibility QA.
2. Create the viral-content Google Sheet and add the verified `@memora50` seed reel.
3. Research exact US POD SKUs and landed costs.
4. Confirm US payment eligibility and storefront readiness.
5. Build one US landing page for one moment-based offer.
6. Produce three real AR demo creatives and recruit a small number of UGC creators.
7. Validate paid orders and contribution margin before expanding products or building B2B SaaS.

## Definition of done for this handoff

- [ ] `keeps.md` understood and used as project context.
- [ ] Current Keeps system audit completed without unnecessary rebuild.
- [ ] Google Sheet created, linked, and contains only videos with >10K likes.
- [ ] Seed reel URL/metrics verified or explicitly marked unverified.
- [ ] US POD provider comparison completed at SKU level.
- [ ] US payment path and checkout tested.
- [ ] One moment-based US offer and three UGC creatives ready for validation.
- [ ] No unverified claim about sales, compatibility, delivery, 5/10-year preservation, or lifetime hosting.
