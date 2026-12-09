# CHÍNH SÁCH QUYỀN RIÊNG TƯ / PRIVACY POLICY
**Screen Translator**

*Cập nhật lần cuối / Last updated: 09/12/2026*

---

## TIẾNG VIỆT (VIETNAMESE)

Chính sách quyền riêng tư này mô tả cách ứng dụng **Screen Translator** ("chúng tôi", "ứng dụng") xử lý thông tin và dữ liệu khi bạn sử dụng ứng dụng trên hệ điều hành Windows (bao gồm phiên bản miễn phí và gói nâng cấp **Screen Translator PRO** qua Microsoft Store Add-on).

Chúng tôi cam kết tôn trọng và bảo vệ tuyệt đối quyền riêng tư của bạn. Ứng dụng được thiết kế theo nguyên tắc tối giản dữ liệu (data minimization), ưu tiên xử lý cục bộ trên thiết bị của bạn bất cứ khi nào có thể.

### 1. Thu thập và sử dụng dữ liệu

- **Không thu thập thông tin nhận dạng cá nhân (PII):** Ứng dụng không yêu cầu đăng ký tài khoản riêng, không thu thập tên, email, số điện thoại, địa chỉ, vị trí GPS hay bất kỳ thông tin nhận dạng cá nhân nào.
- **Thống kê sử dụng ẩn danh:** Ứng dụng sử dụng [PostHog](https://posthog.com) (ở chế độ ẩn danh, `$process_person_profile: false`, không dùng cookie và không tạo hồ sơ người dùng) để ghi nhận đúng 3 sự kiện:
  1. `app_started`: ứng dụng khởi động.
  2. `translation_done`: một lượt dịch thành công (chế độ `text` / `ocr` / `popup`, tên công cụ dịch, cặp ngôn ngữ nguồn → đích).
  3. `store_install`: kết quả cài đặt phiên bản Microsoft Store.
  Mỗi bản cài đặt được gắn một mã ngẫu nhiên (`distinct_id`) tạo lúc chạy lần đầu trên máy (không liên quan đến tài khoản Microsoft hay mã phần cứng) cùng kênh cài đặt (`store`/`github`), hệ điều hành, kiến trúc CPU và phiên bản ứng dụng. **Ứng dụng không bao giờ gửi nội dung văn bản gốc/bản dịch, ảnh chụp màn hình, khóa API, từ điển Glossary, phím bấm hay đường dẫn tệp.** Không theo dõi lịch sử duyệt web và không chứa quảng cáo.
- **Không lưu trữ lịch sử dịch thuật trên máy chủ:** Văn bản bạn chọn để dịch chỉ được xử lý tạm thời trong bộ nhớ RAM và bộ nhớ đệm ngắn hạn trong phiên làm việc, không bao giờ gửi về hay lưu trữ trên máy chủ của chúng tôi.

### 2. Xử lý Nhận dạng chữ viết (OCR) & Mô hình AI cục bộ (Offline)

- **OCR tiêu chuẩn:** Thực hiện **100% cục bộ (offline / on-device)** thông qua Windows Media OCR tích hợp sẵn của hệ điều hành Windows.
- **Gói mô hình OCR & Xóa nền nâng cao (PRO — tùy chọn tải thêm):** Khi bạn chủ động tải các gói mô hình offline trong Cài đặt (`PP-OCRv5_mobile`, `comic-text-detector`, `manga-ocr-2025`, `MI-GAN Inpainting`), ứng dụng sẽ tải tệp mô hình ONNX trực tiếp từ GitHub Releases (`github.com/dev-truonglx/app-translate-releases`) hoặc Hugging Face (`huggingface.co`) về thư mục cục bộ trên máy bạn. Toàn bộ quá trình nhận dạng chữ và xóa nền bóng thoại sau đó chạy **100% cục bộ trên máy bằng ONNX Runtime**.
- **Ảnh chụp màn hình không bao giờ rời khỏi thiết bị:** Vùng màn hình bạn chọn để OCR hoặc theo dõi (Watch Mode) chỉ tồn tại tạm thời trong bộ nhớ RAM để nhận dạng chữ và bị giải phóng ngay sau khi xử lý xong — **không bao giờ được tải lên máy chủ của chúng tôi hay bên thứ ba**.

### 3. Dịch vụ dịch thuật & Nhà cung cấp AI (BYOK)

- **Công cụ dịch mặc định:** Khi bạn kích hoạt dịch thuật, đoạn văn bản cần dịch sẽ được gửi trực tiếp từ máy của bạn đến nhà cung cấp dịch vụ dịch thuật tương ứng (Google Translate, Microsoft Edge Translator hoặc DeepL) qua kết nối mã hóa HTTPS/TLS để nhận bản dịch.
- **Nhà cung cấp AI do người dùng tự cấu hình (BYOK — PRO):** Nếu bạn chủ động nhập khóa API của Google Gemini hoặc các dịch vụ tương thích OpenAI (OpenAI, DeepSeek, Groq, OpenRouter, hoặc mô hình cục bộ như Ollama / LM Studio / SakuraLLM), khóa API và danh sách thuật ngữ (Glossary Profiles) chỉ được lưu cục bộ trong thư mục cấu hình trên máy tính của bạn. Văn bản dịch và thuật ngữ liên quan được gửi **trực tiếp** từ máy bạn tới endpoint mà bạn đã cấu hình (bắt buộc HTTPS đối với máy chủ từ xa; chỉ cho phép HTTP cho `localhost`/`127.0.0.1`). Chúng tôi không có máy chủ trung gian và không bao giờ truy cập khóa API của bạn.
- Chúng tôi khuyến nghị bạn tham khảo chính sách quyền riêng tư của từng nhà cung cấp dịch vụ dịch thuật/AI mà bạn lựa chọn sử dụng.

### 4. Giao dịch mua trong ứng dụng (Microsoft Store Add-on — PRO)

- Mọi giao dịch mua gói nâng cấp **Screen Translator PRO** (Durable Add-on) được xử lý hoàn toàn bởi **Microsoft Store** thông qua API chính thức `Windows.Services.Store.StoreContext`.
- Chúng tôi **không thu thập, không nhìn thấy và không lưu trữ** bất kỳ thông tin thanh toán, thẻ tín dụng hay thông tin tài khoản Microsoft nào của bạn.
- Để hỗ trợ sử dụng khi mất mạng, ứng dụng lưu cục bộ trạng thái xác thực giấy phép PRO (hiệu lực tạm tối đa 7 ngày) và bộ đếm lượt dùng thử PRO miễn phí (30 lượt) trong tệp cài đặt cục bộ, được mã hóa bảo vệ theo tài khoản Windows của bạn bằng **Windows DPAPI (`CryptProtectData`)**.

### 5. Quyền hạn ứng dụng trên hệ thống (Permissions)

Screen Translator yêu cầu các quyền hệ thống sau để cung cấp đầy đủ chức năng:
- **Quyền chạy đầy đủ trên desktop (`runFullTrust`):** Bắt buộc cho ứng dụng desktop Win32/Tauri để đăng ký phím tắt toàn hệ thống, chụp vùng màn hình theo yêu cầu, đọc phụ đề từ Windows 11 Live Captions và chạy mô hình OCR cục bộ.
- **Phím tắt toàn cầu (Global Shortcuts):** Cho phép kích hoạt dịch nhanh từ bất kỳ cửa sổ nào (`Alt + Shift + A`, `Alt + Shift + S`, `Alt + Shift + V`, `Alt + Shift + M`, `Alt + Shift + C`). Ứng dụng không ghi lại phím gõ (không phải keylogger).
- **Chụp vùng màn hình (Screen Region Capture):** Chỉ hoạt động khi bạn chủ động bấm phím tắt OCR hoặc đang bật chế độ Theo dõi vùng (Watch Mode) cho phụ đề video / manga / khung chat. Ứng dụng không bao giờ quay màn hình ngầm khi chưa được bạn kích hoạt.
- **Đọc phụ đề Windows 11 Live Captions (UI Automation — Tùy chọn PRO):** Khi bạn chủ động bật cầu nối Live Captions, ứng dụng chỉ đọc văn bản phụ đề hiển thị trên cửa sổ `LiveCaptions.exe` tích hợp sẵn của Windows 11 thông qua Microsoft UI Automation. **Ứng dụng không truy cập micro và không ghi âm hệ thống.**
- **Khởi động cùng Windows (`windows.startupTask` — Tùy chọn):** Cho phép ứng dụng tự chạy gọn dưới khay hệ thống khi mở máy (mặc định tắt; có thể bật/tắt bất kỳ lúc nào trong Cài đặt hoặc Windows Task Manager).
- **Kết nối mạng (Internet):** Dùng để gọi dịch vụ dịch thuật, tải gói mô hình OCR offline khi bạn yêu cầu, xác thực giấy phép Microsoft Store Add-on và gửi thống kê ẩn danh (PostHog).

### 6. Quyền riêng tư của trẻ em

Ứng dụng phù hợp với mọi lứa tuổi, không chứa nội dung nhạy cảm và không cố ý thu thập bất kỳ dữ liệu cá nhân nào từ trẻ em.

### 7. Thay đổi chính sách

Chúng tôi có thể cập nhật chính sách quyền riêng tư này khi bổ sung tính năng mới. Mọi thay đổi sẽ được công bố trực tiếp tại trang này kèm ngày cập nhật mới nhất.

### 8. Liên hệ

Nếu bạn có bất kỳ câu hỏi hoặc yêu cầu hỗ trợ nào liên quan đến quyền riêng tư của Screen Translator, vui lòng liên hệ:
- **Email:** `truonglx.dev@gmail.com`
- **GitHub Repository:** `https://github.com/dev-truonglx/app-translate`

---

## ENGLISH VERSION

This Privacy Policy describes how the **Screen Translator** application ("we", "the app") handles information and data when you use it on Windows (including the free edition and the optional **Screen Translator PRO** Microsoft Store Add-on).

We are committed to respecting and protecting your privacy. The application is designed with data minimization in mind, processing data locally on your device whenever possible.

### 1. Information Collection and Use

- **No Personal Identifiable Information (PII):** The app does not require account registration and does not collect your name, email address, phone number, physical address, GPS location, or any other personal information.
- **Anonymous Usage Statistics:** The app uses [PostHog](https://posthog.com) (in anonymous mode with `$process_person_profile: false`, no cookies, and no user profiles) to record exactly three events:
  1. `app_started`: the app launched.
  2. `translation_done`: a successful translation (`text` / `ocr` / `popup` mode, translation engine name, and language pair).
  3. `store_install`: the outcome of installing the Microsoft Store build.
  Each installation is assigned a random per-install `distinct_id` generated locally on first run (unrelated to any Microsoft account or hardware identifier), along with install channel (`store`/`github`), OS, CPU architecture, and app version. **No source text, translated text, screenshots, API keys, glossary entries, keystrokes, or file paths are ever sent.** There is no advertising and no browsing-history tracking.
- **No Cloud Translation History:** Text selected for translation is processed only in temporary memory (RAM) and short-lived in-session cache; it is never logged or stored on any server operated by us.

### 2. Optical Character Recognition (OCR) & Local Offline AI Models

- **Standard OCR:** Performed **100% locally and offline on your device** using the native Windows Media OCR API built into Windows.
- **Optional Offline OCR & Inpainting Model Packs (PRO):** When you explicitly choose to download offline model packs in Settings (`PP-OCRv5_mobile`, `comic-text-detector`, `manga-ocr-2025`, `MI-GAN Inpainting`), the app downloads ONNX model files directly from GitHub Releases (`github.com/dev-truonglx/app-translate-releases`) or Hugging Face (`huggingface.co`) to local storage on your PC. All inference runs **100% locally on-device via ONNX Runtime**.
- **Screenshots Never Leave Your Device:** Captured screen regions (for one-shot OCR or active Watch Mode) are kept only in RAM during recognition and discarded immediately afterward — **never uploaded to us or any third party**.

### 3. Translation Services & Bring-Your-Own-Key (BYOK) AI Providers

- **Built-in Translation Providers:** When you request a translation, only the text to be translated is transmitted directly from your device to the selected translation provider (Google Translate, Microsoft Edge Translator, or DeepL) over encrypted HTTPS/TLS connections.
- **User-Configured AI Providers (BYOK — PRO):** If you enter your own API key for Google Gemini or an OpenAI-compatible provider (OpenAI, DeepSeek, Groq, OpenRouter, or local LLMs such as Ollama / LM Studio / SakuraLLM), your API keys and Glossary profiles are stored locally on your device only. Requests go **directly** from your device to your chosen endpoint (HTTPS is strictly enforced for remote hosts; plain HTTP is permitted only for `localhost`/`127.0.0.1`). We never proxy or access your API keys.
- Please review the privacy policy of whichever third-party translation or AI provider you choose to use.

### 4. In-App Purchases (Microsoft Store PRO Add-on)

- All purchases of the **Screen Translator PRO** Durable Add-on are processed exclusively by the **Microsoft Store** via the official `Windows.Services.Store.StoreContext` API.
- We **never collect, view, or store** your payment details, credit card information, or Microsoft account credentials.
- To support offline use, the app stores a local license verification cache (7-day offline grace period) and a local free PRO trial counter (30 turns) inside its local settings file, sealed to your Windows user account using **Windows DPAPI (`CryptProtectData`)**.

### 5. System Permissions

Screen Translator uses the following desktop capabilities strictly for its core features:
- **Full-Trust Desktop Capability (`runFullTrust`):** Required for a native Win32/Tauri desktop utility to register global keyboard shortcuts, capture user-selected screen regions, read Windows 11 Live Captions via UI Automation, and execute local ONNX OCR models.
- **Global Keyboard Shortcuts:** Enables instant translation from any active window (`Alt + Shift + A`, `Alt + Shift + S`, `Alt + Shift + V`, `Alt + Shift + M`, `Alt + Shift + C`). The app never logs general keystrokes.
- **Screen Region Capture:** Active only when you invoke an OCR shortcut or explicitly keep Watch Mode running for subtitles, manga, or chat regions. The app never records your screen in the background without your explicit action.
- **Windows 11 Live Captions Bridge (UI Automation — Optional PRO):** When explicitly enabled by you, reads caption text solely from Windows 11's built-in `LiveCaptions.exe` window via Microsoft UI Automation. **The app does not access your microphone and does not record system audio.**
- **Launch at Startup (`windows.startupTask` — Optional):** Allows starting minimized in the System Tray on Windows login (disabled by default; controllable anytime in Settings or Windows Task Manager).
- **Network / Internet Access:** Used for translation API requests, user-initiated offline model pack downloads, Microsoft Store Add-on license verification, and anonymous usage counts (PostHog).

### 6. Children's Privacy

The application is suitable for all ages, contains no adult or harmful content, and does not knowingly collect personal information from children.

### 7. Policy Changes

We may update this Privacy Policy as features evolve. Updates will be published directly on this page with a revised "Last updated" date.

### 8. Contact Us

If you have questions regarding this Privacy Policy, please contact us at:
- **Email:** `truonglx.dev@gmail.com`
- **GitHub:** `https://github.com/dev-truonglx/app-translate`
