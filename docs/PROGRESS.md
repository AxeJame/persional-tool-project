# Tiến độ

| Mã | Công việc | Trạng thái | Bằng chứng hoặc điều kiện tiếp tục |
| --- | --- | --- | --- |
| DOC-001 | Tạo lộ trình, quy tắc Codex và mẫu quản lý task | Hoàn tất | [Lộ trình](../README.md), [AGENTS.md](../AGENTS.md), [mẫu đặc tả](tasks/TEMPLATE.md) |
| DOC-002 | Ghi phương pháp bắt đầu từ một bản mô tả tổng hợp cho mỗi tool | Hoàn tất | [Mẫu mô tả tool](tools/TEMPLATE.md), [tiêu chí và kết quả kiểm chứng](tasks/DOC-002.md) |
| DISC-001 | Mô tả tính năng đầu tiên và phạm vi MVP | Chờ thông tin | Cần luồng sử dụng mẫu, thiết bị truy cập và các thao tác cần offline. |
| BASE-001 | Thiết lập frontend, backend và migration theo stack đã chốt | Hoàn tất | Build, publish và migration MySQL 8.4.13 đã qua kiểm tra. [Kết quả](tasks/BASE-001.md) |
| OPS-001 | Tạo skill `update-env` cho Windows IIS | Hoàn tất | Skill hợp lệ. Build, publish, kiểm tra HTTP và khôi phục MySQL thử trên loopback đã qua. [Kết quả](tasks/OPS-001.md) |
| OPS-002 | Rà soát và dọn đầu ra kiểm chứng local | Hoàn tất | Đã ghi cách tái hiện và chuyển 19 mục sang khu vực chờ xóa. [Kiểm chứng và bàn giao](tasks/OPS-002.md) |
| OPS-003 | Đưa dự án vào Git | Hoàn tất | Commit đầu tiên `6a8b451` gồm 79 tệp. Đã đẩy `main` và đối chiếu với `origin/main`. [Phạm vi và kiểm chứng](tasks/OPS-003.md) |
| UI-001 | Áp dụng Material Design 3 và Material Web cho web app | Hoàn tất | Build, publish local và kiểm tra Chrome các trạng thái hệ thống, bàn phím và giao diện 320 px đã qua. [Đặc tả và kiểm chứng](tasks/UI-001.md) |

| UI-002 | Mockup Personal Hub theo Workspace → Organization → Module | Chờ thông tin | v06 dùng cỡ chữ bằng 80% v05 và độ đậm 550. Đã build và kiểm chứng trên Chrome ở ba độ rộng. Chờ người dùng nghiệm thu. [Đặc tả và kiểm chứng](mockups/ui-foundation/v06/README.md) |

Mỗi task đang làm có một dòng. Dùng các trạng thái Chờ, Đang làm, Chờ thông tin hoặc Hoàn tất. Gắn liên kết đặc tả khi đã tạo và cập nhật điều kiện tiếp tục nếu còn vướng mắc. Ghi chi tiết kết quả và lệnh kiểm chứng trong đặc tả task.
