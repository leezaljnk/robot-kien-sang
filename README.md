# Robot Kiến Sáng – Thử tài Phân loại Rác

Trò chơi giáo dục dành cho học sinh lớp 1, giúp các em luyện phân loại rác hữu cơ và rác tái chế cùng Robot Kiến Sáng. Giao diện được xây dựng bằng React, TypeScript và Vite.

## Bài thuyết trình giới thiệu dự án

Kịch bản thuyết trình theo mẫu cuộc thi, gồm phần giới thiệu nhóm và sản phẩm, quá trình thực hiện, demo và thông điệp kết thúc: [Kịch bản thuyết trình](docs/kich-ban-thuyet-trinh.md).

## Tính năng

- Phân loại 15 món rác vào hai thùng: rác hữu cơ và rác tái chế.
- Trong lớp học, mỗi lô có đúng **3 món rác tái chế và 2 món rác hữu cơ**, xuất hiện ở các vị trí riêng biệt và được xáo trộn thứ tự. Mỗi nhóm có chu kỳ chọn riêng: tất cả món trong nhóm xuất hiện trước khi nhóm đó bắt đầu chu kỳ mới; không trùng món trong cùng một lô. Sân trường giữ cách chọn rác ngẫu nhiên hiện có.
- Bấm cửa sổ bên trái để ra sân trường; dọn 10 loại rác sân trường riêng (5 hữu cơ, 5 tái chế) bằng hình SVG dễ thương, rồi bấm **Về lớp học** để quay lại. Điểm, rác đang chơi và chu kỳ riêng của mỗi cảnh được giữ nguyên khi chuyển cảnh.
- Ở sân trường, cứ mỗi 4 giây rác chưa được nhặt sẽ được gió thổi sang một vị trí trống khác; rác đang được cầm hoặc kéo sẽ không bị di chuyển. Rác trong lớp chỉ xuất hiện trên sàn, còn rác sân trường chỉ xuất hiện trên bãi cỏ, tránh bảng đen, tường và bầu trời.
- Trong Khu Vườn nắng ấm, có thể dùng phím mũi tên hoặc bấm vào vị trí muốn đến để Kiến Sáng di chuyển mượt mà; mỗi món rác nhặt được giúp vườn nở thêm những bông hoa cao với nhiều hình dáng. Bầu trời có 12 đám mây với kích thước đa dạng, tự thu nhỏ trên màn hình hẹp và không cản thao tác chơi.
- Ở lớp học và sân trường, lời thoại của Kiến Sáng được phát bằng âm thanh mà không hiện bong bóng chữ.
- Đạt **10 sao** để chiến thắng. Rác xuất hiện ngoài vùng thùng rác với khoảng cách an toàn để dễ chọn/nhặt.
- Chơi bằng cách tự kéo thả rác hoặc chọn rác để Robot Kiến Sáng đi nhặt.
- Màn **Tự tay nhặt rác** dùng camera nhận diện một bàn tay: mở tay tìm rác, nắm để nhặt, giữ tay nắm khi di chuyển và mở tay trên thùng **Hữu cơ / Vô cơ** để thả. Nhập từ 2–160 món ở màn bật camera (mặc định 5), không trùng và luôn có cả hai nhóm. Từng món hiện ở vị trí ngẫu nhiên trong vùng giữa, cách xa hai thùng. Thả sai hoặc ngoài thùng được thử lại tại vị trí ban đầu, không trừ điểm. Mất tay thì món rác trở về chỗ cũ; cần mở tay trước khi nhặt lại. Có gợi ý bằng giọng nói, ẩn preview, tắt tiếng và xác nhận thoát. Khi chuyển tab, camera dừng và có thể bật lại để tiếp tục ván.
- Màn **Nghiêng đầu phân loại rác** dùng ảnh ngẫu nhiên từ `public/images/camera/huu_co` và `public/images/camera/vo_co`, với hai lựa chọn **Hữu cơ / Vô cơ**. Mặc định 20 câu, có thể nhập số nguyên dương tại màn bật camera. Ảnh không lặp cho đến khi dùng hết kho; ván dài sẽ xáo lại kho ảnh. Mỗi câu đếm ngược 10 giây sau khi camera hiệu chỉnh xong; từ 5 giây phát tiếng báo nhẹ mỗi giây, kể cả khi về 0, cho đến khi sang câu khác (nếu bật âm thanh). Hết giờ không tính sai hay tự chuyển câu; tạm dừng hoặc camera ngắt thì đồng hồ và âm báo dừng. Sau khi chọn chỉ hiện đúng/sai ngắn trong 1,2 giây, không giải thích đáp án.
- Mở màn chơi riêng **Thử tài phân loại rác** để nối một món đồ cũ với các ý tưởng tái sử dụng. Mỗi ván có 5 lượt không lặp; mỗi lượt gồm 6 tranh, nút kiểm tra, cơ hội sửa đáp án và tiến độ riêng. Có thể chạm để chọn hoặc kéo trên máy tính; những ý tưởng cần gia công đều nhắc bé nhờ người lớn hỗ trợ.
- Hướng dẫn nằm trên bảng phấn: giữ phím mũi tên / WASD để di chuyển Kiến Sáng, Space / Enter để nhặt hoặc thả rác. Không hiển thị D-pad trên sàn chơi hay mã trang phục dưới nhân vật.
- Khi thiếu ảnh bước đi, Kiến dùng ảnh dự phòng trong nhóm `tim_rac_01`–`tim_rac_12` hoặc ảnh nhân vật chính; không lấy ảnh cầm rác (như `cam_banh_mi_*`) làm ảnh di chuyển tìm rác.
- Tùy chỉnh hình ảnh robot, trang phục, thùng rác và hình ảnh các món rác.
- Thu âm giọng nói cho phản hồi đúng, sai và chiến thắng.
- Lưu các tùy chỉnh trong trình duyệt và nạp ảnh đã lưu trong project khi chạy bản build.
- Khi mở trang, hiển thị màn chào tông xanh công nghệ với banner FPT Schools “Deep Learning with Love” từ `public/background-2.png`, giữ trọn ảnh và tách riêng phần giới thiệu/nút chơi để dễ đọc trên điện thoại. Ảnh được tối ưu thành `src/assets/welcome-background.webp` và nhúng sẵn để dùng được cả trong bản HTML offline; khi thay ảnh gốc cần tạo lại bản WebP (rộng 1600 px, chất lượng 86). Phát âm thanh vui khi tài nguyên sẵn sàng và chỉ bật nút bắt đầu sau khi trò chơi tải xong.
- Chế độ “Nhờ Kiến Sáng” di chuyển theo quãng đường thực tế (trung bình 200 px/giây, ít nhất 0,6 giây mỗi chặng), áp dụng cả khi đi nhặt, mang rác và quay về.
- Xuất trò chơi sang dự án Scratch (`.sb3`) và tải bản HTML độc lập để chơi offline.

