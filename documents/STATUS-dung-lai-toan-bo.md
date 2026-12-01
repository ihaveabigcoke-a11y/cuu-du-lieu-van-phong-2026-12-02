# T-088 — Gỡ kẹt xóa hồ sơ còn tác vụ chờ (`cancelQueued`), hiện tên hồ sơ đích ở dòng `Chờ tạo` & thêm nút `Chọn chờ tạo` / `Xóa hết chờ tạo` trong `Hàng đợi` (02/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `dc2f19b` (trên nền `before-T-088=4a72ec9`), cây app sạch, khóa `codex-T-088.txt` đã nhả, `pnpm local:build` hoàn tất **00:05:54 02/12/2026 +07** (exit 0).
- **Nguyên nhân lỗi trước đó:**
  - Hồ sơ `#17` / `#18` bị chặn xóa dù đã dọn nhầm chỗ khác là vì các nháp `Chờ tạo` (`S1-A3c`, `S1-A3`) vẫn đang gắn `preferredProfileId` vào `#17` / `#18`.
  - Đồng thời ngoài danh sách `Hàng đợi`, dòng `Chờ tạo` chỉ đọc `profileId` (đang `null`) mà bỏ qua `preferredProfileId` nên hiện `Chờ tạo · —`, khiến khó nhận biết cảnh nào đang trỏ tới `#17` / `#18`.
- **Đã làm:**
  - `desktop/src/worker.mjs`, `desktop/src/main.mjs`, `desktop/src/preload.cjs`, `lib/lab/desktop-client.ts`:
    - Cập nhật `deleteProfiles({ids, skipUnreconciled, cancelQueued})` thêm tùy chọn `cancelQueued`: hủy các nháp `queued` chưa gửi gắn với hồ sơ (cả `profileId` và `preferredProfileId`), gỡ khỏi `approvedIds` rồi mới chạy `removeProfile` (giữ nguyên nguyên tắc chặn tác vụ đang chạy/gửi thật).
    - Thêm `deleteJobs({ids})` nối qua IPC `deleteJobs` (không mở trên `mcp-bridge.mjs`) để xóa hàng loạt tác vụ chưa chạy mà vẫn cô lập các job đang chạy hoặc `ready` có file.
    - Trả thêm `preferredProfileId` & `preferredProfileName` trong `worker.status()`.
  - `components/rip/rip-helpers.ts` & `components/rip/rip-accounts.tsx`: Cập nhật `summarizeBulkProfileDeletion(..., cancelQueued)` và thêm tùy chọn `"Hủy tác vụ chờ (chưa gửi) gắn với hồ sơ để xóa luôn"` (mặc định bật trong hộp thoại xóa nhiều/xóa nhanh ở `Tài khoản Muse`).
  - `components/rip/rip-queue.tsx`: Hiển thị tên hồ sơ đích trên dòng `Chờ tạo` (tìm kiếm được theo tên hồ sơ đích), thêm nút **`Chọn chờ tạo (N)`** và **`Xóa hết chờ tạo (N)`** kèm hộp thoại xác nhận, và dùng `deleteJobs` khi `Xóa đã chọn`.
  - `desktop/test/t088-delete-queued-and-profile-unblock.test.mjs`: Test gỡ kẹt xóa `#17`/`#18` còn `queued`, xóa hàng loạt `deleteJobs`, `status()` trả `preferredProfileName`, **ca ngược** (`cancelQueued: false` vẫn chặn, job đang `submitting` vẫn chặn dù `cancelQueued: true`, `deleteJobs` cô lập job chạy/`ready`), helper + kiểm IPC/UI/MCP/copy sạch (**5/5 pass**).
- **Đã kiểm (tại `dc2f19b`):** `node --test desktop/test/t088-delete-queued-and-profile-unblock.test.mjs desktop/test/t087-bulk-delete-profiles.test.mjs desktop/test/t086-parallel-concurrency.test.mjs desktop/test/t082-queue-dismiss-and-retry-profile.test.mjs desktop/test/profile-removal-t039.test.mjs` (**41/41 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**740/741 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**00:05:54 02/12/2026 +07**); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=3`, stderr trống, đóng êm qua `CloseMainWindow` về `REMAINING_ELECTRON=0`).
- **Chưa kiểm:** Chưa bấm kiểm tra trực tiếp trên dữ liệu live của `#17` / `#18` và hàng chờ trong cửa sổ app sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd` để bấm `Xóa hết chờ tạo` trong `Hàng đợi` hoặc vào `Tài khoản Muse` xóa trực tiếp `#17` / `#18`.

---
# T-087 — Thêm nút `Xóa hết`, chọn từng hồ sơ (`Chọn hồ sơ` / bullet) để `Xóa đã chọn` và nút xóa nhanh từng dòng ở `Tài khoản Muse` (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `4a72ec9` (trên nền `before-T-087=30c42db`), cây app sạch, khóa `codex-T-087.txt` đã nhả, `pnpm local:build` hoàn tất **23:45:27 01/12/2026 +07** (exit 0).
- **Đã làm:**
  - `desktop/src/worker.mjs`, `desktop/src/main.mjs`, `desktop/src/preload.cjs`: Thêm `deleteProfiles({ids, skipUnreconciled})` nối qua IPC `deleteProfiles` (không mở trên `mcp-bridge.mjs`). Hàm tự đóng Chrome đang mở rảnh (`closeProfile`) rồi gọi `removeProfile` cho từng hồ sơ, giữ nguyên toàn bộ video/biên nhận/lịch sử tác vụ; cô lập các hồ sơ bị chặn cứng (`active`, `queued`, `running`, `chatting`) vào `failed[]` mà không làm rớt các hồ sơ sạch trong cùng đợt.
  - `components/rip/rip-helpers.ts`: Thêm `summarizeBulkProfileDeletion(profiles, targetIds, skipUnreconciled)` phân loại rõ `deletable` (tính cả hồ sơ chỉ vướng trình duyệt đang mở rảnh) và `blocked`, đếm `needsCloseCount` và `unreconciledCount`.
  - `components/rip/rip-accounts.tsx`:
    - Thêm nút **`Chọn hồ sơ`** (chọn tất cả / bỏ chọn), nút **`Xóa hết`** ngay thanh công cụ bảng, nút chọn tròn trên từng dòng hồ sơ, thanh thao tác hàng loạt **`Xóa đã chọn (N)`**, nút thùng rác xóa nhanh ở cột `Thao tác`, và hộp thoại xác nhận hiển thị rõ danh sách sẽ xóa, tùy chọn `"Bỏ qua lượt chưa đối soát để xóa luôn"`, cùng cảnh báo các hồ sơ bị chặn giữ lại.
  - `desktop/test/t087-bulk-delete-profiles.test.mjs`: Test xóa hàng loạt, tự đóng trình duyệt rảnh + bỏ qua lượt `needs_attention` khi bật tùy chọn, **3 nhóm ca ngược** (từ chối đầu vào sai, cô lập hồ sơ `active`/`queued`/`needs_attention` khi `skipUnreconciled: false`), helper `summarizeBulkProfileDeletion`, và kiểm nối IPC/UI/cô lập MCP/copy sạch (**5/5 pass**).
- **Đã kiểm (tại `4a72ec9`):** `node --test desktop/test/t087-bulk-delete-profiles.test.mjs desktop/test/t085-profile-unstop-and-shell-polish.test.mjs desktop/test/t083-ui-polish-and-account-check.test.mjs desktop/test/t061-rip-ui.test.mjs desktop/test/profile-removal.test.mjs desktop/test/profile-removal-t039.test.mjs` (**43/43 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**735/736 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**23:45:27 01/12/2026 +07**); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=3`, stderr trống, đóng êm `REMAINING_ELECTRON=0`).
- **Chưa kiểm:** Chưa bấm trực tiếp nút `Chọn hồ sơ` / `Xóa đã chọn` / `Xóa hết` trên dữ liệu hồ sơ thật trong cửa sổ live sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd`, sang tab `Tài khoản Muse` để tick chọn các hồ sơ lỗi/chết và bấm `Xóa đã chọn` (hoặc `Xóa hết`).

---
# T-086 — Chạy song song có kiểm soát (`Luồng: 1 | 2`, lưu bền, cảnh báo RAM < 2 GB) (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `30c42db` (trên nền `before-T-086=5232fc2`), cây app sạch, khóa `codex-T-086.txt` đã nhả, `pnpm local:build` hoàn tất **23:27:30 01/12/2026 +07** (exit 0).
- **Đã làm (theo Phương án A):**
  - `desktop/src/worker.mjs`: Thêm `configuredMaxConcurrent()` & `setMaxConcurrent(1 | 2)` lưu bền qua key `'muse_max_concurrent'` trong SQLite `store` (mặc định `1`); khởi tạo `this.maxConcurrent` từ `store`, phát lại `this.tick()` khi đổi luồng lên `2`; sửa `start()` chỉ fallback `configuredMaxConcurrent()` khi không truyền rõ `maxConcurrent`; sửa `retryOnProfile` dùng `this.configuredMaxConcurrent()` thay cho `maxConcurrent: 1` (không bóp tụt từ 2 xuống 1 giữa chừng, cũng không tự vượt trần người dùng đặt); trả `maxConcurrent` trong `status()`.
  - `desktop/src/main.mjs`, `desktop/src/preload.cjs`, `lib/lab/desktop-client.ts`: Nối IPC `setMaxConcurrent` (ràng buộc `min(1).max(2)`) và phát `product-lab:workspace-changed`.
  - `components/rip/rip-queue.tsx`: Thêm bộ chọn **`Luồng: 1 | 2`** lưu bền trên thanh công cụ, cảnh báo hổ phách `RAM trống X.X GB — nên để 1 luồng` khi chọn `2` lúc RAM trống `< 2.0 GB`, nối `maxConcurrent` vào `Chạy hàng đợi`, và hiển thị `Đang chạy active/maxConcurrent · RAM X.X GB`.
  - `components/rip/rip-studio.tsx`: Truyền `workerStatus.maxConcurrent` (mặc định `1`, tối đa `2`) trong `runBatch` (`Thả lô video`) và ghi số luồng trong thông báo.
  - `desktop/test/t086-parallel-concurrency.test.mjs`: Test lưu bền qua khởi động lại, chạy song song 2 hồ sơ khi `retryOnProfile` với mức `2`, nâng live `1 -> 2`, cùng **4 ca ngược** (từ chối ngoài `1 | 2`, giữ trần `1` khi `retryOnProfile`, chặn mở browser thứ 2 khi RAM `< 1.5 GB`, không tự chạy job nháp khi đang `paused`) và kiểm nối IPC/UI/copy (**5/5 pass**).
- **Đã kiểm (tại `30c42db`):** `node --test desktop/test/t086-parallel-concurrency.test.mjs desktop/test/t082-queue-dismiss-and-retry-profile.test.mjs desktop/test/t084-profile-picker-filter.test.mjs desktop/test/t080-rip-ux-polish.test.mjs` (**17/17 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**730/731 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**23:27:30 01/12/2026 +07**); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=3`, stderr trống, cuối cùng `REMAINING_ELECTRON=0`).
- **Chưa kiểm:** Chưa chạy tạo video live song song trên 2 hồ sơ Muse thật (vd `#16` + `#18`) sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd`, nếu muốn chạy song song `#16` và `#18` thì bật `Luồng: 2` trên thanh công cụ `Hàng đợi` (chỉ nên bật khi RAM trống `>= 2,0 GB`).

---
# T-085 — Thêm nút `Gỡ dừng` từng hồ sơ, sửa công tắc Muse xả cờ dừng lẻ, bỏ viền đen phải & ẩn `Giao diện cũ` (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `5232fc2` (trên nền `before-T-085=4c2c831`), cây app sạch, khóa `codex-T-085.txt` đã nhả, `pnpm local:build` hoàn tất **22:00:57 01/12/2026 +07** (exit 0).
- **Đã làm:**
  - `desktop/src/muse-night.mjs`, `desktop/src/worker.mjs`, `desktop/src/main.mjs`, `desktop/src/preload.cjs`: Thêm `hasAnyProfileStop()`, `resumeProfile(id)` và `clearProfileStop(id)` qua IPC (`clearProfileStop` kiểm tồn tại hồ sơ + chặn gỡ khi hồ sơ đang `active`/`chatting`); sửa `setMusePaused({paused: false, resumeStopped: true})` để xả cờ dừng lẻ trên từng hồ sơ ngay cả khi chưa dừng đủ 100% hồ sơ (`allStopped === false`).
  - `components/rip/rip-accounts.tsx`: Hiện nút **`Gỡ dừng`** ngay trên dòng hồ sơ đang bị `Đang dừng gửi` và cập nhật modal công tắc tổng Muse (`anyProfileStopped`) để nhận biết và xả cờ dừng lẻ.
  - `app/rest-in-paradise.css`: Thêm `scrollbar-gutter: auto;` vào `html:has(.rip-root), body:has(.rip-root)` để xóa rãnh đen thừa dọc mép phải cửa sổ.
  - `components/rip/rip-shell.tsx`: Ẩn nút **`Giao diện cũ`** khỏi thanh sidebar trái (vẫn giữ lối dự phòng trong `Cài đặt` để không đụng `components/lab/` và giữ nguyên toàn bộ bộ test hiện tại).
  - `desktop/test/t085-profile-unstop-and-shell-polish.test.mjs` & `desktop/test/t061-rip-ui.test.mjs`: Test `clearProfileStop` + `setMusePaused` + **ca ngược** + kiểm CSS/sidebar/IPC (**4/4 pass**).
- **Đã kiểm (tại `5232fc2`):** `node --test desktop/test/t085-profile-unstop-and-shell-polish.test.mjs desktop/test/t061-rip-ui.test.mjs desktop/test/t084-profile-picker-filter.test.mjs desktop/test/t083-ui-polish-and-account-check.test.mjs` (**16/16 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**725/726 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**22:00:57 01/12/2026 +07**); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=3`, đóng êm `FINAL_ELECTRON_COUNT=0`).
- **Chưa kiểm:** Chưa bấm trực quan `Gỡ dừng` trên `#16` và kiểm rãnh mép phải trong cửa sổ live sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd` để bấm `Gỡ dừng` cho `#16` và kiểm trực tiếp giao diện mới.

---
# T-084 — Tự lọc bỏ hồ sơ đã dính lỗi khỏi danh sách chọn ở `Hàng đợi` & `Xưởng Lô` + hiện `Chặn vùng video` (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `4c2c831` (trên nền `before-T-084=ad27359`), cây app sạch, khóa `codex-T-084.txt` đã nhả, `pnpm local:build` hoàn tất **21:16:37 01/12/2026 +07** (exit 0).
- **Đã làm:**
  - `components/rip/rip-helpers.ts`: Thêm `classifyProfilesForSelection(profiles, jobs, excludeProfileId)` phân loại hồ sơ thành `usable` (xếp `Ổn định` lên trước `Chưa kiểm`) và `blocked` (hồ sơ dính `Chặn vùng video`, `Lỗi tài khoản`, `Hết phiên`, `Hết hạn mức`, `Đang dừng gửi`, `Chưa trả file`, `Lỗi VPN`) cùng `shortJobFailureLabel(job)` rút gọn thông báo chặn vùng thành `Chặn vùng video`.
  - `components/rip/rip-queue.tsx`: Nối `classifyProfilesForSelection` vào cả dropdown chọn hồ sơ hàng loạt (`Tiếp tục ở hồ sơ khác`) và trong drawer (`Thử ở hồ sơ khác`), chỉ chọn mặc định hồ sơ sạch, khóa (`disabled`) các hồ sơ lỗi kèm lý do, khóa nút khi hết hồ sơ (`Không còn hồ sơ sạch`), và hiển thị `shortJobFailureLabel` ngay ngoài dòng.
  - `components/rip/rip-studio.tsx`: Nối `classifyProfilesForSelection` vào ô chọn `Hồ sơ Muse` trong `Lô prompt`, khóa (`disabled`) các hồ sơ dính lỗi kèm lý do và hồ sơ đang tắt.
  - `desktop/test/t084-profile-picker-filter.test.mjs`: Test phân loại hồ sơ sạch/chết, **ca ngược** khi mọi hồ sơ đều lỗi (`usable = []`) và `excludeProfileId`, `shortJobFailureLabel`, cùng kiểm tra nối UI & từ cấm (**3/3 pass**).
- **Đã kiểm (tại `4c2c831`):** `node --test desktop/test/t084-profile-picker-filter.test.mjs desktop/test/t083-ui-polish-and-account-check.test.mjs desktop/test/t080-rip-ux-polish.test.mjs desktop/test/t067-rip-v9-ui.test.mjs` (**12/12 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**721/722 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**21:16:37 01/12/2026 +07**); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=3`, đóng êm `FINAL_ELECTRON_COUNT=0`).
- **Chưa kiểm:** Chưa bấm kiểm tra trực quan dropdown hồ sơ trên dữ liệu job thật trong UI sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd` để thử thả/chuyển cảnh trên các hồ sơ còn sạch (vd. `#16`).

---
# T-083 — Sửa tràn drawer Hàng đợi & Xưởng Lô, chọn cảnh bullet chuyển nhiều cảnh sang hồ sơ khác, và nút `Check acc` (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `ad27359` (trên nền `before-T-083=145775a`), cây app sạch, khóa `codex-T-083.txt` đã nhả, `pnpm local:build` hoàn tất **20:50:59 01/12/2026 +07** (exit 0).
- **Đã làm:**
  - `app/rest-in-paradise.css` & `components/rip/rip-queue.tsx`: Sửa tràn drawer chi tiết Hàng đợi (`padding: 48px 20px 20px; overflow: hidden;` trên `.rip-drawer-panel`, `overflow-y: auto` trên `.rip-drawer-body`, `flex-shrink: 0` trên header/footer) và bọc `Lệnh dựng cảnh` vào hộp cuộn riêng (`max-h-40 overflow-y-auto`).
  - `components/rip/rip-studio.tsx`: Chống tràn ở cả 2 tab drawer `Soi & Sửa` (`textarea h-36 overflow-y-auto` + `pb-12`) và `Lô prompt` (`overflow-y-auto pb-14`, giữ nguyên `min-h-[280px]` và `max-h-[52vh]` theo T-080).
  - `components/rip/rip-queue.tsx`: Thêm chọn từng cảnh kiểu bullet (`aria-pressed={isSelected}`), nút **`Chọn cảnh`** (`Chọn tất cả` / `Bỏ chọn`) và thanh thao tác hàng loạt gồm chọn hồ sơ đích + **`Tiếp tục ở hồ sơ khác`** (chuyển lần lượt từng cảnh lỗi/dừng sang hồ sơ anh chọn qua `retryOnProfile`, **không** tự xoay vòng vượt chặn vùng) và **`Xóa đã chọn`** (`deleteJob`).
  - `components/rip/rip-helpers.ts` & `components/rip/rip-accounts.tsx`: Thêm hàm chẩn đoán chỉ-đọc `diagnoseProfileSignals(profile, jobs)` (nhận diện `Chặn vùng video`, `Lỗi tài khoản`, `Hết phiên`, `Hết hạn mức`, `Đang dừng gửi`, `Chưa trả file`, `Lỗi VPN`, `Ổn định`, `Chưa kiểm`) và nút **`Check acc`** ở thanh trên lẫn từng dòng hồ sơ.
  - `desktop/test/t083-ui-polish-and-account-check.test.mjs`: Unit test `diagnoseProfileSignals` (gồm ca ngược) + kiểm tra CSS/UI/copy (`3/3 pass`).
- **Đã kiểm (tại `ad27359`):** `node --test desktop/test/t083-ui-polish-and-account-check.test.mjs desktop/test/t080-rip-ux-polish.test.mjs desktop/test/t067-rip-v9-ui.test.mjs` (**9/9 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**718/719 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**20:50:59 01/12/2026 +07**); QA Playwright `_electron` trên `PRODUCT_LAB_QA_USER_DATA` tách riêng (`checkAccVisible: true`, `chonCanhVisible: true`, `errors: []`); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=7`, đã gửi `CloseMainWindow` đóng cửa sổ chính).
- **Chưa kiểm:** Chưa chạy kiểm tra trực quan live trên dữ liệu thật sau build (`drawer`, `Check acc`, chọn nhiều cảnh chuyển hồ sơ); chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd` để bấm `Check acc` kiểm tra dấu hiệu từng hồ sơ và test chọn nhiều cảnh chuyển sang hồ sơ anh chọn.

---
# T-082 — Sửa `Thả lô video` hết vướng `Cần đối soát`, thêm `Dừng & xóa` & `Thử ở hồ sơ khác` trong `Hàng đợi` (01/12/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `145775a` (trên nền `before-T-082=45551b9`), cây app sạch, khóa `codex-T-082.txt` đã nhả, `pnpm local:build` hoàn tất **19:44:08 01/12/2026 +07** (exit 0).
- **Đã làm:**
  - `components/rip/rip-studio.tsx`: Khi dán lô mới trong `Lô prompt`, `runBatch` chỉ duyệt/enqueue đúng các cảnh vừa nhập (`importedIds`); khi chạy lại các cảnh sẵn có, bỏ qua các `sceneId` đã có job chưa hủy để không bị cảnh `needs_attention` cũ ném lỗi `Cần đối soát`.
  - `desktop/src/store.mjs`, `desktop/src/worker.mjs`, `desktop/src/main.mjs`, `desktop/src/preload.cjs`: Thêm `deleteJob` (xóa tác vụ `queued` / `needs_attention` / `failed` / `cancelled`, chặn xóa tác vụ đang chạy hoặc `ready` đã có media) và `retryOnProfile` (đánh dấu lượt cũ `reconciled: true, reconciliation: 'skipped'`, tạo job `queued` mới với `preferredProfileId` là hồ sơ đích khác đang bật, chặn `longVideo` / trùng hồ sơ cũ / hồ sơ tắt).
  - `components/rip/rip-queue.tsx`: Thêm nút **`Dừng & xóa`** (cả ngoài danh sách lẫn trong drawer chi tiết) và bộ chọn **`Chọn hồ sơ khác` + nút `Thử ở hồ sơ khác`** (hiển thị nút **`Đổi hồ sơ`** ngay trên dòng tác vụ khi có hồ sơ khác khả dụng).
  - `desktop/test/t082-queue-dismiss-and-retry-profile.test.mjs`: Test chính + ca ngược + kiểm tra nối IPC/UI (`5/5 pass`).
- **Đã kiểm (tại `145775a`):** `node --test desktop/test/t082-queue-dismiss-and-retry-profile.test.mjs` (**5/5 pass**, 0 fail); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**715/716 pass**, 0 fail, **1 skipped** OpenMontage external fixture, `desktop/tools/ffmpeg/bin` trên `PATH`); `pnpm local:build` exit 0 (**19:44:08 01/12/2026 +07**); QA Playwright `_electron` (`PRODUCT_LAB_QA_USER_DATA` tách riêng, `deleteJob='function'`, `retryOnProfile='function'`, `errors=[]`); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=12`, đóng êm qua `CloseMainWindow` về `COUNT=0`).
- **Chưa kiểm:** Chưa chạy tạo video live trên Muse với nút `Thử ở hồ sơ khác` từ UI sau build; chưa `git push`.
- **Cần anh chốt:** Mở lại `Rest in Paradise.cmd` để kiểm trực tiếp 3 tính năng mới trong `Xưởng Lô` & `Hàng đợi`.

---
# Dừng gửi Muse trên hồ sơ `#12` & `#14` — Bị hạn chế vùng khi tạo `[S1-A3]` / `[S1-A3c]` (01/12/2026 19:00 +07)

- **Tác vụ `#12` (`S1-A3`):** `a2206a18-0250-4c92-b88b-efe5a7eeb5fd` (dự án `Black Camera Feeder Noel`), trạng thái `needs_attention`, `failureCode: MUSE_NO_MEDIA`, thread: `https://muse.ai/thread/93f12ca7-ebc6-410f-b4ab-0e581ba07b27`.
  - **Nguyên văn lý do từ Muse (`providerResponse`):**
    > `"I tried to make the 4-second clip, but video generation isn't available for this account in your country or region. It's a lasting restriction, not a temporary outage, so retrying won't help and I can't make the video another way."`
- **Tác vụ `#14` (`S1-A3c`, chạy sau khi người dùng tự chỉnh VPN trên máy):** `325c540e-fb16-4fa0-9d52-a06107ab86ff` (dự án `Black Camera Feeder Noel`), trạng thái `needs_attention`, `failureCode: MUSE_NO_MEDIA`, `providerUrlPresent: true`.
  - **Nguyên văn lý do từ Muse (`providerResponse`):**
    > `"Video generation isn't available for your account in your country or region — that's a lasting restriction, not an outage, so retrying won't help."`
- **Xử lý theo `AGENTS.md`:** Đã **dừng gửi** ngay, **không** thử lại hoặc đổi sang hồ sơ khác để lách, **không** tự bật/tắt VPN và **không** tắt công tắc hồ sơ `#12`/`#14` hay công tắc Muse trong app; không ghi email/cookie/token.
- **Đã kiểm:** Electron đã đóng sạch (`RUNNING_ELECTRON_COUNT=0`); bản xuất `Black-Camera-Feeder-Noel/final-hook-A.mp4` và `docs/san-pham/noel-high-ticket-2026/02-prompts-meosu.md` giữ nguyên bản `S1-A2` trước đó (chưa ghi đè).
- **Chưa kiểm / Cần anh chốt:** Muse hiện từ chối tạo video theo vùng trên kết nối/hồ sơ `#12` và `#14`. Cần chạy tạo clip hook bằng môi trường/dịch vụ khả dụng hợp lệ rồi gửi file `.mp4` để ghép tiếp.

---
# T-081 — Thêm nút `Xóa dự án` toàn phần & dọn sạch Furkleen Broom khỏi workspace (30/11/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `45551b9` (trên nền `before-T-081=74e5464`), cây app sạch, khóa `codex-T-081.txt` đã nhả, `pnpm local:build` hoàn tất ~**16:04 30/11/2026 +07** (exit 0).
- **Đã làm:**
  - `desktop/src/delete-production.mjs`: Xóa nguyên vẹn một dự án (`lab_records kind='production'`), xóa các `asset` mồ côi + file media + cache thumbnail tương ứng, xóa các job thuộc dự án trong `worker.sqlite` và thư mục `outputs/{reels,opencut}/<slug>`; **chặn xóa** nếu còn job của dự án đang chạy; **giữ nguyên** asset dùng chung ở dự án khác hoặc kho `@tag`; tùy chọn xóa luôn sản phẩm khi không còn dự án nào tham chiếu (`deleteOrphanProduct`).
  - `desktop/local/server.mjs`, `desktop/src/main.mjs`, `desktop/src/preload.cjs`: Nối `deleteProduction` qua IPC và bắn `product-lab:workspace-changed`.
  - `components/rip/rip-studio.tsx`: Thêm nút **`Xóa dự án`** cạnh `+ Dự án mới` và modal xác nhận cảnh báo xóa vĩnh viễn + checkbox xóa sản phẩm mồ côi.
  - `desktop/test/t081-delete-production.test.mjs`: Test chính + ca ngược (chặn xóa khi job đang chạy; giữ `@tag` và asset dùng chung; UI/IPC wiring).
- **Đã kiểm (tại `45551b9`):** `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass**, 0 fail, 0 skipped); `pnpm test:api` (**29/29 pass**, 0 fail, 0 skipped); `pnpm test:desktop` (**710/711 pass**, 0 fail, **1 skipped** OpenMontage external fixture); Playwright `_electron` UI check nút + modal `Xóa dự án` trên `PRODUCT_LAB_QA_USER_DATA` (`visible=true, enabled=true, modalVisible=true, errors=[]`); smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) (`BOOTED_ELECTRON=4`, `CLOSED_CLEAN=clean`).
- **Dọn workspace Broom:** Đã dùng `deleteProductionData` xóa `Furkleen Broom 30-11` (`2` jobs, outputs), `Furkleen Broom 30-11 Final` (`prod_af69022037fb643d`, `11` media riêng, giữ `2` `@tag` dùng chung, `13` jobs, outputs) và xóa thư mục `docs/san-pham/choi-cao-su-gat-long`.

---
# T-080 — Nâng cấp skill `hermes-pain-solution` + bot `PromptDirector`, cài 4 công cụ research/UI, bỏ Furkleen Broom & sửa 3 điểm UX RIP Studio/Xuất Reels (30/11/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `74e5464` (gồm `5dc7ba1` + `74e5464` trên nền `before-T-080=f003568`), cây app sạch, khóa `codex-T-080.txt` đã nhả, `pnpm local:build` hoàn tất ~**15:35 30/11/2026 +07** (exit 0).
- **Quyết định sản phẩm:** Người dùng chốt **bỏ hẳn Furkleen Broom (`CJJZJYQX00025`)** do visual quá bình thường so với hàng chợ (`40k`) và landed cost `$16.67` không thắng nổi Walmart (`$10.49–$15.99`).
- **Skills, PromptDirector & 4 repo mới:**
  - Tạo skill độc lập `hermes-pain-solution` (*Hiểu Nỗi Đau / Khao Khát & Đánh Giá Giải Pháp*, tách rạch ròi nhánh `Pain/Push` vs `Aspiration/Pull`) và `prompt-director` (duyệt bảng *Scene Context* trước khi viết `[REF-*]` / `[S#]`).
  - Tạo bot `PromptDirector` trong OpenMausBot (`Hermes Video Team`), đồng bộ đủ 8 skill (`ffmpeg-video-editing`, `hermes-pain-solution`, `hermes-product-check`, `hermes-product-hunt`, `hermes-shot-approval`, `prompt-director`, `video-buy-score`, `viral-formula-analyzer`) vào cả 4 bot (`HermesChief`, `StudioOperator`, `PromptDirector`, `FFmpegBuilder`) và `SYNCED_SKILLS` trong `components/rip/rip-helpers.ts`.
  - Đã cài & kiểm chạy tại chỗ: `Scrapling 0.5.2`, `cli-hub 0.4.1` (`HKUDS/CLI-Anything`), `agent-browser 0.45.0`, và `rea-video` (`2f50ab3` tại `desktop/.integrations/rea-video`).
- **3 điểm sửa UX RIP (`T-080`):**
  1. `components/rip/rip-studio.tsx`: Mở rộng chiều cao danh sách cảnh trong drawer `Xưởng Lô` (`min-h-[280px] max-h-[52vh] flex-1`, hiển thị tối đa `30` mục thay vì bị ép `max-h-[250px]`).
  2. `components/rip/rip-studio.tsx`: Bỏ toàn bộ nút/tab `Soi 4×4`, `Lưới 4×4`, `contactSheet`, `Grid2x2` khỏi mắt người dùng ở `Ảnh gốc` & `Cảnh video` (bấm vào thẻ/nút `Xem clip` mở xem `<video>`/`<img>` trực tiếp hoặc `So sánh SP`; kiểm lưới 4×4 vẫn nằm sau hậu trường cho agent/FFmpegBuilder).
  3. `components/rip/rip-export.tsx`: Mặc định mở ở **`Video Tổng` (`1 Video Tổng`)** với 1 Hook + các cảnh thân (vẫn giữ công tắc phụ `3 Hook A/B` nếu muốn chạy A/B); nút `Xuất Video Tổng` xuất 1 MP4 duy nhất và phát tự động; thêm **`Phát tổng thể`** ở thanh điều khiển dưới khung điện thoại để phát nối liên tiếp toàn bộ chuỗi `[Hook -> B1 -> B2...]` theo đúng `inSec`/`outSec` + chữ đè + `comment <CTA>` (`y=74%`), đồng thời căn lại chiều cao `.rip-phone-preview` (`maxHeight: 330`) để thanh `Phát tổng thể` không bị cắt ở màn `1440×900`.
- **Đã kiểm (tại `5dc7ba1` / `74e5464`):**
  - `pnpm typecheck`: exit 0.
  - `pnpm test`: **285/285 pass**, 0 fail, 0 skipped.
  - `pnpm test:api`: **29/29 pass**, 0 fail, 0 skipped.
  - `pnpm test:desktop` (với `desktop/tools/ffmpeg/bin` trên `PATH`): **707/708 pass**, 0 fail, **1 skipped** (`real pinned OpenMontage extracts hook frames, preserves order in MP4, validates media and keeps original bytes` `# SKIP`), bao gồm `desktop/test/t080-rip-ux-polish.test.mjs` và `desktop/test/t067-rip-v9-ui.test.mjs`.
  - Kiểm chạy thật bằng Playwright `_electron` trên bản build mới với `PRODUCT_LAB_QA_USER_DATA` tách riêng (`1440×900`): `CONSOLE_ERRORS=[]`, `PAGE_ERRORS=[]`, chụp và soi ảnh `Xưởng Lô` + `Xuất Reels` xác nhận đủ `Video Tổng`, `1 Video Tổng`, `3 Hook A/B`, `Phát tổng thể`, `Xuất Video Tổng`, không còn `Soi 4×4`.
  - Smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd): `BOOTED_ELECTRON=4`, `CLOSED_CLEAN=clean` (`CloseMainWindow`).
