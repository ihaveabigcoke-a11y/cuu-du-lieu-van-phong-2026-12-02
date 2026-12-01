# Bộ Prompt Meosu / Xưởng Lô: Ghế Xe Hơi Chó Mèo (`@QuiltedCarSeat` — `23s`)

- **Hồ sơ nguồn:** [03-ghe-xe-hoi-cho-meo-quilted.md](03-ghe-xe-hoi-cho-meo-quilted.md)
- **Thời lượng tổng:** **`23s`** (`6` cảnh nối đuôi: `4s + 3s + 3s + 3s + 5s + 5s`)
- **Ràng buộc SKU & An Toàn Bắt Buộc:**
  - Màu sắc thật từ ảnh Everful `EVFPP44K5M`: **ngoài đen chần bông ô quả trám, lòng trong lót nhung nâu caramel chần bông**, 2 khuyên D + 2 dây đeo tựa đầu đen, 2 dây đai an toàn móc kim loại bên trong. **Không có khóa kéo tháo vỏ.**
  - Chỉ quay **chó nhỏ `< 10kg` (`@SmallPoodle`)** khớp kích thước `53 × 46 × 32 cm`.
  - `[S1]` dùng kỹ thuật **`Cut-on-Action` (Smash Cut)**: cắt cứng đúng tích tắc bé Poodle bật ra ở mép cửa sổ mở, **tuyệt đối không quay rơi xuống đường hay va chạm**.

## Đăng Ký Ảnh Gốc Trong Tab Nhân Vật / Assets (Meosu)

| Tag dùng trong Prompt | Nguồn ảnh upload | Vai trò |
|---|---|---|
| **`@QuiltedCarSeat`** | [assets/03-sku-everful-carseat.jpg](assets/03-sku-everful-carseat.jpg) | Ảnh NCC thật (`EVFPP44K5M`): vỏ ngoài đen chần bông ô quả trám, lót trong nhung nâu caramel chần bông, 2 dây tựa đầu móc D-ring đen, 2 dây đai an toàn khóa móc kim loại bên trong |
| **`@CarBackseat`** | Tạo ở **Stage 1** (`[REF-CAR]`) | Khóa cố định hàng ghế sau xe SUV Mỹ bọc da đen có 2 thanh kim loại tựa đầu rõ + hộp quà Noel đỏ |
| **`@SmallPoodle`** | Tạo ở **Stage 1** (`[REF-DOG]`) | Khóa cố định 1 bé Toy Poodle màu mơ (`< 10kg`, đeo yếm ngực đen nhỏ) trên nền xám trơn |

---

## Stage 1 — Ảnh Gốc Đồng Nhất (`[REF-* | 9:16 | image]`)

```text
[REF-CAR | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Handheld iPhone 15 Pro interior car photo taken from the front passenger perspective looking back at the rear bench seat of a modern American SUV.
Setting: Clean black leather rear bench seat with visible twin metal headrest posts on the passenger-side rear seat, black all-weather rubber floor mats below. A holiday gift box wrapped in matte red paper with twine rests neatly on the far left of the bench seat. Through the side rear window, a bright crisp winter American suburban street with white clapboard houses and bare deciduous trees is visible.
Constraints:
- Empty rear passenger-side black leather bench seat with NO dog car seat installed yet.
- Authentic US SUV rear cabin proportions and headrest posts; zero fake studio lighting or blurred stock backdrop.
- No brand emblems in sharp focus, no on-screen text or watermarks.
```

```text
[REF-DOG | 9:16 | image]
Create a vertical 9:16 photograph.
Camera: Eye-level iPhone photo, sharp full-body portrait.
Subjects: One cute small apricot-cream Toy Poodle dog (under 18 lbs, compact lap size) wearing a simple black nylon chest harness with a small silver D-ring on the back.
Setting: Standing calmly on a plain smooth solid light-gray studio seamless floor in front of an empty solid matte light-gray wall background with zero furniture, zero car seats, and zero decor.
Constraints:
- Small compact Toy Poodle strictly under 18 lbs; NEVER turn into a large Goldendoodle or Golden Retriever.
- Plain solid light-gray background ONLY so vehicle environment comes cleanly from @CarBackseat.
- Natural curly coat texture and realistic four-paw anatomy; no on-screen text or watermarks.
```

---

## Stage 2 — Bộ Prompt Video (`[S1]` – `[S6]`, tổng `23s`)

```text
[S1 | 4s | 9:16]
Create a vertical 9:16 video, exactly 4 seconds.
References: @CarBackseat; @SmallPoodle.
Camera: Handheld vertical phone shot from the front seat angled toward the rear right passenger seat and half-open side window in @CarBackseat.
Subjects: @SmallPoodle unleashed on the bare slippery black leather bench seat next to the red holiday gift box.
Setting: Inside @CarBackseat with the rear right car window rolled halfway down, crisp winter wind ruffling @SmallPoodle's ears as suburban houses pass slowly outside.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. From 0 to 1.8 seconds, @SmallPoodle braces awkwardly on the bare slippery leather seat with front paws propped up onto the half-open window sill peering outside. From 1.8 to 4 seconds, @SmallPoodle suddenly crouches and lunges upward through the open window frame — end the clip sharply mid-launch at the window sill right as the paws clear the edge so the next scene cuts away cleanly.
Constraints:
- Do NOT show @QuiltedCarSeat in this shot yet.
- End strictly mid-launch at the window sill; NEVER show the dog falling onto the road, striking pavement, or getting injured.
- Keep @SmallPoodle small and compact (under 18 lbs); no on-screen text or watermarks.
Overlay: One open window away
```

