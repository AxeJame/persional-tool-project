# Chính sách thay đổi

| Phạm vi | Cách mở rộng mặc định | Khi cần quyết định riêng |
| --- | --- | --- |
| UI/UX | Giữ bố cục, thành phần và quy ước tương tác nhất quán giữa các trang và tính năng. Dùng phong cách đơn giản, hiện đại. Thêm màn hình và mục điều hướng qua layout chung. | Đổi layout toàn cục, điều hướng hiện hữu, thành phần dùng chung theo cách ảnh hưởng luồng cũ. |
| Backend | Đặt nghiệp vụ trong module sở hữu tính năng. Gọi module khác qua giao diện đã công bố. Mở rộng API tương thích với caller cũ. | Đổi cấu trúc backend, quyền truy cập chung hoặc hợp đồng API theo cách buộc caller cũ đổi theo. |
| Database | Khi cần, thêm migration tương thích vào lịch sử migration. Kiểm tra cả database mới và bản sao dữ liệu từ phiên bản đang hỗ trợ. | Đổi hệ quản trị, nguồn dữ liệu chuẩn, chiến lược đồng bộ hoặc migration đổi nghĩa, di chuyển hay xóa dữ liệu cũ. |
| Tài liệu local | Ghi qua lớp lưu trữ dùng chung khi đã thiết lập. Giải quyết vị trí từ thư mục gốc cấu hình và định danh tài liệu theo quy ước đã chốt. | Đổi cây thư mục, quy tắc đặt tên, tham chiếu tài liệu đang có, vị trí hoặc cách sao lưu. |

Với thay đổi cần quyết định riêng, ghi phạm vi, người dùng và dữ liệu bị ảnh hưởng, cách nâng cấp, cách khôi phục và kết quả kiểm chứng dự kiến. Với migration, xác minh bằng dữ liệu thử hoặc bản sao được phép sử dụng. Nếu phiên bản cũ không thể chạy trên schema mới, mô tả cách khôi phục đã thử thay cho giả định hạ phiên bản an toàn.

Dữ liệu cá nhân, khóa truy cập và bản sao lưu nằm ngoài mã nguồn. Kiểm thử dùng dữ liệu mẫu hoặc dữ liệu đã ẩn thông tin cá nhân. Khi thay đổi ảnh hưởng dữ liệu thật, chuẩn bị bản sao lưu và ghi cách kiểm tra sau nâng cấp trước khi xin phép thực hiện.

Một task hoàn tất khi đủ tiêu chí nghiệm thu, luồng cũ liên quan đã được kiểm tra, đặc tả ghi bằng chứng thực tế và tiến độ phản ánh kết quả. Ghi rõ phần chưa chạy hoặc lỗi tồn tại.
