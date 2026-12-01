# Bộ Prompt Meosu / Xưởng Lô: Máy Cho Ăn Camera Đen Nhám (`@BlackCameraFeeder` — `24s`)

- **Hồ sơ nguồn:** [02-may-cho-an-camera-4l.md](02-may-cho-an-camera-4l.md)
- **Thời lượng tổng:** **`24s`** (`6` cảnh nối đuôi: `4s + 4s + 3s + 3s + 5s + 5s`)
- **Lưu ý trung thực:** Thân máy **MÀU ĐEN NHÁM**, **1 bát inox vuông bo góc**, **KHÔNG ghi `"4L"` hay `"5GHz"`** trên chữ đè trước khi kiểm mẫu thật.

## Đăng Ký Ảnh Gốc Trong Tab Nhân Vật / Assets (Meosu)

| Tag dùng trong Prompt | Nguồn ảnh upload | Vai trò |
|---|---|---|
| **`@BlackCameraFeeder`** | [assets/02-sku-black-camera-feeder-1.jpg](assets/02-sku-black-camera-feeder-1.jpg) | Ảnh NCC thật (`3256812538798254`): thân cột vuông bo góc màu đen nhám, chân sau nghiêng, 1 bát inox vuông bo góc trong khay đế đen, ống kính camera tròn hướng xuống ngay trên máng hạt, nắp phẳng có chốt gài bên hông |
| **`@KitchenCorner`** | Tạo ở **Stage 1** (`[REF-KITCHEN]`) | Khóa cố định bếp mở kiểu Mỹ + phào trắng cao + ánh cây thông Noel góc phòng khách liên thông |
| **`@EntrywayDoor`** | Tạo ở **Stage 1** (`[REF-ENTRY]`) | Khóa cố định cửa chính nhà ngoại ô Mỹ buổi tối có tuyết nhẹ ngoài kính (riêng cho `[S1]`) |
| **`@DomesticCat`** | Tạo ở **Stage 1** (`[REF-CAT]`) | Khóa cố định 1 chú mèo mướp xám-trắng xuyên suốt 6 cảnh |

---

## Stage 1 — Ảnh Gốc Đồng Nhất (`[REF-* | 9:16 | image]`)

```text
[REF-ENTRY | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Eye-level iPhone 15 Pro home photo inside an American suburban front entryway at winter dusk.
Setting: Painted navy-blue wooden front door with frosted glass sidelight showing gentle evening snow outside, woven evergreen Christmas wreath hanging on the upper glass, matte off-white drywall, tall white 4-inch baseboards, oak hardwood floor with a grey woven doormat. Empty metal pet bowl resting on a silicone feeding mat by the wall near the coat rack. Warm 2700K sconce light on wall.
Constraints:
- Authentic US suburban entryway; zero glossy 60x60 tiles, zero sliding iron gates.
- Natural casual phone lighting; no on-screen text or watermarks.
```

```text
[REF-KITCHEN | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Eye-level iPhone home photo framing an open-concept American suburban kitchen corner into living room.
Setting: Smooth matte warm-white drywall meeting tall white 4-inch wooden baseboards and oak hardwood flooring, empty wall spot beside crisp white Shaker cabinets and a white quartz kitchen island with stainless steel appliances in background. Warm yellow under-cabinet LED strip lighting turned on while ceiling lights remain dimmed; softly blurred Christmas tree glowing with warm 2700K fairy lights visible in the adjoining living area.
Constraints:
- Strictly American open-concept Shaker kitchen; zero mini-split wall AC units, zero tiled kitchen walls, zero glossy porcelain floor tiles.
- Wall floor spot beside the cabinet MUST be clear with NO pet feeder placed yet.
- Natural mixed warm 2700K evening exposure; no on-screen text.
```

```text
[REF-CAT | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Eye-level iPhone home photo, sharp full-body focus.
Subjects: One sleek silver-and-white domestic tabby cat (about 10 lbs) sitting alertly with bright green eyes.
Setting: Sitting on a plain smooth solid light-gray seamless floor against an empty solid matte light-gray wall background with zero furniture, zero appliances, and zero room details.
Constraints:
- Plain solid light-gray background ONLY so lighting and room architecture come cleanly from @KitchenCorner and @EntrywayDoor.
- Natural fur texture and realistic anatomy (four paws, single tail, realistic whiskers).
- No readable tags, no on-screen text or watermarks.
```