## Hiệu năng trên GitHub Pages

- Khi build, ảnh trang phục, rác và thùng trong project được tạo thêm bản WebP (tối đa 512 × 512 px, giữ tỉ lệ và độ trong suốt). Manifest dùng bản nhẹ hơn với tên có hash để tận dụng cache; ảnh gốc vẫn giữ nguyên cho chỉnh sửa và xuất Scratch/offline.
- Bản production đọc thẳng manifest tĩnh, không gọi thử API của máy chủ dev trên GitHub Pages.
- Chỉ nạp trước nhóm hoạt ảnh đang dùng và các dáng nhặt rác, tối đa 3 ảnh đồng thời; không tải toàn bộ trang phục ngay khi mở trang.
- Vị trí từng khung hình chỉ cập nhật nhân vật thay vì render lại toàn bộ màn chơi. Giữ phím di chuyển theo thời gian thực, không phụ thuộc màn hình 30/60/144 Hz; dùng `transform` thay vì thay đổi `left/top` mỗi frame.
- Ảnh và âm thanh mặc định được đóng gói vào manifest tĩnh khi build; tùy chỉnh tải lên trong game chỉ lưu trên trình duyệt hiện tại. Sau khi triển khai lại, dùng F5 để nhận manifest mới.
- Ping Google chỉ đo độ trễ tới Google, không đo tốc độ tải tài nguyên từ GitHub Pages hay tốc độ render của trình duyệt.

