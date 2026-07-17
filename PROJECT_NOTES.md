# Web tự học tiếng Anh — Ghi chú dự án

## Mục tiêu
Web tự học tiếng Anh dùng thực tế lâu dài (không phải demo), do người dùng là chuyên gia địa kỹ thuật (geotechnical), muốn vừa học tiếng Anh vừa xây dựng vốn từ chuyên ngành khi đọc báo khoa học.

## Tính năng v1 (đã thống nhất)
- Flashcard từ vựng, ôn theo kiểu lặp lại ngắt quãng (spaced repetition, kiểu SM-2 đơn giản)
- Bộ từ vựng chuyên ngành geotechnical/slope stability làm sẵn
- Cho phép tự thêm từ mới khi đọc báo khoa học
- Lưu tiến trình bằng localStorage của trình duyệt (chưa cần login/backend)

## Tech stack
Plain HTML/CSS/JavaScript thuần, không dùng build tool — chọn vì người dùng mới với công cụ dev, ưu tiên đơn giản dễ hiểu.

## Kế hoạch deploy
Ưu tiên GitHub Pages (dùng lâu dài, dễ cập nhật). Cần cài Git trên máy trước (máy chưa có Git, nhưng đã xác nhận có `winget` — cài bằng lệnh `winget install --id Git.Git -e`).
Phương án dự phòng không cần Git: Netlify Drop (kéo-thả folder, có link ngay).

## Trạng thái hiện tại
Chưa viết code — mới ở bước lên kế hoạch. Bước tiếp theo: cài Git, dựng cấu trúc HTML/CSS/JS, tạo bộ từ vựng mẫu, làm giao diện flashcard.

## Lưu ý
File này được ghi để bất kỳ AI/tool nào mở đúng folder này đều đọc được ngữ cảnh, không phụ thuộc vào memory riêng của từng công cụ.
