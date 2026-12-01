# Chấm ứng viên: cổng → điểm 100 → làn → kết luận (v2, 26/11/2026)

**Thứ tự chấm cố định.** Trượt cổng nào thì dừng ở đó, không chấm điểm tiếp. Riêng **làn tạm** (V/B sơ bộ) thì vẫn ghi được.

**Số liệu.** Mọi số phải có nguồn (link + ngày lấy). Số do đại ca đưa thì ghi `đại ca cung cấp <ngày>`. Chưa biết thì để `null`, không ghi 0. Trong văn bản, thiếu số thì viết "chưa có", không viết "0".

## 1. Năm cổng

### G1. Cổng tiền
```
giá_vốn_về_tay = giá NCC
               + ship tới cửa khách
               + thuế nhập
               + phí thanh toán
               + bao bì thương hiệu

  giá NCC tính bằng CNY      → đổi sang USD theo tỷ giá ngày lấy, cộng thêm 3%
  thuế nhập                  → giá NCC × thuế suất
                               (từ 8/2025 không còn miễn thuế $800 cho bất kỳ hàng nào)
                               thuế suất tra theo mã HTS (hts.usitc.gov) + Section 301 hiện hành
                               tra không ra → tạm 30%, gắn cờ dutyConfirmed: false
  phí thanh toán             ≈ 2,9% × giá bán + $0,30 (Shopify Payments chuẩn, kiểm lại theo gói)
  bao bì thương hiệu         → chưa biết thì lấy $0,80

giá_bán = trung vị giá bán lẻ Mỹ của đúng loại hàng (2–3 link Walmart/Amazon/Chewy/Google Shopping)
  muốn lấy ×1,3 trung vị     → điểm khác biệt phải có link,
                               và giá vốn của điểm khác biệt đó đã cộng vào giá_vốn_về_tay

r       = tỷ lệ hoàn của ngành (sources.md; thú cưng/nhà cửa lấy 12%) + 3% (mất kiện, gửi lại, chargeback)
lãi_góp = giá_bán × (1 − r) − giá_vốn_về_tay      ← cũng là CPA hoà vốn
gốc_hệ_số = giá NCC + ship + thuế (+3% tỷ giá)   ← "giá vốn" theo nghĩa của đại ca (chốt 26/11/2026)
hệ_số   = giá_bán ÷ gốc_hệ_số          ← chấm theo số này; phí thanh toán và bao bì KHÔNG vào gốc
hệ_số_NCC = giá_bán ÷ giá NCC          ← chỉ để đại ca đối chiếu, không dùng để chấm
```

Phí thanh toán và bao bì vẫn trừ đủ trong lãi_góp, nên điều kiện lãi_góp ≥ $12 là chốt chặn lỗ.

**Ship thật đo trên CJ (26/11/2026, gửi Mỹ, đã gồm thuế theo tuyến DDP):** ≤100g từ TQ ≈ $3 (YunExpress, 6–12 ngày) · 120g có pin ≈ $5,8 (tuyến Sensitive) · 220g kho Mỹ ≈ $6 · 400–500g ≈ $10 · ~1kg ≈ $20 · ~1,8kg ≈ $31 · hàng cồng kềnh 1,3kg có thể > $100. Phí ship luôn lấy từ trang sản phẩm CJ, mở danh sách phương thức và lấy mức rẻ nhất; con số ở đây chỉ để lọc nhanh. Đồ > 400g gần như không qua ×3 khi dropship; chỉ cân nhắc khi nhập lô về kho Mỹ.

**Hệ số tối thiểu.** Mặc định như bảng dưới; đại ca chỉnh trong `BRAND.md`, mục "Hệ số tối thiểu". Lấy mức **cao nhất** trong các dòng khớp.

| Trường hợp | Hệ số tối thiểu | Vì sao |
|---|---|---|
| Mọi món, không có ngoại lệ | **×3** | Sàn cứng |
| Làn viral | ×4 | Hàng copy kéo giá xuống trong vài tuần, tỷ lệ hoàn cao |
| Giá bán < $20 | ×5 | Tiền lời tuyệt đối quá mỏng, không đủ trả CPA |
| Hàng có kích cỡ, dễ vỡ, hoặc tỷ lệ hoàn > 15% | ×4 | Hoàn trả và gửi lại ăn mất tiền lời |