Kiểm tra chuyển động: `node --import tsx --test tests/movement.test.ts tests/commandMovement.test.ts tests/mascotPosition.test.ts tests/mascotFrames.test.ts`.

## Vui học tiếng Anh qua camera

Chọn **Vui học tiếng Anh** trên thanh công cụ để mở hai chế độ: **Bàn Tay Bắt Chữ** (15 từ, mở tay rồi nắm để bắt bóng, mở tay trên giỏ để thả) và **Bé Cùng Vận Động** (5 động tác, giữ đúng tư thế 0,9 giây). Bắt sai được thử lại; hết 7 giây TPR sẽ làm mẫu và cho bé tiếp tục hoặc chuyển lượt, không trừ sao. Thoát, đổi chế độ hoặc ẩn tab đều dừng camera; bật lại tiếp tục ở lượt hiện tại.

V1 dùng 28 tranh cục bộ thuộc ba chủ đề trường học, động vật và đồ ăn. Nguồn ảnh Twemoji/CC BY 4.0 được ghi trong [public/english/ATTRIBUTION.md](public/english/ATTRIBUTION.md). Tải lại tranh bằng `node scripts/download_english_illustrations.mjs`. Catalogue gốc được giữ nguyên. Mỗi ván có 15 từ mục tiêu không lặp, với các tranh gây nhiễu cùng chủ đề.

Phát âm chỉ sử dụng giọng tiếng Anh **cục bộ** của thiết bị; nếu thiếu giọng, cần cài voice tiếng Anh trong hệ điều hành. Không dùng dịch vụ TTS online. Sleepy/Surprised được nhận diện bằng tư thế tay/đầu thay thế, không phân tích mắt nhắm hay khẩu hình. Độ chính xác với trẻ và hiệu năng máy tính bảng cần được nghiệm thu bằng webcam thực tế. Kiểm thử luật: `node --import tsx --test tests/englishGames.test.ts`.

## Yêu cầu

- [Bun](https://bun.sh/) hoặc Node.js và npm.
- Trình duyệt web hiện đại.

Các màn camera cần **HTTPS hoặc localhost** và quyền truy cập camera; không xuất hiện trong bản HTML mở bằng `file:`. Hình ảnh camera và điểm mốc nhận diện chỉ được xử lý trên thiết bị, không lưu hoặc tải lên máy chủ. MediaPipe, WASM và model được phục vụ từ dự án; model tay chỉ tải khi bấm bắt đầu. Model Hand Landmarker float16 phiên bản 1 tại `public/models/hand_landmarker.task` lấy từ [kho model MediaPipe chính thức](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task). Kiểm thử luật bàn tay: `node --import tsx --test tests/handPickup.test.ts`.

Không cần API key hoặc dịch vụ backend. Ảnh, giọng thu và các tùy chỉnh tải lên trong game được lưu trong trình duyệt hiện tại. Dùng chức năng xuất/nhập JSON hoặc xuất HTML offline để mang tùy chỉnh sang thiết bị khác. Muốn thay tài nguyên mặc định cho mọi người chơi, thêm file vào `public/` trong project rồi build và deploy lại.

## GitHub Pages

Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) tự cài dependencies, kiểm tra TypeScript, build và publish toàn bộ `dist/` khi push lên `main`. Bật **Settings → Pages → Build and deployment → GitHub Actions** trong repository. Không cần biến môi trường hay backend; trang chơi dùng tài nguyên tĩnh được đóng gói cùng project.

