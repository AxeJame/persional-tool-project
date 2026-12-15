# Personal Hub v04

Trạng thái: Chờ nghiệm thu. Bản nền: v03.

## Phạm vi

Đổi ba workspace trên header thành nút biểu tượng. Hover hiện tên đầy đủ ngay trong nút. Focus bằng bàn phím chỉ hiện viền. Nút đang mở dropdown hoặc đang là workspace hiện tại hiển thị tên. Sau khi đóng dropdown mà chưa chọn tổ chức, tên trên header trở về workspace hiện tại. Các nút có tên truy cập cho công nghệ hỗ trợ.

Mockup dùng dữ liệu mẫu và các URL ba cấp của v03. Cổng riêng lưu theme và cấu hình độc lập.

## Cách mở

Từ gốc dự án, chạy:

```powershell
node docs/mockups/ui-foundation/v04/serve.mjs
```

Mở [Dashboard v04](http://127.0.0.1:4174/PersonalHub/Working/Visco/Dashboard). Dừng bằng Ctrl+C.

## Nghiệm thu

- Desktop: rê chuột qua biểu tượng **Music Industry** rồi rời chuột. Tên hiện lúc hover và thu lại sau đó. Dùng Tab đến nút này để thấy viền focus. Bấm nút, chọn **Studio Nova**, rồi rời chuột. Tên **Music Industry** vẫn hiện.
- Mobile: mô phỏng 320 px. Chạm biểu tượng **POS** để hiện tên và mở dropdown, rồi chọn **Corner Market**. Thử đóng một dropdown khác mà chưa chọn tổ chức để thấy tên **POS** xuất hiện lại.

## Build

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v04 --config docs/mockups/ui-foundation/v04/vite.config.mjs --configLoader runner
```

Build thành công. Chrome đã kiểm tra hover bằng con trỏ, Tab chỉ hiện viền, Space mở dropdown, Escape trả focus, tên workspace hiện sau khi chọn tổ chức và tải lại. Đã thử chạm biểu tượng và chọn tổ chức ở chiều rộng 320 px mô phỏng.

