# Kiến trúc

Stack và mô hình kiến trúc đã chốt tại BASE-001. Các quyết định theo luồng nghiệp vụ được ghi khi có yêu cầu cụ thể.

## Cấu trúc và điểm tích hợp

- `frontend/src/App.vue` là layout gốc. Đặt màn hình theo nhóm tính năng trong `frontend/src/modules/`. Dùng Material Web (`@material/web`) cho thành phần giao diện và token Material Design 3 trong `frontend/src/styles.scss`. `main.ts` nạp typescale chính thức. Cấu hình Vue trong Vite nhận diện thẻ `md-*` là custom elements. Vite chuyển request `/api` đến API trong môi trường phát triển. [Quy ước giao diện](../AGENTS.md#giao-diện-web-app)
- `backend/PersonalTool.Api` là host ASP.NET Core duy nhất. Đặt mã của từng nhóm tính năng trong một thư mục tại `Modules/`. `Program.cs` đăng ký các module và gắn endpoint dưới `/api`. Module sở hữu nghiệp vụ và dữ liệu của mình, cung cấp hợp đồng khi module khác cần sử dụng.
- `Infrastructure/PersonalToolDbContext.cs` và `Infrastructure/Migrations/` là điểm quản lý phiên bản schema MySQL. Kết nối dùng cấu hình `ConnectionStrings:MySql`. Migration được chạy bằng lệnh EF Core.
- Khi publish, host phục vụ frontend và API từ cùng một bản phát hành. Dịch vụ dùng chung cho tài liệu local được bổ sung khi có luồng xử lý tệp và đã chốt nơi lưu.

| Hợp đồng cần chốt | Cần ghi cụ thể |
| --- | --- |
| UI và điều hướng | Layout gốc, chỗ đăng ký route và menu, thành phần dùng chung, quy ước trạng thái tải, lỗi và dữ liệu trống. |
| Backend | Quy ước lỗi và quyền truy cập, hợp đồng giữa các module, module sở hữu từng nhóm dữ liệu nghiệp vụ. |
| Database và chế độ chạy | Máy chạy app và database, nơi giữ bản dữ liệu chuẩn, thao tác đọc/ghi hỗ trợ khi mất Internet, cách nâng schema và khôi phục. |
| Tài liệu local | Máy nào giữ tệp, cách cấu hình thư mục gốc, quy tắc thư mục và định danh, quyền đọc/ghi, cách sao lưu database cùng tài liệu. |

## Chọn chế độ dữ liệu theo cách sử dụng

| Nhu cầu | Phương án để đánh giá |
| --- | --- |
| Một máy, truy cập khi mất Internet | App và database chạy local. Thư mục tài liệu đặt ngoài mã nguồn và có cấu hình vị trí. |
| Nhiều máy, có kết nối | App và database tập trung. Chọn nơi đặt tài liệu mà backend có quyền truy cập theo yêu cầu riêng tư. |
| Nhiều máy, vẫn cần sửa khi mất kết nối | Xác định dữ liệu nào có bản local, nơi giữ bản chuẩn, quy tắc xung đột, xóa, retry và đồng bộ tài liệu trước khi cam kết chế độ này. |

Nếu backend chạy trên cloud, xác định rõ cách tài liệu từ máy cá nhân đến được backend. File trên ổ đĩa cá nhân cần được người dùng chọn tải lên hoặc được chuyển qua cơ chế đã thiết kế. Nếu cần làm việc trực tiếp với thư mục trên máy khi offline, dùng cấu hình chạy local phù hợp với luồng đó.

Với tài liệu do ứng dụng quản lý, ưu tiên lưu định danh hoặc đường dẫn tương đối trong database và cấu hình thư mục gốc theo môi trường. Sao lưu và thử phục hồi database cùng tập tài liệu tương ứng để kiểm tra tham chiếu vẫn mở được.

## Quyết định

| Mã | Ngày | Trạng thái | Quyết định và kiểm chứng |
| --- | --- | --- | --- |
| ARCH-001 | 2026-12-05 | Đã chốt, thư viện UI cập nhật ở ARCH-002 | Vue 3, TypeScript, Vite, SCSS, PrimeVue, .NET 10, MySQL 8.4 và EF Core migrations. Modular Monolith với một backend triển khai. Phạm vi và kiểm chứng trong [BASE-001](tasks/BASE-001.md). |
| ARCH-002 | 2026-12-05 | Đã chốt | Thay PrimeVue bằng Material Web để áp dụng Material Design 3 theo yêu cầu người dùng. Giữ layout gốc, điểm vào và API trạng thái. Kiểm chứng bằng build và luồng kiểm tra trạng thái trên trình duyệt. [UI-001](tasks/UI-001.md) |

Các quyết định về môi trường cloud/offline và nơi lưu tài liệu local cần dựa trên yêu cầu sử dụng. Ghi mỗi quyết định bằng mã, ngày, trạng thái, lựa chọn, lý do, hợp đồng chịu tác động và cách kiểm chứng.