Nếu build thủ công, chạy `npm run build` rồi publish toàn bộ nội dung `dist/` lên GitHub Pages. Các đường dẫn tương đối hỗ trợ triển khai dưới đường dẫn repository, ví dụ `https://TEN_GITHUB.github.io/robot-kien-sang/`. Khi đổi mã nguồn hoặc tài nguyên mặc định trong `public/`, cần build và deploy lại.

## Giọng thu âm cho toàn bộ lời hướng dẫn

Game hỗ trợ **98 ID giọng nói cho cả 4 màn**: lớp học, sân trường, khu vườn và thử tài phân loại. Mọi lệnh gọi `triggerSpeech(text, voiceId)` truyền ID tường minh, kể cả câu động và nghe lại. Xem [toàn bộ ID, tên file và lời thoại cần thu](docs/voice-prompts.md). Không bắt buộc đủ bộ: thiếu file hoặc phát lỗi sẽ đọc văn bản bằng giọng trình duyệt. Hiệu ứng nhặt/thả, đúng/sai và nhạc chiến thắng vẫn được tạo bằng Web Audio, không phải các file này.

### Đặt file hoặc upload

- **Trong project:** copy MP3 vào `public/voice/`, giữ đúng tên chữ thường dưới đây, commit/push để build và deploy lại. Manifest build, dev server và bản HTML offline được tạo lại đều nhận các MP3 này.
- **Thu trực tiếp trong game:** phòng thu có đủ 98 câu. Bản thu được lưu trong trình duyệt; dùng xuất/nhập JSON hoặc HTML offline để mang sang thiết bị khác.
- Xuất Scratch vẫn chỉ dùng ba giọng đúng/sai/chiến thắng như trước; các câu hướng dẫn mở rộng dành cho game web.

### Danh sách bản thu cho cả 4 màn

[Danh sách đầy đủ 98 ID và lời thoại](docs/voice-prompts.md) gồm 21 câu chung/dự phòng cho lớp học và sân trường, 30 câu theo rác lớp học, 20 câu theo rác sân trường, 6 câu khu vườn và 21 câu thử tài phân loại.

Cần thu lại `victory.mp3` theo mốc **20 sao**. Các câu khen khác nhau dùng ID riêng; bản thu cũ không tự đổi nội dung. Xem danh sách để kiểm tra các câu hướng dẫn đã được đồng bộ lại.

Tạo lại danh sách từ mã nguồn:

```bash
node --import tsx scripts/generate_voice_catalog.ts
```

## Cài đặt và chạy ở chế độ phát triển

Trong thư mục dự án, cài các dependencies:

```bash
bun install
```

Khởi động máy chủ phát triển:

```bash
bun run dev
```

Mở URL được Vite hiển thị trong terminal (mặc định là `http://localhost:3000`). Máy chủ được cấu hình lắng nghe trên mọi địa chỉ mạng (`0.0.0.0`).

Nếu dùng npm thay cho Bun:

```bash
npm install
```
hoặc Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution
```bashnpm install --legacy-peer-deps```
hoặc update npm
```bash
npm install -g npm@latest
```
```bash
`npm run`:
  dev
    vite --port=3000 --host=0.0.0.0
  build
    vite build
  preview
    vite preview
  clean
    rm -rf dist server.js
  lint
    tsc --noEmit
```

## Build và xem bản build

Tạo bản build production trong thư mục `dist/`:

```bash
bun run build
```

Hoặc dùng npm:

```bash
npm run build
```

Để chạy thử bản build trên máy:

```bash
bun run preview
```

Sau đó mở URL preview được Vite in ra trong terminal.

## Kiểm tra TypeScript

Script `lint` hiện chạy TypeScript để kiểm tra lỗi kiểu:

```bash
bun run lint
```

