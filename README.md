# Con Người & Xã Hội

Trang web tĩnh trình bày chủ đề Triết học Mác - Lênin về bản chất con người, với nội dung được xây dựng theo dạng kể chuyện trực quan. Dự án kết hợp HTML, CSS và JavaScript để tạo hiệu ứng cuộn, parallax, con trỏ tuỳ biến và các khối nội dung theo từng cảnh.

## Giới thiệu

Dự án tập trung vào luận điểm: trong tính hiện thực của nó, bản chất con người là tổng hòa các quan hệ xã hội. Nội dung được triển khai qua ví dụ nhân vật M, từ đó dẫn dắt người xem đến phần phân tích triết học, hai quan điểm đối lập và kết luận.

## Tính năng

- Giao diện một trang với nhiều section cuộn liên tục.
- Hero scene có nền bầu trời, núi, mây, mặt trăng và hiệu ứng parallax.
- Con trỏ tuỳ biến và thanh tiến trình cuộn ở đầu trang.
- Hiệu ứng reveal khi nội dung đi vào vùng nhìn thấy.
- Khối phân tích có thể mở rộng khi click hoặc dùng bàn phím.
- Hỗ trợ giảm chuyển động cho người dùng ưu tiên hạn chế animation.

## Cấu trúc dự án

- `index.html`: cấu trúc nội dung chính của trang.
- `styles.css`: toàn bộ phần trình bày, hiệu ứng và responsive cơ bản.
- `script.js`: xử lý con trỏ, thanh tiến trình, parallax và reveal.

## Cách chạy

Vì đây là một trang tĩnh, bạn có thể mở trực tiếp file `index.html` bằng trình duyệt.

Nếu muốn chạy bằng live server trong VS Code:

1. Cài extension Live Server nếu chưa có.
2. Mở thư mục dự án trong VS Code.
3. Chuột phải vào `index.html` và chọn Open with Live Server.

## Yêu cầu

- Trình duyệt hiện đại có hỗ trợ CSS và JavaScript.
- Kết nối internet để tải phông chữ từ Google Fonts.

## Ghi chú

- Trang này được thiết kế theo phong cách tối, điện ảnh, phù hợp với nội dung thuyết trình hoặc bài tập học phần.
- Một số hiệu ứng thị giác sẽ tự động giảm hoặc tắt khi trình duyệt báo chế độ `prefers-reduced-motion`.
