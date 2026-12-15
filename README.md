# Personal Tool

Web app dùng cá nhân, mở rộng theo từng tính năng. Mỗi tính năng có đặc tả riêng và dùng các điểm tích hợp của ứng dụng.

Nền ứng dụng dùng Vue 3, TypeScript, Vite, SCSS, Material Design 3 với `@material/web`, ASP.NET Core Web API trên .NET 10 và MySQL 8.4 qua EF Core. Mô hình cloud/offline, nơi lưu tài liệu thật và tính năng nghiệp vụ đầu tiên sẽ được chốt theo nhu cầu sử dụng. [Hướng dẫn Material Web](https://github.com/material-components/material-web.git)

## Lộ trình

| Giai đoạn | Công việc | Kết quả cần có |
| --- | --- | --- |
| 1. Chốt yêu cầu | Mô tả các tính năng cần thiết, chọn một luồng đầu tiên và xác định máy nào cần truy cập. Nêu thao tác nào phải chạy khi mất Internet và tài liệu đến từ đâu. | Một đặc tả có thể nghiệm thu và danh sách quyết định nền tảng liên quan. |
| 2. Thiết lập nền | Dựng frontend, backend và migration theo stack đã chốt. Hoàn thiện điều hướng, chế độ dữ liệu và lưu trữ khi có yêu cầu tương ứng. | App chạy được trong môi trường phát triển. Hợp đồng đã chốt có trong kiến trúc. |
| 3. Làm tính năng đầu tiên | Hoàn thành một luồng từ giao diện đến backend, dữ liệu và tài liệu nếu luồng cần các lớp đó. | Luồng chính chạy được bằng dữ liệu thử, qua nghiệm thu và có kiểm tra hồi quy làm mốc cho tính năng sau. |
| 4. Mở rộng | Thêm từng tính năng theo đặc tả, dùng lại các điểm tích hợp và kiểm tra tính năng cũ bị tác động. | Tính năng mới và luồng cũ liên quan chạy đúng trên các chế độ đã cam kết. |
| 5. Vận hành | Thiết lập sao lưu, thử khôi phục cả database và tài liệu, ghi cách nâng cấp nếu có dữ liệu đang dùng. | Có quy trình vận hành và kết quả thử khôi phục trên môi trường riêng. Thực hiện trước khi đưa dữ liệu thật vào hoặc nâng cấp môi trường đang dùng. |

## Bắt đầu một tool mới

Mỗi tool có một bản mô tả tổng hợp trong `docs/tools/`. Đây là file mở đầu để hiểu mục tiêu, luồng sử dụng, phạm vi và những điểm còn cần chốt. Từ đó có thể đi đến yêu cầu chi tiết, kiến trúc, quyết định, tiến độ và bằng chứng kiểm chứng.

1. Sao chép [mẫu mô tả tool](docs/tools/TEMPLATE.md) hoặc bản mô tả của một tool tương tự thành `docs/tools/<ten-tool>.md`. Chỉ cần điền những gì bạn đã biết.
2. Cùng Codex rà lại yêu cầu, đánh dấu điểm còn mở, rồi chốt một luồng sử dụng làm trước. Khi sao chép từ tool cũ, xác nhận phần nào dùng lại được và cập nhật liên kết đến hồ sơ của tool mới.
3. Tạo đặc tả cho từng task khi cần. Ghi quyết định và lý do ngay khi chốt, ghi kết quả kiểm chứng sau mỗi task, rồi cập nhật nội dung tổng hợp và liên kết tương ứng.

Quy trình làm việc của Codex nằm trong [AGENTS.md](AGENTS.md). Bản mô tả tool và các hồ sơ được liên kết chứa nội dung riêng của từng tool.

## Dùng Codex hằng ngày

- Mở phiên Codex tại thư mục gốc. Dùng [AGENTS.md](AGENTS.md) làm chỉ dẫn đầu vào. File này yêu cầu Codex đọc chính sách, kiến trúc, tiến độ và đặc tả task.
- Sao chép [mẫu đặc tả](docs/tasks/TEMPLATE.md) thành một file có mã task. Mô tả luồng sử dụng, dữ liệu đầu vào, đầu ra và cách tự kiểm tra kết quả. Có thể đưa mô tả thô cho Codex để soạn đặc tả.
- Giao một task với phạm vi và tiêu chí nghiệm thu rõ ràng. Khi quay lại ở phiên mới, mở [tiến độ](docs/PROGRESS.md) để chọn task và đọc bằng chứng kiểm chứng mới nhất.
- Khi đã có lệnh build và test, dùng chúng để kiểm tra trước khi tích hợp. Đưa các điều kiện kiểm tra được bằng máy vào CI khi dự án có CI, ví dụ kiểm tra luồng cũ, migration và ranh giới module.

Mẫu giao việc

> Tôi muốn thêm [tính năng]. Luồng sử dụng của tôi là [các bước], dữ liệu mẫu là [ví dụ], kết quả mong muốn là [kết quả]. Hãy đọc AGENTS.md, tạo đặc tả trong docs/tasks/ và ghi tác động đến UI, backend, database và tài liệu local. Triển khai trong phạm vi đã rõ, kiểm chứng tiêu chí nghiệm thu rồi cập nhật PROGRESS.md. Nêu các quyết định nền tảng cần tôi chốt nếu có.

## Lệnh dự án

### Chạy phát triển

Cần .NET 10 SDK, Node.js tương thích với Vite 7 (20.19+ trong nhánh 20, hoặc 22.12+), npm và một database MySQL 8.4 dành riêng cho dự án. Từ thư mục gốc, đặt chuỗi kết nối trong phiên PowerShell bằng thông tin của database thử nghiệm rồi chạy:

```powershell
$env:ConnectionStrings__MySql = 'Server=127.0.0.1;Port=3306;Database=personal_tool;User ID=personal_tool;Password=CHANGE_ME;Connection Timeout=5'
dotnet tool restore
dotnet ef database update --project backend/PersonalTool.Api
dotnet run --project backend/PersonalTool.Api -- --urls http://127.0.0.1:5070
```

Ở terminal khác, chạy frontend từ thư mục gốc:

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev
```

Mở địa chỉ Vite in ra, thường là `http://localhost:5173`. Vite chuyển `/api` đến backend ở cổng 5070. `GET /api/system/status` trả HTTP 200 khi mở được kết nối MySQL và 503 khi thiếu cấu hình hoặc MySQL không khả dụng. Có thể khởi động backend để xem trạng thái ngay cả khi chưa cấu hình database.

### Kiểm chứng và đóng gói

```powershell
dotnet build backend/PersonalTool.Api
npm --prefix frontend run build
dotnet ef migrations has-pending-model-changes --project backend/PersonalTool.Api
dotnet publish backend/PersonalTool.Api -c Release -o .local/publish
```

Publish đóng gói frontend đã build và API trong cùng thư mục. Giữ biến môi trường kết nối trong phiên chạy và khởi động từ thư mục publish:

```powershell
Set-Location .local/publish
dotnet PersonalTool.Api.dll --urls http://127.0.0.1:5070
```

Khi có thay đổi model, tạo migration bằng `dotnet ef migrations add <TenMigration> --project backend/PersonalTool.Api --output-dir Infrastructure/Migrations`. Kiểm tra migration trước khi chạy `database update` trên database tương ứng.