- **Chưa kiểm:** Chưa bấm xuất FFmpeg trên 1 dự án mẫu có file video thật để nghe/xem phát nối từng đoạn qua `Phát tổng thể` (chỉ mới xác nhận giao diện + render logic + `test:desktop` FFmpeg thực tế; chưa `git push`).
- **Cần anh chốt:** Anh muốn săn tiếp ngách/sản phẩm nào cho chuỗi mới bằng bộ `hermes-product-hunt` + `hermes-pain-solution` + `Scrapling`/`agent-browser`/`rea-video`?

---
# T-079 & Furkleen Broom 30-11 — Sửa nút bật/tắt VPN từng hồ sơ & hoàn thành trọn bộ Video Tổng (`77.0/100` > `75`) (30/11/2026)

- **App SHA (chưa push):** `Product-Lab-Local` `main` `f003568` (trên nền `T-078` `e05d401`), cây app sạch, khóa `codex-T-079.txt` đã nhả, `pnpm local:build` **02:58:49 30/11/2026 +07**.
- **T-079 (Bật/tắt VPN ngoài `Tài khoản Muse`):** Thêm switch bật/tắt Touch VPN cho từng dòng hồ sơ (`desktop/src/worker.mjs` tự xóa cache `ip/quota/account_error` khi đổi `vpnEnabled`; `components/rip/rip-accounts.tsx` tự đóng Chrome rỗi trước khi lưu và bật tắt sạch). Khi tắt VPN trên `#12`–`#18` (dùng IP gốc `42.118.128.29`), **7/7 hồ sơ đo hạn mức thành công**: `ready`, `signed_in`, `Muse Settings · Usage`, `100%` weekly remaining.
- **Sản phẩm Furkleen Broom (`SKU: CJJZJYQX00025`, CTA `FUR`, dự án `Furkleen Broom 30-11 Final`):**
  - **Stage 1 (`REF-ROOM`, `REF-OWNER`):** Đã sinh qua Muse (`9:16`), soi ảnh thật khớp `@USLivingRoom` & `@PetOwner`, duyệt và gắn tag `@USLivingRoom`, `@PetOwner`, `@BroomPhoto`.
  - **Stage 2 (9 clip `720×1280`, `3.0s`, `24fps`):** Đã sinh đủ `S1-A`, `S1-B`, `S1-C`, `S2`, `S3`, `S4`, `S5`, `S6a`, `S6b`; soi toàn bộ contact sheet và tạo lại `S4`, `S5` để chuẩn màu đầu chổi xanh dương nhạt & lông xám thẳng theo `broom.jpg`, rồi duyệt đủ 9/9 clip trong dự án.
  - **Video tổng (3 biến thể Hook A/B/C):** Xuất qua `exportThreeHooks` với nhạc `night-jellyfish-lofi.mp3` (`loudnorm -16.0 LUFS`), chữ đè tiếng Anh không emoji (`arialbd.ttf`, đặt giữa trên `y=24%`) và CTA `comment FUR` ở `y=74%` trong `4.5s` cuối (`10.5–15.0s`), `1080×1920`, `30fps`, `15.02s`:
    - [final-hook-A.mp4](file:///C:/Users/ADMIN/AppData/Roaming/product-lab-desktop/worker/outputs/reels/Furkleen-Broom-30-11/final-hook-A.mp4) (`17,862,422` bytes)
    - [final-hook-B.mp4](file:///C:/Users/ADMIN/AppData/Roaming/product-lab-desktop/worker/outputs/reels/Furkleen-Broom-30-11/final-hook-B.mp4) (`19,865,064` bytes)
    - [final-hook-C.mp4](file:///C:/Users/ADMIN/AppData/Roaming/product-lab-desktop/worker/outputs/reels/Furkleen-Broom-30-11/final-hook-C.mp4) (`16,450,362` bytes)
- **Chấm `video-buy-score` v2.0 (`final-hook-A.mp4`):**
  - Lượt 1: `84.0/100` · Lượt 2: `81.0/100` → Gộp (`merge_runs.py`): **`81.0/100`** (`agreement 0.95`).
  - **Sau lượt bắt bẻ (`skeptic.md`):** **`77.0/100`** (**Đạt ngưỡng `> 75`**, band `"Đăng test"`): `A=15/17`, `B=12/14`, `C=17/28` (hạ `C4: 4→0` do vòng nối xanh giữa cán chổi ẩn/hiện giữa `S2/S5` và `S3/S4` nhìn thấy trên `sheet.jpg`), `D=15/17`, `E=9/14`, `F=9/10`; `gates: []`, `gates_suspected: ["G1"]` (chờ CJ xác nhận chất liệu lông cao su TPR vs sợi PP và chiều dài cán `120 cm` trước khi chạy quảng cáo mạnh; chưa `git push`).

---
# T-078 — Kiểm luôn `/thread/new` khi `/` báo lỗi & nạp/đo lô 3 nick OTP mới `#16`–`#18` (30/11/2026)

- **SHA (chưa push):** app `main` `e05d401` (trên nền `T-077` `a9d5959`), tag `before-T-078=a9d5959`, cây app sạch, khóa `codex-T-078.txt` đã nhả.
- **Đã làm:**
  - `desktop/src/muse.mjs` (`session`) & `desktop/src/muse-quota.mjs` (`readMuseQuota`): Khi `/` (`https://muse.ai/`) hiện `Something went wrong / Try again`, kiểm luôn `/thread/new` (không bấm `Try again`) để phân biệt trường hợp chỉ hỏng trang chủ `/` với tài khoản lỗi thật trên `/thread/new`; nếu `/thread/new` vẫn dính `Something went wrong / Try again` thì chốt ngay `MUSE_ACCOUNT_ERROR` (`Tài khoản lỗi`).
  - `desktop/test/t077-muse-account-error-and-quota.test.mjs`: Thêm test `T-078` xác nhận chuyển kiểm `/thread/new` khi `/` lỗi (và bấm `0` lần `Try again`).
- **Đã kiểm (tại `e05d401`):** `t075+t076+t077` (**11/11 pass, 0 fail**); `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**700/701 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`). `pnpm local:build` hoàn tất **02:51:13 30/11/2026 +07** (exit 0), smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) mở `SMOKE_ELECTRON_COUNT=4`.
- **Nạp & đo live 3 nick OTP mới anh gửi (`#16`, `#17`, `#18`):**
  - Cả 3 nick mới đều đã tạo hồ sơ + kết nối Touch VPN + lấy OTP và đăng nhập `signed_in` thành công (không đụng CAPTCHA, không lưu thông tin thô ra file/log).
  - Tuy nhiên khi đo phiên & hạn mức trực tiếp trên `/thread/new`, **cả 3/3 nick (`#16`, `#17`, `#18`) đều văng `Something went wrong / Try again`** với chi tiết nguyên văn `Tài khoản Muse báo lỗi (Something went wrong). (path=/thread/new; ui=[Settings, Try again])` → tổng **0/7 hồ sơ sẵn sàng** (`#12`–`#18` đều `account_error`), giữ nguyên công tắc Muse và mọi công tắc hồ sơ.
- **Chưa kiểm / Blocker:** Chưa chạy tiếp được **Furkleen Broom** (`REF-ROOM`, `REF-OWNER`, Stage 2, video tổng & `video-buy-score`) vì chưa có nick/IP nào qua được `Something went wrong` trên `/thread/new`; anh mở **`Chrome`** ở `#16` hoặc `#18` kiểm tra thử xem do lô tài khoản hay do IP Touch VPN đang bị Muse chặn (chưa `git push`).

---
# T-077 — Chốt màn `Something went wrong` là Tài khoản lỗi & sửa nút `Đo hạn mức` theo Hermes Clip (30/11/2026)

- **SHA (chưa push):** app `main` `a9d5959` (trên nền `T-076` `de802b3`), tag `before-T-077=de802b3`, cây app sạch, khóa `codex-T-077.txt` đã nhả.
- **Đã làm:**
  - `desktop/src/muse-quota.mjs`: Bỏ `recoverFromTryAgain` tự bấm `Try again`; thay bằng `hasMuseAccountError` / `assertNoMuseAccountError` — gặp `"Something went wrong"` hoặc nút `Try again` (trên `/`, `/thread/new`, hoặc trong dialog `Settings`) là dừng ngay với `MUSE_ACCOUNT_ERROR` (`Tài khoản lỗi`), đồng thời giữ luồng mở `Settings` của Hermes Clip (`Usage` -> `% used` hoặc fallback `Muse Settings` không tab `%` trả `available`, `weeklyRemainingPercent: null`).
  - `desktop/src/muse.mjs`: `MuseAdapter.session()` poll song song `hasMuseAccountError` khi đợi composer để fail-fast trong <1s thành `MUSE_ACCOUNT_ERROR` (không kẹt 30s rồi báo nhầm `login_required`), và dùng `assertNoMuseAccountError` trong `prepareComposer` / `prepare`.
  - `desktop/src/worker.mjs` & `desktop/src/contracts.mjs`: `checkProfile` mặc định `forceQuota = true` (bấm `Đo hạn mức` luôn đo trực tiếp thay vì đọc cache 30 phút; `warmProfiles` giữ `forceQuota: false`); `checkAllProfiles` đóng ngay các Chrome mở tạm (`!wasOpen`) sau từng hồ sơ để không tràn RAM trên máy `3.5–4 GB` trống và trả tổng kết `{ checked, available, accountErrors, loginRequired, quotaErrors }`; khi gặp `MUSE_ACCOUNT_ERROR` gắn ngay `health: 'account_error'` + `quota: { state: 'error', accountError: true, ... }`, bỏ qua hồ sơ `account_error` trong `tick()`, thêm `MUSE_ACCOUNT_ERROR` và `MUSE_SUBMIT_NOT_READY` vào `safeMessage`.
  - `components/rip/rip-helpers.ts`, `components/rip/rip-accounts.tsx`, `components/lab/desktop-console.tsx`, `lib/lab/desktop-client.ts`: `mapProfileSession` ưu tiên `Tài khoản lỗi` (`tone: 'failed'`) trước `signed_in`; cột Hạn mức trong `Tài khoản Muse` học theo `MuseQuota` của Hermes Clip — hiện rõ `Tài khoản lỗi / Something went wrong`, `Sẵn sàng / Không giới hạn % · HH:mm`, `Hết hạn mức`, `Cần đăng nhập` / `Chưa đo được` kèm lý do chi tiết (không chỉ hiện `—` mờ mịt); `runBridge` luôn refresh status kể cả khi lỗi; nút `Đo hạn mức` báo toast tổng kết thật thay vì báo xanh chung chung.
  - Test mới: cập nhật [t075-muse-quota.test.mjs](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/desktop/test/t075-muse-quota.test.mjs), [t076-muse-send-readiness.test.mjs](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/desktop/test/t076-muse-send-readiness.test.mjs) và thêm [t077-muse-account-error-and-quota.test.mjs](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/desktop/test/t077-muse-account-error-and-quota.test.mjs) (kiểm tra `forceQuota`, `account_error`, đóng Chrome mở tạm, UI hiển thị & fail-fast `session()`).
- **Đã kiểm (tại `a9d5959`):** `t075+t076+t077` (**10/10 pass, 0 fail**); `t061+t067` (**8/8 pass, 0 fail**); `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**699/700 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`). `pnpm local:build` hoàn tất **02:09:01 30/11/2026 +07** (exit 0, RAM trống `4.7 GB`), smoke launch [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) mở `SMOKE_ELECTRON_COUNT=4` rồi đóng êm sạch process. Chạy live **`Đo hạn mức`** (`checkAllProfiles`) cả 4 hồ sơ mất ~39s, đóng sạch Chrome mở tạm (`open=false`, RAM còn `4 GB`): **0/4 hồ sơ sẵn sàng** — cả **`#12`, `#13`, `#14`, `#15`** đều trả `health: 'account_error'`, `quota.accountError: true`, chi tiết nguyên văn `Tài khoản Muse báo lỗi (Something went wrong). (path=/; ui=[Settings, Try again])` ([t077-accounts-measured.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/bdc69f8f-9eba-4c59-b65d-3d4ba6256c0a/scratch/t077-accounts-measured.png)), Kho OTP dự phòng `0 nick`. Giữ nguyên công tắc Muse và 4 công tắc hồ sơ.
- **Chưa kiểm / Blocker cần anh nạp nick mới:** Chưa tạo được Stage 1 (`REF-ROOM`, `REF-OWNER`), 9 clip Stage 2, hay xuất video tổng & chấm điểm `video-buy-score` cho **Furkleen Broom** vì **toàn bộ 4/4 tài khoản Muse (`#12`–`#15`) đều đang báo lỗi `Something went wrong / Try again`** và kho dự phòng OTP đang `0 nick` (dừng đúng luật, không tự mở nick/vượt lỗi). Khi anh có lô `email | link OTP` mới, mở [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) → **`Tài khoản Muse`** → **`+ Thêm hồ sơ`** (hoặc nạp vào **`Kho OTP`** rồi bấm **`Đo hạn mức`**), vào **`Hàng Đợi`** bấm **`Thử lại`** cho `REF-ROOM` & `REF-OWNER` rồi **`Chạy hàng đợi`**; chưa `git push`.

---
# T-075 & T-076 — Vá đo hạn mức Muse (`Settings` mới / `Try again`) & kiểm nút `Send` trước khi gửi (30/11/2026)

- **SHA (chưa push):** app `main` `de802b3` (gồm `T-075` `c6a4caf` và `T-076` `de802b3` trên nền `T-074` `e7398c8`), tag `before-T-075=e7398c8`, `before-T-076=c6a4caf`, cây app sạch, khóa `codex-T-075.txt` & `codex-T-076.txt` đã nhả.
- **Đã làm:**
  - `T-075` (`c6a4caf`):
    - `desktop/src/muse-quota.mjs`: Thêm `recoverFromTryAgain` xử lý màn `"Something went wrong / Try again"` trên `/` & `/thread/new`; đợi trang ổn định rồi mở `Settings` dialog; hỗ trợ cả giao diện `Usage` có `% used` lẫn `Muse Settings` mới chỉ có `General | Help & support | Legal & safety | Log out` (trả `state: 'available'`, `source: 'Muse Settings'`, `weeklyRemainingPercent: null`, hiện `"—"` không bịa 0/100%); bổ sung `sanitizeQuotaError` & `collectUiHints` (ẩn email/query token) và `pickFirst`/`pickLast` tương thích cả Playwright thật lẫn test mock tối giản.
    - `desktop/src/worker.mjs`: Khi `measureQuota` lỗi, lưu `detail` đã qua `sanitizeQuotaError` để soi chính xác bước vấp mà không lộ bí mật.
    - `desktop/test/t075-muse-quota.test.mjs`: Kiểm tra che bí mật `sanitizeQuotaError`, parse `Usage` EN/VI, `Muse Settings` không tab `Usage` (`null %`), khôi phục `Try again`, và từ chối dialog lỗi.
  - `T-076` (`de802b3`):
    - `desktop/src/muse-quota.mjs` & `desktop/src/muse.mjs`: Xuất & dùng lại `recoverFromTryAgain` / `collectUiHints` trong `MuseAdapter.prepareComposer` + `prepare`; đợi load/hydrate `/thread/new`, hồi phục `Try again`, kiểm tra nút `Send` (`config.submitName`) sẵn sàng & enabled sau khi `.fill(prompt)` (kèm gõ mồi đánh thức React nếu SSR chưa mount `Send`), chặn sớm bằng `MUSE_SUBMIT_NOT_READY` **trước** khi vào `submitting` nếu `Send` vẫn vắng/khóa.
    - `desktop/test/t076-muse-send-readiness.test.mjs`: 3 test (Send mount bình thường, hồi phục `Try again` + gõ mồi đánh thức React, và ca ngược `MUSE_SUBMIT_NOT_READY` trước khi gửi).
- **Đã kiểm:**
  - Live profile `#12` (`c6a4caf`): `checkProfile` đo hạn mức thành công (`health: ready`, `session: signed_in`, `vpn: connected`, `quota: { state: 'available', source: 'Muse Settings', weeklyRemainingPercent: null }`).
  - Live `Hàng Đợi` Stage 1 **Furkleen Broom** (`c6a4caf`, trước `T-076`): bấm **`Chạy hàng đợi`** thành công; `REF-ROOM` vào `submitting` trên `#12` nhưng dừng ở `needs_attention` (`waiting for getByRole('button', { name: 'Send', exact: true })` timeout 30s — khớp nguyên nhân khiến `T-076` ra đời; chưa có `providerId`); `REF-OWNER` mới vào `preflight` thì dừng (`WORKER_INTERRUPTED` khi đóng app). Đã thoát app sạch `0` process sót.
  - Full suite tại `de802b3`: `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**695/696 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`, gồm `hermes`, `muse`, `t066`, `t074`, `t075`, `t076`).
  - `pnpm local:build` hoàn tất **01:34:10 30/11/2026 +07** (exit 0, RAM máy trống `3.5 GB`).
- **Chưa kiểm / Cần anh chốt:**
  - Chưa chạy lại Stage 1 **Furkleen Broom** (`REF-ROOM`, `REF-OWNER`) bằng bản build `T-076` (`de802b3`) vì phát hiện anh đang mở sẵn cửa sổ `Rest in Paradise` từ **01:30:43** (`PID 26584`, dùng build cũ trước **01:34:10**) nên không đóng đè phiên của anh.
  - Anh đóng cửa sổ app đang mở rồi mở lại [Rest in Paradise.cmd](file:///C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) để nạp bản `de802b3`, vào **`Tài khoản Muse`** bấm **`Đo hạn mức`** cho `#13`–`#15` nếu cần, vào **`Hàng Đợi`** bấm **`Thử lại`** ở `REF-ROOM` & `REF-OWNER` (cả 2 chưa hề gửi sang Muse) rồi bấm **`Chạy hàng đợi`** (hoặc đóng app rồi nhắn em chạy tiếp Stage 1). Chưa `git push`.

---
# T-074 — Hỗ trợ dán hàng loạt `email | link OTP` khi tạo hồ sơ Muse (30/11/2026)

- **SHA (chưa push):** app `main` `e7398c8` (trên nền `T-073` `d0e6958`), tag `before-T-074=d0e6958`, cây app sạch, khóa `codex-T-074.txt` đã nhả.
- **Đã làm:**
  - `desktop/src/main.mjs`: Tăng `accountLine` lên `max(40000)` và mở tham số `wakeVm` cho IPC `profileCreateAndOpen`.
  - `desktop/src/worker.mjs`: Thêm `resolveBatchProfileName` tự đánh số nối tiếp (`#45` → `#45, #46, #47`… bỏ qua tên đã tồn tại); `profileCreateAndOpen` phân tách toàn bộ dòng trước khi tạo (tránh tạo hồ sơ rác khi sai cú pháp), khử trùng theo `emailHash`, giới hạn tối đa `30` nick/lần, tuần tự tạo & đăng nhập từng hồ sơ qua `profileHotSwapOtp`, truyền `wakeVm`, đóng trình duyệt các hồ sơ xong khi dán lô nhiều nick (tránh tràn RAM), và **dừng ngay giữ Chrome mở** nếu gặp `MUSE_CAPTCHA` (trả `stoppedAtIndex`, không lộ email/OTP key thô).
  - `components/rip/rip-accounts.tsx`: Đổi ô nhập trong ngăn kéo `"Tạo hồ sơ mới"` sang `<textarea>` nhiều dòng kèm bộ đếm `N tài khoản`, nút chính tự đổi sang `Tạo & Đăng nhập hàng loạt (N hồ sơ)`, truyền `wakeVm`, và giữ lại các dòng chưa xử lý trong ô dán nếu dừng giữa chừng do CAPTCHA.
  - `desktop/test/t074-bulk-accounts.test.mjs`: 5 test (3 ca ngược: sai dòng từ đầu 0 tạo rác, >30 nick bị chặn, CAPTCHA dừng giữa chừng giữ Chrome mở & không lộ secret + happy path `#45/#46/#47` khử trùng & đóng trình duyệt + kiểm wiring UI/IPC).
- **Đã kiểm (tại `e7398c8`):** `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**689/690 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`, gồm `t061`, `t066`, `t067`, `t073`, `t074`). `pnpm local:build` hoàn tất **00:38:04 30/11/2026 +07** (exit 0). Playwright QA trên `PRODUCT_LAB_QA_USER_DATA` tạm xác nhận dán 3 dòng vào drawer `+ Tạo hồ sơ mới` hiện đúng bộ đếm `3 tài khoản` và nút `Tạo & Đăng nhập hàng loạt (3 hồ sơ)` ([t074-bulk-accounts-drawer.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/bdc69f8f-9eba-4c59-b65d-3d4ba6256c0a/scratch/t074-bulk-accounts-drawer.png)). Khi chạy tiếp **Furkleen Broom Stage 1** trên dữ liệu thật (RAM trống `3.7–4.0 GB`): bấm `Chạy hàng đợi` báo `"Cảnh chưa chọn nhà cung cấp Muse."` do 4 hồ sơ mới (`#12`–`#15`) đều có `quota: null`; bấm **Đo hạn mức** tuần tự cả 4 hồ sơ thì cả 4 đều kết nối Touch VPN `connected`, `health: ready`, `session: signed_in`, nhưng trả về `quotaState: "error"` (`"Chưa đọc được hạn mức Muse. Bấm Đo hạn mức để thử lại."`).
- **Chưa kiểm / Cần anh chốt:** 2 job Stage 1 (`REF-ROOM`, `REF-OWNER`) và 9 clip Stage 2 của **Furkleen Broom** vẫn giữ an toàn ở `queued` (`0` lượt gửi trùng); `readMuseQuota()` đang nuốt lỗi thật ở `worker.mjs:249` khi tìm `Settings` / `Usage` / `% used` trên 4 nick mới `#12`–`#15`. Anh xác nhận để em soi lỗi `readMuseQuota` trên `#12` và vá bộ đọc hạn mức (hoặc anh mở Chrome `#12` xem hộ có bảng Usage/popup nào chặn nút Settings không); chưa `git push`.

---
# T-073 — Nhúng OpenCut Classic vào Xuất Reels (29/11/2026)

- **SHA (chưa push):** app `main` `d0e6958` (trên nền `T-072` `92d5057`), tag `before-T-073=92d5057`, cây app sạch, khóa `codex-T-073.txt` đã nhả.
- **Đã làm:**
  - **Cài & build `OpenCut-app/opencut-classic` cục bộ (trong `desktop/.integrations/OpenCut`, đã `.gitignore`):** Cài dependencies cho `apps/web`, ghim `turbopack.root` / `outputFileTracingRoot` / `typescript.ignoreBuildErrors` trong bản clone nội bộ, đặt `defaultTheme="dark"` trong `apps/web/src/app/layout.tsx` để khớp nền Liquid-Glass tối, build `next build` (`output: "standalone"` -> 18/18 route), sao chép `.next/static` và `public` vào `.next/standalone`.
  - **Dịch vụ OpenCut cục bộ (`desktop/src/opencut-service.mjs`):** `resolveOpenCutRuntime`, `buildOpenCutEnv`, `assertLoopbackUrl` (chặt `127.0.0.1:<port>`), `OpenCutService` (chọn cổng trống, bật/healthcheck `/projects`, tắt sạch cây tiến trình) và `stageClipsForOpenCut` (gom clip dự án vào `outputs/opencut-clips/<project>` chống path traversal).
  - **Cầu nối Electron (`desktop/src/main.mjs`, `desktop/src/preload.cjs`):** Đặt `nativeTheme.themeSource = 'dark'`, thêm 4 IPC (`opencutStatus`, `opencutStart`, `opencutStop`, `opencutStageClips`) và `await openCut.stop()` trong `before-quit` để không sót tiến trình Node khi đóng app.
  - **Nhúng vào `Xuất Reels` (`components/rip/rip-export.tsx`):** Thêm chuyển chế độ **`OpenCut` | `Ghép nhanh 3 Hook`**, nhúng khung OpenCut Studio chạy cục bộ trong bubble card `rip-stitch-glass rounded-2xl`, nút `Dự án` / `Tải lại` / `Tắt OpenCut` / `Chuyển N clip vào OpenCut`, giữ nguyên toàn bộ chế độ ghép nhanh 3 Hook bằng FFmpeg, 0 emoji, 0 nhãn `AI`, `null` -> `—`.
  - **Test mới (`desktop/test/t073-opencut.test.mjs`):** 6 test (thiếu build không crash, từ chối URL ngoài `127.0.0.1`, chống path traversal & mảng rỗng khi gom clip, vòng đời start/health/stop standalone server fixture, kiểm tra wiring 4 IPC & quy tắc copy).
- **Đã kiểm (tại `d0e6958`):** `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**684/685 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`, gồm `t061`, `t067`, `t073`). `pnpm local:build` hoàn tất **23:42:21 29/11/2026 +07** (exit 0). Playwright live Electron trên `PRODUCT_LAB_QA_USER_DATA` tạm xác nhận `Xuất Reels` tự khởi chạy OpenCut tại `127.0.0.1:<port>/projects`, bấm `New project` mở được `/editor/<uuid>` Dark Mode, nạp clip MP4 thật (`a13f8350...mp4`, `720×1280`, `10s`) vào Media, đưa lên timeline và xuất trực tiếp ra file MP4 (`1.634.437` byte, `ffprobe`: `h264 720×1280 24fps` + `aac`, `duration=10.007800s`, đã kiểm frame PNG thực tế) với `0` consoleError, `0` pageError, đóng Electron còn `0` tiến trình sót. Trên app thật (`30/11`), đã tạo **Furkleen Broom** (`CJJZJYQX00025`, CTA `FUR`), dự án `Furkleen Broom 30-11`, `@BroomPhoto` (`broom.jpg`), nạp 2 cảnh Stage 1 (`REF-ROOM`, `REF-OWNER`) vào `Hàng Đợi`; worker giữ ở `queued` (0 gửi) do RAM trống `1.3 GB < 1.5 GB` (`"RAM trống chưa đủ để mở thêm browser. Tác vụ được giữ trong hàng chờ."`).
- **Chưa kiểm / Cần anh chốt:** Chưa gửi được 2 job Stage 1 (`REF-ROOM`, `REF-OWNER`) và 9 clip Stage 2 của **Furkleen Broom** tới Muse thật do RAM máy đang trống `1.27–1.30 GB` dưới ngưỡng an toàn `1.5 GB` của worker (cần giải phóng RAM ≥ `1.5 GB` rồi mở [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) → `Hàng Đợi` → bấm **`Chạy hàng đợi`**); chưa `git push`.

---
# T-072 — Viền bong bóng, icon RIP desktop, tách Ảnh gốc/Cảnh video sidebar, nới Drawer Xưởng Lô, đồng bộ Xuất Reels & dọn dữ liệu cũ (29/11/2026)

- **SHA (chưa push):** app `main` `92d5057` (trên nền `T-071` `bf042ce`), cây app sạch.
- **Đã làm:**
  - **Bộ icon & shortcut Desktop:** Cắt ảnh logo RIP thành `desktop/assets/rip-icon.png` (512×512), `public/rip-icon.png` (256×256, đóng gói qua `scripts/build-local-ui.mjs`), `desktop/assets/rip-icon.ico` (6 cỡ 16–256), gắn vào `desktop/ui/index.html`, `desktop/src/main.mjs` (`BrowserWindow.icon`) và tạo shortcut `%USERPROFILE%\Desktop\Rest in Paradise.lnk`.
  - **Cửa sổ viền bong bóng + Sidebar tách `Ảnh gốc` / `Cảnh video` (`app/rest-in-paradise.css`, `components/rip/rip-shell.tsx`):** Bỏ 3 chấm macOS, đổi thanh trên `.rip-frame-header` sang logo RIP + tên app + pill `Live Sync`/`Ngoại tuyến` bên trái và cụm **bong bóng kính mờ `(− □ ×)`** (`.rip-bubble-pill` / `.rip-bubble-btn`) bên phải; viền cửa sổ kính `.rip-root`; gắn logo RIP ở đầu sidebar và tách 2 mục con **`Ảnh gốc`** / **`Cảnh video`** kèm số đếm trực tiếp dưới `Xưởng Lô`.
  - **Nới rộng Drawer `Xưởng Lô` (`components/rip/rip-studio.tsx`):** Nối điều khiển `mediaTab` với sidebar, mở rộng Drawer phải lên `lg:w-[460px] xl:w-[500px] 2xl:w-[540px]`, thêm lưới 3 cột `.rip-candidate-item` có ảnh thật trong `Soi & Sửa` và nới rộng khung `Lô prompt` + ô `[REF-*]/[S#]`.
  - **Đồng bộ card kính bong bóng cho `Xuất Reels` (`components/rip/rip-export.tsx`):** Bọc khoảng đệm ngoài và đổi cả 3 cột trên, dải timeline 3 rãnh (`T`/`V`/`A`) và thanh `FFmpegBuilder` sang card `rounded-2xl rip-stitch-glass` / `rip-stitch-dark` để nền Sunset-Dusk thấm đều như 4 màn còn lại.
  - **Dọn dữ liệu làm việc cũ an toàn (`%APPDATA%\product-lab-desktop\worker`):** Đã sao lưu toàn bộ bản gốc vào `_backup-before-clean-20261129` trước khi xoá `jobs` (`110 -> 0`), `muse_chats` (`21 -> 0`), `muse_clip_hashes` (`90 -> 0`), `lab_records` (`168 -> 1` sentinel chống seed lại demo cũ), `characters` (`2 -> 0`), các file media/thumbnails/outputs cũ và key việc cũ trong `kv`; **giữ nguyên toàn bộ `profiles`, `adapter`, `muse_connection`, `muse_paused` và thư mục Chrome `profiles/`**.
- **Đã kiểm (tại `92d5057`):** `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `t061-rip-ui.test.mjs` + `t067-rip-v9-ui.test.mjs` (**8/8 pass, 0 fail**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**678/679 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`). `pnpm local:build` hoàn tất **23:17:55 29/11/2026 +07** (exit 0, có `ui/rip-icon.png`). Smoke launch [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) mở `app electron count=4` rồi đóng sạch (`0`); Playwright QA (`capture-rip-v9.mjs`) chụp đủ 12 PNG ở `1366×900` & `1920×1080` (`0` pageError, `0` consoleError, `scrollWidth <= innerWidth`), đã rà ảnh trực tiếp.
- **Chưa kiểm / Lượt sau:** Chưa mở app thật trên Windows kiểm tra trực tiếp trạng thái trống sau khi dọn AppData; chưa `git push`; **cài & nhúng `OpenCut-app/OpenCut` vào tab `Xuất Reels`** ở lượt tiếp theo khi anh xác nhận.

---
# T-071 — Cửa sổ không viền, cách ly CSS cũ, khớp 1:1 Stitch v9 & chỉnh Tài khoản Muse (29/11/2026)

