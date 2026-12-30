# Flyers Quest Online v2.0.0 (PWA cho iPad 10 · iPadOS 26.6)

Ứng dụng web PWA luyện thi **Cambridge A2 Flyers**, **Tiếng Anh Lớp 5 (Global Success · CT mới 2018)** và **Thi thử vào Lớp 6 Trường Chất Lượng Cao (CLC)** — có giải thích cặn kẽ từng đáp án và hỗ trợ **cập nhật ngân hàng câu hỏi tự động & thủ công**.

## Ngân hàng câu hỏi hiện tại: **220 câu hỏi** (`v2.0.0`)
- **6 hòn đảo Cambridge A2 Flyers (140 câu):**
  - Từ vựng (`R&W Part 1`): **26 câu**
  - Hội thoại (`R&W Part 2`): **24 câu**
  - Ngữ pháp (`R&W Parts 4–5`): **30 câu**
  - Nghe hiểu (`Listening 1–4`): **20 câu**
  - Ghép câu (`Writing & Syntax`): **20 câu**
  - Đọc hiểu (`R&W Part 5`): **20 câu**
- **🎯 Phòng Thi Thử Chuẩn Đề (chấm thang điểm 10, đồng hồ bấm giờ, phiếu trả lời, đánh dấu 🚩, chữa đề chi tiết):**
  - **📘 Tiếng Anh Lớp 5 (Global Success · GDPT 2018):** **40 câu** (*Đề 20 câu / 20 phút*, *Nhanh 10 câu*, hoặc *Luyện xem giải thích ngay*).
  - **🎓 Thi vào Lớp 6 Trường CLC** (*Cầu Giấy, Archimedes, NTT, Ngôi Sao, LTV, Ams, TĐN*): **40 câu** (*Đề 20 câu / 25 phút*, *Nhanh 10 câu*, hoặc *Luyện phân hóa*).

## Tự động cập nhật ngân hàng câu hỏi
- Sửa file `data/questions.json` trực tiếp trên GitHub — **GitHub Action** sẽ tự tính hash, tăng phiên bản và cập nhật `data/manifest.json`.
- Lần sau mở app trên **iPad của Sâu** (hoặc khi có Wi-Fi lại / định kỳ mỗi 10–60 phút), app sẽ **tự tải đề mới** và giữ nguyên toàn bộ sao ⭐, XP, huy hiệu, câu tự thêm và sổ tay câu sai!
- Hoặc dán link **Google Sheets xuất bản CSV** vào mục **Ngân hàng đề → Auto-Update & Nguồn**.

## Link trực tuyến
- **App:** https://dinokingverse.github.io/flyers-quest-online/
- **GitHub:** https://github.com/dinokingverse/flyers-quest-online
