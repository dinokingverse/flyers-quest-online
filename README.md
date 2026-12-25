# Flyers Quest Online (PWA cho iPad 10 · iPadOS 26.6)

Ứng dụng web PWA luyện thi **Cambridge A2 Flyers** có giải thích cặn kẽ từng đáp án và hỗ trợ **cập nhật ngân hàng câu hỏi tự động & thủ công**.

## Cấu trúc thư mục
- `index.html`, `styles.css`, `app.js`: Giao diện & game engine + bộ quản lý ngân hàng đề.
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: Cấu hình cài thành App toàn màn hình trên iPad 10.
- `data/manifest.json`: Phiên bản ngân hàng câu hỏi (`version`, `count`, `updatedAt`, `dataUrl`).
- `data/questions.json`: Toàn bộ câu hỏi tách riêng khỏi mã nguồn (mặc định 72 câu chuẩn Flyers).

## 1. Cách cập nhật ngân hàng câu hỏi TỰ ĐỘNG (Auto-Update)
- **Qua GitHub Pages:** Sửa file `data/questions.json` và tăng `version` trong `data/manifest.json` (ví dụ `1.0.0` → `1.1.0`). Khi mở app trên iPad (hoặc khi có mạng lại / mỗi 10–60 phút), app sẽ tự tải câu hỏi mới mà **không làm mất sao ⭐, XP hay sổ tay câu sai**.
- **Qua Google Sheets (không cần biết code):** Tạo bảng tính theo file mẫu tải trong nút **🗄️ Ngân hàng đề → Nhập / Xuất File → Tải mẫu CSV**. Vào **Tệp → Chia sẻ → Xuất bản lên web → định dạng CSV**, copy link dán vào ô **URL nguồn dữ liệu** trong app. Mỗi khi sửa Sheet, iPad sẽ tự đồng bộ!

## 2. Cách cập nhật THỦ CÔNG (Manual Update)
Bấm nút **🟢 72 câu** trên thanh tiêu đề hoặc **🗄️ Ngân hàng đề & Auto-Update**:
- **Kiểm tra & Cập nhật ngay:** Ép đồng bộ lại tức thì.
- **Nhập file JSON / CSV:** Chọn chế độ *Gộp thêm* hoặc *Thay thế*, app tự kiểm tra lỗi từng câu trước khi nạp.
- **Thêm câu mới bằng Form:** Tạo câu hỏi trực tiếp trên iPad, lưu tức thì và có thể bấm **Xuất `questions.json`** để sao lưu / đưa lên GitHub.
- **Duyệt / tìm kiếm / xóa câu tự thêm** và nút **Khôi phục 72 câu gốc**.

## 3. Chạy thử trên máy tính
```bash
python3 -m http.server 8765 --directory flyers-quest-online
```
Sau đó mở `http://localhost:8765` trên trình duyệt.
