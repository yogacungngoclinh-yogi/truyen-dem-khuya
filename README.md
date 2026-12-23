# Truyện Đêm Khuya

App web cho bé nghe truyện trước giờ ngủ: 292 truyện (280 ngắn + 12 truyện dài) tranh đạo đức song ngữ Anh – Việt, có giọng đọc, chữ sáng dần theo lời đọc. Thương hiệu Linora Yoga. Làm ngày 2026-11-07.

## Dùng

- Mở qua web (http/https). Mở thẳng file `index.html` thì không có tiếng và không chạy khi mất mạng.
- Chạy thử trên máy: `python -m http.server 8771 --directory 4-dung/app` → mở http://localhost:8771
- Tủ truyện: 14 chủ đề (Trung thực · Khiêm tốn & Nỗ lực · Lòng tốt · Biết ơn · Cảm xúc & Tự chủ · Tự tin & Phát triển · Bạn bè & Hợp tác · Trách nhiệm & Thói quen · Dũng cảm & An toàn · Tư duy tích cực · Tư duy sáng tạo · Nhân cách & Đạo đức · Kỹ năng sống · Gia đình & Cộng đồng; 10 nhóm sau hiện khi có ảnh) + lọc ♥ Bé thích. "Truyện tối nay" gợi ý ngẫu nhiên 1 truyện chưa nghe.
- Đọc: bấm ▶ → app phóng to từng khung, đọc lời, tô sáng từng chữ, tự sang khung kế. Hết truyện → màn "Chúc bé ngủ ngon", **không tự chuyển truyện**; bấm "Truyện tiếp ›" để nghe truyện khác.
- ‹ › hoặc vuốt ảnh: sang khung. Chạm ảnh / "Xem cả trang": xem cả trang.
- Dưới lời đọc có sẵn nút giọng **Tiếng Việt / Tiếng Anh / Anh → Việt** và nút **Nhạc: bật/tắt** (đổi giọng lúc đang đọc → đọc lại câu đó bằng giọng mới).
- **Truyện của tuần** (đầu tủ truyện): mỗi tuần 1 truyện, nghe lại 3 bậc: ① Tiếng Việt → ② Anh rồi Việt → ③ Tiếng Anh. Hết truyện ở bậc nào thì bậc đó được ✓. "Đổi truyện" để chọn truyện khác.
- **Hỏi cùng bé**: hết truyện (hoặc bấm "Hỏi & từ mới" giữa lúc đọc) hiện 3 câu hỏi song ngữ: ① Bài học là gì? ② nhớ lại truyện ③ đặt mình vào vai / liên hệ đời sống. Mỗi câu có **đáp án song ngữ ẩn**, bé trả lời xong bấm "Xem đáp án" để hiện (câu mở có "Gợi ý trả lời"). Ba mẹ đọc, bé trả lời.
- **5 từ mới** mỗi truyện: chạm để nghe phát âm tiếng Anh, kèm nghĩa tiếng Việt.
- ⚙ Cài đặt (cùng chức năng): giọng Tiếng Việt / Tiếng Anh / Anh rồi Việt · Nhạc ru nhẹ bật/tắt (nhạc tạo bằng code, không có file nhạc).
- Đã nghe ✓, ♥, giọng chọn → lưu trên máy người dùng, không cần tài khoản.
- Màn hình được giữ sáng khi đang đọc. Thêm vào màn hình điện thoại như app.

## Cấu Trúc

- `4-dung/app/` — app (đưa nguyên thư mục này lên host).
  - `du-lieu.js` — tự sinh, không sửa tay.
  - `anh/trang/` trang truyện WebP · `anh/bia/` ảnh bìa nhỏ · `am-thanh/NN/` giọng đọc (`ten`, `k1..k8`, `bh` × `vn`/`en`).
- `4-dung/cong-cu/xay-app.py` — dựng ảnh, khung, giọng, `du-lieu.js` từ dự án truyện tranh.
- `4-dung/cong-cu/do-khung.py` — dò 4 khung (ảnh + chữ EN/VN) trên mỗi trang để phóng to: tìm huy hiệu EN xanh + vòng số cam; 9 trang bố cục lạ ghi tay trong `GHI_DE`. Xem kết quả: `python do-khung.py <thư mục ảnh> <thư mục ra>` (vẽ khung đỏ).
- Nguồn truyện + ảnh: `1-dau-vao/nguon.md`.

## Thêm / Sửa Truyện

1. Sửa lời trong dự án truyện tranh (`2-kich-ban/du-lieu/*.json`) hoặc thêm ảnh mới vào `3-tai-san/hinh/`.
- Câu hỏi + đáp án + từ vựng viết tay trong `4-dung/cong-cu/noi-dung/hoi-tu.json` (80 truyện × 2 câu hỏi kèm đáp án + 5 từ; đáp án ở khoá `d`). Sửa ở đó rồi chạy lại script.
2. Chạy (chỉ làm phần còn thiếu):
   `python 4-dung/cong-cu/xay-app.py --nguon "J:/_Apps/truyen-dem-khuya/du-an/2026-11-07-khac-truyen-tranh-dao-duc-80" "J:/_Apps/truyen-dem-khuya/du-an/2026-11-11-khac-truyen-tranh-ban-than-50" "J:/_Apps/truyen-dem-khuya/du-an/2026-11-12-khac-truyen-tranh-nhan-cach-50" "J:/_Apps/truyen-dem-khuya/du-an/2026-11-12-khac-truyen-tranh-cloud-100"` (`--nguon` nhận nhiều dự án; truyện chưa có ảnh được bỏ qua, có ảnh là tự vào app)
   - Sửa lời 1 câu → xoá file mp3 của câu đó rồi chạy lại. `--lai-giong` thu lại hết.
   - Edge-tts hay chặn giọng HoaiMy khi gọi dồn → `--nn vn --song-song 2`.