Lệnh tương ứng với npm:

```bash
npm run lint
```

## Chơi offline

### Mang tùy chỉnh sang máy hoặc trình duyệt khác

Ảnh thay đổi khi chơi chỉ lưu trong trình duyệt, không tự ghi vào HTML hoặc tải lên server. Trong cửa sổ xuất HTML offline:

1. Chọn **Xuất tùy chỉnh** để tải `Kien_Sang_Tuy_Chinh.json`, chứa ảnh, giọng thu âm và kích thước đang dùng.
2. Chuyển tệp JSON cùng trò chơi sang máy/trình duyệt khác.
3. Mở trò chơi, vào cùng cửa sổ, chọn **Nhập tùy chỉnh**, chọn JSON và xác nhận thay thế bộ tùy chỉnh hiện tại.

Nhập/xuất JSON hoạt động khi mở HTML offline trực tiếp, không cần máy chủ. Tùy chỉnh được áp dụng ngay và lưu trong trình duyệt nhận; hãy giữ tệp JSON làm bản sao lưu vì dữ liệu trình duyệt có thể bị xóa. Điểm số và ván chơi không được xuất.

Trong ứng dụng, dùng chức năng tải HTML offline để xuất một file độc lập có nhúng mã nguồn và dữ liệu tùy chỉnh hiện tại. File mẫu được cung cấp trong [`public/Robot_Kien_Sang_Offline.html`](public/Robot_Kien_Sang_Offline.html); có thể mở file này bằng trình duyệt để chơi mà không cần máy chủ web.

Các lệnh cài đặt, chạy và build ở trên không tạo lại file HTML offline. File offline được xuất riêng từ giao diện ứng dụng.

Để tạo lại bản HTML offline trực tiếp từ các ảnh hiện có trong project:

```bash
node scripts/generate_offline_html.cjs
```

Lệnh này build lại ứng dụng và tạo `Robot_Kien_Sang_Offline.html` trong cả `public/` và `dist/`, có nhúng ảnh thùng rác, robot, trang phục và món rác. Khi xuất từ giao diện, các đường dẫn ảnh/âm thanh cũng được chuyển thành dữ liệu nhúng để không phụ thuộc vào `/images/` khi mở file trực tiếp.

## Ảnh tải lên và build/publish

Khi chạy ứng dụng bằng máy chủ phát triển, ảnh tải lên được lưu vào IndexedDB/localStorage của trình duyệt để dùng lại trên cùng trình duyệt. Các API của máy chủ phát triển cũng ghi ảnh vào thư mục `public/images/` trong project:

- Robot và thùng rác: `public/images/` (ví dụ `kien-sang-main.png`, `thung_rac_xanh.png`, `thung_rac_cam.png`).
- Trang phục robot: `public/images/costumes/`, đặt tên theo ID như `tim_rac_01.png`, `cam_banh_mi_01.png`, `vui_01.png`.
- Ảnh món rác: `public/images/trash/`, đặt tên theo ID vật phẩm như `vo_hop_sua.png`.

Bộ tìm rác cần đủ `tim_rac_01` đến `tim_rac_12` để hiển thị hoạt ảnh riêng đủ 12 bước. Nếu chưa có ảnh tìm rác nào, khi di chuyển game dùng hoạt ảnh SVG mặc định thay vì giữ một ảnh cảm xúc đứng yên. Có thể bổ sung bộ ảnh vào project rồi build lại, hoặc tải bộ ảnh qua giao diện trong game.

Ba ảnh `tim_rac_13.png`, `tim_rac_14.png`, `tim_rac_15.png` dùng riêng cho động tác cúi nhặt, không thuộc chu kỳ đi bộ. Khi nhặt rác bằng phím/nút điều khiển hoặc nhờ Kiến Sáng tự đi nhặt, nhân vật lần lượt hiện ảnh 13 → 14 → 15 trong giai đoạn nhặt rồi chuyển sang bộ cầm rác. Biểu cảm vui dùng `vui_01.png` đến `vui_04.png`, biểu cảm buồn dùng `buon_01.png` đến `buon_04.png`. Xưởng Trang Phục có tab **Cúi nhặt**, tab biểu cảm 8 ảnh và chế độ xem thử cho từng nhóm.