| Kết quả | Điều kiện |
|---|---|
| **Qua** | hệ số ≥ hệ số tối thiểu **và** lãi_góp ≥ $12 |
| **Giữ** | đạt sàn ×3 nhưng chưa tới mức tối thiểu của làn/bậc giá, **hoặc** lãi_góp $8–12. Chỉ được cứu bằng combo: tính lại cho cả đơn (ship gộp, phí tính trên giá combo); combo cũng phải đạt hệ số tối thiểu. |
| **Loại** | hệ số < 3,0 (dưới sàn), **hoặc** lãi_góp < $8 |

- Thiếu giá NCC hoặc phí ship thì kết luận **giữ (thiếu số)**, kèm câu hỏi cho NCC.
- Có giá NCC mà một mình nó đã vượt `giá_bán ÷ hệ số tối thiểu` thì **loại ngay**, không cần chờ ship.
- Khi ghi "giá NCC tối đa" cho đại ca, phải trừ cả phí thanh toán và bao bì ra khỏi `giá_bán ÷ hệ số tối thiểu`.

> **Ví dụ đèn sứa:** giá NCC $10 chưa ship; 4 giá Walmart, trung vị $17,69. Kể cả khi ship và thuế bằng 0, hệ số chỉ còn 1,6, dưới sàn ×3 → **loại**.

### G2. Cổng thương hiệu
So với `docs/brand/BRAND.md`.
- Không đúng người mua, hoặc nằm trong danh sách cấm → **loại**. Ghi "để dành cho thương hiệu khác".
- **Không đề xuất sửa brief để nhận món.**
- Chưa có brief → dừng, quay về bước chọn ngách.

### G3. Cổng pháp lý
**Loại** nếu:
- bằng sáng chế hoặc kiểu dáng còn hiệu lực mà bản sao trông giống;
- có logo hoặc tên thương hiệu trên hàng hoặc hộp;
- là thiết bị y tế, hoặc chỉ bán được nhờ claim sức khoẻ;
- là đồ cho trẻ dưới 3 tuổi;
- là hàng cấm theo chính sách thương mại của Meta.

**Giữ** nếu:
- trông như đồ chơi cho trẻ dưới 12 tuổi (cần chứng nhận CPC);
- có PVC hoặc dây điện bán cho California (cần nhãn Prop 65).

### G4. Cổng vận chuyển và thời điểm
**Giữ** tới khi NCC xác nhận nếu:
- pin lithium **gắn trong thiết bị** (UN3481), cần UN38.3 + MSDS;
- chất lỏng;
- dễ vỡ;
- cồng kềnh (ship tính theo thể tích);
- giao tới tay khách > 20 ngày;
- **mùa cao điểm của món còn < 8 tuần** (để dành cho mùa sau).

Pin lithium **rời bán kèm** (UN3480) theo danh sách cấm của brief.

### G5. Cổng nguồn hàng
**Giữ** nếu:
- NCC chỉ có trang showroom, không có trang riêng cho đúng sản phẩm;
- ảnh NCC không khớp đúng SKU sẽ quay (`matchType` khác `exact_sku`).

## 2. Điểm 100 (chỉ chấm khi qua đủ 5 cổng)

**A. Nhu cầu có số (25).** Ba tín hiệu độc lập; cách lấy xem `sources.md`.
- **Quảng cáo Meta (0–8):**
  - ≥ 1 nhà bán ở Mỹ chạy ≥ 30 ngày = 4
  - thêm ≥ 10 mẫu quảng cáo khác nhau trong 90 ngày = 8
- **Đà nhu cầu (0–8):**
  - *Làn bán đều*, theo đường Trends 5 năm:
    - đi lên, hoặc phẳng mà không chạm gần 0 = 8
    - vọt lên rồi tụt = 3
    - đang đi xuống = 0
  - *Làn viral*, theo Reels/TikTok outlier trong 30 ngày:
    - ≥ 3 video, mỗi video ≥ 10 lần trung vị của kênh = 8
    - 1–2 video = 4
  - Đường "vọt lên, chưa giảm, đáy cũ gần 0": tối đa 4, nhãn `volatile`.