- **SHA (chưa push):** app `main` `bf042ce` (`9504b3a` + `bf042ce` trên nền `T-070` `37dfc4d`), cây app sạch.
- **Đã làm:**
  - `desktop/src/main.mjs` + `desktop/src/preload.cjs` + `components/rip/rip-shell.tsx`: Bật cửa sổ Electron không viền (`frame: false`, `backgroundColor: '#131620'`), thêm 3 IPC (`windowMinimize`, `windowMaximizeToggle`, `windowClose`) gắn vào 3 nút cửa sổ trên thanh bar `.rip-frame-header` (kéo cửa sổ + nháy đúp phóng to/thu nhỏ + `Live Sync` / `Ngoại tuyến`), giữ ẩn `Soi Clip 4×4` trên thanh bên theo chỉ đạo.
  - `app/globals.css` + `app/rest-in-paradise.css`: Phạm vi hóa 5 luật `main` cũ thành `main:not(.rip-main)` và cô lập quy tắc `button/input/select/textarea` cũ bằng `body:not(:has(.rip-root))` để `.rip-topbar` tràn sát mép không bị thụt hộp hay đè màu Tailwind; bố cục `.rip-window-body` + `.rip-main` gọn theo chiều cao viewport; đặt `<OpenMausBotDock>` gọn trong `<main className="rip-main">`.
  - `components/rip/rip-accounts.tsx`: Theo chỉ đạo mục 4 — bỏ tab `Cần thay` & `Đang chạy` trên khung bảng, bỏ nút `Thay OTP` & `Đánh thức VM` ở từng dòng hồ sơ, đưa `Đánh thức VM` lên thanh công cụ trên khung bảng (`handleWakeAllVms` chạy lần lượt cho các hồ sơ đang bật/rảnh), giữ `Thay OTP` trong ngăn kéo soi phiên khi bấm vào dòng hồ sơ.
  - `components/rip/rip-openmausbot.tsx` + `components/rip/rip-studio.tsx`: Đưa bảng soi bot trong `Sơ đồ luồng` ra cột phải song song (không che canvas, mặc định zoom `0.74` nhìn trọn cả 3 cột node), chỉnh chiều cao khung chat `Hội thoại` (`max-h-[305px]`) để hiện đủ `Dừng bot` & nút gửi ở `1366×900`; nâng cấp Drawer `Soi & Sửa` / `Lô prompt` của `Xưởng Lô` (card từng cảnh + nút duyệt nhanh + cố định chiều cao hộp `[REF-*]/[S#]` chống chèn đè `Hồ sơ Muse`).
- **Đã kiểm (tại `bf042ce` / `9504b3a`):** `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 20 WARN**); `t061-rip-ui.test.mjs` + `t067-rip-v9-ui.test.mjs` (**8/8 pass**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**678/679 pass, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên `PATH`). `pnpm local:build` xong **22:51:54 29/11/2026 +07** (exit 0). Smoke launch [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) lên `app electron count=4` rồi đóng sạch (`0` process); Playwright QA (`capture-rip-v9.mjs`) chụp đủ 12 PNG ở `1366×900` & `1920×1080` với `0` pageError, `0` consoleError, `scrollWidth <= innerWidth`, đã rà trực tiếp các ảnh `1366×900`.
- **Chưa kiểm / Lượt sau:** Chưa bấm tay luồng Electron thật sau `bf042ce` trên AppData/Muse thật; chưa `git push`; **OpenCut (`OpenCut-app/OpenCut`) cho màn Xuất Reels** để sang lượt sau theo chỉ đạo của anh.

---
# T-070 — Ghép chuẩn 1:1 giao diện Stitch v9 Liquid-Glass Tailwind trên cả 5 màn Rest in Paradise (29/11/2026)

- **SHA (chưa push):** app `main` `37dfc4d` (trên nền `T-066..T-069` `51b7c28`), cây app sạch, khóa app không bị vướng.
- **Đã làm:**
  - `app/rest-in-paradise.css` + `components/rip/rip-shell.tsx`: Áp nền Sunset-Dusk 4 điểm dừng + blur `48px`, các lớp `.rip-stitch-glass` / `.rip-stitch-dark` / `.rip-stitch-subtle`, sidebar kính mờ `228px` + huy hiệu hổ phách `Tài khoản Muse` + `.rip-topbar-inner` giữ tương thích topbar.
  - Ghép 1:1 cấu trúc & hiệu ứng Tailwind v4 + Stitch v9 cho cả 5 màn trên dữ liệu/IPC thật (không từ `"AI"`, không emoji pictograph, giữ `null` -> `—`):
    - `components/rip/rip-openmausbot.tsx`: `Hội thoại` (3 ô KPI kính mờ, lưới 8+4, thẻ bot phát sáng hổ phách, `Đổ vào Xưởng Lô →`, khung nhập cam + nút gửi tròn, nút gửi quick popover `.rip-cta`) và `Sơ đồ luồng` (thanh tiến trình 5 bước có vệt sáng quét, nền chấm `#0b0e14`, dây Bezier SVG 2 lớp có lọc phát sáng, cổng nối cyan `Alt+Click`, `Backspace/Delete` xóa dây, thanh kéo/zoom, ngăn kéo soi bot bên phải, modal `+ Thêm Bot`).
    - `components/rip/rip-studio.tsx`: `Xưởng Lô` thanh SP/Dự án/@tag gọn trên đầu, băng cuộn ngang card `9:16` `.rip-glow-card` kèm huy hiệu `ACTIVE` hổ phách, Drawer phải gập mở (`Soi & Sửa` + `Lô prompt`), modal 3 tab (`Lưới 4×4`, `Xem clip`, `So sánh SP gốc`) & sub-modal kính mờ.
    - `components/rip/rip-queue.tsx`: `Hàng Đợi & Muse` tối giản 2 tab (`Đang xử lý` / `Đã xong`), pill hồ sơ hoạt động đầu trang dùng icon `ArrowUpRight`, nhóm lô + thanh tải xanh 2px `.rip-indeterminate-bar`, hàng cảnh báo đỏ san hô + Ngăn kéo chi tiết phải.
    - `components/rip/rip-export.tsx`: `Xuất Reels` phong cách CapCut 3 cột trên + timeline 3 rãnh (`T`/`V`/`A` với 28 thanh sóng nhạc + thanh cắt `Trim` thật + xem video `.mp4` thật + thanh lệnh `FFmpegBuilder`).
    - `components/rip/rip-accounts.tsx`: `Tài khoản Muse` 3 ô KPI vòng tròn SVG tiến độ, công tắc Muse trên header, bảng 4 cột với `.rip-switch-input`, `.rip-muse-row.is-active`, nút `Thay OTP` / `Chrome` / `Đăng nhập` / `Đánh thức VM`, giữ đủ 20 IPC & 4 drawer/modal.
- **Đã kiểm (tại `37dfc4d`):** `sloplint.mjs app/rest-in-paradise.css` (**0 FAIL, 21 WARN**); `node --experimental-strip-types --test desktop/test/t061-rip-ui.test.mjs desktop/test/t067-rip-v9-ui.test.mjs` (**8/8 pass**); `pnpm typecheck` exit 0; `pnpm test` (**285/285 pass, 0 fail**); `pnpm test:api` (**29/29 pass, 0 fail**); `pnpm test:desktop` (**678/679 pass, 0 fail, 1 skipped**, có `desktop/tools/ffmpeg/bin` trên `PATH`). `pnpm local:build` xong **22:10:16 29/11/2026 +07** (exit 0). Smoke launch [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) lên `electron count=4` rồi đóng êm; Playwright QA (`capture-rip-v9.mjs`) chụp đủ 12 PNG (1366×900 & 1920×1080 cho 6 màn gồm `assistant-flow`) đạt `0` pageError, `0` consoleError, `scrollWidth <= innerWidth`, đã mở rà trực tiếp cả 6 ảnh 1366×900.
- **Chưa kiểm / Cần anh chốt:** Chưa bấm tay luồng OTP/VM/Cookie/Xuất FFmpeg trên dữ liệu Muse thật qua Electron mới; chưa `git push`. Anh mở [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) xem thực tế và báo nếu muốn push.

---
# T-066 đến T-069 — Giao diện Liquid-Glass v9 + toàn bộ hiệu ứng Stitch v9, đổi tên Rest in Paradise & nâng cấp OTP/VM/FFmpeg (29/11/2026)

- **SHA (chưa push):** app `main` `51b7c28` (gồm `T-066` `5f9181b`, `T-067` `3939f4b` & `b9a5ffa`, `T-068` `bd33b25`, `T-069` `51b7c28`, tag `before-T-066=f8589a4`, `before-T-067=5f9181b`), cây app sạch, khóa `codex-T-067.txt` đã nhả.
- **Đã làm:**
  - `T-066`: Tự điền OTP cục bộ (`muse-otp-login.mjs`), cache quota 30 phút & tránh đo khi bận (`muse-quota.mjs`, `worker.mjs`), chuyển nhánh Next router + từ chối approval card & nhắc đính kèm 1 lần (`muse.mjs`), cắt `inSec`/`outSec` + `readExportedVideo` (`rip-export.mjs`), 8 IPC mới.
  - `T-067` & `T-069`: Ghép trọn bộ giao diện & **hiệu ứng động Stitch v9** vào app (`app/rest-in-paradise.css`, `components/rip/*`): bảng `Sơ đồ luồng` kéo-thả node/zoom/pan + dây Bezier nét đứt chạy động + cổng tròn cyan `Alt+Click`/port-click nối dây + `Backspace` xóa dây + `ripBotPulseAmber`/`ripBotPulseCyan` + stepper `ripShimmerSweep`; `Xưởng Lô` viền phát sáng hổ phách `.rip-glow-card` + `.rip-candidate-item`; `Hàng Đợi` 2 tab + nhóm lô + thanh chạy vô định `ripIndeterminate`; `Tài khoản Muse` chọn hàng phát sáng cyan `.rip-muse-row.is-active` + nút CTA phát sáng; `Xuất Reels` viền nhịp sáng vàng `ripActivePulse` + 28 thanh sóng nhạc `ripWaveBarBounce` + vệt quét `ripAudioShimmerSweep`; hiệu ứng mở modal/popover/drawer (`ripPopoverIn`, `ripModalScaleIn`).
  - `T-068`: Đổi `START-HERMES-CLIP.cmd` → `Rest in Paradise.cmd` và tiêu đề hiển thị sang `Rest in Paradise` (giữ `app.setName('Hermes Clip')` để không mất `%APPDATA%\Hermes Clip`).
- **Đã kiểm (tại `51b7c28`):** `sloplint.mjs` (`0 FAIL, 17 WARN`); `t061` + `t067` (**8/8 pass**); `pnpm typecheck` exit 0; `pnpm test` (**285/285**); `pnpm test:api` (**29/29**); `pnpm test:desktop` (**678/679, 0 fail, 1 skipped**, `desktop/tools/ffmpeg/bin` trên PATH). `pnpm local:build` xong **21:43:35 29/11/2026 +07** (exit 0). Smoke launch `Rest in Paradise.cmd` mở `electronCount=4` không crash rồi đóng; Playwright QA (`capture-rip-v9.mjs`) chụp 12 PNG (gồm `assistant-flow-1366/1920`) với `0` console/page error và `scrollWidth <= innerWidth`, đã rà ảnh trực tiếp.
- **Chưa kiểm / Cần anh chốt:** Chưa bấm tay luồng OTP/VM/Cookie/Xuất FFmpeg thật trên AppData/Muse thật qua Electron mới; chưa có kéo đầu-đuôi clip bằng chuột trực tiếp trên timeline `Xuất Reels`; chưa `git push`. Anh mở [Rest in Paradise.cmd](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/Rest%20in%20Paradise.cmd) kiểm tra thực tế và nhắn khi cần push.

---
# T-059 — Cổng MCP cục bộ cho OpenMausBot (28/11/2026)

- **SHA (chưa push):** main `da60fba` (gồm `adb97af`, `005d9b7`, `da60fba`), tag `before-T-059=1b8ac94`; chỉ 4 file (`desktop/src/mcp-bridge.mjs`, `desktop/src/hermes-mcp-server.mjs`, `desktop/src/main.mjs`, `desktop/test/mcp-bridge.test.mjs`), cây app sạch, khóa `codex-T-059.txt` đã nhả.
- **Đã làm:** Bridge cục bộ `127.0.0.1:0` kèm token ngẫu nhiên `32 byte` (`mcp-bridge.json` ghi khi mở, xoá đầu `before-quit` + `closeAllConnections()`), 10 thao tác whitelist (`status`, `characters_list`, `asset_upload`, `character_save`, `workspace_summary`, `project_prepare`, `enqueue_batch`, `queue_control`, `job_detail`, `contact_sheet`), giữ nguyên phanh Muse/lưu trữ và chặn thao tác nhạy cảm (`setMusePaused`, sửa/xoá profile, `instagramPublish` → 404). Server MCP stdio (`hermes-mcp-server.mjs`) khai báo đủ `items` cho mọi mảng JSON Schema để chạy mượt với Gemini/OpenMausBot.
- **Đã kiểm:** `node --test desktop/test/mcp-bridge.test.mjs` (**3/3** pass: 401/403/404, lọc bí mật proxy, giữ `null`, kiểm `items` toàn schema, luồng fixture 0 gửi Muse); full suite tại `da60fba`: `pnpm typecheck` + `pnpm test` (**285/285**) + `pnpm test:api` (**29/29**) + `pnpm test:desktop` (**654/655**, 1 skip có sẵn, 0 fail); `pnpm local:build` xong **04:06:02 28/11/2026 +07**, exit 0; QA `START-HERMES-CLIP.cmd` mở thành công, tạo `mcp-bridge.json`, gọi sống `hermes_status` qua stdio (`version=0.2.0`, `musePaused=true`), 0 lỗi ứng dụng ngoài cảnh báo CSP Electron unpacked.
- **Chưa kiểm / Cần anh bật để chạy thật:** Chưa gửi lượt Muse thật từ OpenMausBot qua `hermes-clip` MCP; đóng cửa sổ tương tác `CloseMainWindow` trên shell nền nhắm nhầm HWND không tiêu đề nên dọn file khi đóng cửa sổ thật chờ kiểm khi mở tay. Cần anh mở `START-HERMES-CLIP.cmd` và bật MCP server `hermes-clip` trong OpenMausBot.

---
# T-058 — Source/build đạt; chưa xác nhận clip mới (15/11/2026)

- **Đã push thường:** main `1b8ac94`, source `8573485`, tag `before-T-058=460c387`; đã thêm dòng nhắc tiếng Anh và ổn định test t057, giữ prompt/dispatch/theme/font.
- **Lượt thật duy nhất:** Duc, #91 → #95; VPN connected/signed_in/quota available, active=0; gửi **22:57:37.075 → dừng 22:58:57.480 +07** (80,405s); đúng 1 submit/1 tin user mới/1 MUSE_VIDEO_COMMAND.
- **Clip mới: không**; SHA-256=null, ffprobe=không áp dụng, chưa có file để so 136 hash cũ; #95 needs_attention/MUSE_NO_MEDIA. Đã dừng, không thử lại/đổi hồ sơ/reset; công tắc nguyên.
- **Nguyên văn Muse:** “I can't make that new video — video generation isn't available for this account in your country or region. It's a lasting restriction, not a temporary outage, so retrying won't help.”
- **T-052: chưa xác nhận** đường nhận clip mới vì Muse từ chối theo khu vực; không coi không nhận clip cũ trong lượt này là nghiệm thu clip mới. Nguyên văn/ảnh/mốc: [progress](D:/hermes-wt/artifacts/T-058/progress.md), [phản hồi](D:/hermes-wt/artifacts/T-058/provider-response.txt).
- **Receipt #94:** chỉ đọc, giữ nguyên “Trùng clip cũ #90”; reconciled=true nhưng provider ID thuộc baseline cũ; **cần người dùng đối soát tay: có**. 94 job/cảnh cũ nguyên, chỉ thêm một cảnh, không asset/take mới.
- **Đã kiểm:** typecheck + **974/974**, 0 fail/skip/cancel; t057 **10/10 lần, 40/40** giữ assertion; 4 PNG UI + 2 PNG launcher 1366/1920, hint/aria-describedby/Hủy/sai hồ sơ đạt, 0 gửi Muse từ fixture. [Review](REVIEW-T-058.md).
- **Build chính:** `pnpm local:build` mặc định xong **23:06:48 +07**, exit 0 tại `1b8ac94`, cây sạch/app tắt; launcher/IPC QA riêng sau build đạt và đóng êm, 0 gửi thêm. Mở bằng `START-HERMES-CLIP.cmd`.
- **Chưa kiểm / Cần anh chốt:** clip mới/hash/ffprobe/đường tải mới và kết quả mới của #94 chưa xác nhận; cần đối soát tay #94, không có câu hỏi kỹ thuật. Không tự gửi tiếp khi còn hạn chế; lượt nghiệm thu khác cần quyền mới. Khóa T-058 đã nhả, app sạch.
---
# Bản build mới nhất 15/11/2026 22:29 +07 — mở Hermes được (boss)

