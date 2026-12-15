# BASE-001 — Thiết lập nền Personal Tool

## Mục tiêu

Dựng frontend Vue 3, TypeScript, Vite, SCSS và PrimeVue. Dựng một ASP.NET Core Web API trên .NET 10 theo mô hình Modular Monolith. Cấu hình MySQL 8.4 qua EF Core 10 và quản lý schema bằng migrations.

## Phạm vi

Khung ứng dụng hiển thị trạng thái API và database để kiểm chứng tích hợp. Tạo migration nền trước khi có bảng nghiệp vụ. Quyết định về tính năng đầu tiên, vận hành cloud/offline và thư mục tài liệu thật tiếp tục được ghi ở [kiến trúc](../ARCHITECTURE.md) và task DISC-001.

## Tác động

| Khu vực | Thay đổi và cách kiểm chứng |
| --- | --- |
| UI/UX | Khung giao diện chung và màn hình trạng thái tối giản. Kiểm tra build và đường gọi API. |
| Backend | Một host, điểm đăng ký theo module và API trạng thái. Build và kiểm tra phản hồi HTTP. |
| Database | MySQL EF Core provider, DbContext, migration nền. Sinh script và chạy trên MySQL 8.4 thử nghiệm nếu có. |
| Tài liệu local | Task nền chưa có luồng xử lý tệp. Theo dõi quyết định nơi lưu tại tài liệu kiến trúc. |

## Tiêu chí nghiệm thu

- Frontend build được bằng Vite và qua kiểm tra kiểu TypeScript.
- Backend target .NET 10, build được và có một đầu ra publish.
- Endpoint trạng thái phản hồi khi database sẵn sàng và khi kết nối không khả dụng.
- EF Core nhận diện migration nền, sinh được SQL và áp dụng được trên MySQL 8.4 thử nghiệm.

## Kết quả kiểm chứng

- `dotnet build backend/PersonalTool.Api -p:NuGetAudit=false --ignore-failed-sources` thành công với 0 cảnh báo và 0 lỗi. Máy dùng .NET SDK 10.0.404 và runtime 10.0.15.
- `npm ci --offline --no-audit --no-fund --cache ../.local/npm-cache` và `npm run build` trong `frontend/` thành công. Registry bị giới hạn trong môi trường thực thi nên dùng bản sao cache local.
- `dotnet ef migrations script` sinh SQL. `dotnet ef database update` áp dụng `20261205084823_InitialSchema` trên MySQL 8.4.13 thử nghiệm và ghi vào `__EFMigrationsHistory`. `dotnet ef migrations has-pending-model-changes` xác nhận model khớp migration. Kiểm tra dùng MySQL thử nghiệm riêng trên loopback, với TLS tắt cho phiên thử.
- `dotnet publish backend/PersonalTool.Api -c Release -o .local/publish --no-restore` thành công. Host trả HTTP 200 cho HTML, JavaScript và CSS. API trả 200 khi kết nối được, 503 khi chưa cấu hình và 503 khi tài khoản thử không kết nối được. Vite proxy chuyển request `/api/system/status` đến backend thành công.
- Giao diện được kiểm tra qua build và HTTP. Chưa kiểm tra hiển thị bằng trình duyệt.