- **Bằng chứng trên sàn (0–9):**
  - số review của đối thủ tăng giữa 2 ngày ghi cách nhau ≥ 14 ngày = 5
  - thêm bằng chứng bán trên TikTok Shop hoặc lọt Movers & Shakers = 9

**B. Kinh tế (20).**
- hệ số ≥ ×5 hoặc lãi_góp ≥ $20 = 8 · đạt mức tối thiểu và lãi_góp $12–20 = 5
- tỷ lệ hoàn của ngành ≤ 10% = 4 · 10–15% = 2 (thú cưng/nhà cửa tính là 12%)
- giao ≤ 15 ngày, có mã theo dõi = 4
- có đường tăng giá trị đơn (phụ kiện, hàng mua lại), đã có giá vốn = 4

**C. Khớp thương hiệu (20).**
- đúng người mua = 6
- hợp gu hình ảnh = 4
- nằm trong khung giá, đúng bậc trong kiến trúc dòng hàng = 4
- bổ trợ món đã có trong danh mục = 6 (danh mục còn trống thì cho 3)

**D. Video (20).**
- max(V, B) = 0–10
- AI dựng được đúng hàng = 0–5. Bắt đầu từ 5, trừ 2 cho mỗi loại chi tiết khó: chữ/logo, chi tiết trong suốt, cơ chế chuyển động.
- số góc video khác nhau viết ra được: ≥ 6 = 5 · 3–5 = 3

**E. Khác biệt và cạnh tranh (15).** Ghi riêng điểm khác biệt vào `score.E_diff`.
- **Khác biệt (0–8):**
  - có điểm khác so với bản rẻ nhất trên Amazon/Walmart, có link, và đã tính giá vốn (combo, biến thể, chất liệu, sửa đúng lời chê 1–3 sao của bản Amazon) = 8
  - chỉ khác ở video = 2
  - giống hệt = 0
- **Độ đông (0–7):** < 10 nhà quảng cáo = 7 · 10–50 = 4 · > 50 = 0

Chỉ có 2/3 tín hiệu ở A thì A tối đa 12, kết luận cao nhất là **giữ**. Có 0–1 tín hiệu thì **giữ (thiếu bằng chứng)**.

## 3. Làn

**Thang viral V (0–10)**
- kết quả nhìn thấy trong một khung hình: 0–3
- lạ, đáng gửi cho người khác: 0–3
- có Reels outlier trong 30 ngày, hoặc đà tăng 90 ngày: 0–2
- giá bán: ≤ $25 = 2 · $25–35 = 1

**Thang bán đều B (0–10)**
- người mua trong brief gặp phiền phức này mỗi tuần hoặc mỗi ngày: 0–3
- Trends 12 tháng có đáy ≥ 40% đỉnh (không phụ thuộc mùa): 0–3
- có hàng mua lại hoặc phụ kiện: 0–2
- băn khoăn mua gỡ được bằng video: 0–2

**Xếp làn**

| Điểm | Làn |
|---|---|
| V ≥ 7 và B ≥ 7 | **Chủ lực** |
| B ≥ 7 (V < 7) | **Bán đều** |
| V ≥ 7 (B < 7) | **Viral** (kéo người, không làm chủ lực một mình) |
| Thang cao nhất = 6 | **Giữ**, ghi "làn yếu" |
| Cả hai ≤ 5 | **Loại** |

## 4. Kết luận
- **Thử**, cần đủ cả 5 điều kiện:
  - qua đủ 5 cổng;
  - điểm ≥ 70;
  - đủ 3 tín hiệu;
  - làn bán đều phải có E.khác biệt = 8 (giống hệt bản Amazon Prime thì tối đa là Giữ);
  - làn viral phải có món bán đều đi kèm trong cùng đợt.
- **Giữ**: điểm 55–69, thiếu số, thiếu tín hiệu, vướng cổng giữ, hoặc làn yếu. Luôn kèm việc cần làm để quyết.
- **Loại**: trượt cổng loại, điểm < 55, hoặc cả hai thang ≤ 5.

Mỗi kết luận viết một câu lý do có số.