3. Tăng `?v=` trong `index.html` và đổi `BAN` trong `sw.js` để máy người dùng lấy bản mới.

Giọng: Việt `vi-VN-HoaiMyNeural` (-12%), Anh `en-US-JennyNeural` (-15%, cùng giọng app Bé Học Tiếng Anh).

## Đăng Lên Mạng

- Link: https://yogacungngoclinh-yogi.github.io/truyen-dem-khuya/
- Repo: https://github.com/yogacungngoclinh-yogi/truyen-dem-khuya (công khai, GitHub Pages từ nhánh `main`).
- Cập nhật: commit + `git push` → khoảng 1 phút sau web có bản mới. Nhớ tăng `?v=` / `BAN` (xem trên).

## Nhật Ký

- 2026-11-07: dựng bản đầu. 80 truyện / 89 trang. Dò khung tự động 63/89 trang, 26 trang dùng khung mẫu. Thu 516 câu giọng Anh. Giọng Việt HoaiMy bị edge-tts chặn tạm khi thu dồn → thu lại chậm (2 câu cùng lúc).
- 2026-11-07: đẩy lên GitHub `yogacungngoclinh-yogi/truyen-dem-khuya`, bật GitHub Pages. Giọng Việt lúc đẩy: 442/516 câu, đang thu tiếp.
- 2026-11-07: đưa nút chọn giọng + bật/tắt nhạc ra ngay màn đọc (trước chỉ nằm trong ⚙, anh không thấy). Bản v3.
- 2026-11-07: thu đủ 516/516 câu giọng Việt (có giới hạn 60 giây mỗi câu để không treo). Đã đẩy lên web.
- 2026-11-07: thêm Hỏi cùng bé (3 câu song ngữ/truyện), Truyện của tuần 3 bậc, 5 từ mới + phát âm (328 từ). Dựa trên nghiên cứu ở `1-dau-vao/nghien-cuu-phat-trien-app.md`. Bản v4.
- 2026-11-07: phóng khung lớn nhất: cửa sổ rộng hết màn hình, cao vừa 1 khung, khung lấp đầy chiều ngang (trước: cửa sổ 3:4 nhỏ hơn màn hình, còn thấy khung bên cạnh). Dò lại toàn bộ 89 trang: 89/89 có khung chính xác (trước 63/89, nhiều trang cắt mất chữ dưới khung). Bản v6.
- 2026-11-07: thêm đáp án song ngữ ẩn cho cả 3 câu hỏi mỗi truyện (bấm hiện). Bản v7.
- 2026-11-11: chuẩn bị bổ sung 50 truyện (số 81–130, 5 nhóm mới): `--nguon` nhận nhiều dự án, thêm 5 nhóm, soạn sẵn câu hỏi + đáp án + 5 từ cho 50 truyện (`noi-dung/hoi-tu.json`). Chờ ảnh ChatGPT từ dự án `2026-11-11-khac-truyen-tranh-ban-than-50`. Bản v8.
- 2026-11-12: chuẩn bị đợt 3: 50 truyện số 131–180 (5 nhóm tư duy/nhân cách/kỹ năng sống/gia đình), câu hỏi + đáp án + từ vựng soạn sẵn; chờ ảnh ChatGPT từ dự án `2026-11-12-khac-truyen-tranh-nhan-cach-50`.
- 2026-11-13: thêm 200 truyện: 81–130 (ban-than-50), 131–180 (nhan-cach-50), 181–280 (cloud-100: 100 truyện anh tạo sẵn, chép lời từ ảnh, số gốc 131–230 đổi +50). Ảnh mới tỉ lệ 2:3 (app đọc `tl` từng trang). Đủ giọng Anh + Việt (3560 câu). Bản v10. Edge-tts chặn giọng Việt → thu cách nhau 3 giây/câu, chạy lặp tới khi hết thiếu.
- 2026-11-28: thêm mục **Truyện dài** (kiểu `1-anh`: 12 cảnh, mỗi cảnh 1 ảnh 2:3 không chữ, chữ do app hiện). 3 truyện mẫu 301–303 trong du-an/2026-11-28-khac-truyen-dai-3-thu (thêm làm nguồn thứ 5 của xay-app.py). v11.
- 2026-11-28: Truyện dài: lời đè lên ảnh (font Baloo 2, VN trắng, EN vàng), v13.
- 2026-11-29: thêm 5 truyện dài 304–308 (du-an/2026-11-29-khac-truyen-dai-5-thu, nguồn thứ 6 của xay-app.py), cắt dấu góc ảnh, v14.
- 2026-11-30: thêm 4 truyện dài 309, 310, 312, 313 (nguồn thứ 7, du-an/2026-11-30-khac-truyen-dai-100-thu), cắt dấu góc ảnh Gemini, v15.
- 2026-12-23: đưa lên https://www.linorayoga.com/apps/moral-story/ (qua J:/_Apps/linora-apps: commit → `python dung.py` → `npx wrangler@4 deploy`; git push không tự cập nhật bản này). sw.js chỉ xoá cache của chính app; tiếng trả 206 cho iPhone, v17.
