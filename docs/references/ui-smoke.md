# Kiểm chứng giao diện Trạng thái hệ thống

Ở UI-001, thuộc tính boolean của Material Web cần bind theo property khi giá trị thay đổi. Kiểm tra bằng hành vi thực tế của `md-filled-button`: `isDisabled()` phải trả `true` khi request đang chờ, thao tác Enter lặp chỉ phát một request và focus vẫn ở nút sau khi có phản hồi.

1. Build frontend rồi publish vào `.local/work/<lan-chay>/publish/` theo lệnh trong README. Từ thư mục publish, chạy `dotnet PersonalTool.Api.dll --urls http://127.0.0.1:<cong-thu>` với `ConnectionStrings__MySql` rỗng. Kiểm tra API thật trả HTTP 503 và `database: not-configured`. Kiểm tra trang gốc, CSS và JS tải thành công từ cùng origin. [Lệnh build và publish](../../README.md#kiểm-chứng-và-đóng-gói)
2. Mở trang bằng Playwright với Chrome (`chromium.launch({ channel: 'chrome' })`). Lần thử UI-001 dùng `playwright-core` 1.65.2. Kiểm tra `customElements.get()` cho `md-filled-button`, `md-divider` và `md-linear-progress`, rồi xác nhận tiêu đề `h1` có cỡ chữ 24 px.
3. Dùng `page.route('**/api/system/status', ...)` để giữ request chờ. Tab đến nút **Kiểm tra lại** và nhấn Enter. Kiểm tra thông báo đang tải, thanh tiến trình và nút bị vô hiệu hóa. Nhấn Enter lần nữa, trả 200 với `database: connected` cho request đang chờ, rồi kiểm tra chỉ có một request, thanh tiến trình biến mất và focus trở lại nút.
4. Thay route lần lượt bằng phản hồi 503 với `database: unavailable` và `route.abort()`. Kiểm tra hai trạng thái hiển thị tương ứng là **Không kết nối được** và **Không phản hồi**. Đổi viewport thành `320 × 640`, chuyển từ sáng sang tối, kiểm tra màu nền đổi, nút còn hiển thị và `document.documentElement.scrollWidth` bằng 320. Kiểm tra trình duyệt không báo lỗi JavaScript, rồi đóng trình duyệt và host thử.

[Kết quả UI-001](../tasks/UI-001.md)