---

## Stage 2 — Bộ Prompt Video (`[S1]` – `[S6]`, tổng `24s`)

```text
[S1-A2 | 4s | 9:16]
Create a vertical 9:16 video, exactly 4 seconds.
References: @KitchenCorner; @DomesticCat.
Camera: Handheld low-angle vertical phone video looking across the oak floor and lower Shaker cabinets in dimly lit @KitchenCorner, slight natural low-light handheld sway.
Subjects: Hungry @DomesticCat pacing impatiently around an empty silver metal cat bowl beside a small light-brown cardboard cat treat box resting near the lower Shaker cabinet edge.
Setting: @KitchenCorner in quiet late evening darkness with only warm under-cabinet LED strips and distant blurred Christmas tree fairy lights illuminating the oak hardwood planks and tall white baseboards.
Prompt: Shot on iPhone, casual home video, handheld camera, natural dim evening exposure with warm under-cabinet light and distant blurred Christmas tree glow. From 0 to 1.8 seconds, hungry @DomesticCat paws aggressively at an empty silver metal food bowl on the oak floor and shoves it sliding noisily across the wood planks. From 1.8 to 4 seconds, frustrated @DomesticCat rears up against the lower white Shaker cabinet edge and knocks a light brown cardboard cat treat box tumbling off onto the hardwood floor with a messy clatter.
Constraints:
- ZERO human faces, ZERO people, ZERO gift boxes, ZERO snow inside the house, and do NOT show @BlackCameraFeeder yet.
- Match @KitchenCorner oak floor, white baseboards, Shaker cabinets, and @DomesticCat fur pattern identically.
- Natural feline physics and realistic cardboard box tumble; no on-screen text or watermarks.
Overlay: What my cat does when I'm late
```

```text
[S1-B2 | 4s | 9:16]
Create a vertical 9:16 video, exactly 4 seconds.
References: @DomesticCat.
Camera: Groggy low-angle handheld vertical phone POV from near the floor in a dim pre-dawn American suburban bedroom hallway, subtle natural low-light shadow softness and slight handheld shake.
Subjects: Hungry @DomesticCat standing and scratching impatiently at a closed bedroom door beside an empty silver metal food bowl.
Setting: Closed white six-panel wooden American bedroom door, smooth matte off-white drywall, tall white 4-inch wooden baseboards, warm oak hardwood floor lit only by faint cool pre-dawn blue-gray light filtering from a hallway window.
Prompt: Shot on iPhone, casual home video, handheld camera, natural low-light pre-dawn exposure. From 0 to 2 seconds, hungry @DomesticCat stands on hind legs frantically scratching rapidly with both front paws against the bottom of the closed white wooden bedroom door demanding breakfast. From 2 to 4 seconds, @DomesticCat spins impatiently to an empty silver metal food bowl beside the white baseboard and bats it hard with one front paw, flipping the metal bowl upside down skidding across the oak hardwood floor.
Constraints:
- ZERO human faces, ZERO people, ZERO indoor snow, ZERO glossy 60x60 tiles, and do NOT show @BlackCameraFeeder yet.
- Match @DomesticCat silver-white tabby markings identically; realistic 4-paw anatomy and real metal bowl flip physics.
- No on-screen text or watermarks.
Overlay: 5am every single morning
```

```text
[S2 | 4s | 9:16]
Create a vertical 9:16 video, exactly 4 seconds.
References: @KitchenCorner; @BlackCameraFeeder.
Camera: Medium-close handheld phone shot angled slightly down beside @BlackCameraFeeder placed against the white baseboard in @KitchenCorner.
Subjects: Owner's hands unclipping the side lid latch and pouring dry kibble.
Setting: Warm under-cabinet LED glow in @KitchenCorner beside the white Shaker cabinets.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner unclips the side latch on the flat matte-black top lid of @BlackCameraFeeder, lifts the lid, pours standard medium-brown dry cat kibble smoothly from a scoop until the black hopper is full, then places the lid back and snaps the side clip shut firmly.
Constraints:
- Match @BlackCameraFeeder from supplier photo EXACTLY: matte charcoal-black rounded-square vertical tower, angled rear legs, single stainless-steel rounded-square bowl in black tray, centered circular lens above chute, flat matte-black lid with side latch (NEVER white housing, NEVER dual bowls).
- Natural 5-finger hand anatomy and realistic dry kibble physics.
- No brand text on screen, no on-screen text or watermarks.
Overlay: Days of fresh dry food
```

