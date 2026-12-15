# Hướng dẫn cho Codex

## Bắt đầu mỗi task

1. Đọc [chính sách](docs/POLICY.md), [kiến trúc](docs/ARCHITECTURE.md), [tiến độ](docs/PROGRESS.md) và đặc tả của task được giao.
2. Xác định mục tiêu, phạm vi và tiêu chí nghiệm thu. Kiểm tra ảnh hưởng đến layout và điều hướng, hợp đồng backend, dữ liệu cũ trong các chế độ được hỗ trợ và nơi lưu tài liệu local. Ghi kết quả vào đặc tả task trước khi sửa mã.
3. Khi task đụng đến hợp đồng dùng chung đã chốt hoặc cần một quyết định nền tảng còn mở, mô tả thay đổi, cách giữ tương thích và cách kiểm chứng. Xin quyết định trước khi thực hiện phần phụ thuộc. Tiếp tục phần việc độc lập nếu có.

## Trong khi làm

- Khi làm một tool, đọc bản mô tả của tool trong `docs/tools/` và mở hồ sơ chi tiết liên quan theo liên kết trong file đó. Khi bắt đầu một tool mới, dùng [mẫu mô tả tool](docs/tools/TEMPLATE.md) hoặc bản mô tả của tool được chọn làm mẫu.
- Ghi yêu cầu đã chốt và câu hỏi còn mở ở bản mô tả tool. Ghi quy tắc chi tiết, quyết định và lý do, phương án đã cân nhắc khi còn giá trị, cùng kết quả kiểm chứng tại hồ sơ liên quan ngay khi có thông tin. Cập nhật tóm tắt và liên kết khi chúng thay đổi.
- Nếu dùng lại hồ sơ từ tool cũ, kiểm tra những yêu cầu, giả định, liên kết và trạng thái nào áp dụng cho tool mới. Đưa các điểm cần xác nhận vào mục Câu hỏi còn mở.
- Mở rộng qua điểm tích hợp đã ghi trong kiến trúc. Dùng layout, thành phần giao diện, API nội bộ và dịch vụ lưu trữ hiện có khi phù hợp.
- Giới hạn diff theo task. Mỗi thay đổi hợp đồng đã được đồng ý phải đi cùng cập nhật kiến trúc và cách kiểm chứng tương thích.
- Dùng dữ liệu thử riêng. Xin phép riêng trước khi xóa dữ liệu thật, chạy migration trên môi trường thật, đổi đường dẫn lưu trữ đang dùng hoặc triển khai.

## Giao diện web app

- Giữ bố cục và quy ước giao diện nhất quán giữa các trang và tính năng. Ưu tiên dùng lại layout, thành phần và token dùng chung.
- Thiết kế theo phong cách đơn giản, hiện đại. Làm rõ phân cấp nội dung và ưu tiên các thành phần phục vụ thao tác.

- Dùng Material Design 3 và Web Components `md-*` của `@material/web` cho giao diện toàn dự án. Chọn component Material Web phù hợp với chức năng và đọc API chính thức của component trước khi tích hợp. [Kho mã Material Web](https://github.com/material-components/material-web.git) · [Tài liệu component](https://material-web.dev/components/)
- Import module của từng component được sử dụng. Vite nhận diện thẻ `md-*` là custom elements và đóng gói tài nguyên cùng ứng dụng. Dùng HTML ngữ nghĩa cho layout, nội dung và các mẫu mà thư viện chưa cung cấp.
- Dùng token Material 3 từ `frontend/src/styles.scss` và lớp `md-typescale-*`. Tùy biến component qua token, thuộc tính và slot được công bố. Kiểm tra màn hình hẹp, chế độ sáng/tối, thao tác bàn phím và thông báo trạng thái khi sửa UI. [Hướng dẫn theming](https://material-web.dev/theming/material-theming/)

## Trước khi kết thúc

- Đối chiếu từng tiêu chí nghiệm thu. Chạy các lệnh kiểm chứng liên quan được ghi trong README và đặc tả. Ghi lệnh đã chạy, kết quả thực tế và phần còn thiếu.
- Cập nhật đặc tả và [tiến độ](docs/PROGRESS.md). Chỉ đánh dấu Hoàn tất khi đủ bằng chứng nghiệm thu. Nếu còn chờ, ghi rõ điều kiện để tiếp tục.

## Đầu ra tạm và bàn giao dọn dẹp

Áp dụng cho toàn bộ cây thư mục dự án.

- Chỉ theo dõi đầu ra do lượt hiện tại tạo. Khi chọn được nơi ghi, gom file tạm, cache, bản build thử, log và file demo vào `.local/work/<lan-chay>/`. Nếu công cụ phải ghi ở nơi khác, ghi nhận đường dẫn ngay khi tạo để dùng khi bàn giao.
- Trước khi bàn giao dọn dẹp, lưu bài học có giá trị vào tài liệu liên quan, gồm kết luận và cách tái hiện. Chỉ lưu log hoặc dữ liệu gốc khi cần dùng lại.
- Cuối lượt, chuyển thư mục tạm sang `.local/cleanup/` nếu toàn bộ nội dung có thể bỏ và không còn được sử dụng. Ghi đường dẫn sau khi chuyển dưới mục `Có thể xóa`. Nếu cần giữ nguyên vị trí, ghi đường dẫn hiện tại dưới mục đó. Dùng đường dẫn tương đối từ gốc repo. Với thư mục có cả file cần giữ, chỉ liệt kê từng file có thể xóa.
- Giữ mã nguồn, cấu hình, dữ liệu đang dùng, bản IIS đang chạy và bản sao phục hồi. Nếu chưa chắc một mục tạm có thể xóa, ghi mục đó dưới `Giữ lại` kèm lý do ngắn.
- Người dùng tự xóa các mục đã được xác nhận trong `Có thể xóa`. Bỏ qua báo cáo dọn dẹp nếu lượt hiện tại không tạo dữ liệu tạm.
