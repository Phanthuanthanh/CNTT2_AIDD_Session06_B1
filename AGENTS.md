# Quy ước sản phẩm và giao diện (AGENTS.md)

Dưới đây là các quyết định thiết kế và hành vi cần bổ sung khi phát triển tiếp ứng dụng (không lặp lại những phần code hiện có đã thể hiện rõ). Mỗi quyết định đều phải kiểm chứng được trực tiếp trên giao diện web.

1. **Thanh điều hướng 3 màn hình:** Đầu trang hiển thị tên ứng dụng `Đặt phòng họp` cùng 3 mục điều hướng `Đặt phòng`, `Phòng họp` và `Lịch của tôi` để chuyển đổi qua lại giữa 3 màn hình tương ứng.
2. **Màu nhận diện `#b3121b`:** Dùng màu đỏ `#b3121b` cho chữ tên ứng dụng `Đặt phòng họp`, mục điều hướng đang được chọn (màu chữ và gạch chân), các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), cùng chữ và viền của nút `Hủy lịch`.
3. **Danh sách trình bày bằng thẻ trên mọi kích thước màn hình:** Mọi danh sách ở màn `Phòng họp` và `Lịch của tôi` đều hiển thị bằng thẻ (card), không dùng bảng (`<table>`), và tự sắp xếp gọn trên màn hình điện thoại để đọc và thao tác được mà không tràn ngang.
4. **Hiển thị ngày dạng `ngày/tháng/năm`:** Tất cả ngày hiển thị cho người dùng trên giao diện (như bộ lọc ngày ở `Phòng họp` và ngày họp trên thẻ ở `Lịch của tôi`) phải theo định dạng `DD/MM/YYYY`, ví dụ `14/12/2026`.
5. **Màn `Phòng họp` xem lịch trống theo ngày:** Có bộ chọn/hiển thị ngày (mặc định `14/12/2026` hoặc ngày đang xem); mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đang có người đặt trong ngày đó (`HH:MM–HH:MM đã đặt`, tính của mọi người đặt trừ lịch đã hủy) hoặc dòng `Còn trống cả ngày` nếu không có lịch hoạt động.
6. **Chuyển nhanh từ thẻ phòng sang form đặt:** Bấm nút `Đặt phòng này` trên một thẻ ở màn `Phòng họp` sẽ chuyển sang màn `Đặt phòng` và điền sẵn đúng phòng đó (cùng ngày đang xem).
7. **Không quản lý phòng họp trong ứng dụng:** Màn `Phòng họp` và toàn bộ giao diện web chỉ phục vụ xem phòng và đặt phòng; không có nút, form hay luồng thêm, sửa, xóa phòng họp.
8. **Màn `Lịch của tôi` chỉ hiển thị lịch của Nam:** Không có màn đăng nhập; `Lịch của tôi` chỉ liệt kê các lịch của người dùng thử `Nam` (không hiển thị lịch của người khác như `Hà`). Mỗi thẻ gồm tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM` và nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`).
9. **Hỏi xác nhận trước khi hủy lịch:** Khi bấm `Hủy lịch` trên thẻ đang ở trạng thái `Đã đặt`, phải hiển thị hộp/bước xác nhận lại trước khi hủy; nếu người dùng hủy bỏ thao tác xác nhận thì lịch giữ nguyên trạng thái `Đã đặt`.
10. **Hủy mềm sang trạng thái `Đã hủy` và nhả khung giờ:** Khi xác nhận hủy, lịch không bị xóa khỏi `Lịch của tôi` mà đổi nhãn trạng thái thành `Đã hủy`, ẩn nút `Hủy lịch` và giữ nguyên trạng thái sau khi tải lại trang; đồng thời khung giờ đó không còn hiển thị là đã đặt trên `Phòng họp` và có thể đặt lại.
11. **Không sao chép dữ liệu giả từ mockup:** Chỉ hiển thị dữ liệu thật từ cơ sở dữ liệu và các lịch người dùng tạo trong ứng dụng; không đưa các bản ghi minh họa chỉ có trong ảnh thiết kế (như `Ôn tập sprint`) vào giao diện hay dữ liệu khởi tạo.
12. **Thông báo và xác nhận bằng tiếng Việt:** Mọi thông báo kết quả (đặt phòng, hủy lịch), thông báo lỗi và hộp thoại xác nhận hủy đều viết bằng tiếng Việt.
