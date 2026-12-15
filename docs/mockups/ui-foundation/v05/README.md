# Personal Hub v05

Trạng thái: Chờ nghiệm thu. Bản nền: v04.

## Phạm vi

Workspace chỉ hiển thị biểu tượng khi chưa chọn. Rê chuột không đổi màu, kích thước hoặc nhãn của nút workspace. Nút đang chọn hiện tên workspace và tổ chức, ví dụ **Working: VISCO**, **Music Industry: DIIJAM**, **POS: HARAVAN**. Mở dropdown vẫn giữ nguyên ngữ cảnh cho đến khi chọn tổ chức. Biểu tượng Settings dùng hình thanh trượt.

Mockup chạy với dữ liệu mẫu và bản build riêng. Phạm vi gồm header và tên hai tổ chức mẫu.

## Cách mở

```powershell
node docs/mockups/ui-foundation/v05/serve.mjs
```

[Dashboard v05](http://127.0.0.1:4175/PersonalHub/Working/Visco/Dashboard)

## Nghiệm thu

- Desktop: rê chuột qua các biểu tượng, rồi mở Music Industry. Tên hiện tại giữ nguyên cho đến khi chọn DIIJAM. Chọn DIIJAM và kiểm tra nhãn **Music Industry: DIIJAM**. Mở Settings bằng nút thanh trượt.
- Mobile: ở 320 px, chạm POS, chọn HARAVAN, kiểm tra nhãn **POS: HARAVAN** và tải lại. Dùng Back để trở về tổ chức trước đó.

## Build

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v05 --config docs/mockups/ui-foundation/v05/vite.config.mjs --configLoader runner
```

Build thành công. Chrome xác nhận hover không đổi nội dung, kích thước hoặc màu nền của nút workspace. Đã kiểm tra ba nhãn theo tổ chức, mở Settings, Back, chọn tổ chức bằng cảm ứng ở 320 px mô phỏng và khôi phục nhãn khi tải lại.

