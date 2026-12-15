# Personal Hub v06

Trạng thái: Chờ nghiệm thu. Bản nền: v05.

## Phạm vi

Cỡ chữ giao diện bằng 80% v05, gồm chữ mặc định, tiêu đề co giãn, bảng, nhãn điều hướng, ô tìm kiếm và cỡ chữ trên mobile. Dùng `font-weight: 550` cho chữ nhấn, gồm tiêu đề, tiêu đề bảng và nội dung in đậm. Vùng bấm của các nút điều hướng giữ kích thước như v05.

## Mở bản xem thử

```powershell
node docs/mockups/ui-foundation/v06/serve.mjs
```

[Dashboard v06](http://127.0.0.1:4176/PersonalHub/Working/Visco/Dashboard)

## Nghiệm thu

- Desktop: mở Dashboard, Projects và Settings để so sánh tiêu đề, nhãn, chữ đậm và nội dung bảng với v05.
- Mobile: mô phỏng 320 px, mở danh sách tổ chức, đổi workspace, cuộn hàng module và thử gạt công tắc trong Settings.

## Build

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v06 --config docs/mockups/ui-foundation/v06/vite.config.mjs --configLoader runner
```

Build thành công. Đã so sánh 60 giá trị cỡ chữ thực tế với v05 trong Chrome trên Dashboard, Projects và Settings ở 1366, 850 và 320 px. Các giá trị đạt tỷ lệ 80% và chữ đậm được kiểm tra có độ đậm 550. Nút workspace cao 44 px. Cả ba trang vừa chiều ngang ở các kích thước đã thử.

