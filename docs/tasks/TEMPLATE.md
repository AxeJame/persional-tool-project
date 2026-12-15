# Mã task và tên tính năng

## Mục tiêu

Mô tả vấn đề cần giải quyết và kết quả người dùng muốn thấy.

## Luồng sử dụng

Ghi các bước, dữ liệu vào, kết quả ví dụ và lỗi cần xử lý.

## Phạm vi

Ghi phần cần thực hiện, giới hạn và task phụ thuộc nếu có.

## Tác động

| Khu vực | Thay đổi dự kiến và cách kiểm chứng |
| --- | --- |
| Layout, điều hướng và UI dùng chung | |
| Backend, quyền và caller hiện có | |
| Database, dữ liệu cũ và chế độ cloud/offline áp dụng | |
| Tổ chức tệp local, tham chiếu và sao lưu | |

Ghi rõ khu vực không có tác động và lý do. Liên kết đến quyết định kiến trúc nếu task thay đổi hợp đồng dùng chung. Nếu có migration, ghi cách thử nâng cấp với dữ liệu cũ và cách khôi phục. Nếu có đổi lưu trữ, ghi cách kiểm tra tài liệu cũ và tính nhất quán sau khôi phục.

## Tiêu chí nghiệm thu

- [ ] Luồng chính với dữ liệu mẫu trả kết quả mong muốn.
- [ ] Trường hợp lỗi liên quan có hành vi xác định.
- [ ] Luồng hiện có chịu tác động vẫn chạy qua điểm vào thông thường.

Điều chỉnh và bổ sung tiêu chí cụ thể theo tính năng.

## Kết quả kiểm chứng

Ghi môi trường, lệnh đã chạy, kết quả, khác biệt so với kế hoạch và phần chưa kiểm chứng.
