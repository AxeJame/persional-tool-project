# update-env

## Mục tiêu và phạm vi

Skill Codex dành cho người vận hành Personal Tool trên Windows IIS. Phiên bản đầu chuẩn bị gói Vue và .NET từ workspace hiện tại, đồng thời hướng dẫn kiểm tra máy đích, nâng schema, chuyển bản và khôi phục. Helper tạo gói ngay trong workspace. Các thao tác lên môi trường thật tuân theo quyền triển khai của dự án.

## Luồng sử dụng chính

Gọi `$update-env` trong phiên Codex của dự án. Cho biết cần chuẩn bị gói, triển khai hay khôi phục và cung cấp đích nếu cần thao tác trên IIS. Khi chuẩn bị gói, nhận thư mục publish và thông tin nguồn. Khi triển khai, kiểm tra giao diện, API và schema trên đích đã chọn trước khi mở lưu lượng.

## Dữ liệu và tài liệu

Gói chuẩn bị nằm trong `.local/ops-001/`. Cấu hình runtime, bí mật, database và tệp sao lưu sử dụng vị trí do môi trường xác định.

## Câu hỏi còn mở

- Máy chủ, site/application, app pool, URL kiểm tra, nguồn bí mật và database nào là đích của lần triển khai đầu tiên?
- Thư mục staging và sao lưu ở đâu, khoảng dừng ghi là bao lâu và ai thực hiện khôi phục nếu cần? Các thông tin này cần khi triển khai thật.

## Hồ sơ chi tiết

| Nội dung | Nơi tra cứu |
| --- | --- |
| Skill và helper chuẩn bị gói | [update-env](../../.agents/skills/update-env/SKILL.md) |
| Quy trình triển khai và khôi phục | [Quy trình IIS](../../.agents/skills/update-env/references/iis-release.md) |
| Phạm vi, quyết định và kiểm chứng | [OPS-001](../tasks/OPS-001.md) |