```text
[S2 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @CarBackseat; @QuiltedCarSeat.
Camera: Medium handheld POV phone shot looking into the rear SUV door while parked on a suburban driveway.
Subjects: Owner's hands wearing a casual dark knit sweater looping straps and buckling fast.
Setting: @CarBackseat parked beside a quiet American suburban lawn with leafless winter trees outside.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner places @QuiltedCarSeat squarely onto the rear right black leather seat of @CarBackseat, loops the twin black headrest straps tightly around the metal headrest posts, and pulls the strap adjuster taut until the seat sits flush against the backrest.
Constraints:
- Match @QuiltedCarSeat from supplier photo EXACTLY: diamond-quilted black outer shell, warm caramel-tan diamond-quilted plush interior lining, twin top metal D-rings, black headrest straps; NO invisible gray interior and NO invented zippers.
- Realistic 5-finger hands and firm strap tension.
- No on-screen text or watermarks.
Overlay: Locks onto seat in 30 seconds
```

```text
[S3 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @CarBackseat; @QuiltedCarSeat; @SmallPoodle.
Camera: Tight close-up handheld phone shot angled downward inside the cozy interior of @QuiltedCarSeat.
Subjects: Owner's fingers snapping a black interior tether clip onto @SmallPoodle's black chest harness while @SmallPoodle stands inside @QuiltedCarSeat.
Setting: Rear SUV bench in @CarBackseat with natural winter daylight entering through the side glass.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Close-up of the owner's hand snapping the silver metal carabiner clip from the black interior safety strap of @QuiltedCarSeat cleanly onto the back D-ring of @SmallPoodle's harness, then gently squeezing the thick quilted caramel-brown plush bolster rim.
Constraints:
- Match @QuiltedCarSeat internal black adjustable straps with metal swivel clips and caramel quilted plush interior identically; NO extra plastic buckles or zippers.
- Keep @SmallPoodle under 18 lbs sitting comfortably inside the 53x46x32 cm booster footprint.
- No on-screen text or watermarks.
Overlay: Built-in harness clips stay secure
```

```text
[S4 | 3s | 9:16]
Create a vertical 9:16 video, exactly 3 seconds.
References: @CarBackseat; @QuiltedCarSeat.
Camera: Medium side-angle handheld phone shot from the open rear car door showing the black quilted wall thickness.
Subjects: Owner's hand pressing down hard on the front rim and shaking the base firmly.
Setting: Installed inside @CarBackseat beside the wrapped red Christmas box.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner presses down decisively with one palm onto the padded front bolster wall of @QuiltedCarSeat and gives the quilted black outer wall a firm side nudge; the cushioned walls spring back upright immediately and the bottom stays anchored firmly on the black leather seat.
Constraints:
- Match @QuiltedCarSeat diamond-quilted black outer fabric and warm caramel quilted lining identically.
- Natural fabric compression and rigid upright sidewall rebound; no flat collapse.
- No on-screen text or watermarks.
Overlay: Sturdy walls never collapse
```

```text
[S5 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @CarBackseat; @QuiltedCarSeat; @SmallPoodle.
Camera: Medium-close handheld phone shot from the front seat looking back at @SmallPoodle riding calmly inside @QuiltedCarSeat, gentle real-road motion vibration.
Subjects: @SmallPoodle resting peacefully for 5 continuous seconds.
Setting: Late-afternoon winter golden light filtering into @CarBackseat as suburban houses and pine trees roll softly past the closed rear window.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. While the SUV cruises smoothly along a suburban road, @SmallPoodle rests tucked deeply inside the plush caramel quilted interior of @QuiltedCarSeat with chin settled calmly over the cushioned bolster edge, watching the neighborhood pass calmly through the window.
Constraints:
- @SmallPoodle stays secured inside the booster seat with zero sliding, tipping, or standing on the window ledge.
- Match @QuiltedCarSeat black quilted exterior + caramel quilted interior and @SmallPoodle apricot coat identically.
- No on-screen text or watermarks.
Overlay: Safe cozy booster under 25 lbs
```

```text
[S6 | 5s | 9:16]
Create a vertical 9:16 video, exactly 5 seconds.
References: @CarBackseat; @QuiltedCarSeat; @SmallPoodle.
Camera: Medium handheld phone shot stepping outside the open rear SUV door parked in an American suburban driveway.
Subjects: Owner lifting @SmallPoodle gently out of @QuiltedCarSeat and carrying the red gift box.
Setting: Parked in front of a classic white clapboard suburban home decorated with a bright evergreen Christmas wreath on the front door; warm late-afternoon light.
Prompt: Shot on iPhone, casual home video, handheld camera, natural auto exposure. Owner scoops @SmallPoodle cheerfully out of @QuiltedCarSeat beside the driveway, then tilts the camera briefly back onto the rear SUV seat showing @QuiltedCarSeat intact and the surrounding black leather bench completely clean and free of scratches or pet hair.
Constraints:
- Show clean leather seat protection naturally; do NOT invent a zipper or machine-wash removal animation since no zipper appears on @QuiltedCarSeat.
- Match @QuiltedCarSeat and @SmallPoodle identically.
- No on-screen text or watermarks.
Overlay: Clean seats for holiday drives
CTA: COMMENT SEAT at y=74%
```
