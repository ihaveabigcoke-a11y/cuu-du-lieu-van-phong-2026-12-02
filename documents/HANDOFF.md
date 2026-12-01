# Hermes Clip: bàn giao sang Antigravity (26/11/2026, 23:15 giờ VN)

Đọc file này trước. Luật làm việc luôn bật nằm ở `.agents/rules/hermes-luat-lam-viec.md`. Thang chấm sản phẩm nằm ở `TIEU-CHI-CHAM-SAN-PHAM.md`.

## 1. Dự án là gì
Hermes Clip là app để test sản phẩm ecom bằng video AI cho thị trường Mỹ. Luồng làm việc:
1. Muse tìm tối đa 10 ứng viên (research thị trường, đối thủ, độ tăng trưởng).
2. Đại ca chọn tối đa 3.
3. Đại ca duyệt kịch bản tiếng Anh.
4. Muse tạo ảnh/video.
5. App tải về Thư viện.
6. Đại ca duyệt rồi xuất.
7. Đăng lên tài khoản Instagram đã chọn.
8. App tự đo số liệu.

Giới hạn: tối đa 3 lượt Muse/profile/đợt.

**Mục tiêu đang chạy:** săn đến khi có sản phẩm **> 70/100**. Đã có ứng viên đầu tiên chạm ngưỡng (mục 3).

## 2. Trong gói này có gì
| Đường dẫn | Nội dung |
|---|---|
| `.agents/skills/hermes-product-hunt/` | Săn sản phẩm: brand brief, 4 hướng gom ý tưởng, 5 cổng, điểm 100, ba làn, `scripts/check_shortlist.py`, 6 ca eval |
| `.agents/skills/hermes-product-check/` | Kiểm 1 sản phẩm (cổng tiền trước tiên) |
| `.agents/skills/hermes-shot-approval/` | Duyệt từng shot video (chỉ duyệt khi sản phẩm đã `moneyGate: pass` + `try`) |
| `.agents/skills/hermes-night-review/` | Soát việc cuối ngày |
| `.agents/skills/viral-formula-analyzer/` | Phân tích công thức Reel viral (`scripts/measure_video.py`) |
| `.agents/skills/video-buy-score/` | Chấm video bán hàng thang 100 (rubric v2.0, gồm 2 lượt chấm + lượt bắt bẻ). Gồm `references/` và `scripts/` (`prep_video.py`, `score_calc.py`, `merge_runs.py`) |
| `.agents/rules/hermes-luat-lam-viec.md` | Luật luôn bật: giọng, số liệu, chia model, trình duyệt, tiền, video |
| `TIEU-CHI-CHAM-SAN-PHAM.md` | Thang 100 điểm + cổng tiền **bản sửa ngày 26/11** (bản copy của `hermes-product-hunt/references/scoring.md`) |
| `data/project-docs/` | 3 tài liệu viết hôm 26/11: launch ornament, so sánh 10 ngách TikTok, bảng xếp hạng hook |
| `data/hunt/hunt2-26-11/` | Đợt săn 26/11: 8 ứng viên, `scores_opus.json`, ảnh `san-pham-diem.jpg` |
| `data/hunt/hunt-live/` | Shortlist, shortlist Noel, ý tưởng (đối thủ/phiền phức/nguồn hàng), `BRAND.md` |
| `data/research-200-video/` | Dữ liệu 200 video outlier (8–11/2026) làm nền cho rubric video |
| `data/tools/codex.md`, `codex-fix-1.md` | Spec công cụ `hermes-scout` (tìm video outlier TikTok/IG + MCP server), cài bằng Codex |
| `data/scores_log.jsonl` | Log điểm video để hiệu chỉnh sau khi có số liệu thật |
| `data/CHANGELOG-hermes-office.md` | Lịch sử thay đổi skill |
| `mcp_config.example.json` | Danh sách MCP cần nối lại |

## 3. Trạng thái sản phẩm (26/11)

### Ứng viên số 1: Ornament Noel chân dung thú cưng, cắt theo dáng (POD) — ước tính 72–74
- Nguồn: Merchize ACORUS, **in tại Mỹ**, 3in. Giá gốc $3,95, ship $4,95 + $0,50 phụ phí lễ, mỗi món thêm $0,99.
- Giá bán: $38,99 cho 1 cái (×4,03), $59,99 cho 2 cái (×4,06). Lãi góp khoảng $28.
- **Hạn chót đặt kịp Noel: 10/12.**
- Điểm yếu: giá đối thủ in sẵn trên Etsy $8–25. Video phải bán được chất "tranh vẽ" + "cắt theo dáng".
- Điểm 72–74 là ước tính nhanh, **chưa chấm lại đủ lượt**. Việc đầu tiên trong Antigravity: chấm lại bằng model mạnh nhất theo `TIEU-CHI-CHAM-SAN-PHAM.md`.
- Tài khoản Merchize: store "Ornament Keeps", số dư $0, chưa nối Shopify, chưa có sản phẩm.
- **Đang chờ đại ca:**
  - nạp khoảng $10;
  - gửi 2–3 ảnh thú cưng thật;
  - cho 1 địa chỉ nhận ở Mỹ (mẫu Made in US không giao về VN).
- Kế hoạch chi tiết và 3 kịch bản: `data/project-docs/launch-ornament-...md`.

