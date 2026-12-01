# Hướng dẫn Pre-Order Mức 3 trên Shopify (Bộ dụng cụ bếp gỗ keo)

> Lưu ý: Phần FTC chỉ tóm tắt quy định công khai để vận hành sạch, không phải tư vấn pháp lý.

## 1. Cây quyết định chọn Nhánh 1 hay Nhánh 2
- **Chọn Track 1 (Dropship lẻ — không pre-order):** Khi xưởng hoặc CJ báo giá bộ **4 món nhẹ ≤ 450 g** có tổng landed (hàng + ship lẻ Mỹ) **`≤ $15–$16`** (đạt biên `×3` ở giá bán `$44.99–$49.99`). Khách nhận sau `7–12 ngày làm việc`, có đơn mới đặt gửi, không ôm hàng.
- **Chọn Track 2 (Pre-order Mức 3 — chưa trừ tiền):** Chỉ dùng nếu muốn bán bộ **6–9 món có cốc gỗ (~0,8–1,3 kg)** hoặc xưởng chỉ nhận sản xuất theo lô (MOQ `100+`), buộc phải gom đường biển `6–8 tuần` mới giữ được landed `≤ Giá bán ÷ 3`.

## 2. Cài đặt Pre-Order Mức 3 trên Shopify (`Payment Mandate`)
1. Bật **Shopify Payments** làm cổng chính để dùng cơ chế **Deferred Purchase Options / Vaulted Card** (không dùng cổng ngoài chỉ giữ authorization tối đa 7 ngày).
2. Cài app hỗ trợ *Charge-Later / Payment Mandate* (ví dụ **PreProduct** hoặc **Stoq**):
   - Bật chế độ **`Reserve now, charge later ($0 today)`**.
   - Khai báo rõ tên chiến dịch (`Batch 1`) và **khung giao dự kiến `6–8 weeks from Batch 1 close`**.
   - Bật tùy chọn **tự động hủy miễn phí** nếu không đạt ngưỡng đơn sau `14 ngày`.
3. Gắn thẻ giải thích ngay dưới nút CTA và trong email xác nhận (đối chiếu mẫu tại [landing-page-mau.html](landing-page-mau.html)).

## 3. Công thức ngưỡng Go / No-Go & rủi ro thực tế
Vì thẻ lưu chờ 4–8 tuần thường bị **rớt 10–25%** khi trừ tiền (hết hạn mức, đổi thẻ, ngân hàng chặn), luôn cộng **+20% dự phòng** vào ngưỡng quyết định:

| Mục tiêu nhập lô Batch 1 (MOQ) | Cộng +20% bù rớt thẻ | Ngưỡng chốt đơn 14 ngày | Hành động khi hết 14 ngày |
|---|---|---|---|
| `50` bộ | `+10` | **≥ `60` đơn giữ chỗ** | Đạt → đặt mẫu final + chốt xưởng; Thiếu → hủy toàn bộ ở mức `$0` |
| `100` bộ | `+20` | **≥ `120` đơn giữ chỗ** | Đạt → đặt lô đường biển; Thiếu → dừng sản phẩm không mất vốn |

- **Lưu ý tài khoản Shopify mới:** Store mới hoàn toàn mà 6–8 tuần sau mới charge đồng loạt cả trăm đơn dễ bị hệ thống giữ payout để kiểm tra hóa đơn nhập hàng. Nên lưu sẵn hợp đồng/invoice xưởng + vận đơn biển để giải trình khi cần.

## 4. Checklist 4 điểm FTC 30-Day Rule trước khi đăng video
1. **Có hàng mẫu thật trên tay:** Đã cầm và kiểm bộ mẫu từ chính xưởng sẽ giao lô; video quay/chụp khớp 100% mẫu thật (không lấy ảnh xưởng A đi bán hàng xưởng B).
2. **Qua cổng ×3 theo giá lô:** Tổng giá nhập lô + cước biển + thuế + đóng gói nội địa Mỹ vẫn **`≤ Giá bán ÷ 3`**.
3. **Ghi rõ khung giao trên landing page & checkout:** Có ngày/tuần giao dự kiến cụ thể (vd `6–8 weeks`); nếu trễ phải gửi mail báo ngày mới + nút hủy hoàn tiền ngay lập tức.
4. **Không chạy mùa vụ sát ngày:** Không nhận pre-order đường biển cho đồ Noel/lễ nếu hàng có nguy cơ cập cảng sát hoặc sau ngày lễ.
