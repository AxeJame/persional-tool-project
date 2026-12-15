---
name: update-env
description: Prepare, deploy, update or roll back Personal Tool on Windows IIS from the current project workspace. Use for IIS release preflight, publishing the Vue and .NET package, or planning its MySQL migration and recovery.
---

# Cập nhật Personal Tool trên Windows IIS

1. Đọc `AGENTS.md`, chính sách dự án và [quy trình IIS](references/iis-release.md). Xác định phạm vi yêu cầu (chuẩn bị gói, triển khai hoặc khôi phục). Khi cần thao tác máy đích, xác định môi trường, máy chủ, site/application, app pool, URL, database và quyền của phiên thao tác. Hoàn thành phần chuẩn bị local nếu thông tin máy đích còn thiếu.
2. Kiểm tra trạng thái workspace. Giữ thay đổi người dùng đã có và dùng chúng để build theo yêu cầu. Xác nhận phạm vi nguồn nếu có thay đổi ngoài dự kiến hoặc nếu workspace thiếu mốc Git trước khi triển khai. Chạy helper từ thư mục gốc:

   ```powershell
   & .\.agents\skills\update-env\scripts\New-Release.ps1
   ```

   Helper chạy `npm ci`, build Vue và `dotnet publish` Release. Mỗi lần thành công tạo `publish/` và `source.txt` dưới `.local/ops-001/<release-id>/`. Khi chỉ dùng cache npm local, truyền `-OfflineNpmCache .local/npm-cache`. Dùng `publish/` để staging và giữ `source.txt` cùng ghi nhận phát hành.
3. Rà gói và migration. Đối chiếu schema hiện tại và xác định cách sao lưu nhất quán cùng cách khôi phục trước khi xin phép triển khai. Với môi trường thật, áp dụng quyền đã có trong yêu cầu hiện tại hoặc xin phép riêng theo chính sách cho triển khai, migration hoặc thay đổi vị trí lưu trữ đang dùng.
4. Khi có quyền, làm theo quy trình IIS để staging, sao lưu, migrate nếu cần, chuyển bản và kiểm tra. Nếu có lỗi, xác định bước đã áp dụng và dùng nhánh phục hồi phù hợp với trạng thái database. Ghi đích, mốc nguồn, bản phát hành, migration, kết quả kiểm tra và trạng thái cuối, giữ bí mật trong nguồn cấu hình của môi trường.