- **`pnpm local:build` xong 22:29:35 +07, exit 0**, cây app sạch, HEAD **460c387** (gồm T-043..T-051, T-052, T-057), app tắt khi build. Mở bằng `START-HERMES-CLIP.cmd`.
- T-052 đạt review (full suite: test 285/285, api 29/29, codex 8/8, desktop 651/652 + 1 bỏ qua thiếu biến OpenMontage, long-video 13/13 x3). Mặc định TẮT: Video dài, Giữ nguyên nhân vật.
- Lưu ý T-052: lượt Muse thật duy nhất nhận NHẦM clip cũ tải muộn (đã sửa, mới kiểm bằng Muse giả, chưa kiểm lại bằng Muse thật; receipt #94 cần đối soát tay); hộp 'Tiếp tục hội thoại' nhận tiếng Việt, Muse tự dịch ngầm (nên gõ tiếng Anh).

---

# T-052 — Đạt kiểm local; còn dịch trước gửi và nghiệm thu clip mới (15/11/2026)

- **SHA/push:** app main `460c387` đã push thường; source/build `325427b`, tag `before-T-052=1761fe8` đã push; một Codex, cây app sạch.
- **Đã làm:** nút/hộp Tiếp tục hội thoại, Ảnh/Video, ≤4 ảnh, đúng thread/hồ sơ, continueOf/retryRootId và chip ↳ #N; giữ luồng ba video/Video dài/Tạo lại.
- **Phanh:** ≥60s/hồ sơ, quota/phiên/VPN/Chi/đối soát/SHA; không tự retry/đổi công tắc; đã sửa video cũ tải muộn và khóa receipt chưa rõ.
- **Đã kiểm:** 974 ca khác nhau đạt + typecheck; full desktop cuối 651 pass/1 skip/0 fail, bù đúng ca OpenMontage 1/1; hồi quy 67/67, T-052 10/10; không hạ assertion.
- **Build/UI:** outputs/T-052-package/build từ cây sạch 325427b lúc 22:19:00 +07, launcher QA/IPC đạt, 6 PNG 1366/1920; 67 file bản cài nguyên SHA, **chưa áp build chính** (nếu app mở không áp).
- **Lượt thật:** đúng 1, Chim/VPN connected/active=0, #90→#94 cùng thread; Hermes chọn clip cũ tải muộn, dừng “Trùng clip cũ #90” sau 11,675s. MP4 cũ 8s 720×1280/ffprobe/decode đạt/SHA trùng; không gửi lại.
- **Giữ dữ liệu:** 93 job cũ/cảnh cũ nguyên, dự án thêm 1 cảnh, không asset/take; công tắc nguyên. Bằng chứng thật chỉ local outputs/T-052-live; không DB/cookie/token/ảnh thật mới vào Git; app thử đã đóng êm.
- **Chưa kiểm:** kết quả mới của lượt #94, bản sửa sau lượt thật trên dịch vụ, chất lượng/SKU; cần đối soát lượt đã gửi trước gửi tiếp. Chạy tiếp/chi tiết: [T-052](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-052.md) · [Review](REVIEW-T-052.md).
- **Cần anh chốt:** cơ chế dịch mô tả Việt→Anh trước dispatch; hiện chỉ dẫn Anh kèm mô tả gốc để Muse chuyển ý trong cùng lượt, yêu cầu dịch trước gửi còn thiếu. Khóa codex-T-052.txt đã nhả.

# Bản build cuối đêm 15/11/2026 — mở Hermes được (boss, 21:40 +07)

- **Build chính `pnpm local:build` xong 21:39:42 +07, exit 0**, cây app sạch, HEAD **1761fe8** (gồm T-043..T-051 và T-057), app đã tắt khi build. Mở bằng `START-HERMES-CLIP.cmd`.
- Mặc định TẮT: Video dài, Giữ nguyên nhân vật. Chi đã bị xoá/không gửi video; Cho/Duc/Chim gửi video. 3 video/1 sản phẩm ~85–112 s (chờ Muse 54–99 s).
- Chờ đại ca chốt T-052 (Tiếp tục hội thoại): 4 câu hỏi trong tin nhắn; nhãn lỗi 24 giờ cần mã lỗi riêng, thử với lỗi thật.

---

# T-057 — ĐẠT source, test, build riêng và launcher QA (15/11/2026)

- **Đã push thường:** main `1761fe8`, source/runtime `6f8f62a`, tag `before-T-057=2fb0b97`; một Codex, app sạch; khóa codex-T-057.txt đã nhả.
- **Đã sửa:** tick bỏ qua worker/Store đóng, chờ runner trước đóng DB; băm clip nguồn bằng stream; cache hash thất bại theo job/file; nút X nền tối rõ và icon cùng dòng Ảnh (1–3).
- **Video dài:** 10/10 tiến trình nối tiếp, mỗi lần 13/13, tổng 130 pass, 0 fail/skip/cancel; mọi dòng assertion cũ giữ nguyên; logs outputs/T-057-checks/long-video-final-*.log.
- **Full suite:** 964/964 (285 domain, 29 API, 642 desktop, 8 runner), 0 fail/skip; typecheck, 4/4 lifecycle/cache và diff check đạt.
- **UI/dọn:** 2 PNG Nhân vật 1366/1920 đã xem, X 32×32/tương phản 15,54:1, bàn phím/lưu/reload/giữ asset đạt; xóa đúng 4 failure.png/failure.txt trong T-043-ui/T-045-ui sau kiểm đường dẫn.
- **Build/launcher:** outputs/T-057-package/build, cây sạch 6f8f62a lúc 21:28:13 +07; launcher/IPC/userData QA riêng đạt, 4 PNG thêm; **chưa áp build chính vì app mở**, 67 file local-dist giữ nguyên SHA.
- **Phạm vi/chạy tiếp:** 0 Muse thật/đăng/DM, không AppData/DB/profile/cookie/token thật; chưa kiểm dịch vụ/VPN/dữ liệu cài. Khi app đóng: bỏ HERMES_LOCAL_BUILD_DIR → pnpm local:build → START-HERMES-CLIP.cmd. [Báo cáo T-057](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-057.md) · [Review](REVIEW-T-057.md).
- **Cần anh chốt: cần mã lỗi 24 giờ đặt ở đâu / thử lỗi thật**; chỉ ghi nhận, không sửa museFailureKind hay thử lỗi Muse trong T-057.

# T-051 — ĐẠT source, build riêng và launcher QA; chờ áp build chính (15/11/2026)

- **Source:** main `2fb0b97`, runtime `b23bdb9`, tag `before-T-051=cc26e90`, push thường; một Codex, cây app sạch.
- **Ghép:** chọn ≥2 clip cùng dự án, ↑/↓/Bỏ, tên file; khung clip đầu, giữ tiếng/chèn im lặng; media mới có nhãn Bản ghép và nguồn SHA, bản gốc giữ nguyên.
- **So sánh:** hai video gốc–kết quả theo retryOf/attempt, gồm biến thể; thiếu gốc báo rõ, không đoán clip.
- **Đã kiểm:** typecheck + 960/960 khác nhau (285 domain, 29 API, 638 desktop, 8 runner), 0 fail/skip; focused T-051 cuối 6/6.
- **Media:** 1,08+1,32=2,400s, 720×1280, full decode exit 0; hash nguồn nguyên; PCM im lặng/thứ tự màu, khung đổi theo clip đầu, replay/CAS đạt.
- **UI/launcher:** 10 PNG 1366/1920 tại outputs/T-051-ui và T-051-launcher, đã xem; thao tác/lưu/phát/tải qua API/reload đạt, 0 lỗi trang/request ngoài.
- **Build:** outputs/T-051-build từ cây sạch b23bdb9 đạt 20:51:38 +07; START-HERMES-CLIP.cmd + IPC trên mirror source/build và userData QA riêng đạt, đóng êm, receipt/công tắc nguyên.
- **Phạm vi:** 0 Muse thật/đăng/DM; không AppData/DB/profile/cookie/token thật; giữ công tắc, command, theme/font/luồng ba hook. Chỉ fixture + công cụ local.
- **Còn lại:** áp build chính chờ app thật đóng (đang mở Quyết định, chưa có trả lời async), không tự dừng tác vụ; chưa kiểm dịch vụ/dữ liệu/VPN thật. Khóa codex-T-051.txt đã nhả.
- **Báo cáo:** [T-051](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-051.md) · [Review](REVIEW-T-051.md). Khi app đóng: pnpm local:build, kiểm launcher QA rồi mở START-HERMES-CLIP.cmd.
# T-050 — ĐẠT source, build riêng và launcher QA; chờ áp build chính (15/11/2026)

- **Đã push:** main `cc26e90`, runtime `4cb808c`, tag `before-T-050=f3e3573`; push thường, cây app sạch.
- **Khảo sát: CÓ thiếu sót.** Header đếm runner còn thẻ đếm job; chưa watchdog/đối chiếu SHA lúc mở lại. Chặn retry chưa đối soát đã có, không khẳng định từng gửi trùng thật.
- **Đã sửa:** header/thẻ cùng snapshot store; heartbeat và timeout cấu hình → Lỗi: mất dấu, khóa Tạo lại; output có báo cáo kiểm + byte đúng SHA → ready/Xong, nội dung vẫn chờ duyệt.
- **Bảo toàn:** output/ready transaction; cả ba gói appearance cùng commit, thiếu/sai hash/clip cũ không vượt guard; receipt cũ nguyên hash, không tự gửi lại/đổi luồng ba hook.
- **Đã kiểm:** typecheck + 954/954 (285 domain, 29 API, 632 desktop, 8 runner), 0 fail/skip; 6 kiểm mới T-050, giết Worker giả/mở lại; T-041/T-048 đạt, mốc thật 85–100 giây giữ nguyên.
- **Build:** riêng outputs/T-050-build từ cây sạch `6d5fd72`, đạt 20:32:27 +07; chưa thay desktop/local-dist vì app thật vừa được mở trong lúc kiểm.
- **Launcher/ảnh:** bản sao source/build chạy START-HERMES-CLIP.cmd + IPC/userData QA riêng đạt 20:33:48 +07, đóng êm; tổng 6 PNG 1366/1920 trong outputs/T-050-ui và T-050-launcher.
- **Phạm vi:** 0 gửi Muse/đăng/DM, không DB/profile/cookie/token thật; Muse/hồ sơ/VPN fixture giữ bật; theme/font/command giữ nguyên. Khóa codex-T-050.txt đã nhả; WIP văn phòng giữ nguyên.
- **Chưa kiểm/áp:** Muse/quota/VPN/dữ liệu cài thật; build chính chờ app rảnh/đóng, câu hỏi async chưa có trả lời. Giữ app đang dùng, không coi im lặng là duyệt dừng.
- **Chạy tiếp:** app đóng → pnpm local:build → node scripts/check-t050-launcher.mjs → START-HERMES-CLIP.cmd. [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-050.md) · [Review](REVIEW-T-050.md).
# T-049 — ĐẠT source, kiểm local, build và launcher (15/11/2026)

- **Đã push:** main `f3e3573`, source/runtime `7a4005c`, tag `before-T-049=a77c054`; push thường, app sạch.
- **Chặn trùng:** sổ SHA-256 trước/sau chuẩn hóa, migration thêm bảng/index và đọc bù job/take cũ; không rewrite dữ liệu cũ.
- **Đủ luồng:** đơn, gói 3, tạo lại T-042, Video dài T-046; Trùng clip cũ #N có link nguồn, giữ file/receipt, không tự gửi lại/ghi đè.
- **Biến thể:** hai file cùng job là một ý tưởng khi đếm/hiện; mọi take còn trong bộ chọn phiên bản.
- **Đã kiểm:** typecheck + 948 kiểm khác nhau (285 domain, 29 API, 626 desktop, 8 runner), 0 fail/skip; focused cuối 26/26 gồm T-041/T-048/T-049.
- **Build/launcher:** build chính 20:15:47 +07 tại runtime 7a4005c, cây sạch/app tắt; launcher thật + IPC trên QA riêng đạt, đóng êm; commit cuối chỉ báo cáo.
- **Ảnh/bảo toàn:** 8 PNG 1366/1920 tại outputs/T-049-ui và outputs/T-049-launcher; liên kết/phát nguồn, receipt/công tắc giữ đúng; 0 gửi Muse/đăng/DM.
- **Chưa kiểm:** Muse/VPN/quota/tài khoản/DB thật, Explorer thật; chỉ fixture + FFmpeg/OpenMontage local. Không AppData/profile/cookie/token thật; không đổi theme/font.
- **Dùng tiếp:** START-HERMES-CLIP.cmd → mở nguồn clip trùng → chọn tạo lại nháp hoặc nhập tay; Video dài giữ quy tắc dừng T-046. [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-049.md) · [Review](REVIEW-T-049.md).
- **Cần anh chốt:** không có blocker; khóa codex-T-049.txt đã nhả. STATUS/review văn phòng lưu local, giữ WIP có trước.
# T-047 — ĐẠT source, kiểm local và build (15/11/2026)

- **Đã push:** main `a77c054`, source/runtime `580e112`, tag `before-T-047=d3b365f`; S-2 `372a7e5` cherry-pick thành `6336055`. Push thường, cây app sạch.
- **Chức năng:** Sao chép link hội thoại thật; timeout 60–1800 giây (900 mặc định) trong Cấu hình Muse; hiện/mở thư mục xuất worker/outputs.
- **Receipt 24 giờ:** text gốc làm sạch ≤240 ký tự + failedAt nối nhãn S-2; không đổi dispatch/retry/đường gửi, giữ công tắc, phanh riêng hồ sơ đã kiểm bằng fixture.
- **Đã kiểm:** typecheck + 943 kiểm khác nhau: domain 285, API 29, desktop 617, runner 8, S-2 4; không skip/lỗi còn lại. Desktop 616/617 rồi sửa đường Agent-Reach harness, chạy riêng 1/1 đạt.
- **Build/launcher:** 19:53:39 +07, cây sạch/app tắt; START-HERMES-CLIP.cmd với QA riêng/IPC/persistence đạt, active=0/budget=0; đã đóng QA êm.
- **Ảnh:** 8 PNG 1366/1920 đã xem, tại app outputs/T-047-ui và outputs/T-047-launcher; không lỗi trang/console/request ngoài trong kiểm UI.
- **Bảo toàn:** không AppData/DB/profile/cookie/token thật, không sửa muse.mjs/muse-bundle.mjs/theme/font/data/evidence; 0 gửi Muse/Chi, không đăng/DM. Khóa codex-T-047.txt đã nhả.
- **Chưa kiểm:** Muse/VPN/quota/tài khoản thật; clipboard/Explorer của phiên người dùng. Clipboard và shell.openPath kiểm bằng double; không dùng fixture chứng nhận dịch vụ.
- **Dùng tiếp:** Tài khoản Muse → Cấu hình Muse và dữ liệu (đóng hồ sơ trước lưu timeout); Hàng đợi → Chi tiết → Sao chép link. [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-047.md) · [Review](REVIEW-T-047.md).
- **Cần anh chốt:** không có blocker kỹ thuật; dữ liệu thật chưa mở/đổi. App đang tắt, mở bằng START-HERMES-CLIP.cmd khi cần.

# T-046 — Video dài, ĐẠT kỹ thuật và đo thật (15/11/2026)

- **Đã làm:** source `ca12345`, kiểm launcher `7f0f1fc`, main **d3b365f** và tag `before-T-046=6f5aa3b` đã push thường; cây app sạch, khóa T-046 đã nhả.
- **Chức năng:** mặc định TẮT theo dự án; viết 2–5 cảnh/gói đã duyệt, nối khung cuối→đầu, ghép một MP4; lỗi dừng và giữ cảnh/công tắc, không retry/đổi hồ sơ; ba hook giữ nguyên.
- **Đã kiểm:** typecheck + **934 kiểm khác nhau**, 0 lỗi/skip; Muse giả + FFmpeg/OpenMontage thật, command đầu đúng 1 lần/cảnh, phanh lỗi/restart/default-off đạt.
- **Build/UI:** build chính **19:20:30 +07**, runtime `ca12345`; launcher QA/IPC/persistence đạt; 6 PNG UI + 2 launcher + 2 app thật 1366/1920. Commit sau build chỉ script kiểm/tài liệu.
- **Đo thật:** đúng **3/3 lượt Duc→Chim→Cho**, VPN connected; ba clip 8s → **MP4 24s, 720×1280, 1.667.245 byte**, giải mã/phát lại đạt. Tổng **306,281s**, tính năng riêng, không đạt 3 video/60s.
- **Khung nối:** ảnh đính khớp PNG khung cuối giải mã độc lập; RGB 32×32/SHA-256, lệch **0,89% / 0,92%**, dưới ngưỡng **12%** đặt trước đo; không thay duyệt nội dung.
- **Bảo toàn:** **148 record** và request/providerId/output/history **90 job cũ nguyên hash**; Muse/hồ sơ/VPN giữ bật, active=0/budget=0; Chi vắng baseline, 0 gửi, không tự tạo lại.
- **Chưa kiểm:** Muse thật 2/4/5 cảnh/gói có sẵn; độ giống nhân vật toàn clip/SKU/âm thanh và công tắc Chi thật. Không đăng/DM; media/receipt mới chỉ lưu local.
- **Bằng chứng:** [MP4](D:/hermes-wt/artifacts/T-046/T046-long-video.mp4), [progress](D:/hermes-wt/artifacts/T-046/progress.md), [báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-046.md), [review](REVIEW-T-046.md).
- **Cần anh chốt:** không có blocker kỹ thuật; xem/duyệt nội dung trước khi dùng. Đã hết ba lượt, đo thêm cần phạm vi/lượt mới. Dùng: Video→Cài đặt dự án→Video dài; app đang mở kết quả T-046.

# T-045 — thư viện nhân vật, ĐẠT source/QA local (15/11/2026)

- **Đã làm:** source `a8c9426` + `0b07146`, main **6f5aa3b** và tag `before-T-045=c741ced` đã push thường; cây app sạch.
- **Chức năng:** menu Nhân vật; CRUD 1–3 ảnh, tên Unicode duy nhất, xoá xác nhận, nhắc không dùng ảnh người thật; chip @tên.
- **Đính ảnh:** Giữ nguyên nhân vật mặc định TẮT; bật + @tên đính đúng ảnh, tổng ≤4; tên lạ chặn trước enqueue; retry giữ ảnh cũ.
- **Đã kiểm:** typecheck + **922 kiểm khác nhau đạt**, 0 lỗi/skip chưa khép; Muse giả 1/2/3 ảnh, command đầu đúng 1 lần, migration/null/file/công tắc giữ nguyên.
- **UI/launcher:** 6 PNG UI + 2 PNG launcher QA 1366/1920; CRUD/reload, IPC thật 2 ảnh, tên lạ bị chặn, persistence; **0 gửi Muse**, không lỗi console/request ngoài.
- **Build:** local:build exit 0 lúc **18:53:53 +07**, source sạch, output riêng `outputs/T-045-package/desktop/local-dist`; chưa thay build của app thật đang mở.
- **Chưa kiểm:** Muse/VPN/quota/Chi và dữ liệu thật; độ giống nhân vật trong clip. Không AppData/profile/cookie/DB thật, không đăng/DM, không đổi công tắc hoặc đóng phiên thật.
- **Bằng chứng:** app [báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-045.md), [review](REVIEW-T-045.md), `outputs/T-045-ui` và `outputs/T-045-launcher` (chỉ local).
- **Cần anh chốt:** thời điểm áp build nếu muốn dùng ngay; chờ việc đang chạy xong, đóng app, chạy local:build mặc định rồi launcher. Không chép fixture QA. Khoá T-045 đã nhả khi kết thúc.

# T-044 — prompt nối khung; CHƯA ĐẠT nghiệm thu thật (15/11/2026)

- **Đã làm:** source **4f6d33f**, main **2bb9e4a** và tag before-T-044=49a267f đã push thường; cây app sạch.
- **Prompt:** một dòng nối ở điểm cắt 4s, đúng 1 MUSE_VIDEO_COMMAND; snapshot 3 hook giữ nguyên prompt cũ ngoài +658 ký tự. Worker/đường gửi/font/theme không đổi.
- **Đã kiểm:** typecheck + **907/907**, 0 fail/skip; build 18:08:18 +07 cây sạch/app tắt; launcher QA thật/persistence/ảnh 1366–1920 đạt.
- **Muse thật:** đúng 3 gửi Cho/Duc/Chim song song (lệch 25ms), VPN connected; 3 MP4 15s khác SHA-256, full decode/A-V đạt, <6 MiB. Không retry/đăng/DM.
- **Chưa đạt tốc độ:** **112,423s**, chậm hơn T-041 **11,888s**, T-038 **25,291–27,079s**; không đạt +3s.
- **Chưa đạt nối khung:** ảnh còn khác bố cục/ánh sáng; RGB32 H1/H2 xấu hơn T-041, H3 giảm nhẹ. Không gọi nối mượt đạt.
- **Bảo toàn/chưa kiểm:** 141 record cũ nguyên hash, job cũ còn; Muse/3 hồ sơ/VPN giữ bật, active=0/budget=0. Chi vắng sẵn như T-041, 0 gửi, chưa kiểm công tắc Chi; chưa duyệt toàn clip/SKU.
- **Bằng chứng/chạy tiếp:** [progress + ảnh](D:/hermes-wt/artifacts/T-044/progress.md), [báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-044.md), [review](REVIEW-T-044.md). App đang mở Video với ba bản T-044; bằng chứng thật mới chỉ local.
- **Cần anh chốt:** phạm vi/lượt gửi mới nếu muốn sửa và đo tiếp; đã dùng đủ đúng 3 lượt. Nhả khóa codex-T-044.txt khi kết thúc; giữ WIP văn phòng cũ.

# T-043 — hàng đợi và xem trước video, đạt local (15/11/2026)

- **Đã làm:** source **1464aff**, main **49a267f** và tag before-T-043=e87c3d3 đã push thường; remote khớp, cây sạch.
- **Hàng đợi:** Tất cả/Đang chạy/Lỗi/Xong có đếm theo cảnh; tìm prompt hoặc #N bền; lý do lỗi một dòng che URL/token, giữ lịch sử và T-042.
- **Xem trước:** 3 hook + số thẻ + hồ sơ từ trạng thái worker; hồ sơ đang dừng không tính. Chỉ hiện thời gian từ lượt mới hoàn tất đã đo cùng số thẻ/hồ sơ; chưa có thì ẩn.
- **Đã kiểm:** typecheck + **903 kiểm khác nhau đạt**, không hạ assertion; 282 domain + 29 API + 584 desktop + 8 runner giả. Ca OpenMontage skip trong suite đã chạy riêng đạt.
- **Build/launcher:** build cuối **17:59:15 +07**, cây sạch/app tắt; Electron/IPC/reload/đóng-persistence trên workspace giả đạt, giữ hash receipt gốc, 0 console error/request ngoài.
- **Ảnh/bằng chứng:** 6 PNG UI + 4 PNG launcher, 1366/1920; [UI](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-043-ui/), [báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-043.md), [review](REVIEW-T-043.md). ~85s trong ảnh là số đo fixture, không phải lượt Muse thật.
- **Chưa kiểm:** phiên/quota/VPN và thời gian Muse thật; 0 gửi Muse thật, không đọc AppData/profile/DB/cookie/token thật, không đăng/DM. Không đổi công tắc, font/theme hay prompt cố định; fixture Chi bật/dừng nhận 0 gửi.
- **Chạy tiếp:** START-HERMES-CLIP.cmd → Hàng đợi để lọc/tìm; Video → chọn sản phẩm → đọc dòng xem trước. Ước lượng xuất hiện sau lượt mới hoàn tất hợp lệ.
- **Cần anh chốt:** không có để khép T-043. Đã nhả khóa codex-T-043.txt; giữ WIP văn phòng cũ, không commit/push kèm.

# T-048 — sửa T-041, đạt ngưỡng local, không gọi Muse (15/11/2026)

- **Dựng/chọn đoạn:** 3 vòng ×3 hook song song; trước 5,141–5,402s / 0,803–0,818s → sau **4,380–4,768s / 0,800–0,827s**, gồm polling750ms; trung vị nhánh dựng cuối giảm9,7%.
- **Giới hạn trace:** không tái hiện chậm live T-041; compose trước/sau chờ<0,001s, chưa thể quy regression cho slot. Có trace ffprobe/decode/chờ slot/FFmpeg/API và thử threads0/2/3, thứ tự kiểm/dựng.
- **Đã sửa:** pool compose riêng; kiểm nguồn song song, threads3 máy≥6 CPU; blob đủ byte/Content-Length/MP4 boxes trước nhận; ghi earlyRenderError nguyên tử; tab ấm đóng/giữ đúng khi dispatch lỗi, kể cả hết hạn. Full decode giữ nguyên.
- **MP4:** 3 hash khác,720×1280,15s,1,61–1,71MB≤6MiB,giữ tiếng/CTA; giải mã và ảnh1/5,5/13,5s đạt. Chỉ media cục bộ T-038/T-041, không ghi bản thử vào dự án người dùng.
- **Chi còn trong danh sách: không; enabled: không áp dụng.** IPC status2 lần giống nhau; không thêm/bật/tắt. Muse và VPN/profile flags còn bật; active0,budget0,worker paused; không xác minh kết nối VPN thật.
- **Kiểm/build:** typecheck + **896/896**,0fail/skip; race2 kết nối/blob dở/pool/tab đạt; assertion cũ giữ. Build cuối **16:30:04 +07**, cây sạch/app tắt; launcher QA1366/1920,persistence,0console/request ngoài đạt.
- **Git:** source2bea405; main **dc9c43b** + tag before-T-048=6d20dee đã push thường, remote khớp/cây sạch; khóa codex-T-048.txt đã nhả. WIP văn phòng cũ giữ nguyên, không push kèm.
- **Bằng chứng:** [progress/trace](D:/hermes-wt/artifacts/T-048/progress.md), [báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-048.md), [review](REVIEW-T-048.md). Không Muse thật/đăng/DM/nhãn mới; không đọc DB/cookie/token thật trực tiếp.
- **Chạy tiếp:** START-HERMES-CLIP.cmd; replay local `node --experimental-strip-types scripts/trace-t048-media.mjs ten-moi --poll`. Không cần chốt thêm; hiệu năng cùng browser Muse/phiên/quota/SKU thật chưa kiểm.

# T-042 — đã tạo lại hàng loạt + Sửa & chạy lại (15/11/2026)

- **Đã làm:** source 8ec8849 + wrap nút 0c9344e; main **6d20dee** và tag before-T-042=1eae6c5 đã push thường, remote khớp/cây sạch.
- **Hàng đợi:** lọc Lỗi / đã dừng, chọn nhiều → N việc mới có liên kết gốc; receipt cũ giữ hash, cả lô bị chặn nếu chưa đối soát, mã thao tác chống nhân đôi.
- **Sửa & chạy lại:** chỉ sửa body trên thẻ; MUSE_VIDEO_COMMAND chỉ đọc, đúng một lần ở đầu; lưu việc mới rồi duyệt gửi. Giữ font/theme.
- **Phanh:** ≥60s/hồ sơ, video tạo lại không gửi Chi/hồ sơ dừng/tắt, không đổi hồ sơ để né phanh; giữ công tắc Muse/hồ sơ/VPN và lịch sử.
- **Đã kiểm:** typecheck + **891 kiểm khác nhau đạt** (278 domain + 29 API + 576 desktop + 8 runner giả); ca OpenMontage skip đã chạy riêng đạt. Không hạ assertion. [Review](REVIEW-T-042.md).
- **Build/ảnh:** build cuối **16:07:34 +07**, cây sạch/app tắt; launcher Electron/IPC/đóng-reload với workspace giả, 4 PNG 1366/1920, không console error/request ngoài. [Ảnh và result](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-042-ui/).
- **Chưa kiểm:** Muse/VPN/quota/phiên/dữ liệu người dùng thật; 0 gửi Muse thật, không đọc cookie/token/DB/profile/AppData thật, không đăng/DM. Chi thật không được mở/tạo lại; fixture Chi bật nhận 0 gửi.
- **Cách dùng:** START-HERMES-CLIP.cmd → Hàng đợi → Lỗi / đã dừng → chọn → Tạo lại; trên thẻ chọn Sửa & chạy lại → sửa mô tả → Lưu & chạy lại → duyệt lượt gửi. [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-042.md).
- **Cần anh chốt:** không có để khép T-042. Khóa codex-T-042.txt đã nhả; WIP văn phòng có trước được giữ, không commit/push kèm.

---
# T-041 — giảm phần app, đủ 3 MP4 thật (15/11/2026)

| Lần (giây) | Preflight→gửi | Chờ Muse | Kết quả→tải | Tải | Kiểm+nhập | Nhập→yêu cầu dựng | Dựng | Bấm→3 MP4 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| T-038/1 | 2,857–3,038 | 54,118–64,866 | 2,494–4,337 | 3,227–5,585 | 0,515–0,542 | 0,944–1,363 | 6,502–7,996 | 85,344 |
| T-038/2 | 2,066–4,724 | 58,434–64,693 | 3,563–5,631 | 2,750–4,813 | 1,322–1,488 | 0,853–1,745 | 8,349–11,085 | 87,132 |
| T-041 | 0,245–0,270 | 54,543–85,178 | 0,057–0,073 | 0,732–4,823 | 0,597–2,149 | 2,566–3,424 | 12,321–19,630 | 100,535 |

- **Mốc:** DOM click→export_saved; tải gồm chuẩn hóa, dựng gồm kiểm nguồn/hàng đợi/encode/kiểm cuối. Dựng sớm trước nhập 0,541–2,083s; các cột chồng nhau, không cộng. Mốc dựng worker bị ghi đè trong lần đo nên dùng receipt compose; giữ measurement nguyên. [Bằng chứng/từng hồ sơ](D:/hermes-wt/artifacts/T-041/progress.md).
- **Kết luận:** mới **100,535s** so với **85,344/87,132s**; nhánh cuối còn **15,357s app** so với **85,178s Muse**, app giảm **5,121/7,082s** từ 20,478/22,439s; chưa dưới 60s, **phụ thuộc Muse**. Chưa chứng minh giảm cho mọi hook/lần chạy.
- **SHA-256 H1/H2/H3:** f3991c093534973f5ad9a7998fb143b778e76d6b3e92a46f800e3dbff5030395 · 7eec7ea4e13beef53f140798adab06c4d207d6d7e5acd1b1328b54795180c2e6 · d327e4f83bfe63879cdb0f98d4c6fd3e4f1e7c10ee34e21112a75c4a8201b6a2.
- **Sửa/kiểm/push:** a47faaf warm/URL/dựng sớm/CPU; a0e9716 fixture launcher; b9d5dd5 giữ timing + assertion. Typecheck + **887/887**, 0 lỗi/skip; build **15:46:30 +07**, launcher QA 1366/1920/persistence/0 console error. Main **1eae6c5** và before-T-041 đã push thường, remote khớp/cây sạch. [Review](REVIEW-T-041.md).
- **Thật/bảo toàn:** đúng 3 gửi Cho/Duc/Chim, 3 nguồn 8s/3 MP4 15s, 720×1280/2,325–2,427 MB/A-V/giải mã/hash đạt; hook khác, thân/CTA giữ. VPN connected/Muse/hồ sơ bật nguyên; Chi đã vắng trước task, 0 gửi; không retry/đổi hồ sơ/đăng/DM. 134 record cũ nguyên hash/84 job cũ giữ ID; cuối worker paused/active0/budget0.
- **Lỗi/chưa kiểm:** dựng 12,321–19,630s còn chậm hơn T-038, chưa có trace quy nguyên nhân; không nhận mọi chặng đều nhanh hơn. Timing sửa sau đo chỉ kiểm fixture/full suite, không gửi lần hai. Chưa duyệt mọi frame/SKU/công dụng/chất lượng cảm nhận toàn bộ, độ ổn định tốc độ hoặc hash toàn bộ media cũ; không cookie/token/DB trực tiếp, không nhãn AI.
- **Cần anh chốt:** không có để khép task. Mở START-HERMES-CLIP.cmd → Video → xem ba bản T-041 trước khi dùng; không tự gửi thêm. [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-041.md).

---

# T-040 — Chưa đo được Muse có/không VPN (15/11/2026)

- **Cách có sẵn:** Tài khoản Muse → Duc → đóng browser → Sửa / proxy → bỏ “Tự cài và bật Touch VPN khi mở trình duyệt”, proxy trống; giữ công tắc hồ sơ/Muse bật. Chưa thực hiện lưu.
- **Điểm chặn:** cơ chế duyệt tự động từ chối lệnh đóng êm/mở lại Electron để dùng IPC, nguyên văn “blocked by policy”; UI Automation hiện có chỉ đọc được khung cửa sổ. Không vượt chặn.
- **Hai lượt:** Duc không VPN **0 gửi**, Cho có VPN **0 gửi**; preflight→gửi/chờ Muse/tải/nhập đều **chưa đo**, không có receipt/clip mới. [Bằng chứng và checkpoint](D:/hermes-wt/artifacts/T-040/progress.md).
- **Kết luận:** chưa biết bỏ VPN nhanh/chậm bao nhiêu giây; chưa đánh giá tài khoản/vùng. Một mẫu mỗi bên, khác hồ sơ, cũng không đủ kết luận thống kê.
- **Khôi phục:** không cần vì chưa tắt VPN/chưa lưu cấu hình; không đổi công tắc, không thao tác Chi/Chim, không đăng/DM. Không nhận VPN đang connected từ cấu hình hay lần đo cũ.
- **Mã/kiểm:** main aebe4e4 sạch, tag before-T-040=aebe4e4; không sửa/commit mã, không build/test lại. Electron PID 55496 vẫn chạy; ảnh cửa sổ thật chỉ local. Khóa codex-T-040.txt đã nhả.
- **Chưa kiểm / Cần anh chốt:** chưa có checkProfile trước/sau hoặc mẫu thật; chạy lại trong phiên có đường UI/IPC được phép, hoặc anh thử tay đúng 1 Duc + 1 Cho rồi bật lại VPN Duc và đo hạn mức. Không cần sửa mã để tắt VPN riêng.

---
# T-039 — đã sửa xóa hồ sơ Muse (15/11/2026)

- **Không chặn:** hồ sơ đang bật/tắt, Muse bật/tạm dừng và worker paused tự chúng không khóa xóa; UI busy chờ thao tác trước. [Ma trận từng ca](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-039.md).
- **Chặn phiên:** browser mở/chạy nền → bấm Đóng trình duyệt; đang mở/đóng, kiểm phiên, VPN, chat, xóa hoặc runner chưa dừng hẳn → chờ xong. Trước chỉ tooltip gộp; nay hiện đúng lý do + cách gỡ dưới nút.
- **Chặn tác vụ:** queued → Hàng đợi/hủy lượt chưa gửi; preflight/prepared/submitting/submitted/waiting/downloading/validating/active hoặc chat preparing/waiting → chờ kết thúc; đợt queued/running → chờ hoặc tạm dừng đợt triển khai. Không bypass đang gửi.
- **Việc cũ:** needs_attention/unknown và đợt partial/paused đã dừng hẳn từng khóa xóa; nay có **Bỏ qua và xóa**, cảnh báo không lấy tiếp kết quả chưa tải, buộc gõ đúng tên. Skip cảnh T-028b vẫn giữ; tác vụ thuộc B/nhà cung cấp khác không được bỏ thay.
- **Lỗi khi xóa:** sai tên/boolean, hồ sơ mất, mã/path sai, thiết bị Windows, alias hoa/thường, target file/link hoặc parent junction → báo tiếng Việt, không xóa; thiếu thư mục phiên vẫn bỏ cấu hình được; Windows giữ file → báo còn file và bước đóng browser, không nhận đã dọn sạch.
- **Sửa/build/push:** mã 41cf5cf + c708fe7; build cuối **13:18:04 +07**, cây sạch/app tắt. Main **aebe4e4** và tag before-T-039=4520466 đã push thường, remote khớp; khóa codex-T-039.txt đã nhả.
- **Đã kiểm:** baseline 26 ca; TypeScript + **884/884**, 0 lỗi/skip; Electron qua launcher, SQLite/phiên giả riêng, UI/IPC/reload/persistence, 4 PNG 1366/1920, không tràn/console lỗi/request ngoài. [Review](REVIEW-T-039.md); log ở D:/hermes-wt/artifacts/T-039/, ảnh ở app outputs/T-039-ui/.
- **Cách dùng:** mở START-HERMES-CLIP.cmd → Tài khoản Muse → đóng trình duyệt hồ sơ nếu được nhắc → Xóa hồ sơ hoặc Bỏ qua và xóa → gõ đúng tên → xác nhận. Không cần tắt Muse chung.
- **Bảo toàn/chưa kiểm:** không tự xóa hồ sơ thật, không gọi đổi công tắc Cho/Duc/Chim/Chi hay Muse; không đọc DB/cookie/token thật, không gửi Muse. Chưa nghiệm thu xóa hồ sơ thật, mọi ACL/phần mềm giữ file hoặc băm toàn bộ media cũ; app dữ liệu thật để đóng cho người dùng tự mở/chọn.
- **Cần anh chốt:** không có để khép sửa. Người dùng tự chọn hồ sơ muốn xóa và xác nhận; fixture không chứng nhận tài khoản thật.

---

# T-038 — 2 lần × 3 hồ sơ, đủ 6 MP4 (15/11/2026)

- **Hồ sơ:** Cho/Duc/Chim bật, ready/signed_in, quota available, VPN connected; Chi bật/ready nhưng stopped=true, 0 gửi. Muse bật; cuối worker paused/active=0/budget=0. Đúng 6/6 gửi, mỗi hồ sơ 2; giãn 140,698–143,406s, không retry/reset/đổi công tắc.

| Lần | Preflight→gửi | Chờ Muse | Kết quả→tải | Tải | Kiểm+nhập | Nhập→chọn đoạn/yêu cầu dựng | Dựng | Bấm→3 MP4 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2,857–3,038 | 54,118–64,866 | 2,494–4,337 | 3,227–5,585 | 0,515–0,542 | 0,944–1,363 | 6,502–7,996 | 85,344 |
| 2 | 2,066–4,724 | 58,434–64,693 | 3,563–5,631 | 2,750–4,813 | 1,322–1,488 | 0,853–1,745 | 8,349–11,085 | 87,132 |

- **Mốc/bằng chứng:** giây, DOM click thật; 3 hook mới + thân có sẵn; dựng chồng các chặng. T-035 76,123–87,636s (gọi handler). [Bảng từng hồ sơ và progress](D:/hermes-wt/artifacts/T-038/progress.md). 6 nguồn 8s/6 MP4 15s, 720×1280, A/V/giải mã/hash tải lại đạt; mỗi bộ 3 hash khác nhau.
- **SHA-256 MP4 lần 1 H1/H2/H3:** 0eb7872c421f2ac137a0cbfb7d73de4ceef94f3df10afed6a3ee84d042ae46d0 · 6a32e46fe5a03bd8d3407541b269d3f518c8b292996a54b65a41224985b4a126 · c508cf04f8226b01961ec406babef8a719c007028e5af011960182daf0beca21
- **SHA-256 MP4 lần 2 H1/H2/H3:** c06f0a26fca1bf58d7279b407a63b6aece09f69f5504432bd04174a8f9ee60e9 · c1c17ab0e31fb75ed1d33187f720f996464081d0646f4f090528297420dae93e · 2711a798a69905ea54fa148fa9ddd0255e9b87753bf5999843ceee0a42b75b6f
- **Kết luận:** nhánh chậm lần 1: 64,866 + 5,585 + 6,502 = 76,953s; lần 2: 64,693 + 2,848 + 8,349 = 75,890s (chờ Muse+tải+dựng, chưa preflight/kiểm/lưu). **mục tiêu <60 s phụ thuộc Muse**; đây là sàn điều kiện theo mẫu đo, không phải bảo đảm thời gian.
- **Mã/kiểm/push:** không cần sửa mã; chọn hồ sơ động đã loại Chi theo phanh. Source cd31ad6, build giữ T-037 12:21:07 +07; typecheck + 862/862, 0 lỗi/skip (Muse giả trong suite). Báo cáo main 4520466 và tag before-T-038=1515a30 đã push thường, remote khớp/cây sạch; khóa codex-T-038.txt đã nhả. 120 record cũ nguyên hash, 78 job cũ giữ ID, receipt/phanh Chi nguyên.
- **Chưa kiểm/Cần anh chốt:** chưa duyệt SKU/công dụng/mọi frame, chưa kiểm rollover phanh sang kỳ mới hay toàn bộ byte media cũ. Không có quyết định cần chốt để khép đo; xem hai bộ MP4 trong Video/Thư viện trước khi dùng. Không đăng/DM/gửi thêm. [Review](REVIEW-T-038.md) · [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-038.md).

---

# T-037 — đã kiểm Chi, 1 gửi / 0 clip (15/11/2026)

- **Receipt cũ:** “Video generation still isn't available here, as a lasting restriction, so I can't make the 8-second video — no video was made.” [Toàn bộ receipt nguyên giá trị IPC](D:/hermes-wt/artifacts/T-037/receipts-verbatim.md); app có giới hạn 2.000 ký tự, không phải toàn văn web.
- **Đối soát:** hai lượt mục tiêu đều failed/reconciled=true, không gửi lại; pha đọc còn khép một receipt chữ cũ f6588818, sáu lượt khác bị guard từ chối; providerResponse cũ giữ nguyên.
- **Phanh đầu:** Chi đã stopped=false do kỳ app mới sau 10:00; không cần gỡ, không reset hoặc ghi công tắc. Lượt mới ghim Chi, quota/phiên kiểm lại, pacing giữ 60s/null.
- **Thật:** cảnh 1 đã duyệt của auto_T033_measure1, 8s/9:16, mở đầu MUSE_VIDEO_COMMAND; gửi **12:22:17.891**, ghi kết quả **12:23:34.664 +07** (**76,773s**); timeout 900s giữ nguyên, kết thúc sớm do từ chối rõ; **0 clip**, ffprobe/SHA không có file.
- **Receipt mới:** “Video generation still isn't available here, as a lasting restriction, so I can't make the 8-second video — no video was made.” Có chữ “403 video_not_available”; MUSE_NO_MEDIA/needs_attention, Chi stopped=true, không thử lại/đổi hồ sơ. [Kết quả IPC](D:/hermes-wt/artifacts/T-037/result.json).
- **Sửa/kiểm/push:** cd31ad6 chờ receipt ổn định ≤30s và ghim profile qua IPC; typecheck + **862/862**, 0 lỗi/skip; build **12:21:07 +07**, launcher thật đạt; main **1515a30** và before-T-037 đã push thường, remote khớp.
- **Bảo toàn/chưa kiểm:** Muse/ba hồ sơ vẫn bật; 77 job cũ đủ, 78 job cuối; active=0/budget=0/worker paused. Không cookie/token/DB trực tiếp, đăng/DM. Chưa xác minh entitlement/HTTP 403 trên web, toàn văn ngoài receipt 2.000 ký tự; không clip để duyệt chất lượng.
- **Cần anh chốt: Chi bị hạn chế quyền video phía Muse (kiểm trên web bằng tay).** Giữ phanh Chi. [Review](REVIEW-T-037.md) · [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-037.md).

---

# T-036 — sửa gói một tin ba video, chỉ Muse giả (15/11/2026)

- **Sửa:** `ab54f57`; báo cáo `42bac14`. Một Codex, tự review; không đổi theme/font/workflow.
- **Chờ thẻ:** poll 750ms, placeholder có video sau 3–10s vẫn đạt; giữ ordinal, bỏ mốc 15s, hết timeout cấu hình mới báo thiếu.
- **Chống trùng:** SHA nguồn/file khác; so khung giữa RGB 32×32, bất kỳ cặp lệch trung bình ≤2,5% từ chối cả gói, giữ file/receipt/lý do, không tự đoán cảnh.
- **Cờ/log:** chỉ lỗi ánh xạ/trùng đặt cờ; mạng/timeout không đổi. Restart worker xóa cờ tạm, giữ phanh/ledger. Log tải URL chỉ ghi loại lỗi, không URL ký/token.
- **Kiểm:** typecheck sạch; **859 đạt, 0 lỗi/skip** = 278 domain + 29 API + 544 desktop + 8 Codex. Muse giả; Chromium/FFmpeg/OpenMontage local thật. Đủ ba test T-034; không bỏ/nới kiểm media cũ.
- **Build/launcher:** `pnpm local:build` 05:53:02 +07, cây sạch/app tắt; START-HERMES-CLIP với QA riêng đạt, 0 request ngoài/console error, receipt/phanh/switch giữ, đóng êm.
- **Push:** app `main=42bac14` và tag `before-T-036=fa41fbc` đã push thường, remote khớp; khóa `codex-T-036.txt` đã nhả.
- **Bảo toàn:** 0 gọi Muse thật; không ghi công tắc hồ sơ/Muse, không đọc AppData/DB/profile/credentials thật; không đăng/DM. Giữ WIP văn phòng có trước.
- **Chưa kiểm:** Muse/tài khoản thật, quyền Chi, đúng cảnh/SKU/chất lượng clip thật; một khung giữa không chứng minh đúng nội dung, có thể chặn cảnh hợp lệ giống hình.
- **Cần anh chốt:** không có cho T-036. Mở lại app để dùng bản build; kiểm Muse thật cần phạm vi riêng, receipt chưa rõ vẫn phải đối soát. [Review](REVIEW-T-036.md) · [Báo cáo](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-036.md).

---

# T-035 — một tin đủ ba MP4; Chi giữ phanh (15/11/2026)

- **Chi, nguyên văn IPC:** “Video generation still isn't available here, as a lasting restriction, so I can't make the 8-second video — no video was made.” Muse còn nêu “403 video_not_available” theo tài khoản/khu vực; chưa xác minh HTTP/entitlement. Prompt đúng command, cùng đường gửi với Cho/Duc, không tìm thấy nhánh riêng Chi. Hai lần đối soát báo nội dung đang thay đổi; receipt chưa khép, **0 gửi Chi**.
- **Thật 2/4 lượt:** Duc/Cho gửi cách nhau 197 ms, mỗi hồ sơ cách lượt trước ≥1.874s; mỗi tin **3 thẻ → 3 clip → 3 MP4**, gắn thứ tự 1/2/3. Sáu nguồn 720×1280/8s và sáu MP4 720×1280/15s khác hash trong từng bộ, A/V/giải mã/hash tải lại đạt; thân chung có sẵn T-033.

| Chặng (giây) | Duc | Cho |
| --- | ---: | ---: |
| Chờ Muse / tải mỗi clip / dựng mỗi hook | 62,001–62,003 / 0,735–0,919 / 7,219–7,455 | 73,863–73,865 / 0,586–0,752 / 7,511–8,113 |
| Lệnh → đủ 3 thẻ / 3 clip đã kiểm / 3 MP4 | **64,953 / 68,541 / 76,123** | **76,979 / 79,502 / 87,636** |

- **Mốc đo:** gọi đúng hàm Làm video qua IPC/API, chưa đo DOM click; có preflight trong tổng. T-034 150,052–155,191s. Ba tải mở cách nhau 3/8 ms, ba dựng cách nhau 160/154 ms; không cộng các chặng chồng nhau.
- **Kết luận bắt buộc:** bấm→3 MP4 tối thiểu khả thi = chờ Muse + tải + dựng; theo clip chậm nhất đã đo: Duc **62,003+0,919+7,455=70,377s**, Cho **73,865+0,634+8,113=82,612s**, chưa preflight/kiểm/lưu. Đây là sàn theo mẫu, không sàn tuyệt đối; **mục tiêu <60 s phụ thuộc Muse**.
- **Sửa:** 8d39bec + fa41fbc (chặn resume lẻ sau gián đoạn) đánh số Scene, nhận theo lần xuất hiện, tải blob song song, dựng sớm, kiểm đủ/khác hash trước nhập, từ chối bộ thiếu/trùng. Sau hai bộ đạt, auto một tin khi <3 hồ sơ gửi được; ≥3 giữ song song. Công tắc không tắt.
- **Kiểm/build/push:** typecheck + **849 đạt**, 0 lỗi/skip (278 domain + 29 API + 534 desktop + 8 Codex); Muse giả/Chromium/FFmpeg/OpenMontage local thật trong suite. App **fa41fbc** và tag đã push thường, remote khớp; build **05:36:44 +07**, launcher/restart đạt, cây sạch. UI 1366/1920 đã kiểm trước guard cuối.
- **Bảo toàn:** 106 record/71 job cũ nguyên, 56 asset cũ khớp hash sau restart; cuối 120 record/77 job, limit=null/60s, worker paused/active=0, Muse/ba hồ sơ bật, Chi chỉ dừng gửi. Không cookie/token/DB trực tiếp, không đăng/DM.
- **Chưa kiểm:** quyền video/HTTP 403 Chi; đối soát Chi; click auto thật sau bật mặc định; SKU/công dụng/chất lượng mọi frame. Contact sheet đúng nhóm hook nhưng có chữ tự sinh trên mũi tên dù brief cấm chữ. Chưa đạt <60s.
- **Cần anh chốt:** xác minh quyền video hiện tại Chi và bước tiếp theo; chưa có cơ sở gửi thử trong app khi receipt chưa khép/phanh còn nguyên. Hai bộ MP4 xem ở Video/Thư viện; không cần quyết định để giữ bản sửa. [Progress](D:/hermes-wt/artifacts/T-035/progress.md) · [Review](REVIEW-T-035.md).

---

# T-034 — giảm overhead, hai bộ ba MP4; chưa đạt 60s (15/11/2026)

| Chặng, giây | T-033 | T-034 lần 2 |
| --- | ---: | ---: |
| Preflight → gửi | 2,172–3,286 | 2,223–2,636 |
| Chờ Muse | 53,463–63,565 | 57,109–63,507 |
| Có clip → bắt đầu tải | 4,731–7,691 | **1,199–3,002** |
| Tải + chuẩn hóa | 3,831–4,967 | 3,997–7,076 |
| Kiểm / nhập nguồn | 0,604–0,928 gộp | 0,310–0,597 / 0,086–0,367 |
| Dựng (chồng nhập) | 7,857–8,252 | **4,504–6,470** |
| Bấm → đủ ba MP4 | null (2/3) | **155,191**; lần 1 **150,052** |
- **Ngoài Muse:** lần 2 bỏ riêng đợi hồ sơ còn 14,683–17,451s; vẫn có đợi trước preflight 6,101–6,956s ở hai hook đầu, 83,399s ở hook thứ ba. Không cộng các chặng chồng nhau; không gọi tổng lần 2 nhanh hơn lần 1.
- **Thật 6+1/7 gửi:** Chi giữ phanh, Cho/Duc chạy 2+1 mỗi phép đo; nhỏ nhất 74,920s/profile. Hai bộ ba MP4 khác SHA, 720×1280, H.264/AAC 15s, 2,22–2,70MB, giữ tiếng/CTA; thân tái dùng T-033, không phải năm cảnh mới.
- **Một tin:** Duc trả 3 thẻ video; clip đầu 56,701s, chốt đối soát 72,541s vì thiếu nhãn cảnh. Chưa tải/kiểm ba file; không gán theo DOM, không gửi lại, không bật bundle mặc định.
- **Đã sửa:** `db8f2de` tải URL sớm + dựng cùng nhập + một lần encode; `b95ca63` bỏ chờ animation preview. Công tắc Muse/hồ sơ không tắt. App **d786a0b** đã push, tag đã push; build **05:01:05 +07**, restart đạt; cây sạch, khóa đã gỡ.
- **Kiểm:** typecheck + **842 đạt/0 lỗi/skip**, desktop cuối 527/527; Muse giả + FFmpeg thật, UI 1366/1920, sáu MP4 thật hash/giải mã/A-V đạt. Không hạ assertion.
- **Kết luận:** **mục tiêu <60 s phụ thuộc tốc độ Muse**; phần app đã giảm có số đo, chưa chứng minh tối thiểu tuyệt đối. Lần 1/2 Muse luôn ≥56,647s, chỉ hai hồ sơ được gửi.
- **Dữ liệu:** 91 record/62 job cũ nguyên, 44 asset hash khớp. Sau restart 106 record/71 job giữ nguyên, 44 file cũ +6 MP4 khớp hash, 0 lỗi trang; worker paused/active=0, limit=null, Muse/ba profile bật, riêng Chi chặn gửi. [Progress](D:/hermes-wt/artifacts/T-034/progress.md), [Review](REVIEW-T-034.md).
- **Chưa kiểm:** entitlement video Chi (không có đường đọc riêng qua app), ba file gói/ánh xạ, HTTP trực tiếp trên Muse thật (thật dùng blob), SKU/công dụng, <60s. Không DB/cookie/credentials, không đăng/DM.
- **Cần anh chốt:** không có để giữ bản sửa; muốn dùng ba preview gói thì xem/duyệt H1/H2/H3 trong hội thoại cũ. Hai bộ ba MP4 đã xem được trong Video/Thư viện.

---

# T-033 — công tắc giữ bật; 2/3 MP4, chưa đạt 60s (15/11/2026, +07)

- **Hồ sơ:** 03:39 bật lại Cho/Chi qua IPC; Duc mới đã bật. Cả ba ready, VPN connected trước gửi. Quota weekly còn cuối phép đo Duc 98%, Chi 88%, Cho 85%; nguồn Muse Settings · Usage. ready là phiên, không bảo đảm quyền video.
- **Luôn bật:** Cho/Chi/Duc enabled=true, Muse musePaused=false; Chi chỉ dispatch stopped=true sau từ chối. Không chạm ss, không tắt công tắc; worker paused/active=0 sau đo.
- **Đo thật:** một click, gửi song song 3 hồ sơ/mỗi hồ sơ 1 lượt, cách nhau tổng 1,115s; **3/6 gửi**. Thân chuẩn bị trước từ T-032 cảnh 3 [4,8] + cảnh 2 [3,10]; chỉ tạo ba hook mới, không gọi năm cảnh mới.
- **Click → MP4:** H3 **78,409s**, H1 **84,456s**; H2 không có clip. Tổng đủ ba MP4 **null/chưa đạt**. Phanh báo tại 94,998s. Đồng hồ từ trước lệnh click; event nội bộ flow bắt đầu sau 61ms.
- **Muse vs phần còn lại:** Cho chờ Muse 53,463s + còn lại 24,946s; Duc 63,565s +20,891s. Preflight→gửi 2,172–3,286s; VPN trong click 0ms; tải 3,831–4,967s; kiểm/nhập 0,604–0,928s; chọn đoạn 0,526–1,003s; dựng 7,857–8,252s; nhập/lưu MP4 0,048–0,084s. Có thêm 4,731–7,691s chờ UI/nút tải. Dừng ở kết quả tốt nhất vì Muse >50s, không lần đo 2.
- **Lý do nguyên văn Chi:** “Video generation still isn't available here, as a lasting restriction, so I can't make the 8-second video — no video was made.” Phản hồi còn ghi “Video generation is unavailable for this account in this country/region (lasting restriction, 403 video_not_available)”; đây là lời Muse, chưa kiểm HTTP backend. Không đổi hồ sơ để gửi lại H2.
- **Đã sửa:** e956c66 pacing/phanh theo hồ sơ, warm, gói song song/một tin ba cảnh có nhãn, polling 2s, ghép sớm và đồng thời, giữ raw cause T-032; 2912210 giữ H1/H2/H3 khi clip tới đảo thứ tự. Không nới guard thời lượng/receipt.
- **Bằng chứng:** D:/hermes-wt/artifacts/T-033/progress.md, timing-summary.json, measurement-1.json; 2 MP4/hash khác trong Thư viện đã ffprobe/giải mã/A-V đạt (720×1280, ~15,067s), contact sheet/CTA đã xem. Ba MP4 song song chỉ đạt ở Muse giả + FFmpeg thật, peakRenders=3.
- **Kiểm:** typecheck + **840 test đạt/0 lỗi/0 skip** (278 domain/29 API/525 desktop/8 Codex); UI 1366/1920 đạt, retry không nhân output. Lần desktop giữa có 1 lỗi fixture phụ thuộc RAM thật, đã inject bộ nhớ vào test, giữ guard/assertion và chạy lại đủ xanh. Kiểm phụ cũ số chữ Video vẫn 42/40, không gọi đạt.
- **Build/dữ liệu:** 2912210 build 04:18 +07 cây sạch/app đóng êm; kiểm launcher/restart ở after-build.json. 84 record cũ và trạng thái/lịch sử đã chụp của 59 job cũ nguyên vẹn; cấu hình limit trả null. Không đọc DB/cookie/credentials; không đăng/DM/paid API.
- **Chưa kiểm:** một tin ba clip trên Muse thật, đủ ba MP4 thật, <60s, HTTP 403 backend, chất lượng/SKU/công dụng; chưa đối soát/lấy file cảnh 4–5 T-032.
- **Cần anh chốt/chạy tiếp:** không cần để giữ bản sửa. H2 giữ cần đối soát; xem phản hồi Chi, chỉ tiếp sau kiểm quyền video hoặc chủ động chọn nhập tay. Lấy cảnh 4–5 cũ T-032/đợt gửi mới cần phạm vi riêng; không tự thử thêm.
- **Git/khóa:** app origin/main b06e485 đã push, remote khớp/cây sạch; build hành vi 2912210, launcher/restart đã kiểm. Khóa codex-T-033.txt đã xóa và kiểm không còn lúc 04:20:05 15/11/2026 +07. [Review](REVIEW-T-033.md); source ops/office/reports/T-033.md.

---

# T-032 — 3 MP4 dự phòng đã kiểm; chưa đủ 5 cảnh (15/11/2026, +07)

| Lượt | Cảnh | Gửi (+07) | Kết quả/dừng (+07) | Trả về và kiểm |
| --- | --- | --- | --- | --- |
| 1 | 2+3 | 03:16:04.421 | 03:17:03.307; kiểm lỗi 03:17:11.087 | 2 video riêng: cảnh 2 720×1280/10s, sai yêu cầu 8s; cảnh 3 720×1280/8s đạt. Cả hai giải mã/hash đạt; không clip lẫn. |
| 2 | 4+5 | 03:20:19.118 | 03:22:00.779 | 2 thẻ video trong ảnh chẩn đoán, 0 file đã tải/ffprobe; needs_attention, chưa rõ kết quả. |
- **Dừng nguyên văn:** “Hai lượt lỗi Muse liên tiếp. Kiểm tra Muse trước khi bật lại.” Receipt lượt 1: “File không đạt tỷ lệ/thời lượng hoặc không giải mã được. Giữ file trên máy để xem lại.” Lượt 2: “Tác vụ dừng. Xem bước cuối và ảnh lỗi trên máy; chưa tự gửi lại.” Không suy thành bị ban/hạn chế vùng.
- **Phanh:** 2/4 lượt, giãn 254,697s; Cho tạm ngưng riêng lúc 03:22:08, Chi không dùng, Muse vẫn bật, worker paused/active=0. Không gửi lại, không đổi hồ sơ, không đăng/DM/paid API.
- **Kết luận lô:** Muse hiển thị 2 video/tin, nhưng chưa hiệu quả trọn luồng app: lô đầu có mã kết quả sau 58,886s so với gửi lẻ T-031 52,889s (lẻ tới nhập 63,544s), lô sau dừng sau 101,661s; chưa đủ bằng chứng kết luận nhanh hơn cho MP4 hợp lệ.
- **Nguồn/dựng:** chỉ cảnh 1 T-031 và 2–3 vừa tạo; thiếu file đã kiểm của 4–5. Cảnh 2 giữ raw10s + bản cắt 8,021s; nhập 2–3 qua upload/attach của app (chưa đạt tự nhập nhiều clip), tất cả take mới pending. Ba preview dùng hook 0–4s khác nhau, chung thân dự phòng 4+7s từ cảnh 3/2 và CTA; không dùng clip 12/11, không ghi đè exports cũ.

| MP4 trong D:/hermes-wt/artifacts/T-032/ | SHA-256 | Byte | ffprobe |
| --- | --- | ---: | --- |
| 112_H1-problem_T032_partial_261115.mp4 | `7852b3db43de4cddbc1ef2cd8475f8b4643174b9d403c1c16bdd583e1391e857` | 4410594 | H.264/AAC; 720×1280; video 15s, container 15,033s |
| 112_H2-absurd_T032_partial_261115.mp4 | `3cd6914559168dd0adcbc7ba18cecb70316c905725aa7231325ba3c1d7cc9799` | 4390019 | H.264/AAC; 720×1280; video 15s, container 15,033s |
| 112_H3-curiosity_T032_partial_261115.mp4 | `246824e4e0d5c63b2d16b8bac1a71028faf382381f2418b1b0aca07f043b5326` | 5070969 | H.264/AAC; 720×1280; video 15s, container 15,033s |
- **Kiểm/thời gian:** 9 phút 15,312s từ gửi cảnh 2 tới đủ ba MP4 (03:25:19.733); 3 hash khác, mỗi file <6.000.000 byte, giải mã toàn bộ, CTA “Comment GLOW” 12–15s đã xem; tiếng gốc đối chiếu 9 đoạn r=0,984–0,996, lệch hình ≤52ms. Typecheck + **831 test đạt/0 lỗi/0 skip**; fixture không thay kiểm dịch vụ thật.
- **Chưa kiểm/cần anh chốt:** chưa lấy/đối soát 4–5, chưa xác minh đúng SKU/công dụng/độ hiệu quả hook. Ba file là preview chờ xem; app Library có ba asset, chưa duyệt take để thay bộ exports cũ. Muốn tiếp tục cần cho phép mở lại Cho để lấy kết quả cũ; chưa gửi mới. Bằng chứng/progress chỉ local; báo cáo app ops/office/reports/T-032.md, REVIEW-T-032.md. Không sửa source hành vi/build T-031.
- **Git/khóa:** app origin/main ca4f74c đã push, remote khớp/cây sạch; tag before-T-032 tại 49467c6. Khóa codex-T-032.txt đã xóa lúc 03:32:58 +07 và kiểm không còn; chỉ commit phần T-032 của STATUS/REVIEW, giữ WIP văn phòng có trước.

---

# T-031 — ĐẠT đường tạo video, 15/11/2026 (+07)

- **Nguyên nhân T-030 chưa xác định duy nhất:** receipt IPC đã có `Create a vertical 9:16 video...`; không thể nói thiếu mọi lệnh tạo. Xác định lỗi prefix/thứ tự scope (`muse.mjs:83–91`), mất message từ chối (:161–163), regex bỏ sót (:6), retry kế thừa mã lỗi (`store.mjs:42`). Không có bước chọn tab/model riêng; chat chữ đi đường riêng.
- **Đã sửa:** 2cab2bf khóa một hằng số `You create a video for me.` + newline ở đầu mọi đường video, UI chỉ đọc/body riêng, lưu/import/retry tự gỡ trùng và gắn lại; giữ mô tả/dedupe/receipt. 4cedacb sửa metadata retry và nhãn ready có output; không gắn prefix vào chat chữ/ảnh.
- **Đúng 1/1 lượt Cho, cảnh 1:** 02:37:22.327 → 02:38:25.871 +07, 63,544s tới nhập. Nguyên văn: **“Đã tự nhập file vào đúng cảnh trong Thư viện.”** State ready; MUSE_NO_MEDIA trong raw receipt là mã kế thừa, được giữ nguyên lịch sử. Không gửi thêm/cảnh khác, không dùng Chi/ss.
- **Clip:** H.264/AAC, 720×1280, 8,000s, 3.308.570 byte; ffprobe/giải mã toàn bộ đạt. SHA-256 `b81dfaf8329c7cd392f7dd3c913b012140ba6e63cab7f64bd9a16e4b8646f405`. File/receipt/bằng chứng mới chỉ local tại D:/hermes-wt/artifacts/T-031/; take pending.
- **Đã kiểm:** typecheck + 831 test (276 domain/29 API/518 desktop gồm OpenMontage local/8 Codex), 0 lỗi/skip; Muse giả đủ prefix/xóa/trùng/chat chữ/403. Một lần sai đường REACH trong môi trường test đã sửa và chạy lại full desktop xanh, không hạ assertion. UI fixture 4 ảnh 1366/1920.
- **Build/restart:** 4cedacb build 02:48:51 +07 cây sạch/app đóng êm; launcher chính mở lại, kiểm 02:51:06: 57 job/78 record nguyên hash so trước đóng, clip đúng cảnh; 56 job cũ nguyên baseline. 0 page error quan sát, ảnh thật 1366/1920. Muse bật, worker paused=true/active=0, Chi tắt; tổng gửi vẫn 1.
- **Push:** app origin/main **49467c6**, remote khớp, cây sạch; không force. Báo cáo source `ops/office/reports/T-031.md`; [Review](REVIEW-T-031.md); chi tiết local `D:/hermes-wt/artifacts/T-031/REPORT.md`, nhật ký `progress.md`.
- **Chưa kiểm:** HTTP 403/công cụ backend thật của T-030, selector/URL lịch sử (receipt không lưu cấu hình), quyền video của Chi, chất lượng/SKU, 3 hook, nhiều video trong một tin. PROMPT ONLY/403 là lời đáp Muse, chưa phải HTTP status được xác minh. Không đọc trực tiếp DB/cookie/token, không đăng/DM/paid API.
- **Cần anh chốt:** không có để khép T-031. **Đề xuất thử 1 tin yêu cầu nhiều video để giảm số lượt** ở task sau. Chạy tiếp từ clip pending trong app sau khi duyệt nội dung; không tự gửi thêm trong task này.
- **Khóa:** codex-T-031.txt đã xóa và kiểm không còn lúc 02:52:29 +07 ở văn phòng/.git/office-locks. Giữ live-attempt.json để chặn vô tình chạy lại lượt thật.

---

# T-028b — ĐẠT, xóa ss qua UI, 15/11/2026 01:58 +07

- Đã Xóa hồ sơ → nhập đúng ss → xác nhận; reload chỉ còn Cho/Chi, không lỗi dọn hồ sơ. Hai hồ sơ khác nguyên hash/trạng thái; không đóng phiên khác.
- fe1b4424-2493-4ec4-8b4a-d8efd276bb5c và 54df93df-1f89-4f2e-9b68-9ea018b25ee3: raw needs_attention/receipt giữ nguyên; app đã lưu dấu bỏ qua 15/11 00:17:59.214 / 00:18:30.448 +07 từ lần 1, sau checkpoint. Lần 2 không bấm lại/không thêm receipt. Lý do: **bỏ qua theo xác nhận người dùng: hồ sơ bị ban**. Không lượt nào khác đổi trạng thái.
- Trước → sau: hồ sơ 3→2 (khác ss 2→2); record 77→77; asset/MP4 31/23→31/23; take/video 34/32→34/32; bản xuất 6→6; job/receipt 56→56; receipt lệnh 277→277; tích hợp/compose 13/7→13/7. Toàn bộ record/job/integration và hai hồ sơ khác khớp hash.
- Muse luôn bật (musePaused=false), worker paused=true/active=0; ledger và bộ đếm nguyên hash; **0 gửi mới**. Không đọc AppData/DB/cookie/token trực tiếp, không đăng/DM/paid API.
- Sửa guard xóa không xét dấu bỏ qua đã lưu: source e4cc292; chỉ reader đồng bộ/đúng cảnh, giữ chặn job mới/đang chạy/thiếu bằng chứng. Typecheck và **815 test đạt/0 lỗi/0 skip** (275 domain + 29 API + 511 desktop, có OpenMontage local). Không hạ assertion.
- Build local 01:56:09 +07 cây sạch/app tắt; launcher chính mở lại đúng checkout; UI 1366/1920 + reload đạt, 0 console error/alert quan sát. Bằng chứng local: D:/hermes-wt/artifacts/T-028b/run2-*; [Review](REVIEW-T-028b.md).
- **Chưa kiểm:** phiên/quota/quyền video Muse thật; byte/giải mã toàn bộ media. Đối chiếu dữ liệu qua app, không quét ổ. **Chạy tiếp:** T-028b đã xong; không cần quyết định thêm, không tự chạy T-031 hay tiếp tục Muse. App đã push origin/main 15b0f79 (code e4cc292), remote khớp; khóa codex-T-028b.txt đã xóa và kiểm không còn lúc 02:00:15 +07.

---

# T-028b — lần 2, checkpoint 15/11/2026 01:49 +07

- Main d2b666b sạch, sau T-029/T-030; chỉ Codex exec 29864, không khóa Codex khác. Tag before-T-028b-run2; khóa codex-T-028b.txt thuộc phiên này. App đúng checkout, mở chế độ Muse-only để không boot hàng chờ ngoài phạm vi; Muse bật, worker paused=true/active=0, không gửi.
- Đối chiếu mới qua app: ss a7338c4e-16f4-45e6-a741-629962e42a37. fe1b4424-2493-4ec4-8b4a-d8efd276bb5c và 54df93df-1f89-4f2e-9b68-9ea018b25ee3 vẫn needs_attention; mỗi cảnh chỉ có đúng một job ss.
- Khác ghi chú lần 2: app đã có museReconciledAt tương ứng 15/11 00:17:59.214 và 00:18:30.448 +07 (sau checkpoint lần 1). Hai lượt đã được bỏ qua theo chính sách app; không bấm lại, không thêm receipt. Lý do giữ nguyên: **bỏ qua theo xác nhận người dùng: hồ sơ bị ban**.
- Blocker source: profileRemovalBlocker chỉ xét raw state, không đọc dấu bỏ qua của cảnh nên Xóa hồ sơ còn mờ. Sẽ sửa đúng guard, giữ chặn job mới/đang chạy/khác cảnh/thiếu bằng chứng; không sửa DB hoặc job thật trực tiếp.
- Baseline lần 2: 3 hồ sơ, 77 record, 31 asset/23 MP4, 34 take/32 video, 6 bản xuất, 56 job/receipt, 277 receipt lệnh, 13 receipt tích hợp/7 compose. Hash/metadata chỉ local tại D:/hermes-wt/artifacts/T-028b/run2-baseline.json. Chưa xóa ss.

---

# T-031 — checkpoint, chưa áp sửa (15/11/2026, +07)

- **Nguyên nhân thật: chưa xác định.** Source gói đã có `Create a vertical 9:16 video...` (`desktop/src/muse-package.mjs:51`); adapter thêm đoạn cho phép media phía trước (`muse.mjs:82–85`), chưa có câu mở đầu cố định người dùng chốt.
- Adapter mở `/thread/new`, gắn ảnh nếu có, bấm Send (`muse.mjs:49,54–76,121`); không chọn tab/model video riêng. Chat chữ đi đường riêng (`muse-chat.mjs:191`), chưa thấy bằng chứng nó phủ lên đường video.
- Regex `explicitMediaRefusal` (`muse.mjs:5`) bỏ sót đúng dạng `Video generation is unavailable...403 video_not_available`; có thể chờ tới timeout, chưa chứng minh đây là nguyên nhân không tạo clip.
- **Đã kiểm:** 6 assertion fixture/exit 0 qua `D:/hermes-wt/artifacts/T-031/diagnose.mjs`; không network/tài khoản thật. **0/1 lượt Muse thật**, không đổi công tắc/hồ sơ; chưa mở app hay đọc DB/cookie/token.
- **Source/SHA:** d2b666b nguyên trạng/sạch; tag before-T-031 cùng SHA. Chưa có sửa/commit/push/build; không chạy full suite cho bản sửa chưa tồn tại. Khóa codex-T-031.txt đã nhả sau ghi checkpoint.
- **Chưa kiểm:** receipt T-030 và receipt thành công qua IPC, selector/URL lịch sử, UI khóa prefix, test sửa/full suite, một lượt Cho/clip/ffprobe/hash. Không kết luận HTTP 403 từ văn bản báo cáo cũ.
- **Cần anh chốt:** đề mục 1 yêu cầu “Chạy sau T-028b lần 2”, nhưng chưa có kết quả lần 2; runner hiện xếp T-031 trước rồi T-028b. Đã hỏi làm T-031 ngay giữ ss, hay chờ T-028b; chưa nhận trả lời. Không tự chạy runner/xóa ss.
- **Chạy tiếp:** sau khi rõ thứ tự, sửa shared prefix/lưu–nhập/UI/adapter, kiểm đủ rồi đúng một lượt cảnh 1 bằng Cho; Chi tạm ngưng, ss nguyên trạng. Chi tiết và lệnh tái hiện: `D:/hermes-wt/artifacts/T-031/progress.md`.

---
# T-030 — Muse thật lại (15/11/2026, +07)

- Main/tag trước chạy 92307c6, cây sạch/một worker theo checkpoint; T-028b hết worker nhưng chỉ có checkpoint. IPC: Muse bật; Chi/Cho ready, quota available (trạng thái lưu); nhịp 60s, timeout 900s.

| Hồ sơ / lượt | Gửi → kết thúc (+07) | Thời gian chờ / clip | Gửi / thành công / từ chối / lỗi |
|---|---|---|---|
| Chi, TIZE 112, app tự chọn | 00:38:21.426 → 00:53:26.686 | 905,260s / không có clip | 1 / 0 / 1 qua UI / 0 khác; cùng lượt có mã MUSE_NO_MEDIA |
| Chi, phát sinh sau restart, chưa rõ nguồn | 01:05:39.391 → 01:20:42.238 | 902,847s / không có clip | 1 / 0 / chưa xác định / 1 MUSE_NO_MEDIA |

- Nguyên văn receipt T-030: “Want me to make a still image of that scene instead — the adult crouching and peering around in the fenced garden at dusk, with the dog plainly beside them?Yes, make the still image of the garden sceneNo, just the prompt is fine”; note: “Muse đã trả lời nhưng chưa tạo file. Mở hội thoại để xem phản hồi.”
- Nguyên văn UI mới: “Status: PROMPT ONLY — no video was generated here. Video generation is unavailable for this account in this country/region (lasting restriction, 403 video_not_available)”. Đây là nội dung phản hồi, chưa xác minh một HTTP 403/công cụ video được gọi lại.
- **Kết luận:** lượt Muse thật mới của TIZE 112 qua Chi không tạo được video; chưa đủ bằng chứng kết luận cho mọi hồ sơ Muse.
- Dừng T-030 ở bước 2; không dựng MP4 từ clip cũ. Tổng quan sát sau baseline 2/6 gửi, 0 clip; bốn job mới còn queued. Một lượt sau phanh chưa rõ nguồn nên chưa nghiệm thu phanh xuyên suốt; không dùng Cho để lách/không thao tác ss.
- Cuối 01:22:25 IPC: Muse vẫn bật, worker paused=true/active=0, ledger stopped=true; Chi đã tạm ngưng riêng (enabled=false), Cho/ss nguyên trạng. Jobs và hai hồ sơ khác nguyên checksum trong thao tác này.
- **Đã sửa/push:** 20f572a nhãn theo receipt video, 5e160a7 duyệt theo revision, 6e561c0 báo rõ clip lệch thời lượng; mỗi lỗi một commit/test riêng 9/10/37 đạt; báo cáo app d2b666b.
- **Đã kiểm:** typecheck (chạy lại exit 0), domain 275/API 29/desktop 505 + OpenMontage chạy riêng 1 = 810 kiểm khác nhau đạt. Full desktop có 1 skip đã kiểm riêng; provider tự động là fixture, không thay bằng chứng Muse thật.
- Build source hoàn thành 00:58:27, cây sạch/app đóng êm; mở lại launcher đúng checkout. DOM nhãn “Chi: Muse chưa trả video”; ảnh sau restart timeout, chưa nghiệm thu UI 1366/1920. Không có MP4 mới để đo hash/ffprobe/dung lượng.
- **Chưa kiểm:** SKU/3 hook/video mới, quyền video/HTTP 403 độc lập, bảo toàn toàn bộ dữ liệu sau restart. Trước build 75 record ngoài dự án + 50 job cũ nguyên hash; sau restart 77 record/56 job khác baseline, chưa quy nguồn. Không đọc trực tiếp DB/cookie/token.
- **Cần anh chốt:** nguồn thao tác bật lại Chi/đối soát/tạo thêm job sau 01:04 (đã hỏi); giữ phanh và receipt, không tự gửi lại hay đổi hồ sơ trước khi xử lý nguyên nhân không trả video.
- **Khóa đã nhả:** .git/office-locks/codex-T-030.txt đã xóa và kiểm không còn. Nhật ký append-only: D:/hermes-wt/artifacts/T-030/progress.md; bằng chứng mới chỉ local. [Review](REVIEW-T-030.md).

---

Chế độ: CODEX-BOSS

# T-028b — checkpoint trước bỏ qua, 2026-11-15 00:16:55 +07

- Sau T-029; app main 92307c6 sạch, không có khóa Codex khác và chỉ một codex exec. App đang chạy đúng checkout; phiên khác giữ nguyên.
- Hai lượt thuộc ss (a7338c4e-16f4-45e6-a741-629962e42a37): fe1b4424-2493-4ec4-8b4a-d8efd276bb5c và 54df93df-1f89-4f2e-9b68-9ea018b25ee3; hiện cả hai needs_attention.
- Lý do được người dùng duyệt cho đúng hai lượt: **bỏ qua theo xác nhận người dùng: hồ sơ bị ban**. Sắp bấm Bỏ qua, không đối soát qua UI; chưa bỏ qua/xóa tại checkpoint này.
- Baseline qua app: 3 hồ sơ; 76 record; 31 asset (23 MP4); 34 take (32 video); 6 bản xuất; 50 job/receipt; 265 receipt lệnh production; 13 receipt tích hợp (7 compose). musePaused=false, worker paused=true, active=0.
- Không đọc trực tiếp AppData/DB/cookie/token, không gửi Muse hoặc đóng phiên khác. Bằng chứng giới hạn số đếm/metadata qua app.

---

# T-029 — chạy thử 1 sản phẩm (14/11/2026, +07)

- Source/app thật `92307c6`, tag `before-T-029`; không sửa code/build (build có sẵn 23:29:59). Chọn TIZE TC213, mã 112: hạng 1 ngày 14/11. Bằng chứng local: `D:/hermes-wt/artifacts/T-029/`; review `REVIEW-T-029.md`.

| Bước | Bắt đầu → xong (+07) | Thời gian | Bấm | Kết quả |
|---|---|---:|---:|---|
| 1. Tín hiệu | 23:49:11.576 → 11.660 | 0,084s | 2 | Có dữ liệu; đo chuyển màn ấm, lần đo đầu lỗi công cụ; chưa đo khởi động lạnh. |
| 2. Chọn + hồ sơ | 23:49:27.032 → 23:50:35.023 | 67,991s | 4 | Vốn 2,55 USD/giá dự kiến 12,99 có sẵn; thiếu ship/link mua/ảnh; thêm CTA gợi ý GLOW, không bịa số. |
| 3. Làm video | 23:50:35.024 → 53.988; ghép 23:55:45.330 → 23:56:02.189 | chặn 18,964s; ghép 16,859s | 4 | Không gửi Muse; 3 bấm chính với clip cũ: lỗi 10s/8s, lỗi duyệt lại, rồi 3 MP4 cùng nội dung. |
| 4. Muse | 23:50:53.988 | không có lượt mới | 0 | 0 gửi/0 thành công/0 từ chối mới/0 lỗi mới; thời gian mỗi clip và trung bình: chưa có. |
| 5. Đường tay | 23:50:53.989 → 23:55:45.330 | 291,341s | 57 | Gói 5 cảnh xuất sau 27,767s; dùng 1 clip cũ 12/11, sửa thời lượng/duyệt lại qua UI để kiểm ghép. |
| 6. MP4 | 23:56:23.921 → 56.719 | 32,798s | 0 | 3 tên file, 1 nội dung/hash; ffprobe/giải mã đạt; chữ Comment GLOW đọc được. |
| 7. Đăng | 23:56:56.719 → 56.869 | 0,150s | 1 | Khay 3 MP4; chưa tài khoản nên không cột/draft/nút tải-copy; thiếu landing nên chưa kiểm UTM. Không đăng. |
| 8. Kết quả | 23:56:56.870 → 57.006 | 0,136s | 1 | Trống do chưa có draft; không 0 giả, chưa kiểm dấu — trên thẻ đúng sản phẩm. |

- **Tổng:** chọn → kẹt Muse 86,956s; → 3 MP4 kỹ thuật 395,157s (6p35s), chưa đạt 3 hook khác nhau. Chậm nhất đã đo: đường tay/khắc phục 4p51s, có thời gian quan sát/công cụ; ghép mỗi file 5,44–5,60s. 70 bấm cả lần cuối về Video, 13 chọn danh sách, 11 lần điền ô. Năng suất/ngày: **chưa đủ dữ liệu**.
- **Muse/phanh:** giữ bật, nhịp 60s, worker paused=true/active=0; không gửi mới/đổi hồ sơ/reset. Ledger nền 3 gửi/3 lỗi giữ nguyên; stopped=false khác bàn giao nên không thử dispatch sau phản hồi hạn chế video đã có. 50 job/receipt và 3 hồ sơ nguyên checksum; không coi health là xác minh phiên/quota mới.
- **Hồ sơ cuối theo IPC:** ss tắt/connection_error/đóng; Chi bật/ready/đang mở nhưng không giao việc sau lỗi; Cho bật/ready/đóng, không dùng thay. Chưa tắt riêng Chi; phanh có hiệu lực trong lượt là worker đang dừng. Không đổi hồ sơ khác.
- **3 MP4 thử:** `112_H1-problem_draft_261114.mp4`, `112_H2-absurd_draft_261114.mp4`, `112_H3-curiosity_draft_261114.mp4`; mỗi file 2.250.669 byte (<6 MB), H264 720×1280/video15,000s; AAC stereo48kHz/audio15,021s; container15,033s. Chỉ clip cũ, không ba kỹ thuật mới.
- **SHA-256 cả ba:** `fe8bfc5c178b85656c40650dd38f37773315cf0c96ec153d0622997cab95b98c`. `ffprobe.json`, `decode.json`, `export-manifest.json` local; chỉ +CTA GLOW, +1 dự án, +1 asset; 73 record cũ khác giữ nguyên.
- **Nặng:** tạo video mới còn kẹt quyền video/tài khoản theo receipt cũ; chưa thử lại dịch vụ. Không có căn cứ nhận 3 hook/đúng SKU; nhãn Muse sẵn sàng chưa phản ánh khả năng trả clip (`compact-video.tsx`, `worker.mjs`).
- **Vừa:** tự duyệt lại bị bỏ qua do khóa receipt không gồm revision (`lib/lab/auto-video.ts:49,57`), phải duyệt tay; clip10s không vào cảnh8s (`production.ts:218`); thiếu tài khoản/landing chặn nghiệm thu Đăng/Kết quả (`compact-publish.tsx`, `compact-results.tsx`). Có đường đi qua UI nên không sửa source.
- **Nhẹ:** mở Chi tiết từ new_product bật thêm hộp tạo dự án (`components/lab/production.tsx:59`); thumbnail MP4 trả200 nhưng đen (`desktop/local/thumbnails.mjs`, chưa chốt nguyên nhân). Prompt gói còn lẫn tiếng Việt từ problem; thiếu ảnh chuẩn kiểm SKU.
- **Đã kiểm/chưa kiểm:** UI/IPC thật, tải/ffprobe/hash/decode đạt; tài liệu được kiểm trước commit, không chạy full suite/build vì không sửa code. Chưa cold-start, Muse clip mới/latency, nghe toàn bộ audio, SKU, 3 hook khác nhau, cột tài khoản/tải-copy-UTM và thẻ số thật; không Instagram/DM/paid API. Ảnh/media/receipt mới chỉ local.
- **Cần anh chốt/chạy tiếp:** quyền tạo video của hồ sơ hiện tại hoặc cung cấp clip tay đúng 5 cảnh; báo giá ship đúng SKU, link landing và tài khoản sẽ dùng. Tiếp tục qua gói tay trong app; MP4 T-029 chỉ thử kỹ thuật, chưa duyệt đăng. [Review](REVIEW-T-029.md); nhật ký local `progress.md` và báo cáo chi tiết `REPORT.md`. Khóa `.git/office-locks/codex-T-029.txt` chưa nhả: công cụ chặn xóa (`blocked by policy`); cần người dùng xóa đúng khóa này sau khi worker kết thúc.

---

# T-028 — chưa xoá `ss`, giữ nguyên vì hai lượt chưa rõ kết quả

- **Giờ làm:** 14/11/2026 23:38–23:42 +07. App đang chạy từ checkout chính, `main` **92307c6**; cây app sạch, không có khoá `codex-*.txt`, chỉ worker T-028 là `codex exec` (các tiến trình Codex khác là app-server/exec-server/sandbox nền). Không sửa code, build, commit hay push. WIP văn phòng có trước giữ nguyên.
- **Đúng hồ sơ:** thẻ `ss`, nhãn `11`, đã gửi 0 lượt trong đợt, công tắc riêng tắt; browser/VPN đã đóng, không busy. Bộ đếm đợt 0 không chứng minh các lượt lịch sử chưa gửi. Hai hồ sơ còn lại giữ `health=ready` theo trạng thái app; phiên đang mở của hồ sơ khác giữ nguyên. Công tắc Muse toàn cục vẫn bật (`musePaused=false`).
- **Lý do chặn từ IPC `profile.deleteBlockedReason`:** “Hồ sơ còn tác vụ đang chờ, đang chạy hoặc cần đối soát. Giữ hồ sơ để lấy đúng kết quả.” Nút **Xóa hồ sơ** mờ và có đúng lý do này; chưa có bằng chứng lỗi code.
- **Hai lượt chặn:** `fe1b4424-2493-4ec4-8b4a-d8efd276bb5c` và `54df93df-1f89-4f2e-9b68-9ea018b25ee3`. Cả hai `needs_attention`, không có `providerId`/output, nhưng lịch sử đã qua `prepared` → `submitting` (“Đang gửi và chờ Muse”) → `needs_attention`. Không đủ bằng chứng là chưa từng gửi, nên không thuộc quyền “Bỏ qua, không đối soát” của T-028.
- **Kết quả:** chưa xoá; hồ sơ vẫn **3 → 3**. Không gọi delete/skip/reconcile/send/toggle/closeProfile; không đọc trực tiếp AppData, cookie, token hoặc DB. App để mở tại Tài khoản Muse.
- **Đã kiểm qua API/IPC trước–sau kiểm giao diện:** 74 record, 30 asset (22 MP4 + 8 ảnh), 24 take (22 video), 3 bản xuất render MP4, 50 job/receipt worker, 218 mã biên nhận lệnh production, 10 receipt tích hợp (4 compose) đều không đổi. SHA-256 của toàn bộ records, worker jobs, integration receipts và metadata hồ sơ đã chọn đều khớp; ledger Muse cũng khớp. Đây là số đếm của các nhóm khác nhau, không cộng thành tổng clip/receipt chung. Bằng chứng chỉ local: `D:/hermes-wt/artifacts/T-028/result.json`.
- **Chưa kiểm:** chưa thực hiện xoá nên chưa nghiệm thu trạng thái sau xoá; chưa đối soát hai lượt với dịch vụ Muse, chưa xác minh lại phiên/quota trực tiếp, chưa quét/đọc/phát file media trên đĩa. Số MP4 ở trên lấy từ metadata của app, không phải kiểm kê filesystem. Không chạy full suite vì không thay code.
- **Cần anh chốt / chạy tiếp:** cần quyết định xử lý hoặc cho đối soát hai lượt lịch sử trên qua app trước khi xoá `ss`; không tự bỏ qua hay gửi lại. Khi kết quả đã được làm rõ và `deleteBlockedReason` rỗng, kiểm lại chỉ một Codex/không khoá/WIP app, lấy số đếm mới, dùng chức năng Xóa hồ sơ với tên xác nhận `ss`, rồi đối chiếu giảm đúng một hồ sơ và giữ media/biên nhận.

---

# M-20261114-video-type — đã sửa và kiểm phiên thật, đọc trước

- **Giữ Muse bật.** App đang mở ở Video; musePaused=false, generationReady=true. Không thao tác tắt công tắc hoặc đóng Muse trong lượt tiếp tục này.
- App main **92307c6 đã push origin/main**, remote đã đối chiếu đúng. Tag before-M-20261114-video-type = 5293561. Cây app sạch; khóa phiên đã nhả sau bàn giao. Không force-push/merge.
- Sửa nhận thumbnail Markdown/PDF thành video ở submit/inspect/fetch. Phản hồi tài liệu ổn định/kết thúc báo MUSE_NO_MEDIA; không chờ nút tải video không tồn tại. Clip tới muộn vẫn nhận, không gửi lặp.
- **Đã kiểm:** typecheck, 272 domain + 29 API + 505 desktop; 1 OpenMontage skip do thiếu env chạy riêng 1/1 đạt = **807 kiểm khác nhau đạt**, không lỗi còn lại. Không hạ assertion.
- UI fixture: 8 PNG 1366/1920, Muse giả + OpenMontage local, 1 click → 3 MP4; bấm lại không nhân đôi, lỗi không tự chuyển manual hoặc tắt Muse. Ảnh `outputs/M-20261114-video-type-ui` trong app.
- Build **14/11/2026 23:29:59 +07**, exit 0, cây sạch và không có Electron trước build. Sau đó mở launcher với phiên thật đã được người dùng cho phép qua app/IPC; không đọc trực tiếp DB/profile/cookie.
- **Đã kiểm thật:** đối soát hai receipt có sẵn; cả hai trả MUSE_NO_MEDIA, phản hồi có nói không tạo được video và nhắc tài khoản/khu vực. **0 gửi mới trong đối soát**, tổng lượt kiểm trước đó vẫn 2; giữ receipt. 73 record ngoài dự án và 45 job có trước lượt kiểm giữ checksum.
- **Kẹt ở dịch vụ:** dự án mới vẫn 0 clip/0 MP4. Công tắc Muse bật nhưng bộ điều tiết đang chặn gửi thêm sau hai lỗi; ba nháp còn trong hàng chờ. Không đặt lại ledger/quota, không đổi vùng/tài khoản, không coi công tắc bật là đã tạo video.
- 4 ảnh app thật ở `outputs/M-20261114-video-type-live` (Video + riêng công tắc, 1366/1920); kết quả số đếm/hash ở `capture-result.json`. Bằng chứng phiên thật chỉ lưu local, không push. Để app mở; source/ảnh QA tách dữ liệu thật.
- **Chưa kiểm/đạt:** Muse tạo clip mới, 3 MP4 từ clip mới, đúng SKU/chất lượng nội dung. Không hứa chạy đủ luồng ngày mai khi Muse chưa trả video. Nhãn “Muse sẵn sàng” trên Video hiện chỉ phản ánh công tắc; lý do chặn hàng chờ nằm trong Tài khoản Muse.
- **Cần anh chốt:** không có quyết định để tiếp tục phần code này. Review: REVIEW-M-20261114-video-type.md. Giữ nguyên WIP văn phòng có trước.

---

# M-20261114-muse-flow — đã sửa/push, đang kiểm phiên thật

- Chỉ đạo mới nhất: **không tắt Muse**. Không thao tác tắt công tắc, không đóng phiên Muse của người dùng. Lỗi một lượt không tự đổi công tắc toàn bộ Muse; giữ kiểm quota/phiên/receipt và chống gửi trùng.
- App main **5293561 đã push origin/main**, remote đối chiếu đúng; code **cec3004**, tag before-M-20261114-muse-flow = 2b1a1cb. Source sạch, nhả khóa chính phiên; không spawn/force-push/merge.
- Đã sửa: Làm video tiếp tục dự án/nháp cũ bằng Muse; không tự chuyển nhập tay; chờ media tới timeout cấu hình; nhận kết quả cũ không gửi mới. Lỗi giữ công tắc bật, có nút tiếp tục sau đối soát.
- Typecheck + **272 domain + 29 API + 504 desktop = 805 đạt, 0 lỗi/0 skip**. UI đạt 8 ảnh 1366/1920, fixture 1 click → 3 MP4 thật local, không nhân đôi.
- Build **14/11/2026 23:02:01 +07**, cây sạch/app chưa chạy, exit 0. Đã tự review REVIEW-M-20261114-muse-flow.md. Không tắt app/Muse trong phiên tiếp tục này.
- Launcher Electron thật/QA riêng đạt: IPC giữ Muse bật, receipt/submissions nguyên qua reload/đóng QA, 4 ảnh; 0 lỗi JS/console/request ngoài. Chỉ đóng QA, không đóng phiên thật. Tổng 12 PNG tại app outputs/M-20261114-muse-flow*-ui.
- **Quyền mới:** người dùng đã trả lời “Cho phép dùng phiên thật qua app để kiểm Muse”, cấp ngoại lệ cho app tự dùng AppData/phiên hiện có qua UI/IPC. Tiếp tục kiểm thật, giữ Muse bật; không đọc trực tiếp DB/profile/cookie.
- App thật đã mở bằng launcher; kiểm qua IPC thấy Muse bật, generationReady=true, hồ sơ đang dùng ready/quota available, limit=null. Đã bấm Làm video một lần cho đúng dự án 5 cảnh trong ảnh; đang theo dõi, không gửi lặp hoặc tắt Muse.
- **Chưa kiểm tại checkpoint:** Muse thật/clip mới/SKU thật; không coi 3 MP4 fixture là nghiệm thu Muse thật. Cần anh chốt: không có, đang thực hiện theo xác nhận mới.

---

# M-20261114-video-recovery — đã sửa màn Video, 14/11/2026

- App main **2b1a1cb** cục bộ, chưa push. Tag before-M-20261114-video-recovery = 9d160c4. Build **12:08:02 +07**, exit 0, app tắt/cây sạch; source sạch sau build.
- Sửa lỗi xuất gói cùng phút bằng path riêng, giữ gói cũ. Thư viện hiện clip/bản xuất của mọi dự án trong sản phẩm, ghi dự án nguồn; không coi clip cũ là clip mới. MUSE_NO_MEDIA/unknown có lý do và bước tiếp theo; path gói còn sau reload.
- Đã kiểm: typecheck, **270 domain + 29 API + 498 desktop**; 1 OpenMontage bị skip trong full suite đã chạy riêng 1/1 đạt = **798 kiểm khác nhau đạt, không lỗi còn lại**. Focused 6+16 đã nằm trong tổng này, không cộng trùng.
- UI fixture: 4 gói cùng phút/hai dự án, byte gói cũ giữ nguyên; 5 clip + 3 MP4 cũ phát được; record cũ nguyên trạng, reload/đổi sản phẩm đạt, 0 gửi Muse/request ngoài. 4 PNG 1366/1920 tại app outputs/M-20261114-video-recovery-ui.
- Launcher thật với QA riêng: IPC export lặp + reload đạt, 2 PNG tại outputs/M-20261114-video-recovery-desktop-ui, 0 lỗi console/request ngoài, đóng êm bằng CloseMainWindow. Không mở DB/profile thật để kiểm.
- Đã mở lại cửa sổ app cho người dùng; giữ chế độ Muse-only của phiên trước để không tự boot hàng chờ research/đăng/manual ngoài phạm vi. Chưa nghiệm thu nhập file thật qua watcher trong phiên hạn chế này; launcher bình thường khởi động watcher theo cấu hình sẵn có.
- **Chưa kiểm:** tạo clip Muse mới/quyền video/khu vực, chất lượng nội dung/SKU. Không gửi lại Muse, không đổi công tắc/ledger/receipt thật trong việc này. MUSE_NO_MEDIA không được báo thành công.
- **Cần anh chốt:** không có. Tự review [REVIEW-M-20261114-video-recovery](REVIEW-M-20261114-video-recovery.md). Nhả khóa chính phiên; giữ toàn bộ WIP văn phòng có trước. Không push/merge.

---

# M-20261114-enable — Muse đã bật, 14/11/2026 09:48 +07

- Đã bật qua UI app người dùng: musePaused=false, generationReady=true, stopped=false; bỏ trần 12 lượt nội bộ (limit/remaining=null), giữ nhịp 60 giây. **40 job/receipt cũ nguyên trạng**, 3 lượt ledger giữ nguyên, 0 lượt gửi mới, active=0.
- App main **9d160c4** (sửa Muse 012bdc0, các commit sau sửa harness QA), local/chưa push. Tag before-M-20261114-enable = 02d509e. Build **09:46:40 +07**, exit 0, cây sạch/app tắt trước build. Source sạch sau nghiệm thu.
- Đã kiểm: 21 Muse riêng; typecheck + 268 domain + 29 API + 498 desktop đạt. Một OpenMontage skip đã chạy riêng 1/1 đạt; **796 kiểm khác nhau đạt, 0 lỗi còn lại**, không hạ assertion.
- UI fixture: 10 PNG 1366/1920, bật/tắt, stop tới muộn, bật lại, null giữ qua reload, 0 gửi/browser. Electron launcher QA: IPC thật, 4 PNG, receipt giữ sau đóng/đọc lại, 0 lỗi console/request ngoài. Chạy bằng scripts/check-muse-resume-desktop.ps1.
- Ảnh/bằng chứng trong app outputs/M-20261114-enable-ui, M-20261114-enable-desktop-ui và M-20261114-enable-live/result.json; ảnh thật chỉ chụp công tắc, không xuất thông tin tài khoản. Đã xem công tắc “Muse: Đang bật”.
- Giữ audit bật lại/submissions/outcomes, chống trùng và kiểm quota/captcha/login của dịch vụ. App thật đang mở Tài khoản Muse (PID 38952 khi bàn giao), phiên Muse-only để không tự boot các hàng chờ ngoài phạm vi; CDP chỉ 127.0.0.1:9238.
- Chưa kiểm: tạo clip Muse mới/quyền video theo vùng sau sửa; bật công tắc không chứng minh dịch vụ cấp quyền. Không gửi lại lượt cũ, không đổi vùng/tài khoản, không đọc trực tiếp DB/profile/AppData.
- Cần anh chốt: **không có**. Review REVIEW-M-20261114-enable.md; nhả khóa chính phiên, giữ WIP văn phòng có trước. Không push/merge.

---

# M-20261114-toggle — đã sửa hộp Bật Muse

- App main **02d509e**, commit local/chưa push; tag before-M-20261114-toggle. Sửa mã lỗi dừng phiên thành thông báo rõ, lỗi nằm trong modal, lý do dừng cạnh công tắc + link đối soát. Thay cảnh báo khóa tài khoản chung bằng mô tả hành vi bật Muse.
- Đã kiểm: 17/17 riêng; typecheck + **267 domain + 29 API + 495 desktop = 791 đạt / 0 lỗi / 0 skip**. UI Worker fixture bật/tạm dừng, dừng trước/sau mở modal, giữ receipt, 0 gửi/0 browser; 6 PNG 1366/1920 tại outputs/M-20261114-toggle-ui.
- Build **14/11/2026 01:58:14 +07**, cây sạch/app tắt, exit 0. Launcher Electron thật trên workspace QA riêng đạt bật/tắt qua IPC, 0 job/0 request ngoài/0 console error; 2 PNG outputs/M-20261114-toggle-desktop-ui. Đã đóng QA êm, source sạch, nhả khóa chính phiên.
- Chưa kiểm: bật lại tài khoản Muse người dùng hoặc gửi video mới. Giữ phanh dừng, không reset hạn mức/receipt; sửa này không đổi quyền video/khu vực của dịch vụ. Không đọc dữ liệu thật, không push/merge.
- Cần anh chốt: không có. Mở lại START-HERMES-CLIP.cmd để dùng bản mới. Review REVIEW-M-20261114-toggle.md; báo cáo app ops/office/reports/M-20261114-toggle.md.

---

# M-20261114 — kiểm Muse thật: kẹt quyền video theo vùng

- Người dùng cho phép kiểm thật sâu; đã gửi 1 lượt mới, 0 clip mới. Ledger 2 lượt gồm 1 cũ; không cộng nhầm thành 2 lượt mới. Muse trả lời video không khả dụng cho tài khoản ở khu vực hiện tại; đã tạm dừng, không thử lại/reset/lách vùng.
- Phát hiện thẻ gợi ý Muse bị nhận nhầm thành kết quả media. Đã sửa + tự review Office mode; app main **b05d591**, commit cục bộ, chưa push (quyền push T-026 không suy rộng sang đợt Muse/dữ liệu mới).
- Đã kiểm thật: hàng chờ/receipt giữ qua restart; Tín hiệu phản ánh gửi/chờ; bấm lại không thêm job/lượt; 67 record cũ nguyên checksum. Ảnh 1366/1920 và phản hồi provider chỉ lưu outputs/M-20261114, không đưa Git.
- Đã kiểm source: 52/52 Muse; typecheck, 267 domain + 29 API + 492 desktop đạt, 0 lỗi; 1 OpenMontage skip ban đầu đã chạy riêng 1/1 đạt. Tổng 789 đạt. Không hạ assertion.
- Build **14/11/2026 01:20:19 +07**, cây sạch/app tắt, exit 0; Launcher sau build đạt: Muse tạm dừng, active 0, chặn gửi, receipt giữ nguyên, 67/67 record cũ nguyên hash; ảnh final-history/final-signals 1366/1920. Đã đóng app êm.
- Chưa kiểm/không đạt: clip Muse mới, hash/decode/phát/ba MP4 từ clip mới; bản sửa chưa gửi lại dịch vụ sau từ chối. Thumbnail một số lượt lịch sử bị hỏng; giữ media cũ. Instagram/Meta/DM/Insights, nội dung/SKU không thuộc đợt này.
- Cần anh chốt: không có cho phần sửa/local. Clip mới vẫn kẹt quyền tạo video của tài khoản theo phản hồi Muse; không tự đổi tài khoản, mua gói hay đổi vùng.
- Ledger lỗi 1 là số có sẵn trước kiểm; phản hồi từ chối mới được ghi bằng chứng riêng, không sửa giả lịch sử. Lượt mới hiện Cần đối soát sau restart, chưa được phân loại lại bằng dịch vụ; không khẳng định bản sửa đã nghiệm thu live.
- Đề tasks/M-20261114-muse-that-kiem-sau.md; review REVIEW-M-20261114.md; báo cáo app ops/office/reports/M-20261114.md.

---

# T-026 — đọc cái này trước

App main **22e66a4**, đã push origin/main; build **14/11/2026 00:40:20 +07**, cây sạch/app tắt. T-024 xong; T-026 thay T-024b/T-025. Một main agent tự làm/review.

| Việc | Kết quả · từ cố định toàn trang (gồm menu) | SHA đã push |
| --- | --- | --- |
| [x] T-026a · Menu | Xong; 7 mục + Cài đặt, 20 URL cũ | 3ba68eb |
| [x] T-026b · Tín hiệu & Phòng chờ | Xong · 40 từ | 4542dbd |
| [x] T-026c · Hôm nay | Xong · 28 từ | f8b013a |
| [x] T-026d · Săn sản phẩm | Xong · 34 từ | 2f99eba |
| [x] T-026e · Sản phẩm | Xong · 30 từ | ed92662 |
| [x] T-026f · Video / Làm video | Xong · 38 từ | 9431fea |
| [x] T-026g · Đăng | Xong · 33 từ | 13f043d |
| [x] T-026h · Kết quả | Xong · 31 từ | 9180769 |
| [x] T-026i · Luật UI / đo chữ và thumbnail | Xong; ≤40 từ, thumbnail tải được | 8142ff3 |
| [x] T-026j · Khép kiểm local | Xong; 28 axe/0 lỗi, 200%/tương phản cao, đổi hook | 7b8fd40 → 22e66a4 |
Đã kiểm: typecheck, **787 đạt/0 bỏ qua/0 lỗi**; **1 bấm → 3 MP4** sau chọn sản phẩm, đổi hook thêm 1 bấm → 3 MP4 mới, giữ thân/lịch sử (Muse giả + OpenMontage local). Ảnh 1366/1920: [chuẩn](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-026i-full-ui), [200%](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-026j-full-ui), [tương phản](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-026j-contrast-full-ui), [launcher](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-026-desktop-ui).
Cần anh chốt: **không có**. Hai ngưỡng 48 giờ giữ null; app vẫn làm video bình thường. Giá/link thiếu giữ null, SKU phải xác minh trước dùng thật.
Chưa kiểm: Muse/Instagram/Insights/Meta/DM thật, AppData/dữ liệu/phiên người dùng, chất lượng/SKU thật, người dùng NVDA và chế độ tương phản Windows. Đã kiểm phóng to/tương phản trên Chrome QA; không chứng nhận WCAG. [Review T-026j](REVIEW-T-026j.md).

---
# T-024b — hoàn tất 13/11/2026, 14:05 +07
Chế độ: CODEX-BOSS · một agent · app main **3c9b7486a8d0b2b0cf30dc67659d32d233317747** · `pnpm local:build` đạt **2026-11-13T14:05:09.5442409+07:00**, cây sạch/Electron tắt lúc build. Tag lùi `before-T-024b`. Không push/merge.
- **Đã thay đổi:** studio năm trạm, phễu sáu nấc, đường 14 ngày; Sản phẩm Thẻ/Bảng nhớ lựa chọn/sắp xếp; mini-chart ba hook với ngưỡng người dùng và null; ma trận màu/chú giải. Tín hiệu bốn dịch vụ, dòng 50 sự kiện, từ chối/giới hạn tách lỗi, hàng chờ đối soát. Khung content/video mẫu/hồ sơ chỉnh theo mẫu được duyệt. Sửa form tràn, điều hướng nhập số, nháp khi Muse dừng, đối soát cùng mã, lựa chọn Instagram cũ, nhãn/mã thô, module build thiếu và deadlock Electron ready.
- **Đã kiểm:** typecheck; **777 pass / 1 skip / 0 fail** (259 domain + 29 API + 489 desktop; skip OpenMontage live tùy chọn). **37/37 script UI**. Launcher `START-HERMES-CLIP.cmd` + Electron thật với workspace QA riêng: **20 menu, 0 lỗi console/pageerror, 0 request ngoài, không tràn ngang 1366**, lựa chọn Bảng còn sau reload; Muse luôn Tạm dừng. Guard kiểm bằng Electron nguyên main trong cây thiếu module: đúng hộp thoại tiếng Việt, exit 0, không lỗi module thô/deadlock; native dialog capture để tự đóng.
- **Ảnh:** 33 PNG ở app `outputs/T-024b-ui/`, 2 PNG trống ở `outputs/T-024b-empty-ui/`, 20 ảnh menu ở `outputs/T-024b-desktop-ui/`. Hôm nay/Sản phẩm Bảng/Số liệu/Ma trận/Tín hiệu có 1366/1920; năm ảnh bản mẫu | app ở 1366 trong [báo cáo T-024b](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-024b.md). Khác biệt thị giác và lý do được nêu riêng.
- **SHA:** `2aad19f` giao diện trực quan; `f0fafc9` guard; `41446e7`, `6200748`, `4d901fd` nhóm lỗi; `b105956` deadlock; `d7f08f2` kiểm Electron; `69f809b` nhãn cuối; `3c9b748` báo cáo/context và build cuối. [Review T-024b](REVIEW-T-024b.md).
- **Bằng chứng cuối:** app `outputs/T-024b-final-verified-suite.json`, `outputs/T-024b-all-ui/results.json`, `outputs/T-024b-ui/result.json`, `outputs/T-024b-desktop-ui/result.json`, `outputs/T-024b-startup/result.json`, `outputs/T-024b-build-result.json`. Log cũ đỏ được giữ; kết quả này là mốc hiện hành. Snapshot test lịch sử khôi phục đúng byte; protected paths/data/evidence/dependencies không đổi.
- **Chưa kiểm:** dữ liệu đầy đủ của bản cài trong AppData; Muse/Instagram/Meta/DM thật; hộp thoại native bằng tay; chất lượng nội dung/SKU và trình đọc màn hình. Fixture/QA không chứng nhận tài khoản thật. Không truy cập trực tiếp AppData/DB/profile. Menu và một số khối app chưa giống từng pixel mẫu, đã có giải thích/ảnh.
- **Chạy tiếp:** `START-HERMES-CLIP.cmd` → Hôm nay, Sản phẩm → Bảng, Số liệu; Đăng bài → sản phẩm → Ma trận; Khác → Tín hiệu & Phòng chờ. Muse giữ **Tạm dừng**, ngưỡng do người dùng đặt. Khóa Codex T-024b được nhả sau nghiệm thu; khóa/WIP khác giữ nguyên.
---
# T-024 — hoàn tất 13/11/2026, 12:42 +07
Chế độ: CODEX-BOSS · app main **d95f16e09e7634936988b1f4e4c50d4bf8d591bb** · `pnpm local:build` đạt **2026-11-13T12:42:32.8072866+07:00**, cây sạch/app tắt. Không push. Tag lùi `before-T-024` = b13fe266.
- **Đã thay đổi:** Hôm nay mặc định cả Electron/React: 8 số từ record, việc theo 10 bước, kết quả gần nhất, trống 1 CTA. Số liệu có bảng 11 cột sortable/biểu đồ SVG, form thu gọn/datetime-local giờ Việt Nam và CSV trực tiếp. Thẻ 3 cột gọn, ảnh/chữ đầu tên và thiếu đúng dữ liệu. Modal video 4 ô có gợi ý → dự án/khung v2 → prompt. Menu chính 9, giữ 20 view cũ. Giữ theme/font/schema và dữ liệu cũ.
- **Đã kiểm:** typecheck; **770 đạt / 1 skip / 0 lỗi** = domain 253 + API 29 + desktop 488 (skip OpenMontage live tùy chọn); focused operations 119/119, syntax main.mjs. Sáu test T-024 mới, không bỏ/hạ assertion cũ. UI fixture 8 số **3/4/3/1/2/2000/20/5**, 3 việc/2 kết quả; 6 thẻ trọn 1366×768 (đáy 709,53px); **2 click** tới Xuất gói prompt; **0 request Muse/ngoài**; reuse dự án/thử lại mất response giữ receipt, không nhân đôi; modal/lớp che đóng và menu vẫn bấm. Null/nguồn/account/timezone/sort/CSV/chart/20 view/demo banner đều kiểm.
- **Ảnh:** 10 PNG, hai khổ 1366×768 và 1920×1080, tại app `outputs/T-024-ui/` và `outputs/T-024-empty-ui/` (Hôm nay có dữ liệu/trống, Số liệu, Sản phẩm, modal video). Hai result.json passed=true, errors/external rỗng. Log full suite và build: outputs/T-024-*.log; receipt build outputs/T-024-build-result.json.
- **Review:** chính Codex, theo hermes-night-review Office mode; [REVIEW-T-024](REVIEW-T-024.md). Báo cáo app ops/office/reports/T-024.md. Protected paths data/evidence/lockfile/dependency không đổi; không AppData/DB/profile; WIP văn phòng cũ giữ nguyên. Đã nhả khóa codex-T-024 chính phiên.
- **Giới hạn số 7 ngày:** tổng lũy kế của bản đo mới nhất từng bài quan sát trong 7 ngày, có chú thích trên Hôm nay; chưa phải tăng trưởng riêng trong kỳ vì schema không có baseline/kỳ đo đó. Thiếu số hiện —, không điền 0.
- **Chưa kiểm:** mở lại Electron với dữ liệu người dùng; Muse/Instagram/Meta/DM thật; xuất prompt/file thật và chất lượng nội dung/SKU. Đây là fixture local và công cụ local, không chứng nhận dịch vụ/tài khoản thật. Không tự duyệt cảnh hay gửi job. Muse giữ **Tạm dừng**.
- **Chạy tiếp:** mở START-HERMES-CLIP.cmd → Hôm nay; chọn CTA hoặc Sản phẩm → Làm video cho sản phẩm này → sửa/Dùng gợi ý → xem/duyệt cảnh trước xuất prompt. Nhập số thật có nguồn qua Nhập số liệu/Dán CSV. Không bật Muse trong T-024.
---
# Claude xác nhận sáng 13/11 (khoảng 06:00)
- Claude chạy lại full suite trên app `25a1407`, cây sạch: typecheck 0; test 247/247; api 29/29; desktop 488 pass / 1 skip / 0 fail. **Khớp đúng** số Codex báo (764/1/0).
- Quét diff `a473b72..HEAD` (107 file): không có key, token hay email; không có file nhị phân.
- **Đã push app** lên GitHub: `8b7d88f..b13fe26 main`, không force. `b13fe26` là merge `-s ours` để nối lịch sử PR #1 (cây trùng hệt `17cb38c` có sẵn ở máy), nội dung không đổi.
- **Đã push văn phòng** `main` theo cách tương tự (cây remote trùng `cdf25c8`), kèm báo cáo sáng này của Codex.
- Chưa kiểm thêm ngoài phần Codex đã ghi "Chưa kiểm" bên dưới. Muse đang **Tạm dừng** (hạn chế vùng).

# Sáng 13/11 — đọc cái này trước
Chế độ: CODEX-BOSS · main **25a1407** · local:build đạt **05:43:37 +07** trên cây sạch/app tắt; không push/merge.

| Việc | Kết quả | SHA |
| --- | --- | --- |
| Mục 0 | Xong: Electron chạy, đóng êm; không đổi bảo mật | checkpoint 04:00 |
| T-012 / T-023 | Xong phần app: render / Muse chính và phanh | e29dec7 / ea5d1ea |
| M: clip Muse mới | **Kẹt hạn chế vùng; không thử lại** | f098843 |
| T-017 | Xong: ma trận, ba draft thật chưa đăng | 6c09a9f / 8a8755b |
| T-013 / T-014 / T-015 | Xong: Khung content, chín tab, menu | fb7829a / dbf3b55 / c307a96 |
| T-018 / T-019 / T-020 | Xong: so hook, CSV, mười bước tiếp | 04ddc1f / 3b4d68b / 47bb61a |
| T-021 | Xong: Hướng dẫn và 13 link | c5be1da |
| T-022 | Xong review/build/báo cáo; ba sửa receipt/MP4/null | 8a2753d / c9546a4 / a38a226 / 25a1407 |
| T-022a / b / c | Xong: test rủi ro, nhãn/trống, bàn phím | c0474fb / c5958fd / 8ec2aa5 |

- Kiểm cuối: **764 đạt / 1 bỏ qua / 0 lỗi**, typecheck đạt (247 domain + 29 API + 488 desktop); skip montage-live tùy chọn. Axe 6 trạng thái/0 violation, 18 focus; không chứng nhận WCAG toàn app.
- Muse: **1 gửi / 0 clip mới / 2 lỗi** (một trước gửi). Cuối đêm **Tạm dừng**, phản hồi còn hoạt động nhưng video hạn chế theo vùng; lượt chưa rõ giữ needs_attention.
- Clip thật là nguồn Muse **cũ 12/11**, SHA256 `42921bd4f8c8792d4e71008e300121c09ca027d5bcad0556fd904ac835e073e1`; chưa xác minh SKU/công dụng, không gọi là clip mới đêm nay.
- MP4 thật `outputs/M-20261113/m20261113_three_0.mp4`: SHA256 `6f86cb78aeef7b24076e0b95b73674153046100c6156c83696f643f21e20304a`.
- MP4 thật `outputs/M-20261113/m20261113_three_1.mp4`: SHA256 `88ca19f52987f0aa57d1cf785f04e8feabfe591e3ab7494e14b9cb2e7cd0d82d`.
- MP4 thật `outputs/M-20261113/m20261113_three_2.mp4`: SHA256 `a411a727a18689f37a40166df4c47b6dabff8e3cf997f582ef406920110ea35f`.
- Cả ba 720×1280, 6,033333s, lệch âm/hình 0,021333s, chung thân. Có ba draft thật; **chưa đăng**, thiếu tài khoản/landing/UTM. [Báo cáo và hash](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/docs/context/2026-11-13-OFFICE-MORNING.md).
- Ảnh 1366/1920: [chọn đoạn](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-012-ui), [Electron thật](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/M-20261113), [trạng thái trống](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-022b-ui), [bàn phím/axe](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-022c-ui).
- **Cần anh chốt:** ngưỡng tín hiệu đang null; quyền video Muse/khu vực; tài khoản/landing và duyệt nội dung trước đăng. **Smart App Control đã tắt, Electron chạy; không cần chỉnh thêm.**
- **Chưa kiểm:** Muse mới, Meta/DM, Flow mới, Thùng rác, toàn luồng dữ liệu thật sau build cuối, NVDA/200%/high contrast; axe incomplete đã ghi. **Chạy tiếp:** START-HERMES-CLIP.cmd → Hướng dẫn/Bước tiếp theo; Muse giữ dừng, dùng manual cho clip mới.

---

## Lịch sử checkpoint — không dùng thay trạng thái sáng ở trên

# Sáng 13/11 — checkpoint đang làm

Chế độ: CODEX-BOSS. Một main agent; tiếp tục WIP T-012 rồi M/T-023 và danh sách người dùng 04:00.

- Mục 0: Electron 45.2.2 chạy được; không còn spawn UNKNOWN. Launcher một lần với QA_USER_DATA riêng, chưa đọc AppData thật. App báo ERR_MODULE_NOT_FOUND: desktop/local-dist/server/lib/lab/render-plan.mjs do WIP T-012 chưa build.
- CloseMainWindow đóng hộp lỗi nhưng tiến trình lỗi không thoát; đã gọi app.quit qua inspector của chính tiến trình kiểm, không kill. Electron đã tắt. Log outputs/T-000-electron.
- Muse đêm này: 0 gửi / 0 thành công / 0 lỗi; chưa đánh giá phiên. Chỉ worker app được dùng phiên hiện có.
- T-012 **e29dec7**; báo cáo app ops/office/reports/T-012.md và REVIEW-T-012.md. 723 test đạt/1 skip/0 lỗi. 3 MP4 fixture qua OpenMontage thật; ảnh outputs/T-012-ui (1366/1920). Chưa Muse thật; build sau T-023 theo lịch hai task. Đã nhả khóa T-012.
- T-023 **ea5d1ea**, typecheck, domain 215, API 28, desktop 485 đạt/1 skip/0 lỗi (tổng 728 đạt). Nút gói, interval 60s, ledger12/đêm, stop refusal/2 lỗi, UI 6 ảnh outputs/T-023-ui. local:build đạt 04:13 trên cây sạch. M đang bắt đầu; chưa gửi thật tại checkpoint này.

- T-013 **fb7829a**: nhãn Khung content, video đối thủ HTTPS/rea/link. 735 đạt/1 skip/0 lỗi; typecheck; 4 ảnh outputs/T-013-ui. Tự review Đạt, nhả khóa; tiếp T-014.

- T-014 **dbf3b55**: chín tab/URL/phím/checklist chung. 738 đạt/1 skip/0 lỗi, 9 PNG outputs/T-014-ui; T-013 UI hồi quy đạt. Nhả khóa; build sau hai việc T-013/T-014.

- T-015 **c307a96**: menu phòng ban, 17 view cũ, lọc ngày; 738 đạt/1 skip/0 lỗi, 4 ảnh. Build T-014 dbf3b55 đạt. Nhả khóa, tiếp T-018.

- T-018 **04ddc1f**: so hook/latest/null, ngưỡng người dùng, lịch sử quyết định. 741 đạt/1 skip/0 lỗi, 5 ảnh. Nhả khóa, build sau T-015/T-018 rồi T-019.

# Bảng tiến độ

## M — checkpoint 04:22 13/11/2026
- Muse đã tự Tạm dừng, không thử lại đêm này: 1 gửi / 0 thành công / 2 lỗi (một lỗi ảnh trước gửi; một phản hồi không tạo media, needs_attention).
- 3 job chưa gửi đã hủy nháp qua app, giữ lịch sử; 4 cảnh đã xuất gói manual. Lượt đã gửi giữ needs_attention. Muse phản hồi tính năng video không khả dụng cho tài khoản tại quốc gia/khu vực hiện tại và thử lại không giúp; không suy rộng thành khóa toàn bộ tài khoản.
- Clip Muse hợp lệ cũ ngày 12/11 của sản phẩm mới nhất được kiểm riêng để tiếp tục nghiệm thu dựng; không gọi là clip mới đêm nay. Không đăng/DM/Meta.
- Đã dựng 3 MP4 từ clip cũ bằng OpenMontage, 720×1280, 6,033333s, âm/hình lệch 0,021333s; 3 hash và plan chung thân tại app outputs/M-20261113/result.json. Phát được trong Electron, ảnh 1366/1920; chỉ duyệt kỹ thuật cho draft nội bộ. Tài khoản cuối: còn trả lời, video bị hạn chế vùng; Muse Tạm dừng. Đã đóng app bằng CloseMainWindow.
- M full suite 728 đạt/1 skip/0 lỗi, typecheck đạt. T-017 bắt đầu, đề đã viết, khóa đúng path; tiếp tục một main agent, không gửi dịch vụ ngoài.
- M report commit **f098843**; T-017 code **6c09a9f**, 733 test đạt/1 skip/0 lỗi, typecheck đạt. 5 ảnh outputs/T-017-ui, 9 ô fixture/CTA drift/link đúng render. local:build đạt 04:44 cây sạch/app tắt sau M + T-017. Đang tạo ba draft thật từ ba render cũ; Muse giữ Tạm dừng, Meta/DM tắt.
- T-017 thật đạt 04:45: 3 draft gắn 3 render, PAWS/giá hồ sơ 5,99 USD cùng nhau; chưa tài khoản/landing nên chưa UTM. Không đăng. Evidence outputs/M-20261113/three-real-drafts.json + drafts-real-{1366,1920}.png. App đóng êm; Muse ledger vẫn 1/0/2, dừng hết đêm. Tiếp T-013.

## Trạng thái hiện hành — 02:40 13/11/2026 (Asia/Saigon)

Chế độ: CODEX-BOSS

**Chỉ đạo mới 03:36 13/11:** bước 0 a–d đã thử, Electron vẫn bị Smart App Control chặn; tiếp tục T-012 → T-015 bằng một main agent. Chỉ đạo này thay mốc dừng cũ bên dưới.

- Chữ ký: electron.exe và 5 DLL NotSigned; d3dcompiler_47.dll Valid (Microsoft). Bản chính thức có cùng hash với bản cũ.
- Lockfile Electron 45.2.2 x64. ZIP chính thức khớp SHASUMS256.txt: `a234388419ccbcb18dd2feec856e4ae1832499e200837f23f8e653bd51ff3be5`. Đã thay dist và giữ bản cũ trong outputs/SAC-20261113/dist-before-official-reinstall.
- Unblock-File 73 file trong dist; Zone.Identifier trước/sau đều 0, hash nội dung không đổi.
- START-HERMES-CLIP.cmd với dữ liệu kiểm riêng báo `spawn UNKNOWN`. Code Integrity 3077 lúc 03:35:51 +07: policy `VerifiedAndReputableDesktop`, status `0xc0e90002`, electron.exe 45.2.2.0. Không có cửa sổ Electron; đã đóng launcher kiểm.
- Ghi chú theo yêu cầu người dùng: **“Chỉ còn cách người dùng tắt Smart App Control”**. Bằng chứng xác nhận a–d chưa gỡ chặn bản hiện tại; chưa xác minh đây là phương án duy nhất của Windows. Agent không tắt SAC/Defender, không sửa registry bảo mật, không ký binary.
- Bằng chứng local tại app `outputs/SAC-20261113`: signatures-before.json, signatures-official.json, download-verification.json, reinstall-unblock.json, launcher.stderr.log, codeintegrity-events.json. Không mở dữ liệu/profile thật.

**Đạt mốc nghiệm thu 1 của T-010/T-011 trong Hermes Clip; dừng trước T-012.** Một main agent làm và tự review, không spawn/worker phụ. Không push/merge.

- App nhánh hiện tại main, HEAD **a473b72** (báo cáo/context); code T-010 **4f759c3**, T-011 **7007d08**. Cây sạch, Electron tắt, khóa T-011 chính phiên đã nhả. Build pnpm local:build exit 0 lúc **2026-11-13T02:39:54.3315458+07:00**, đúng HEAD a473b72. Có thể mở START-HERMES-CLIP.cmd.
- Đã áp patch chế độ văn phòng bằng git am: **564ccc6**; đã đọc CHE-DO-VAN-PHONG và BACKLOG, giữ CODEX-BOSS. Cài brief app bằng **cce6b4e**, đúng hai file AGENTS.md và CLAUDE.md. CLAUDE.md đã cập nhật hướng mới trong T-010/T-011.
- Chỉ đạo mới nhất được áp dụng: hai màn nằm trong app; buildOfficeView thuần qua route local đã xác thực. Không dùng/clone production-office, không áp patch phòng ban vào repo nào; patch chỉ tham khảo bố cục. Không ghi live/snapshot.json.
- **Fixture:** 3 sản phẩm hôm nay + 1 khác hôm qua còn việc → **Hôm nay 3/3 · Đang triển khai 4**. Bộ đếm sidebar, mã/hạng tự nhập, lọc ngày/tên/mã, lọc lượt theo sản phẩm + trạng thái, lịch sử và nhãn kết nối đạt. Giữ theme/font.
- **Pipeline local thật:** MP4 kỹ thuật mới 720×1280, 1 giây qua ManualMedia trên DB/profile kiểm riêng: unmatched → received; màn Tín hiệu tự đổi attention → library sau **4937 ms**. Giữ ID/hash lượt và SHA-256 nguồn, có asset/take, giờ sự kiện cuối. Không dịch vụ hay tài khoản thật; không gọi Thùng rác.
- **Đã kiểm:** typecheck exit 0; domain **213/213**, API **28/28**, desktop **477 pass / 1 skip OpenMontage / 0 fail** trên cây sạch 7007d08. Sau đó chỉ thêm báo cáo/context rồi build đúng HEAD cuối. T-010 UI kiểm lại 4 PNG; T-011 13 PNG ở 1366/1920, 0 lỗi trang/request ngoài; main agent đã đọc ảnh. Không cộng dồn các bộ test có phần trùng.
- **Chưa kiểm:** Electron với dữ liệu/AppData/phiên thật; Muse, Codex/Gemini VLM, Meta/DM thật; file Flow/Gemini mới; Thùng rác Windows thật. OpenMontage thật thiếu cấu hình. MP4 kiểm là file kỹ thuật mới sinh bằng FFmpeg, không phải media sản phẩm thật.

| Việc | Kết luận | Phạm vi còn lại |
| --- | --- | --- |
| T-010 | Đạt — ngày VN, mã/hạng, n/3, giao dịch chọn, view thuần | Không mở dữ liệu thật để kiểm |
| T-011 | Đạt — hai màn, bộ lọc, lịch sử, dữ liệu cũ/mất kết nối/mô phỏng; MP4 local đổi nhóm | Các kiểm thật nêu trên chưa làm |
| T-012 trở đi | Chưa bắt đầu | Đã dừng tại mốc 1 theo yêu cầu |

Báo cáo: [REVIEW-T-010](REVIEW-T-010.md), [REVIEW-T-011](REVIEW-T-011.md), [đề T-010](tasks/T-010-dot-chon-va-office-snapshot.md), [đề T-011](tasks/T-011-tin-hieu-phong-san-xuat-trong-app.md).
Bằng chứng app: [T-011 report](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/ops/office/reports/T-011.md), [result.json](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-011-acceptance/result.json), [build-result.json](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-011-acceptance/build-result.json), [ảnh Phòng sản xuất](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/T-011-acceptance/production-today-1366.png).

Các trạng thái dưới đây giữ làm lịch sử; không dùng quy trình/SHA/build cũ để ghi đè trạng thái hiện hành.

---

## Lịch sử T-009 — 01:13:47 13/11/2026 (Asia/Saigon)

Chế độ: CODEX-BOSS  <!-- người dùng đổi thành CLAUDE-BOSS khi muốn Claude làm boss; xem CHE-DO-VAN-PHONG.md -->

**Một main agent Codex đã tiếp quản và hoàn tất T-009.** Không spawn, không worker phụ, không chạy orchestrator.

- App `main`: **17cb38c**; cây sạch. Code sửa T-009: `e47b51d`. Build `pnpm local:build` đạt lúc **2026-11-13T01:11:29.4096762+07:00**, đúng HEAD. Có thể mở bằng `START-HERMES-CLIP.cmd`; lượt này không mở Electron trên DB thật.
- Kiểm sau sửa: TypeScript đạt; domain **213/213**; API **28/28**; desktop **465 pass / 1 skip OpenMontage / 0 fail**; Python bridge **2/2**. Không cộng dồn các bộ kiểm có test trùng.
- T-008 đã bổ sung nghiệm thu công cụ thật: rea-video ghim revision, Python 3.12.14 riêng, model local; một MP4 snapshot 10 giây xử lý 62504 ms, 1 shot, OCR có mốc, SHA-256 gốc không đổi. Xuất review, main agent đọc contact sheet rồi nhập qua CLI: **complete, 1 narrative + 1 prompt**. DB riêng là fixture.
- UI T-008: 4 PNG ở 1366/1920, 0 lỗi trang, 0 request ngoài fixture. Giữ theme/font.
- App có cấu hình cũ nay nhận đường dẫn rea-video thiếu; giữ đường dẫn riêng đã chọn. Cache model dùng chung cạnh checkout, không tải lại cho từng job.
- T-001–T-008 đã có code; **kế hoạch boss dự phòng đã xong bằng HANDOVER một main agent**. Không có job code nào đang chạy.
- **Chưa kiểm:** Electron trên dữ liệu thật, Codex/Gemini VLM thật, Meta/DM thật, file mới từ Flow/Gemini, Thùng rác Windows thật. OCR có thể nhận chữ in trên sản phẩm là overlay; cần kiểm mắt. Không chọn lại sản phẩm cũ làm pilot.
- Không push/merge trong phiên này. Bảng này đã cập nhật local; điện thoại/GitHub chưa nhận các commit mới cho tới lần push được yêu cầu rõ.

Đọc [HANDOVER.md](HANDOVER.md), [T-009](tasks/T-009-codex-mot-main-agent.md), [REVIEW-T-009.md](REVIEW-T-009.md). Bằng chứng local: [FINAL.md](C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/outputs/office-20261113/FINAL.md). Không đọc AppData/SQLite/profile thật để xác minh.

### Hộp thư hiện hành

| Việc | Kết luận | Phần còn lại |
| --- | --- | --- |
| T-001–T-005 | Đã triển khai trước khi tiếp quản; hồi quy hiện tại đạt | Những lượt kiểm tài khoản/dữ liệu thật nêu trên |
| T-006 | Code/FFmpeg fixture đạt trong bộ kiểm hiện tại | Thùng rác và file Flow/Gemini mới chưa kiểm |
| T-007 | Kịch bản v2, test đạt | Chất lượng video tạo mới chưa nghiệm thu |
| T-008 | Code, CLI trên MP4 và nhập tay thật đạt; UI fixture đạt | VLM Codex/Gemini thật chưa kiểm |
| T-009 / boss dự phòng | **Xong** — một main agent, tài liệu và build đồng bộ | Không cần chờ Claude Pro |

Các mục dưới giữ làm lịch sử ngày 12/11; không dùng SHA/build/WIP hay quy trình hai boss cũ để ghi đè trạng thái hiện hành.

---

## Lịch sử trước T-009 (giữ nguyên để đối chiếu)

# Bảng tiến độ

Boss cập nhật file này sau mỗi bước. Người dùng xem nó, hoặc xem `/lite` của office trên điện thoại.

_Cập nhật lần cuối: 12/11/2026 17:30, bởi boss Claude (trên máy người dùng)._

## 📣 Báo cáo cho người dùng (12/11 17:30)
**Mở app được chưa?** **ĐƯỢC, an toàn** (bằng `START-HERMES-CLIP.cmd` như cũ), với điều kiện boss phụ và Codex không sửa app trong lúc bạn dùng (boss chính đã báo boss phụ ngừng).
- App ở commit `adf48c9` (cây sạch). `desktop/local-dist` build lúc 17:23:59 từ đúng commit đó. Không có Codex nào đang chạy.
- Lần đầu mở:
  - **Muse: Đang tạm dừng** (mặc định). Không có request nào tới Muse;
  - **Instagram trình duyệt: tắt.** Mở app không tự mở Instagram;
  - API Instagram chưa có token, nên không gọi Meta;
  - DM tự động: chưa gửi gì, vì quy tắc đòi follow mà poll không kiểm được follow;
  - Codex CLI: tắt (bật trong Cài đặt).
- **2 cảnh có job Muse cũ (08/11) chưa rõ kết quả** sẽ hiện "Cần đối soát" kèm nút **"Bỏ qua, không đối soát"**. Bấm thì cảnh đó dùng manual được; app không gửi lại Muse.

**Đã xong trong app chính (đã push lên GitHub `hermes-clip`, `main` = `adf48c9`):**

| Việc | Commit | Ghi chú |
|---|---|---|
| T-001 night | `86ecdc0` | Có T01–T24, T26, T27, F01–F03; T25 không tồn tại |
| T-002 media manual | `43a45dd` | |
| T-003 research không cần Muse | `56e9842` | |
| T-002b Muse Bật/Tạm dừng + tự chuyển | `4d5e672` | |
| G, lối ra cho cảnh kẹt | `ab94531` | boss phụ sửa |
| T-004 Instagram API | `3e653a0` | |
| Siết so khớp CTA | `d1b57b1` | boss phụ sửa |
| T-002c | `adf48c9` | |

**Bạn cần quyết hoặc tự làm:**
1. ~~Push và merge~~: **đã làm** lúc khoảng 17:40 theo lời người dùng nói trực tiếp ("push và merge"). Xem mục *Xong*.
2. Kiểm tay trên app thật:
   - dữ liệu cũ (dự án, Thư viện, bài Instagram) theo `MORNING.md`;
   - 2 cảnh "Cần đối soát";
   - thử xuất gói prompt và thả 1 file thật từ Flow vào Hộp nhận media.
3. Muốn DM thật: tạo Meta App và cấp 4 quyền (xem `REVIEW-T-004.md`).
4. Muốn Codex hiện trên màn theo dõi: mở `codex`, gõ `/hooks` và chấp nhận.

**Chưa kiểm:** Electron thật trên dữ liệu thật; tài khoản Meta thật; `codex exec` thật qua `session_gateway`; file tải thật từ Flow/Gemini.

## 📥 Hộp thư (người dùng ghi việc mới vào đây)
Đề bài đã viết sẵn trong `tasks/`. Boss làm theo đúng thứ tự, mỗi lúc chỉ 1 Codex chạy trên hermes-clip.
1. [x] **T-001** (đã push) Merge nhánh `night-20261111` vào app chính. Đã xong phần kỹ thuật; còn chờ người dùng kiểm tay và quyết định push. `tasks/T-001-merge-night.md`
2. [x] **T-002** (đạt, đã merge vào app chính `43a45dd`, tag lùi `before-T-002`) Tạm dừng Muse, thêm nhà cung cấp media `manual` (gói prompt + hộp nhận file). Giao Codex. `tasks/T-002-thay-muse-media-manual.md`
3. [x] **T-003** (đạt, commit `56e9842` trong app chính, tag lùi `before-T-003`) Research và viết nội dung không cần Muse (nhập JSON, Codex CLI). Giao Codex. `tasks/T-003-research-khong-muse.md`
4. [x] **T-004** (đạt, commit `3e653a0` trong app chính) Instagram qua API chính thức, kèm comment → DM. Giao Codex. `tasks/T-004-instagram-api.md`
5. [x] **T-005** (đạt, commit `04732a4`, build 18:42:29) Chọn 3 sản phẩm xong thì tự tạo hồ sơ và triển khai sang Tạo video (boss phụ viết đề và tìm ra nguyên nhân lỗi 422 ở `productFromCandidate`). Đang làm. `tasks/T-005-trien-khai-3-san-pham.md`
6. [x] **T-006** (đạt, `85fbc66`) Tự nén file mới, video < 6 MB (boss phụ viết đề, c915857). Làm SAU T-005. Chờ người dùng xác nhận trực tiếp với boss chính việc chuyển file gốc vào Thùng rác và xoá bản render tạm. `tasks/T-006-nen-file-va-video.md`
7. [x] **T-007** (đạt, `2c2e876`) Khung kịch bản v2: nhịp khoảng 1,5 giây/shot, chữ đè, CTA đè cảnh kết quả (số đo 12 mẫu rea-video). Làm sau T-006. `tasks/T-007-khung-kich-ban-v2.md`
8. [x] **T-008** (đạt, `bd8aba9`) rea-video thay bước phân tích mẫu tay; 3 đường đọc ảnh (Codex CLI mặc định, Gemini API, nhập tay). Làm sau T-007. Cần đường dẫn `rea-video-12-mau.zip`. `tasks/T-008-rea-video-phan-tich-mau.md`
9. [ ] Kế hoạch boss dự phòng sau khi Claude Pro hết hạn (khoảng 19/11).

## 🔨 Đang làm
| Việc | Worker | Nhánh / PR | Ghi chú |
|---|---|---|---|
| _(trống: không có Codex nào đang chạy)_ | | | |

## 👀 Chờ người dùng duyệt
| Việc | PR | Boss đánh giá | Bằng chứng |
|---|---|---|---|
| T-001 merge night | Chưa push. Commit `86ecdc0` nằm trên nhánh cục bộ `merge-night-20261111`, app chính đang ở commit này | Đạt phần kỹ thuật. **Chưa kiểm:** app mở lại được và dữ liệu cũ còn nguyên (người dùng tự kiểm theo `E:\Hermes Night\hermes-night3\boss\MORNING.md`). Giữ F03 theo lựa chọn của người dùng | Sao lưu tại `D:\backup\hermes-20261112-1346`: AppData 2476 file / 361.792.710 byte, khớp nguồn; tar app 18145/18145 file. Merge không xung đột. Kết quả kiểm chạy trong app chính: typecheck exit 0; test 196/196; test:api 24/24; test:desktop 317 pass, 1 skip (OpenMontage), 0 fail; `local:build` exit 0 |
| T-002 media `manual` | Đã merge vào `main` cục bộ của app chính: `43a45dd` (commit việc `7d8e022`). Tag lùi `before-T-002`. Worktree `D:\hermes-wt\T-002` vẫn giữ | **Đạt.** Xem `REVIEW-T-002.md`. **Chưa kiểm:** Electron thật, file tải thật từ Flow/Gemini | Kiểm trong app sau merge: typecheck 0; test 196/196; api 24/24; desktop 328 pass, 1 skip, 0 fail; `local:build` 0. Ảnh `D:\hermes-wt\artifacts\T-002\T-002-tao-video-{1366,1920}.png` |
| T-003 research không Muse | Commit `56e9842` trên `main` cục bộ của app chính. Tag lùi `before-T-003` | **Đạt.** Có: nhập JSON hoặc file kiểm theo schema, báo lỗi từng trường; nhận JSON của skill `hermes-product-check`; Copy prompt research; Codex CLI tắt mặc định (không shell, timeout 180 giây, giới hạn 2 MB, test bằng `codex` giả); content và landing. **Chưa kiểm:** `codex exec` thật. App ép `model_provider=openai`, trong khi Codex trên máy dùng `session_gateway`, nên có thể phải chỉnh khi bật thật. Quy tắc tự chuyển Muse cho research và nội dung sẽ làm trong T-002b | Kiểm ngoài sandbox: typecheck 0; test 202/202; api 26/26; desktop 337 pass, 1 skip, 0 fail; build 0. Ảnh `D:\hermes-wt\artifacts\T-003\T-003-nghien-cuu-{1366,1920}.png`: 10 ứng viên `import:Claude`, null hiện "Chưa biết", CNY giữ nguyên, 0/3 chọn. `desktop/local-dist` đã build lại lúc 15:43:46 từ `56e9842` |
| T-002b Muse Bật/Tạm dừng + tự chuyển | Commit `4d5e672` trên `main` cục bộ của app. Tag lùi `before-T-002b` | **Đạt** sau 3 vòng (xem `REVIEW-T-002b.md`). Bật lại Muse không tự gửi job cũ (mặc định an toàn, người dùng có thể đổi) | typecheck 0; test 203/203; api 26/26; desktop 378 pass, 0 fail; build 0; 12 ảnh tại `D:\hermes-wt\artifacts\T-002b\` |
| T-004 Instagram API + comment→DM + tắt Instagram trình duyệt + Codex CLI session_gateway | Commit `3e653a0`. Tag lùi `before-T-004` (= `4d5e672`, trước cả commit G `ab94531`, nên lùi riêng T-004 thì dùng `git revert 3e653a0`) | **Đạt** (xem `REVIEW-T-004.md`). **Chưa kiểm:** tài khoản Meta thật, safeStorage trên Electron thật | typecheck 0; test 204/204; api 26/26; desktop 396 pass, 0 fail (2 lần); build 0; 4 ảnh tại `D:\hermes-wt\artifacts\T-004\` |
| T-002c: lối ra cho cảnh kẹt "Cần đối soát" (G) + chặn job Muse cũ + nhãn tiếng Việt + bỏ polling + bảng Instagram 1366 + xét lại `follow_unknown` | `ab94531` (G, boss phụ), `d1b57b1` (siết CTA, boss phụ), `adf48c9` (Codex, 2 vòng). Tag lùi `before-T-002c` / `before-T-004-cta` / `before-T-002c2`; lùi từng commit bằng `git revert` | **Đạt** (xem `REVIEW-T-002c.md`). Nhỏ còn lại: màn Tạo video lặp dòng "Muse đang tạm dừng…" 3 lần | Cây sạch: typecheck 0; test 204/204; api 26/26; desktop 418 pass, 1 skip, 0 fail; `local:build` thật 0 lúc **17:23:59** từ `adf48c9`. 10 ảnh tại `D:\hermes-wt\artifacts\T-002c\` |
| T-005 tự tạo hồ sơ + Triển khai N sản phẩm | Commit `04732a4` (chưa push). Tag lùi `before-T-005` | **Đạt** sau 2 vòng; boss phụ duyệt code ĐẠT. Sản phẩm đã có dự án video thì nút mở dự án cũ nhất, không tạo mới. **Chưa kiểm:** 3 ứng viên thật của đợt 17:49:44 | typecheck 0; test 208/208; api 28/28; desktop 420 pass, 0 fail; `local:build` thật lúc **18:42:29**; 6 ảnh tại `D:\hermes-wt\artifacts\T-005\` |
| T-006 tự nén file mới | Commit `85fbc66` (boss phụ chạy Codex và commit). Tag lùi `before-T-006` = `0028c88` | **Đạt**: boss phụ và boss chính duyệt độc lập. Ảnh Muse tải về giờ lưu WebP. **Chưa kiểm:** Flow/Gemini thật, Thùng rác Windows thật, Electron thật | Boss chính tự chạy: typecheck 0; test 208/208; api 28/28; desktop 447 pass, 0 fail; `local:build` 22:40:54 (boss phụ); 4 ảnh tại `D:/hermes-wt/artifacts/T-006/` |
| T-007 khung kịch bản v2 | Commit `2c2e876`. Tag lùi `before-T-007` = `85fbc66` | **Đạt** sau 3 vòng; boss phụ duyệt ĐẠT. 6 công thức v2 với nhịp riêng 8–13 shot, 11,8–16,1 giây; không mặc định LINK; không có nhãn AI. **Chưa kiểm:** tạo video thật trên Flow/Veo từ prompt mới | typecheck 0; test 213/213; api 28/28; desktop 449 pass, 0 fail; `local:build` thật 23:22:09; ảnh tại `D:/hermes-wt/artifacts/T-007/final/` |
| T-008 rea-video phân tích mẫu | Commit `bd8aba9` (77 file, gồm 48 file fixture). Tag lùi `before-T-008` = `2c2e876` | **Đạt** sau 2 vòng; boss phụ duyệt độc lập ĐẠT (ACL được đặt trước khi ghi key, cờ `wx`, xoá trong `finally`, key không chèn được xuống dòng, không log key). Codex CLI mặc định; Gemini API phải xác nhận chi phí; nhập tay. **Chưa kiểm:** chạy rea-video trên MP4 thật (cần chạy `desktop/SETUP-INTEGRATIONS.ps1`, có thể tải khoảng 220 MB model), đọc ảnh bằng Codex hay Gemini thật | typecheck 0; test 213/213; api 28/28; desktop 463 pass, 0 fail; bridge Python 2/2; `local:build` thật **23:59:15**; ảnh tại `D:/hermes-wt/artifacts/T-008/final/` |
| Dựng văn phòng (repo này) | nhánh `claude/multi-agent-office-setup-b4o3x9` | Đạt phần cấu hình. Chưa kiểm Codex thật trên máy người dùng | Ảnh chụp office chạy bản `v0.1.211` trong `docs/screenshots/` |

## ⛔ Bị chặn / cần người dùng
- (Đã gỡ, 12/11 khoảng 20:20) 31 file WIP từ Codex Desktop của người dùng: người dùng chọn TRỰC TIẾP với boss chính "commit giúp rồi chạy". Boss phụ đã commit nguyên văn thành `0028c88` (tag lùi `before-user-wip-20261112` = `04732a4`). Boss chính đóng êm Hermes Clip, rồi chạy full suite trên cây sạch: typecheck 0; test 208/208; api 28/28; desktop 429 pass / 1 skip / 0 fail; build 0.
- Office trên Windows báo `spawn EINVAL` ở phần đọc hạn mức Claude. Lỗi này **vô hại**, chỉ mất thanh hạn mức. Xem `docs/SETUP-WINDOWS.md`.
- Codex trong office: lần đầu phải mở terminal của worker để duyệt `/hooks`. Xem `docs/SETUP-WINDOWS.md`.
- **Màn hình theo dõi NosytLabs (12/11 14:11):** đã chạy `START-OFFICE.ps1 -Setup`. Python có sẵn (3.15.2) nên không cài. Hook đã nối cho Claude (12 event) và Codex (10 event). Server `http://127.0.0.1:8113` trả 200. Ảnh `docs/screenshots/office-live.png`: **thấy phiên Claude boss** (`agent dbcb16`); **KHÔNG thấy Codex T-002**. Lý do:
  1. Tiến trình `codex exec` T-002 đã khởi động trước khi có hook.
  2. Hook Codex chưa được tin cậy. Bước `/hooks` cần người dùng bấm trong TUI của `codex`, boss không làm thay được (Codex không có lệnh tin cậy hook không tương tác).
  - Việc người dùng: mở `codex`, gõ `/hooks`, chấp nhận hook trỏ tới `D:\agent-office\tools\nosyt-agent-office\codex\hook.py`.
  - Sao lưu trước khi nối hook: `~/.claude/settings.json.bak-before-nosyt-*`. File `~/.codex/hooks.json` trước đó chưa có, `config.toml` không đổi.
- T-001: người dùng mở app, kiểm dữ liệu cũ, rồi nói "push" thì boss mới đẩy `86ecdc0` lên `main` trên GitHub.

## 🔎 Kiểm "app đang chạy có phải bản cũ không" (12/11, khoảng 16:00)
1. **Commit night trong app chính** (`git log origin/main..86ecdc0`, 55 commit):
   - Có đủ **T01–T24, T26, T27, F01, F02, F03**.
   - **T25 không tồn tại**: không có đề bài, log hay commit nào trong gói đêm. `ops/night/out/T20.md` của đêm cũng ghi "không thấy đặc tả/báo cáo/commit T25". Đây là số bị bỏ qua, không phải task bị mất.
   - T12 từng bị revert (`6942d89`) rồi được nạp lại sau (`c66140b`).
2. **Bản build app chạy:**
   - `START-HERMES-CLIP.cmd` nằm ở `C:\Users\ADMIN\Downloads\Product-Lab-Local\Product-Lab-Local` (dòng `cd /d "%~dp0"`). Nó chạy `desktop\setup-local.mjs` rồi `npm start` (Electron trong `desktop\`).
   - Electron nạp giao diện và server từ `desktop\local-dist`.
   - `local-dist/ui` và `local-dist/server` được build lúc **12/11 15:21:39**, tức **sau** khi app lên `86ecdc0` (13:52:11) và sau merge T-002 (15:20:45). Bản build này chạy từ commit sạch `43a45dd`. Không cần build lại.
   - Không tìm thấy shortcut hay bản cài Hermes Clip nào khác trên máy.
3. **Ảnh tính năng night** (`docs/screenshots/`):
   - `night-T16-dem-comment-tu-khoa-1366.png` và `night-T16-chi-tiet-1366.png`: cột "Từ khóa CTA";
   - `night-T17-link-utm-1366.png`: "Link UTM cho DM";
   - `night-T23-kiem-san-pham-1366.png`: hộp "Kiểm sản phẩm".
   - Cách chụp: chạy nguyên văn các script UI của đêm (`scripts/check-{keyword-comments,utm,product-check}-ui.mjs` ở `HEAD`) trên **bản sao giống hệt** `desktop/local-dist` (đã `diff -rq` khớp), dùng dữ liệu giả, 0 request ra ngoài, trong `D:\hermes-wt\evidence`.
   - T16 và T17 đạt toàn bộ script. T23 chụp xong màn kiểm, rồi timeout ở bước form phụ phía sau.
   - **Phát hiện:** người dùng đã mở app lúc **15:32:55** (`START-HERMES-CLIP.cmd`, Electron PID 15088). Lúc đó Codex T-003 đang sửa dở `desktop/src/main.mjs` (Codex xong 15:40, commit 15:43). Bản đang chạy có night + T-002 (UI build 15:21), tức **không phải bản cũ**, nhưng tiến trình chính đã nạp code T-003 còn dở, và khi mở app tự gọi `instagram?.start()`. Boss đã **đóng êm** cửa sổ app (CloseMainWindow, không kill) lúc khoảng 15:45, trước khi làm T-002b. **Người dùng đừng mở app trong lúc Codex đang sửa**; boss sẽ báo khi an toàn.
   - **Chưa kiểm:** mở Electron thật trên dữ liệu thật. Lưu ý: mở app là tự khởi động worker Instagram bằng trình duyệt. Boss **không mở** app lúc này vì Codex T-003 đang sửa `desktop/src/main.mjs` trong cùng thư mục; mở app sẽ chạy code dở dang trên dữ liệu thật. Sẽ mở và chụp sau khi T-003 được duyệt, commit và build lại.
   - Lưu ý cho boss sau: `D:\hermes-wt\evidence\node_modules` và `desktop\node_modules` là **junction** trỏ vào node_modules thật. Muốn gỡ thì dùng `cmd /c rmdir`, **không** dùng `rm -rf`.

## 🗣️ Góp ý boss phụ (12/11/2026, duyệt CHỈ ĐỌC theo `hermes-night-review` Office mode)
Phạm vi: `git diff before-T-002..before-T-003` (T-002, 42 file +935/−59) và `before-T-003..56e9842` (T-003, 25 file +821/−19) trong app chính. Chỉ duyệt phần **đã commit**. Cây làm việc đang có thay đổi chưa commit của T-002b (boss chính), boss phụ không đụng. Không chạy lại test: đang có Codex sửa cùng thư mục.

| Việc | Boss phụ kết luận | Lý do chính |
|---|---|---|
| T-002 | **Cần sửa (đúng ra không nên ghi "Đạt" trọn vẹn)**. Phần manual media đạt; phần công tắc Muse chưa đạt đề | Xem mục 1–4 dưới. Đa số đã nằm trong đề T-002b, nhưng `REVIEW-T-002.md` nên ghi rõ là chưa đạt Phạm vi 1 |
| T-003 | **Đạt có điều kiện**. Đường (A) nhập JSON đạt; đường (B) Codex CLI gần như chắc **không chạy được trên máy này** | Xem mục 5–9 |

**T-002**
1. **Công tắc Muse chưa đúng đề (Phạm vi 1).** Chỉ có **một** checkbox "Tạm dừng Muse" trong `ManualMediaSettings` (`components/lab/manual-media.tsx:26`, gắn ở Cài đặt qua `app.tsx:68`). Thiếu: nút ở đầu màn **Tài khoản Muse**; **hộp xác nhận** khi bật ("Muse chạy bằng trình duyệt tự động; tài khoản có thể bị khoá. Bật?"). Hiện bỏ tick là Muse bật ngay, **một cú bấm, không cảnh báo**. Với tài khoản vừa bị khoá, đây là rủi ro thật. T-002b có ghi việc này, đề nghị T-002b có test: bỏ tick, rồi bấm Huỷ trong hộp xác nhận, thì `setMusePaused` được gọi 0 lần.
2. **Tạm dừng đang huỷ job chạy dở** (`desktop/src/worker.mjs`, `setMusePaused`): đóng mọi context. Thêm `checkpoint()` gọi `assertMuseAvailable`, và route `abort` mọi request. Job đang submit hoặc đang tải sẽ chết giữa chừng. Đề bài ghi rõ "Job đang chạy dở **không bị huỷ**". Boss chính đã thấy (T-002b). Khi sửa, nhớ kiểm cả 3 chỗ: đóng context, `checkpoint`, route `abort`. Sửa một chỗ thì job vẫn chết.
3. **"Bật lại chạy y như trước" chưa chắc đúng.** Mỗi context Muse giờ luôn có `context.route('**/*', …)` và `serviceWorkers:'block'`, **kể cả khi Muse đang bật**. Playwright tắt HTTP cache khi bật route, nên trang Muse sẽ tải chậm hơn và tốn băng thông qua VPN/proxy hơn trước T-002. Test không phát hiện được vì fixture không có `route` (`if (context.route)`). Đề nghị T-002b: chỉ gắn route khi đang tạm dừng (hoặc gỡ route bằng `unroute` khi bật lại), và ghi rõ trong báo cáo.
4. **Test chiều "bật lại".** `desktop/test/muse-pause.test.mjs` chỉ chứng minh bật lại thì context mở và route `continue`. Không có test nào đi Tạm dừng → Bật → gọi đúng `adapter.submit` / `chat.send` / research như cũ (tiêu chí 1 đòi "test cho cả hai chiều, fixture đếm số lần gọi"). Các test Muse cũ chỉ chạy với `store.set('muse_paused',false)` từ đầu, nên chỉ chứng minh **gián tiếp**. Nên thêm một test chuyển trạng thái thật.
- Đã kiểm, ổn: không xoá file Muse nào (`--diff-filter=D` rỗng); không đụng `data/`, `evidence/`, lockfile, `package.json`; hộp nhận không xoá file gốc (chỉ `unlink` bản snapshot/tạm); chống trùng theo sha256 cả trong `applyProduction('manual_result')`.

**T-003**

5. **Codex CLI (B) ép `-c model_provider="openai"`** (`desktop/src/codex-cli.mjs:64`). `~/.codex/config.toml` của máy này dùng `model_provider = "session_gateway"`, nên lượt chạy thật nhiều khả năng lỗi đăng nhập hoặc định tuyến. Test fixture lại **khẳng định đúng tham số này** (`desktop/test/codex-cli.test.mjs`), nên khi sửa phải đổi test. Đề nghị: không ép `model_provider` (để Codex dùng config của người dùng), giữ `--sandbox read-only` và `--ephemeral`. Tên provider không phải bí mật, nhưng đừng chép khối `[model_providers.session_gateway]` vào app.
6. **Sự kiện `type:"error"` bị coi là thất bại cả lượt** (`codex-cli.mjs:51`). Nếu `codex exec --json` phát `error` tạm thời (ví dụ khi kết nối lại stream) rồi vẫn hoàn tất, app sẽ báo lỗi và bỏ kết quả. **Chưa kiểm** với Codex thật; cần kiểm khi chạy thật lần đầu. Nếu đúng vậy, chỉ nên coi `turn.failed`, hoặc `error` không có `agent_message` cuối, là thất bại.
7. **Landing nhập vào không ghi nguồn.** Content có `notes:'Nguồn: import:'+tool`, còn landing thì không (`components/lab/operations.tsx`, `landingForm(parseTextExchange('landing',…))`). Quy tắc "mỗi tác vụ ghi rõ nhà cung cấp" chưa đủ cho landing. Lỗi nhỏ, có thể gộp vào T-002b.
8. **Nhập trùng hết thì vẫn báo "Đã nhận kết quả research."** `mergeTextResearch` trả batch cũ khi mọi ứng viên trùng, và UI không nói là 0 ứng viên mới. Nên báo "Đã nhận N ứng viên mới, bỏ M trùng". Lỗi nhỏ.
9. **Nới schema lõi.** `candidateSchema.supplierUrl` đổi từ `sourceLink` sang `optionalLink` (`lib/lab/operations.ts:60`). Ràng buộc chỉ còn ở `researchBatchSchema.superRefine`. Hiện an toàn vì mọi đường lưu đều qua batch, nhưng chỗ nào dùng `candidateSchema` riêng (form sửa ứng viên, `productFromCandidate`) giờ nhận được URL rỗng. Nên có test: sửa tay một ứng viên `single` mà xoá URL thì bị chặn.
- Đã kiểm, ổn: `null` giữ nguyên (cờ logistics không có thì là `null`, không phải `false`); `listingStatus≠single` thì `cost` và `shipping` phải `null` (chặn ở cả parse lẫn batch); không quy đổi tiền tệ (CNY giữ nguyên); payload không giả mạo được `source`, `listingCheck` hay receipt YouTube; Muse response bị gỡ `source` và `importMetadata`; không tự chọn 3/10; không xoá hay nới test cũ (0 dòng `test(`/`assert` bị xoá); xoá `OPENAI_API_KEY`/`CODEX_API_KEY` khỏi env con; không shell, timeout 180 giây, giới hạn 2 MB. Báo cáo Codex trong commit khớp diff. Codex tự ghi trung thực rằng nó chạy test **không đạt** trong sandbox, boss chạy lại bên ngoài.

**Rủi ro khi người dùng mở app** (bản build 15:43 từ `56e9842`): công tắc Muse bật được bằng một cú bấm không xác nhận (mục 1); bật Muse rồi tạm dừng lại sẽ giết job đang chạy (mục 2); `instagram?.start()` vẫn tự chạy khi mở app (T-004 đã ghi).

**Người dùng phải tự kiểm trên giao diện thật:** Codex CLI thật (sau khi sửa mục 5); nhập một JSON thật từ skill `hermes-product-check`; xuất gói prompt rồi thả file thật từ Flow vào hộp nhận.

**Tự soi lại và đối chiếu bản T-002b đang sửa (chưa commit, đọc bằng `git diff` lúc khoảng 17:00):**
- Mục 1 (hộp xác nhận): đang được sửa. Có `components/lab/muse-switch.tsx`, dùng ở `desktop-console.tsx` và `manual-media.tsx`, có câu "tài khoản có thể bị khoá. Bật?".
- Mục 2 và 3 (huỷ job, route, `serviceWorkers`): đã gỡ. Giờ dùng `runMuseTask` (AsyncLocalStorage) để job đã nhận trước khi tạm dừng chạy được đến hết. Research tạm dừng thì chuyển `partial`, không kẹt `running`.
- Mục 5 (`model_provider="openai"`): **chưa sửa** trong T-002b. Commit `05747f9` xếp việc này vào T-004.
- **Lỗi mới trong T-002b** (gửi boss chính):
  - **A.** `CodexTextService.execute` (`desktop/src/codex-cli.mjs`) coi **mọi** `research_runs` là Muse chưa đối soát. Không lọc theo đợt hay scope, không có cờ `reconciled`, và điều kiện lọc `filter(row=>kind==='research')` không lọc gì cả. Nếu còn một lượt research cũ ở `needs_attention` (rất có thể, từ hôm tài khoản bị khoá), Codex research sẽ bị chặn **vĩnh viễn** ("Cần đối soát"). Mà muốn đối soát thì `resume()` lại đòi Muse đang bật, nên bị kẹt vòng tròn. **Chưa kiểm** trên dữ liệu thật, vì boss phụ không đọc SQLite người dùng.
  - **B.** `setMusePaused({paused:false})` gọi `this.tick()`, mà tạm dừng không còn xoá `approvedIds`. Nên **bật lại Muse là tự gửi ngay** các job đã duyệt từ trước khi tạm dừng, người dùng không bấm Chạy lần nữa. Với rủi ro khoá tài khoản, đây là quyết định của người dùng, cần hỏi.
  - **C.** AsyncLocalStorage truyền sang cả timer và listener được tạo trong job đã nhận. Callback nào chạy sau khi tạm dừng mà chỉ gọi `assertMuseAvailable` sẽ lọt qua chốt chặn. Cần một test: tạm dừng giữa job, rồi gọi `context()` hoặc `measureQuota()` từ một `setTimeout` tạo bên trong job, thì phải ra `MUSE_PAUSED`.

### Boss phụ vòng 2 (12/11, khoảng 17:05): T-002b commit `4d5e672` (`git diff 56e9842..4d5e672`: 51 file, +1220/−179)
| Việc | Kết luận | Lý do |
|---|---|---|
| T-002b | **Cần sửa** (1 lỗi Nặng, 2 Nhỏ) | A–E đã sửa đúng trong code. Còn kẹt đối soát ở phía **media** |

**Lỗi vòng trước, kiểm lại trong code:**
- **A: Đã sửa.** `provider-routing.mjs` dùng `textProviderReceipts` lọc theo `taskScope`/`batchId`, tôn trọng `reconciled`. Có `researchSkipReconciliation` và `museChatSkipReconciliation` (lưu bền, `resume`/`run` từ chối run đã bỏ qua).
- **B: Đã sửa.** `setMusePaused(true)` gọi `pause()`, hàm này xoá `approvedIds`. Bật lại thì chỉ tăng `dispatchVersion`, không `tick()`. Có test `T-002b B`/`D`.
- **C: Đã sửa.** `runMuseTask` gắn `jobId`+`profileId`; `task.active=false` khi xong; `assertMuseAvailable` chỉ cho qua khi khớp đúng id. Có test `T-002b C`.
- **D (`model_provider="openai"`, `codex-cli.mjs:66`): Chưa sửa.** Đã xếp vào T-004.
- **E: Đã sửa** theo báo cáo Codex (landing ghi `import:<tool>`, báo số mới/trùng). Chưa đọc kỹ UI.
- Test bị xoá hay sửa đều có lý do: test route cũ (hành vi đã bỏ có chủ ý) được thay bằng "pause persists without closing contexts…"; test công tắc cũ được thay bằng 3 test `MuseSwitch`; `instagram-ai-label.test.mjs` bỏ timeout 180 ms và `setDefaultTimeout(1500)` (mục F, chống chập chờn, assertion giữ nguyên, nằm ngoài phạm vi nhưng chấp nhận được).
- Bằng chứng test là của boss chính chạy ngoài sandbox: typecheck 0; test 203/203; api 26/26; desktop 378 pass/1 skip; build 0. Boss phụ **không chạy lại**.

**Lỗi mới:**
- **G (Nặng): media kẹt "Cần đối soát" mà không có lối ra khi Muse bị khoá.**
  - `ManualMedia.route()` (`desktop/src/manual-media.mjs`) và guard `manual_result` (`app/api/production/route.ts:14-20`) đưa **mọi** job Muse của cảnh vào `previous`. Đưa vào không kèm `reconciled`, cùng mọi `attempt.status==='unknown'`.
  - Cảnh nào có một job Muse ở `needs_attention` (hoặc attempt `unknown`) thì bị chặn vĩnh viễn: không xuất được gói prompt, hộp nhận không gắn file, gắn tay cũng lỗi 422.
  - Muốn đối soát thì cần `resume`/`recheckResult`, mà hai lệnh này đòi Muse bật, trong khi tài khoản Muse đã bị khoá. **Không có** `skipReconciliation` cho job media (chỉ có cho research và chat).
  - Tái hiện: một job `needs_attention` có `request.projectId=P, sceneId=S` → `manualMedia.exportPack({projectId:P})` trả "Duyệt ít nhất một cảnh manual…", và `status()` ghi trạng thái cảnh là "Cần đối soát".
  - **Chưa kiểm** dữ liệu thật có job như vậy không (boss phụ không đọc SQLite), nhưng rất có thể có, từ hôm tài khoản bị khoá.
- **H (Nhỏ):** `components/lab/text-exchange.tsx:70` hiện id thô "Mặc định: import:json / codex / muse" cho người dùng. Nên dùng nhãn tiếng Việt: "Nhập JSON", "Codex CLI", "Muse".
- **I (Nhỏ):** mỗi `TextExchange` gọi IPC `museChatList` (×2) và `researchStatus` mỗi 1,5 giây (`setInterval(read,1500)`), dù đã nghe sẵn `workspace-changed`. Nên chỉ đọc lại khi có sự kiện, hoặc giãn ra ≥ 10 giây.
- Tự phản biện:
  - Đã bỏ nghi vấn "auto → manual lệch giữa `production.ts` và resolver", vì guard ở `route.ts` chạy trước và chặn đúng.
  - Đã bỏ nghi vấn "MUSE_STATUS không có", vì `desktop/local/server.mjs:33` có cung cấp kèm `jobs`.

### Boss phụ sửa lỗi G (12/11, khoảng 17:00): commit `ab94531` trong app chính, tag lùi `before-T-002c` (= `4d5e672`)
- **Ai làm và vì sao:** người dùng yêu cầu tốc độ, bảo boss phụ tự sửa G. Boss chính đồng ý, kèm điều kiện: chỉ đụng file không nằm trong WIP T-004 (Codex T-004 đang chạy cùng thư mục), commit bằng `git commit -- <paths>`, chạy riêng test của mình.
- **Cách sửa:**
  - action production `skip_reconciliation {sceneId}` lưu `scene.museReconciledAt` (mốc chỉ tiến lên);
  - `mediaProviderReceipts()` trong `desktop/src/provider-routing.mjs` được dùng chung ở `manual-media.mjs`, `route.ts`, `production-desk.tsx`, `manual-media.tsx`;
  - `route.ts` trả 422 khi job Muse của cảnh đang chạy, hoặc khi không có gì chưa rõ;
  - màn Tạo video có nút "Bỏ qua, không đối soát" kèm hộp xác nhận. Job, attempt, take, receipt đều giữ nguyên.
- **Đã kiểm (chạy RIÊNG):** `tests/production.test.mjs` 32/32; desktop `provider-routing` + `manual-media` + `manual-media-ui` 37/37 (3 test G mới, tái hiện đúng dữ liệu thật: job `needs_attention`, không providerId); api `production-api` 5/5; `tsc --noEmit` 0 lỗi. Không xoá hay nới test cũ.
- **Chưa kiểm:** full suite, `local:build`, Electron thật, 2 job thật từ 08/11.
- **Còn lại:**
  - H và I để Codex làm sau T-004;
  - chặn hẳn `worker.resume` với job **có** providerId sau khi bỏ qua: để boss chính quyết (worker.mjs).
- **Lùi lại:** `git revert ab94531`. **Không** `reset --hard`, vì sẽ xoá WIP T-004.

### Boss phụ vòng 3 (12/11, khoảng 17:10): T-004 `3e653a0`, chạy song song với Codex T-002c
| Việc | Kết luận | Lý do |
|---|---|---|
| T-004 | **Đạt về code**, kèm 1 bản sửa của boss phụ (`d1b57b1`) và 1 câu hỏi cho người dùng | Codex CLI không còn bị ép provider; Instagram trình duyệt tắt mặc định (fail closed), bật phải qua cảnh báo; DM idempotent, có giới hạn tốc độ, có nút dừng khẩn cấp; follow chưa rõ thì không gửi link |
- **Đã tự sửa (Vừa):**
  - **Lỗi:** `matchCta` quá lỏng. LINK khớp pink, line, ink; SHOP khớp stop, show, ship; WANT khớp went. Khách sẽ bị DM nhầm.
  - **Sửa:** từ khoá 4–5 chữ chỉ nhận đúng từ, s/es, hoặc đảo 2 chữ liền nhau; từ khoá ≥ 6 chữ mới nhận 1 lần sửa chữ. Test cũ đổi thành chặt hơn (có chủ ý).
  - **Kiểm (chạy riêng):** `instagram-official` 12/12; tsc 0 lỗi. Tag lùi `before-T-004-cta`.
- **Người dùng đã quyết (12/11):** **giữ** "chỉ gửi khi đã follow" ("Giữ, an toàn hơn"). Polling không kiểm được follow, nên hiện **không DM nào được gửi**, cho tới khi có cách kiểm follow. Người dùng cũng trả lời trực tiếp boss chính: **có xét lại** các comment `follow_unknown` còn trong hạn 7 ngày khi đổi quy tắc, mỗi comment tối đa 1 DM. Việc này giao cho T-002c vòng 2 (file `instagram-comments.mjs` và test đã vào khoá Codex).
- **Chưa kiểm:** full suite, `local:build` (boss chính chạy sau T-002c), tài khoản Meta thật, ảnh 1366/1920.

### Boss phụ vòng 4 (12/11, khoảng 17:30): T-002c `adf48c9`: **ĐẠT**
- **Chặn job Muse cũ đã bỏ qua đối soát:** `worker.assertJobNotSkipped` được gọi trước run, resume, recheck và retry, khớp mốc `museReconciledAt`, thiếu dữ liệu thì chặn (fail closed).
- **Comment `follow_unknown`:** được xét lại theo `rule.revision`, mỗi comment tối đa 1 DM.
- **TextExchange:** bỏ polling 1,5 giây; nhãn tiếng Việt.
- **Bằng chứng (của boss chính):** test 204/204, api 26/26, desktop 418/1/0; `local:build` lúc 17:23:59 từ cây sạch.
- **Ghi chú nhỏ (vòng sau):**
  - job Muse của cảnh đã xoá, hoặc chạy chế độ `--hosted`, sẽ không resume được (fail closed); thông báo lỗi nên có hướng dẫn;
  - "Muse đang tạm dừng…" lặp 3 lần ở màn Tạo video.
- **Từ giờ app đã build đúng HEAD, nên người dùng mở app được.** Boss phụ tạm ngừng sửa app, chỉ đọc.

### Push và merge: chờ người dùng xác nhận trực tiếp với boss chính
- Người dùng nhắn boss phụ "Xong thì push và merge nhé", nhưng trước đó đã nói trực tiếp với boss chính "Hỏi tôi trước khi push hoặc merge" và "cấm push". Boss chính giữ lời nói trực tiếp, nên **chưa push, chưa merge**. Boss phụ cũng không làm thay.
- **Việc của người dùng khi về:** nhắn thẳng vào phiên boss chính câu "push và merge". Boss chính đã chuẩn bị sẵn (cây sạch, test và build đạt, danh sách sha).

**Chứng minh chỉ đọc:** app chính trước và sau khi duyệt đều là HEAD `56e9842`, nhánh `main`, `git stash list` rỗng, tag `before-T-002/002b/003` không đổi. Boss phụ không chạy Codex, không build, không mở app. `D:\agent-office\tools` chỉ có `nosyt-agent-office` ở `df6551d`, sạch, không liên quan T-002/T-003.

## ✅ Xong
- 12/11 17:45: mở Hermes Clip cho người dùng (Electron PID 34736, bản `adf48c9`; không có trình duyệt Muse hay Instagram nào tự bật). Tạo shortcut `C:\Users\ADMIN\Desktop\Hermes Clip.lnk` trỏ tới `START-HERMES-CLIP.cmd`: cửa sổ cmd chạy thu nhỏ, icon tạm của Electron vì app chưa có `.ico`.
- 12/11 khoảng 17:40, **push và merge** theo lời người dùng nói trực tiếp với boss chính:
  - **App:** `git push origin main` lên `ihaveabigcoke-a11y/hermes-clip`, `0e15716..adf48c9` (64 commit, gồm night T-001 `86ecdc0` tới T-002c). Fast-forward, không force. Không push tag hay nhánh phụ (`merge-night-20261111`, `codex/T-002-media-manual` vẫn chỉ ở máy). Trước khi push đã quét diff tìm key/token: không có.
  - **Văn phòng:** merge `claude/boss-phu-review-t002-t003-b4fdf6` (11 commit: `.claude/agents/boss-phu.md`, mục "Hai boss song song" trong CLAUDE.md, STATUS) vào `main`, không xung đột. Rồi push `main` văn phòng.
- 12/11 khoảng 17:05: boss phụ sửa so khớp CTA quá lỏng ở T-004 ("pink" khớp LINK), commit `d1b57b1`, tag lùi `before-T-004-cta` = `3e653a0`. Boss chính đã kiểm: 2 file, ngoài khoá. **Người dùng quyết:**
  - giữ `requireFollow` mặc định true. Vì app chỉ poll comment, **DM sẽ không gửi** cho tới khi có cách kiểm follow (webhook hoặc API messaging), hoặc người dùng tự bỏ tick ở từng quy tắc;
  - CÓ xét lại comment `follow_unknown` khi đổi quy tắc (trong 7 ngày, tối đa 1 DM mỗi comment). Phần này đưa vào T-002c vòng 2. (Boss phụ từng ghi "không xét lại", nhưng đã xác nhận đó là tự suy ra, không phải lời người dùng; đã sửa.)
- 12/11: pull luật mới (sửa thẳng trên app, kèm tag lùi lại). Chép 3 skill Hermes bản mới (có *Office mode*) vào app chính, commit `2661a5a`. Repo app có danh tính git local, chép từ clone night.
- 12/11: sửa `C:\Users\ADMIN\.claude\settings.json`: thêm dấu phẩy thiếu ở dòng 8, bản sao lưu là `settings.json.bak-20261112`. Cài FFmpeg 9.0.2 bằng winget.
- 12/11: app chính `C:\Users\ADMIN\Downloads\Product-Lab-Local\Product-Lab-Local` giờ là repo git (remote `hermes-clip`), đang ở `86ecdc0`. Các thư mục cục bộ (backup, `local-dist`, `.integrations`, `tools`) vẫn giữ nguyên và được git bỏ qua (ignored).
- Ghi chú cho boss sau: lệnh build đúng là `pnpm local:build` (`pnpm build` lỗi vì repo không có `scripts/run-framework.mjs`). Các test cần `ffmpeg` trong PATH.
- 12/11: thêm NosytLabs (ghim `df6551d`) làm màn hình theo dõi, kèm script `scripts/START-OFFICE.ps1`.
- 12/11: chọn Agent Office (AgentSystemLabs) và ghim `v0.1.211`. Đã cài trên máy người dùng: thư mục dự án `D:\agent-office`, `gh` đã đăng nhập.

## T-019 — hoàn tất
- Commit 3b4d68b; 745 đạt/1 skip/0 lỗi, typecheck đạt. 4 ảnh outputs/T-019-ui; review Đạt. Nhả khóa, tiếp T-020; build sau T-019/T-020.


## T-020 — hoàn tất
- 758 đạt/1 skip/0 lỗi, typecheck; 4 ảnh outputs/T-020-ui; review Đạt. SHA theo git log T-020. Nhả khóa, build sau T-019/T-020.

- T-020 SHA 47bb61a; local:build đạt 05:22, cây sạch/app tắt. T-021 bắt đầu.

## T-021 — hoàn tất
- 758 đạt/1 skip/0 lỗi, typecheck; 13 link, 2 PNG outputs/T-021-ui; review Đạt. Tiếp T-022 review tổng và build cuối.


## T-022 — build đạt, kiểm bổ sung theo brief
- HEAD f374593; 760 pass/1 skip/0 fail, typecheck; local:build exit 0 lúc 05:29:56 +07, cây sạch/app tắt. Tiếp 3 mục bổ sung người dùng giao: test rủi ro, nhãn/trống, khả năng truy cập; không tính năng mới.

- T-022a test rủi ro xong: 764 pass/1 skip/0 fail; lỗi trùng ISO offset đã sửa. Tiếp kiểm nhãn/trống.

- T-022b **c5958fd**: 7 màn trống, 14 PNG, null/nhãn/nút thiếu đầu vào đạt; full suite 764 pass/1 skip/0 fail, typecheck. REVIEW-T-022b.md. Nhả khóa, build sau T-022a/b rồi kiểm khả năng truy cập.


- T-022c **8ec2aa5**: sửa vùng cuộn/role danh sách lỗi; axe 6 trạng thái/0 violation, 18 focus, 8 PNG; 764 pass/1 skip/0 fail, typecheck. Chưa NVDA; chi tiết REVIEW-T-022c.md. Nhả khóa và chốt báo cáo/build cuối.


## T-026j — hoàn tất kiểm local ngày 14/11/2026
- Văn phòng: mốc báo cáo `6dfd8d6db33b7c95af771720e8339c61f4da7b88` đã push origin/main và đối chiếu remote; bản ghi biên nhận này được commit/push tiếp cùng nhánh. Không đưa WIP cũ vào commit.
- Code `7b8fd40` sửa tràn 200% và chọn đúng hook; `22e66a4` thêm màu hệ thống cho tương phản cao, sửa script chụp và báo cáo. Cả hai đã push app origin/main, không force/merge; tag `before-T-026j` = `8142ff3`.
- Full suite cuối: `outputs/T-026j-release-verified-suite.json`, 267 domain + 29 API + 491 desktop = 787/0/0; typecheck đạt. Log cấu hình công cụ sai được giữ riêng, đã chạy desktop lại bằng executable Agent Reach đúng; không hạ assertion. `outputs/T-026j-release-build.json`: build trên cây sạch/Electron tắt, 00:40:20 +07.
- Launcher `outputs/T-026j-release-launcher.json`: Electron thật, 14 ảnh/bảy màn, mặc định Tín hiệu, Muse Tạm dừng, 0 lỗi/request ngoài, đóng êm. Workspace QA riêng; không AppData/profile thật.
- 28 ảnh thường rỗng/đầy: `outputs/T-026i-{empty,full}-ui`; 14 ảnh 200%: `outputs/T-026j-full-ui`; 28 ảnh tương phản: `outputs/T-026j-contrast-{empty,full}-ui`; 4 ảnh đổi hook: `outputs/T-026j-flow-ui`. Mọi ảnh có hai khổ 1366/1920. 28 axe/0 violation; incomplete còn color-contrast vùng ảnh/video và video-caption, không chứng nhận WCAG/NVDA.
- Đổi hook tạo ba MP4 mới giữ các đoạn thân và bản xuất cũ; kiểm hash/tên khi tải, clipboard caption/UTM và records không đổi. `outputs/T-026j-flow-media/refresh-proof.json`; Muse giả, OpenMontage local thật.
- Review đã thấy ảnh contrast cũ không đúng màu dù emulation báo đúng. Bằng chứng cuối dùng Chrome process riêng với `--force-high-contrast`, không đổi Windows. Ảnh contrast cũ trong T-026j-full-ui giữ lịch sử, không dùng nghiệm thu.
- Hai ngưỡng giữ null, không có việc chờ người dùng chốt. Các giới hạn dịch vụ/dữ liệu thật và NVDA giữ nguyên. Nhả riêng khóa codex-T-026j; giữ khóa khác và WIP văn phòng có từ trước. Review/đề: REVIEW-T-026j.md, tasks/T-026j-khep-kiem-tra-local.md.