### Ứng viên số 2: Combo thảm cào dán sofa + bóng bắt lông trong máy giặt — ước tính ~77, đang chặn
- Thảm: CJ SKU CJGY206934367OL.
- Yêu cầu sourcing trên CJ: **CJSPU961212819**. Giá mục tiêu $1,50 cho bóng; đã tick "Accept Similar Products"; KHÔNG chọn sourcing trả phí.
- **Kiểm lại vào 27/11 khoảng 22:00.** Có giá thì tính lại:
  - hệ số ≥ ×3 trên (hàng + ship gộp + thuế + 3%);
  - lãi góp ≥ $12;
  - chấm lại; nếu ≥ 70 thì viết kịch bản tiếng Anh (Problem vs + Bag cut, không mặt người AI).
- Lưu ý: lịch nhắc cũ trong Claude không chạy sang Antigravity, phải tự đặt lại.

### Đã loại (điểm Opus ngày 26/11, thang 100)
| Món | Điểm | Lý do chính |
|---|---|---|
| Thảm cào dán sofa (đứng riêng) | 48 | Hàng đại trà, E = 0 |
| Đèn chiếu trần/bông tuyết Noel | 47 | Hàng đại trà, ship nặng |
| Bóng tự lăn cho chó | 46 | Hệ số thấp |
| Đồ chơi mèo chiếu laser | 42 | Trượt cổng tiền |
| Ông già Noel leo dây | 41 | Trượt cổng tiền |
| Vòng cổ LED chiếu cánh | 40 | Trượt cổng tiền |
| Bóng bắt lông máy giặt (đứng riêng) | 36 | Giá quá thấp |
| Công tắc đèn không dây | 35 | Trượt cổng tiền |

**Bài học chính:** dropship từ Trung Quốc + luật ×3 loại gần hết hàng > 300g. Hàng nhẹ thì đại trà (E_diff ≈ 0). Muốn vượt 70 phải có khác biệt: combo, POD cá nhân hóa, hoặc in tại Mỹ.

**Hướng săn tiếp:** đồ thú cưng dùng hằng tuần cho người thuê nhà (làn bán đều, B-scale ≥ 7), nguồn CJ + POD Mỹ.

## 4. Video đã chấm (video-buy-score v2.0)
| Video | Điểm |
|---|---|
| den-sua-v7b.mp4 | 53 |
| den-sua-v7b-bgm-remotion.mp4 | 51 |
| den-sua-ban-hang-7866-ban2.mp4 | 32 |

Cả 3 video đều dính cổng G3 (G1/G2/G5 bị nghi). Chỗ mất điểm nhiều nhất:
- 2 bản v7b: A1 (hook), D2 (băn khoăn video tự gợi ra), C2/C4 (proof, lỗi AI).
- Bản 7866: nhóm C (C1–C4) và E1.

Chi tiết từng bản ở `data/video-scores/`. `data/scores_log.jsonl` đã có các dòng log.

## 5. Công cụ, MCP và repo đã dùng
| Thứ | Dùng để làm gì | Sang Antigravity |
|---|---|---|
| Claude in Chrome | Đọc TikTok tag pages, Meta Ad Library, CJ, Amazon, Merchize (chỉ đọc) | Dùng browser agent có sẵn của Antigravity; giữ luật chỉ đọc |
| vidIQ for Claude (MCP) | Tìm outlier IG/TikTok, xem video ngắn | Là connector của claude.ai. Kiểm vidIQ có MCP endpoint dùng ngoài Claude không; nếu không, thay bằng `hermes-scout` |
| `hermes-scout` (tự build qua Codex) | Tìm outlier TikTok/IG, có MCP server stdio | Spec ở `data/tools/codex.md` + `codex-fix-1.md`; nối vào `mcp_config` khi đã cài |
| Google Drive, Canva, Figma (MCP) | Có sẵn nhưng ít dùng trong dự án | Nối lại nếu cần |
| kb (Obsidian vault) | Vault học tập riêng, không thuộc Hermes | Không cần |
| Claude Project "Hermes Clip" | 25 tài liệu dự án | Vẫn đọc được trên claude.ai. 3 tài liệu mới nhất đã chép vào `data/project-docs/` |

Cách lấy dữ liệu (để agent mới không mò lại):
- **TikTok:**
  - đọc trang tag khi chưa đăng nhập;
  - lấy số liệu từ React props (stats);
  - output lớn thì ghi vào `<pre>` trong body rồi đọc text trang.
- **Meta Ad Library:** lấy tên nhà quảng cáo, số ngày chạy, số quảng cáo (`data/hunt/...`).
- **CJ:**
  - trang sản phẩm có giá, cân nặng, tuyến ship, tồn kho;
  - CJ bắt đăng nhập thì nhờ đại ca;
  - CJ hiện ship DDP;
  - bảng ship theo cân nặng nằm trong `TIEU-CHI-CHAM-SAN-PHAM.md`.
- **Merchize:**
  - giá ship nằm ở bảng "Fulfillment Price" trong Product Catalog của tài khoản seller (trang công khai không có);
  - lọc "Fulfillment location: US" để ra mẫu in tại Mỹ.

## 6. Việc tiếp theo, theo thứ tự
1. Chấm lại ornament ACORUS bằng model mạnh nhất (đủ lượt), ghi vào `data/hunt/`.
2. Khi đại ca gửi ảnh + nạp tiền + địa chỉ Mỹ:
   - làm file in PNG 1000×1000 có viền cắt;
   - tạo sản phẩm ACORUS 3in trên Merchize;
   - báo tổng tiền, chờ "ok" rồi mới đặt mẫu.
3. Ngày 27/11 tối: kiểm CJ sourcing CJSPU961212819 → tính lại combo.
4. Song song: săn tiếp theo hướng ở mục 3.
5. Sau khi đăng video: 72 giờ sau log reach, sends, saves, intent_comments, link_clicks, orders vào `data/scores_log.jsonl` để hiệu chỉnh rubric.
