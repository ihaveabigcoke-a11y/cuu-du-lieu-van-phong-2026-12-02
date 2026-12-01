# Bộ Prompt Meosu / Xưởng Lô: Kệ Gỗ Gắn Tường Cạnh Cửa Sổ (`@WallWoodPerch` — `23s`)

- **Hồ sơ nguồn:** [01-vong-cua-so-go-tuft-style.md](01-vong-cua-so-go-tuft-style.md)
- **Thời lượng tổng:** **`23s`** (`6` cảnh nối đuôi: `4s + 3s + 3s + 3s + 5s + 5s`)

## Đăng Ký Ảnh Gốc Trong Tab Nhân Vật / Assets (Meosu)

| Tag dùng trong Prompt | Nguồn ảnh upload | Vai trò |
|---|---|---|
| **`@WallWoodPerch`** | [assets/01-sku-wall-wood-perch-1.jpg](assets/01-sku-wall-wood-perch-1.jpg) | Ảnh NCC thật (`3256812217651753`): bệ tròn gỗ thông sáng nguyên khối, đệm tròn lông cừu/sherpa màu be dày, giá đỡ gỗ chữ L bắt 2 vít tường |
| **`@LivingRoomWindowWall`** | Tạo ở **Stage 1** (`[REF-ROOM]`) | Khóa cố định phòng khách ngoại ô Mỹ + mảng tường drywall trống sát cửa sổ `double-hung` |
| **`@TabbyCat`** | Tạo ở **Stage 1** (`[REF-CAT]`) | Khóa cố định 1 chú mèo tabby cam-kem xuyên suốt 6 cảnh |

---

## Stage 1 — Ảnh Gốc Đồng Nhất (`[REF-* | 9:16 | image]`)

```text
[REF-ROOM | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Straight-on eye-level iPhone 15 Pro home photo, natural indoor lighting.
Setting: Warm American suburban living room on a cold winter morning. Empty smooth matte off-white painted drywall wall section directly beside a white-trimmed double-hung window with muntin grids looking out onto a frosty suburban yard. Tall white 4-inch wooden baseboards meet warm oak hardwood flooring and a neutral woven area rug. Edge of an upholstered beige sofa with a chunky-knit throw blanket draped casually over the arm sits below. In the far background corner, a softly blurred Christmas tree glows gently with warm 2700K fairy lights. Lived-in home details like a ceramic coffee mug on a side table.
Constraints:
- Strictly American suburban architecture; zero glossy 60x60 floor tiles, zero wall-mounted AC units, zero window security bars, zero European tilt-turn windows.
- Wall space beside the window MUST be empty with zero shelf, perch, or screws installed yet.
- Natural casual phone photo look, mixed crisp winter window daylight and warm 2700K indoor lamp light; no studio glow or on-screen text.
```

```text
[REF-CAT | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Eye-level iPhone home photo, sharp full-body focus.
Subjects: One adult fluffy ginger-and-cream tabby cat (about 11 lbs) standing naturally and looking slightly right.
Setting: Standing on a plain smooth solid light-gray studio seamless floor in front of an empty solid matte light-gray wall background with zero furniture, zero windows, zero plants, and zero room decor.
Constraints:
- Plain solid light-gray background ONLY so room context comes strictly from @LivingRoomWindowWall in video shots.
- Natural fur texture and realistic anatomy (four paws, single tail, clear ears and whiskers).
- No collars with readable text, no watermarks, no on-screen text.
```

---

## Stage 2 — Bộ Prompt Video (`[S1]` – `[S6]`, tổng `23s`)

```text
[S1-V2 | 4s | 9:16]
Create a vertical 9:16 video, exactly 4 seconds.
References: @LivingRoomWindowWall; @TabbyCat.
Camera: Casual handheld vertical iPhone shot angled at the white-trimmed double-hung window in @LivingRoomWindowWall, natural slight handheld motion with a sudden startled downward camera jerk when the perch collapses.
Subjects: @TabbyCat leaping onto an old cheap gray fabric cat window hammock attached strictly to the cold glass windowpanes using clear transparent plastic suction cups.
Setting: Slightly bright overcast winter daylight pouring through the double-hung window in @LivingRoomWindowWall, matte drywall beside the window, oak hardwood floor below, blurred Christmas tree lights in the far room edge.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure with slightly bright winter window daylight. From 0 to 1.2 seconds, @TabbyCat jumps up onto a cheap thin gray fabric window hammock stuck strictly to the frosty glass panes with clear transparent plastic suction cups. From 1.2 to 4 seconds, the clear suction cups suddenly pop completely loose off the icy window glass all at once; the entire fabric hammock and plastic frame crash all the way down onto the oak hardwood floor while @TabbyCat drops down safely onto four paws and immediately bolts sideways out of the frame as the phone camera jerks down reacting to the fall.
Constraints:
- Clear transparent suction cups attached ONLY to the glass windowpane; NEVER red suction cups and NEVER stuck to the painted drywall.
- Do NOT show @WallWoodPerch yet; entire cheap hammock MUST fall completely off the glass down to the floor.
- Natural fast cat bolt and realistic gravity; no on-screen text or watermarks.
Overlay: Cold glass drops suction perches
```

