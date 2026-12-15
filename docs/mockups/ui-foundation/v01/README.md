# Personal Hub v01

Trạng thái: Chờ nghiệm thu.

## Mở bản xem thử

Chạy từ gốc dự án bằng Node.js.

```powershell
node docs/mockups/ui-foundation/v01/serve.mjs
```

Mở [Dashboard v01](http://127.0.0.1:4171/PersonalHub/WorkManagement/Dashboard). Dừng máy chủ bằng Ctrl+C. Bản đóng gói trong `dist/` dùng dữ liệu mẫu và chạy độc lập với frontend, IIS, API và MySQL.

## Phạm vi và nghiệm thu

Mockup kiểm tra bố cục, điều hướng và thao tác cài đặt trên desktop và mobile. Rail có hai chế độ desktop và mở dạng lớp phủ trên mobile. Sáu trang Work Management có URL riêng. Theme và các cài đặt hiển thị menu lưu theo trình duyệt. Các URL trực tiếp vẫn truy cập được khi ẩn mục điều hướng. Avatar là biểu tượng hồ sơ mẫu.

- Desktop: thu gọn rail, mở Projects, thử tìm dự án, đổi theme và tải lại.
- Settings: ẩn Projects, mở lại bằng URL trực tiếp, sau đó ẩn và hiện Work Management. Kiểm tra Projects vẫn ẩn. Thử ẩn toàn bộ trang con để kiểm tra header.
- Mobile: thử ở 320 px, mở rail, chọn trang, cuộn hàng điều hướng, đổi theme và thử Settings. Kiểm tra phím Escape và focus khi dùng bàn phím.
- Kiểm tra URL trực tiếp, Back/Forward và trang không tìm thấy.

Các yêu cầu này chỉ thay đổi giao diện mockup. Hợp đồng backend, dữ liệu đang dùng và thư mục tài liệu local giữ nguyên.

## Kết quả kiểm chứng

- Lệnh build bên dưới thành công với Vite 7.3.8. Bản build được phục vụ bằng `node docs/mockups/ui-foundation/v01/serve.mjs` trên cổng 4171.
- Chrome headless kiểm tra desktop 1366 px và mobile mô phỏng 320 px. Đã qua luồng tải trang gốc, mở trực tiếp sáu trang, tìm Projects, Back/Forward, lưu theme, lưu độc lập hai cấp ẩn menu, mở trang đã ẩn qua URL và ẩn toàn bộ liên kết trong header. Rail mobile đóng khi chọn Settings và trả focus về nút mở khi nhấn Escape.
- URL trang lạ hiển thị **Page not found**. Đường dẫn API và tài nguyên không tồn tại trả HTTP 404. Chờ người dùng nghiệm thu bố cục và trải nghiệm trên thiết bị sử dụng thực tế.

## Đóng gói lại trong lượt phát triển

Từ gốc dự án, dùng các công cụ frontend đã cài theo lockfile dự án.

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v01 --config docs/mockups/ui-foundation/v01/vite.config.mjs --configLoader runner
```

Sau khi bàn giao, tạo phiên bản kế tiếp trước khi chỉnh sửa. Dùng bản mới nhất làm nền hoặc bản người dùng chỉ định. Khi người dùng nói “Chốt bản vXX”, ghi phiên bản và các quyết định đã duyệt vào README cấp `ui-foundation`.