```text
[S3 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @KitchenCorner; @BlackCameraFeeder; @DomesticCat.
Camera: Tight over-the-hand POV phone shot framing an iPhone held by the owner inside a cozy living room.
Subjects: Owner's thumb tapping a blue feed icon on a clean phone app screen showing a live downward wide-angle view of @DomesticCat sitting next to the stainless-steel bowl of @BlackCameraFeeder.
Setting: Softly blurred living room background with warm 2700K Christmas tree lights and dinner guests blurred in the distance.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Held inside a relative's warm holiday living room, the owner's thumb taps once on the live-view feed button on the smartphone screen; the live camera feed inside the phone screen matches @KitchenCorner angle looking down at @DomesticCat waiting by @BlackCameraFeeder.
Constraints:
- Phone screen graphic MUST look realistic with slightly glossy screen glare, NOT overly slick graphic print; NO fake capacity numbers like "4L" or "5GHz".
- Realistic 5-finger hand grip and natural warm indoor background blur.
- No watermarks or added subtitles.
Overlay: Check in live from anywhere
```

```text
[S4 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @KitchenCorner; @BlackCameraFeeder.
Camera: Medium-low straight-on iPhone shot framing the lower body and bowl of @BlackCameraFeeder against the tall white baseboard in @KitchenCorner.
Subjects: Crisp mechanical portion drop of standard dry kibble.
Setting: Quiet evening inside @KitchenCorner lit by soft warm under-cabinet LED glow and distant 2700K holiday tree light.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. A tiny green status dot glows gently on the front matte-black control band of @BlackCameraFeeder, and a measured handful of dry brown kibble drops cleanly down the dark dispensing chute directly into the single rounded-square stainless steel bowl inside the black base tray.
Constraints:
- Match @BlackCameraFeeder exactly: matte-black square column, angled rear legs, centered small circular lens above chute, SINGLE silver rounded-square stainless steel bowl (NO dual bowl, NO white plastic).
- Realistic dry kibble bounce inside the steel bowl with zero floating pellets.
- No on-screen text or watermarks.
Overlay: Auto portion right on time
```

```text
[S5 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @KitchenCorner; @BlackCameraFeeder; @DomesticCat.
Camera: Low handheld phone shot at bowl level beside @BlackCameraFeeder in @KitchenCorner, slight natural handheld drift.
Subjects: @DomesticCat trotting up eagerly and eating dry kibble smoothly for 5 continuous seconds.
Setting: Warm oak hardwood floor next to the tall white baseboard in @KitchenCorner.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. @DomesticCat walks calmly up to the silver stainless-steel bowl of @BlackCameraFeeder, sniffs once with happy tail upright, and eats the dry kibble smoothly and continuously without hesitation for the entire 5-second shot.
Constraints:
- Match @BlackCameraFeeder (matte-black body, single stainless bowl, downward front lens) and @DomesticCat fur pattern identically.
- Realistic feline chewing motion and steady floor contact; zero weird ear or tail morphing.
- No on-screen text or watermarks.
Overlay: No 5am meows or missed meals
```

```text
[S6 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @KitchenCorner; @BlackCameraFeeder; @DomesticCat.
Camera: Wide casual handheld phone shot stepping back to connect the open Shaker kitchen corner and warm living area.
Subjects: @DomesticCat curled peacefully on a woven runner rug beside @BlackCameraFeeder after finishing dinner.
Setting: Open-concept @KitchenCorner at night; ceiling lights off, warm under-cabinet glow and softly twinkling 2700K Christmas tree lights across the oak floor.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Slow handheld pan across @KitchenCorner showing @BlackCameraFeeder sitting cleanly against the white baseboard while a well-fed @DomesticCat relaxes calmly nearby beneath warm holiday tree lights.
Constraints:
- Match @BlackCameraFeeder exact matte-black silhouette, @DomesticCat, and @KitchenCorner seamlessly.
- Zero glowing neon rays or fake lens flares; authentic warm 2700K evening phone exposure.
- No on-screen text or watermarks.
Overlay: 2-day US shipping for Christmas
CTA: COMMENT FEEDER at y=74%
```
