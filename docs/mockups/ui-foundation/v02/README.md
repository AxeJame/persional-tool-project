# Personal Hub v02

Trạng thái: Chờ nghiệm thu. Bản nền: v01.

## Mục tiêu và phạm vi

Chuyển menu cấp tool từ sidebar lên header để mở rộng vùng nội dung. Menu chính có **Work Management**, **Tool A** và **Settings**. Trên desktop, tên đầy đủ hiện khi hover hoặc focus biểu tượng. Trên màn hình hẹp hoặc thiết bị không hỗ trợ hover, tên hiện dưới biểu tượng. Tool A mở một trang có hoạt động mẫu. Các trang con Work Management vẫn nằm ở hàng điều hướng dưới menu chính.

**Features configuration** điều khiển riêng các biểu tượng tool và liên kết trang con. Settings luôn xuất hiện. Trang bị ẩn vẫn mở được bằng URL. v02 lưu theme và cấu hình menu riêng trên cổng 4172. Phạm vi chỉ gồm mockup và dữ liệu mẫu. Mockup chạy độc lập với backend, MySQL và thư mục tài liệu của ứng dụng.

## Mở bản xem thử

Từ gốc dự án, chạy bằng Node.js rồi mở [Dashboard v02](http://127.0.0.1:4172/PersonalHub/WorkManagement/Dashboard).

```powershell
node docs/mockups/ui-foundation/v02/serve.mjs
```

Dừng máy chủ bằng Ctrl+C. Mở v01 riêng trên cổng 4171 để so sánh. Mỗi máy chủ phục vụ bản build đã lưu trong thư mục phiên bản của mình.

## Thao tác nghiệm thu

- Desktop: rê chuột lần lượt lên ba biểu tượng. Dùng Tab để focus và Escape để đóng nhãn. Mở Tool A rồi quay lại Work Management.
- Trong Settings, ẩn Tool A hoặc Work Management khỏi header, tải lại và mở tool đã ẩn bằng URL. Ẩn Projects, bật lại Work Management và kiểm tra Projects vẫn ẩn trong hàng liên kết con.
- Mobile: ở 320 px, kiểm tra tên nằm dưới biểu tượng, chạm Tool A rồi quay lại Work Management. Cuộn ngang hàng trang con và mở Settings.

## Kết quả kiểm chứng

- Build Vite thành công bằng lệnh dưới đây.
- Chrome kiểm tra desktop 1366 px và mobile mô phỏng 320 px. Đã qua hover, focus, Escape, mở Tool A, giữ riêng tùy chọn cấp tool và trang con, truy cập trực tiếp mục đã ẩn, lưu theme, Back và cuộn ngang hàng trang con. Ở 320 px, toàn trang vừa khung và các nhãn menu chính hiển thị.

```powershell
node frontend/node_modules/vite/bin/vite.js build docs/mockups/ui-foundation/v02 --config docs/mockups/ui-foundation/v02/vite.config.mjs --configLoader runner
```