```text
[S2 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @LivingRoomWindowWall; @WallWoodPerch.
Camera: Close-medium POV iPhone shot angled toward the empty matte drywall right beside the white-trimmed double-hung window.
Subjects: Owner's hands wearing a casual grey knit sweater sleeve using a cordless screwdriver.
Setting: The exact drywall space right beside the double-hung window in @LivingRoomWindowWall.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner holds @WallWoodPerch firmly against the matte off-white drywall right beside the white window trim and drives the second brass wood screw cleanly into the lower hole of the solid pine L-shaped wall bracket.
Constraints:
- Match @WallWoodPerch exactly: natural light pine round wooden base, L-shaped wooden wall bracket with curved gussets and two wall screw holes, thick beige sherpa cushion on top; NO suction cups and NO window sill clamp.
- Natural 5-finger hand anatomy and realistic screwdriver motion.
- No on-screen text or watermarks.
Overlay: Wall mounted with solid screws
```

```text
[S3 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @LivingRoomWindowWall; @WallWoodPerch.
Camera: Tight handheld close-up phone shot moving slowly from the wooden edge up onto the top cushion of @WallWoodPerch mounted beside the window.
Subjects: Owner's right hand gently inspecting the materials.
Setting: @WallWoodPerch mounted on the drywall next to the double-hung window in @LivingRoomWindowWall, sunlit winter window light grazing the wood grain.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner's fingertips glide smoothly along the curved solid light pine wood platform edge and under-bracket, then press firmly down into the thick beige plush sherpa round pad so the soft fleece visibly compresses and rebounds.
Constraints:
- Match @WallWoodPerch color, wood grain, L-bracket shape, and beige plush sherpa texture identically; do not invent extra metal bars or dark stain colors.
- Realistic 5-finger hand anatomy and natural winter sunlight highlights.
- No on-screen text or watermarks.
Overlay: Solid pine and plush sherpa
```

```text
[S4 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @LivingRoomWindowWall; @WallWoodPerch.
Camera: Medium side-angle handheld phone shot showing the L-bracket against the drywall beside the double-hung window.
Subjects: Owner's hand pushing and firmly tapping down three times on top of the beige cushion.
Setting: Exact same wall corner beside the window in @LivingRoomWindowWall.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner presses hard downward and slaps the top beige sherpa pad of @WallWoodPerch three solid times to test strength; the solid pine shelf and wall bracket stay completely rigid and motionless against the drywall with zero sag or wobble.
Constraints:
- @WallWoodPerch MUST remain rock-solid mounted to the wall via its wooden L-bracket; match exact proportions from supplier photo.
- Realistic hand pressure physics and crisp drywall shadow.
- No on-screen text or watermarks.
Overlay: Zero wobble on drywall
```

```text
[S5 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @LivingRoomWindowWall; @TabbyCat; @WallWoodPerch.
Camera: Medium handheld phone shot framing @WallWoodPerch beside the bright double-hung window, subtle natural breathing motion.
Subjects: @TabbyCat jumping up and settling in for one continuous 5-second sequence.
Setting: Sunlit winter window corner in @LivingRoomWindowWall; frosty suburban yard visible through the white muntin window panes right beside the mounted perch.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. @TabbyCat springs effortlessly from the sofa arm onto the beige plush top of @WallWoodPerch, turns around once while kneading the soft fleece cushion with front paws, and curls up comfortably facing the sunny winter window.
Constraints:
- Continuous smooth cat motion; @WallWoodPerch stays completely stable on the wall with zero bending.
- Match @TabbyCat fur markings and @WallWoodPerch beige pad plus pine L-bracket identically.
- No on-screen text or watermarks.
Overlay: Instant favorite winter spot
```

```text
[S6 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @LivingRoomWindowWall; @TabbyCat; @WallWoodPerch.
Camera: Wide casual handheld phone shot stepping slightly back to frame the full cozy American suburban living room corner.
Subjects: @TabbyCat curled asleep peacefully on top of @WallWoodPerch beside the window.
Setting: Warm late-afternoon glow in @LivingRoomWindowWall; overhead lights off, soft warm 2700K fairy lights twinkling on the Christmas tree in the far corner, chunky-knit blanket on beige sofa below, crisp white baseboards visible.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Slow natural handheld drift showing @TabbyCat half-asleep blinking slowly in comfort on @WallWoodPerch beside the frosted window while warm Christmas tree lights shimmer softly across the American living room.
Constraints:
- Match @WallWoodPerch, @TabbyCat, and @LivingRoomWindowWall seamlessly with prior shots; keep product modest and authentic, zero neon glow.
- Natural fur texture and realistic warm 2700K indoor exposure.
- No on-screen text or watermarks.
Overlay: Best Christmas gift for cats
CTA: COMMENT PERCH at y=74%
```
