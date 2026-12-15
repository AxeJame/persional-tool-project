# Personal Hub v03

Trạng thái: Chờ nghiệm thu. Bản nền: v02.

## Phạm vi

Điều hướng Workspace → Organization → Module. Mockup có ba workspace và bốn tổ chức, chạy từ bản build riêng với dữ liệu mẫu.

## Mở bản xem thử

Từ gốc dự án, chạy:

```powershell
node docs/mockups/ui-foundation/v03/serve.mjs
```

Mở [Dashboard v03](http://127.0.0.1:4173/PersonalHub/Working/Visco/Dashboard). Dừng máy chủ bằng Ctrl+C. Các bản trước có bản build và cổng riêng.

## Thao tác thử

- Desktop: mở **Working**, chọn **Visco** rồi **Northwind**. Thử tiếp **Music Industry → Studio Nova** và **POS → Corner Market**. Trong Visco, mở Projects, tìm `archive`, tải lại và thử Back/Forward.
- Settings: ẩn Projects của Visco. Kiểm tra Projects của Northwind vẫn hiện và Projects của Visco vẫn mở bằng URL trực tiếp.
- Mobile: mô phỏng 320 px, mở dropdown, chọn tổ chức và cuộn hàng module. Dùng Escape để đóng dropdown và kiểm tra focus.

## Kiểm chứng

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v03 --config docs/mockups/ui-foundation/v03/vite.config.mjs --configLoader runner
```

- Build Vite thành công. Máy chủ local trả HTTP 200 cho Dashboard v03.
- Chrome kiểm tra ba workspace, bốn tổ chức, sáu URL Visco, tìm Projects, Back/Forward, lưu theme và cấu hình riêng theo tổ chức. Trang đã ẩn mở được trực tiếp.
- Ở 320 px mô phỏng, dropdown nằm trong màn hình, hàng module cuộn ngang và Escape trả focus về nút workspace. URL module lạ hiện thông báo. Đường dẫn API trả HTTP 404.