Mỗi ảnh cúi nhặt hiển thị 180 ms; game giữ trọn chuỗi 540 ms trước khi đổi sang ảnh cầm rác. Trong lúc cúi nhặt, thao tác di chuyển, nhặt/thả và đổi chế độ được khóa để không ngắt chuỗi ảnh giữa chừng.

Rác vẫn hiện trên sàn trong phần đầu động tác cúi, sau đó dịch lên về phía tay và thu nhỏ trước khi chuyển sang trang phục cầm rác. Các tư thế cúi được hòa ảnh ngắn và nạp trước để giảm giật. Ở chế độ **Nhờ Kiến Sáng**, sau khi bỏ rác nhân vật đứng nguyên cạnh thùng, không tự quay về giữa lớp; lượt tiếp theo bắt đầu từ vị trí đang đứng.

Khu vườn dùng riêng bộ `public/images/costumes/cam_gio_01.png` đến `cam_gio_12.png` cho nhân vật cầm giỏ, không vẽ thêm giỏ emoji. Có thể tải từng ảnh, tải nhiều ảnh hoặc cả thư mục qua tab **Cầm giỏ** trong Xưởng Trang Phục và xem thử đủ 12 bước. Bộ này không thay bộ tìm rác trong lớp học; khi thiếu một frame sẽ dùng ảnh cầm giỏ khác đã có, khi chưa có cả bộ sẽ dùng nhân vật thông thường.

Ảnh PNG/JPG/WebP/SVG đặt sẵn trong các thư mục trên sẽ được chép sang `dist/`. Khi build, Vite tạo `dist/kien-sang-assets.json` để ứng dụng nhận biết và nạp ảnh trang phục, ảnh rác, robot và thùng rác. Đặt tên ảnh trang phục/rác khớp ID trong ứng dụng để ảnh được gắn đúng vị trí. Giao diện có 215 ô trang phục cho các nhóm đi bộ, cúi nhặt, cầm giỏ, cầm rác và biểu cảm vui/buồn; chỉ cần thêm tệp vào `costumes/` nếu muốn thay một hay nhiều trang phục bằng ảnh riêng.

Để ảnh tải lên qua giao diện được đưa vào bản publish: chạy máy chủ phát triển, tải ảnh và lưu, rồi chạy lại `npm run build`. Publish toàn bộ nội dung `dist/`. Build không thể lấy dữ liệu chỉ có trong IndexedDB/localStorage của một trình duyệt; các ảnh đó cần được tải vào project (hoặc xuất thành HTML offline) trước khi chia sẻ.

Ảnh chỉ lưu trong IndexedDB/localStorage là dữ liệu riêng của trình duyệt đó, không tự được đưa vào `dist/` hoặc chia sẻ với người dùng khác. Có thể dùng chức năng tải HTML offline trong ứng dụng để xuất một file mang theo tùy chỉnh đang dùng trên trình duyệt.

Nếu cần tạo lại ảnh mặc định robot và thùng rác từ SVG có sẵn trong mã nguồn:

```bash
node scripts/generate_bin_images.js
node scripts/restoreMascot.cjs
```

## Cấu trúc dự án

```text
src/
  components/   Các thành phần giao diện và hộp thoại của trò chơi
  data/         Dữ liệu vật phẩm rác và trang phục robot
  utils/        Âm thanh, lưu dữ liệu và xuất dự án Scratch
  App.tsx       Logic và trạng thái chính của trò chơi
public/         Hình ảnh, tài nguyên tĩnh và bản HTML offline
scripts/        Công cụ hỗ trợ xử lý tài nguyên
```
