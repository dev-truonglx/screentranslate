export const TRANSLATIONS = {
  en: {
    metaTitle: "Screen Translator — Instant Screen, OCR, Video & Manga Translation",
    metaDescription:
      "Fast, lightweight, ad-free desktop translator for Windows 10 & 11. Translate selected text, local OCR regions, live video subtitles, manga bubbles, and game chat instantly.",

    navFeatures: "Features",
    navProDemos: "PRO Demos",
    navPricing: "Free vs PRO",
    navFaq: "FAQ",
    navDownload: "Download Free",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",

    heroBadge: "Windows 10 & 11 · v3.3.1 · Zero Ads",
    heroTitle: "Translate anything on your screen — without switching windows.",
    heroSubtitle:
      "Highlight text, capture any OCR region, watch foreign videos with live dual subtitles, read manga in-place, or follow game chat in real time. Native, private, and built for speed.",
    heroCtaWin: "Get on Microsoft Store",
    heroCtaPro: "Try PRO (30 Free Turns)",
    heroTrust1: "100% On-Device OCR",
    heroTrust2: "No Account Required",
    heroTrust3: "One-Time PRO Unlock",

    hkText: "Text Popup",
    hkOcr: "Screen OCR",
    hkVideo: "Live Video",
    hkManga: "Manga In-Place",
    hkChat: "Rolling Chat",

    heroTabPopup: "Instant Popup",
    heroTabSlack: "Slack & Chat",
    heroTabOcr: "Screen OCR",
    heroCaptionPopup: "Highlight text anywhere and press Alt + Shift + A for a crisp popup beside your cursor.",
    heroCaptionSlack: "Translate foreign team messages in Slack, Discord, or Teams without losing flow.",
    heroCaptionOcr: "Drag-select non-copyable text in scanned PDFs, images, or games with 100% local OS OCR.",
    clickToZoom: "Click image to inspect full size",

    proSectionEyebrow: "Screen Translator PRO",
    proSectionTitle: "Real-time translation built for video, manga, games & AI workflows",
    proSectionSubtitle:
      "Every installation includes 30 free PRO trial turns so you can test every PRO mode on your own content before unlocking permanently.",

    tabVideoLabel: "Live Video Subtitles",
    tabMangaLabel: "Manga In-Place",
    tabChatLabel: "Rolling Chat Log",
    tabAiLabel: "BYOK AI & Glossary",

    demoVideoBadge: "PRO · Alt + Shift + V",
    demoVideoTitle: "Cinematic Live Subtitle Bar for Any Video",
    demoVideoDesc:
      "Lock onto any hardsub or caption region and translate in real time. Features a 2-tier Smart Anchor bar, Dual-Sub toggle, Click-through mode so you never block playback controls, and optional offline PP-OCRv5 for stylized fonts.",
    demoVideoP1: "Smart Anchor automatically positions subtitles above or below original captions",
    demoVideoP2: "Dual-Sub bilingual mode + Click-through overlay for distraction-free viewing",
    demoVideoP3: "Optional offline PP-OCRv5 pack (~21 MB) handles outlines, shadows & game UI",
    demoVideoP4: "Windows 11 Live Captions Bridge translates DRM streams via UI Automation — no mic needed",

    demoMangaBadge: "PRO · Alt + Shift + M",
    demoMangaTitle: "Translate Manga & Webtoons Right Over the Page",
    demoMangaDesc:
      "Read Japanese manga and vertical webtoons naturally. Offline Manga OCR ONNX reads vertical tategaki text and strips furigana, while local MI-GAN AI Inpainting cleanly blends speech-bubble backgrounds before rendering translated text in place.",
    demoMangaP1: "Dedicated vertical Japanese (tategaki) Manga OCR ONNX running 100% locally",
    demoMangaP2: "Local MI-GAN AI Inpainting erases original lettering cleanly without cloud uploads",
    demoMangaP3: "Scroll-through Watch Mode updates bubbles automatically as you scroll webtoons",
    demoMangaP4: "Works alongside your custom Glossary so character names stay consistent",

    demoChatBadge: "PRO · Alt + Shift + C",
    demoChatTitle: "Rolling Chat Log for Games, Livestreams & Meetings",
    demoChatDesc:
      "Point at any fast-moving chat box in MMOs, Japanese servers, livestreams, or calls. Screen Translator tracks the region and automatically translates only newly arriving lines into a clean, pinnable log.",
    demoChatP1: "Delta detection translates only new messages — fast and API-friendly",
    demoChatP2: "Toggle original text, pin the window, or copy any translated line in one click",
    demoChatP3: "Supports dozens of languages including full Right-to-Left (RTL) layout",

    demoAiBadge: "PRO · BYOK + Glossary",
    demoAiTitle: "Bring-Your-Own-Key AI & Custom Glossary Profiles",
    demoAiDesc:
      "Connect your own API key from Google Gemini, OpenAI, DeepSeek, Groq, OpenRouter, or run 100% private local LLMs via Ollama, LM Studio, or SakuraLLM. Define per-series Glossary profiles to enforce character names and domain terms.",
    demoAiP1: "Zero markup — pay your AI provider directly or run free local models",
    demoAiP2: "Create unlimited Glossary profiles for RPGs, manga series, or technical docs",
    demoAiP3: "Guided Onboarding Wizard downloads only the offline OCR packs you actually need",

    workflowVideoTitle: "Multi-language & Right-to-Left (RTL) live subtitles",
    workflowVideoSub: "Watch real-time English-to-Arabic subtitle translation with native RTL alignment and Smart Anchor positioning.",

    freeEyebrow: "Free Core — Forever, Zero Ads",
    freeTitle: "Everything you need for everyday translation is completely free",
    freeSubtitle:
      "No paywalls on core translation, no account signup, no background bloat. Lives quietly in your system tray until you press a hotkey.",

    feat1Title: "Instant Text Translation",
    feat1Desc:
      "Select text in any browser, editor, PDF, or chat app and press Alt + Shift + A (or click the floating icon). Powered by Google Translate, Microsoft Edge, and DeepL with automatic fallback.",
    feat2Title: "100% Local Screen OCR",
    feat2Desc:
      "Press Alt + Shift + S and drag over any image, scanned PDF, or locked UI. Uses native Windows Media OCR on-device — fast, offline, and zero extra install size.",
    feat3Title: "Works in Excel, Slack & Every App",
    feat3Desc:
      "Translate spreadsheet cells, Slack threads, terminal errors, or design mockups without copying into a browser tab. Includes one-click Copy and OCR & Copy.",
    feat4Title: "Private, Lightweight & RTL Ready",
    feat4Desc:
      "Native Rust + Tauri architecture uses minimal RAM. Screenshots never leave your PC, zero ads, no sign-in, and full support for Arabic, Hebrew, Japanese, Korean, Chinese, and Vietnamese.",

    drmEyebrow: "Built for Real-World Content",
    drmTitle: "Windows 11 Live Captions Bridge — Even for DRM Streams",
    drmDesc:
      "Watching an unsubtitled lecture, live stream, or DRM-protected video? Enable the Windows 11 Live Captions Bridge (Win + Ctrl + L) to read live audio transcripts via Windows UI Automation and translate them in real time — without screen capture or microphone permissions.",
    drmTag1: "Works with DRM video",
    drmTag2: "No microphone access",
    drmTag3: "Zero screen capture needed",

    pricingEyebrow: "Simple, Honest Pricing",
    pricingTitle: "Start Free. Upgrade Once to PRO — Keep It Forever.",
    pricingSubtitle:
      "No monthly subscriptions. Try every PRO feature with 30 included free trial turns before you decide.",

    planFreeName: "Free",
    planFreeBadge: "Forever Free",
    planFreePrice: "$0",
    planFreeNote: "No ads · No account required",
    planFreeCta: "Download Free",
    planFreeItems: [
      "Instant text translation (Alt + Shift + A) & floating icon",
      "Google Translate, Microsoft Edge & DeepL engines",
      "100% on-device Screen Region OCR (Alt + Shift + S)",
      "Quick OCR & Copy for images and scanned PDFs",
      "Full multi-language & Right-to-Left (RTL) support",
      "30 free PRO trial turns included to test every PRO mode"
    ],

    planProName: "Screen Translator PRO",
    planProBadge: "One-Time Purchase · Lifetime",
    planProPrice: "One-Time",
    planProPriceSub: "via Microsoft Store Add-on",
    planProNote: "Pay once · No recurring subscription · Restore anytime",
    planProCta: "Install & Unlock PRO",
    planProSecondary: "Try 30 free turns inside the app first",
    planProItems: [
      "Everything in Free, unlocked forever",
      "Live Video Subtitle Mode (Alt + Shift + V) + Dual-Sub & Click-through",
      "Offline PP-OCRv5 pack for hardsubs & stylized game fonts",
      "Manga In-Place Mode (Alt + Shift + M) with Manga OCR ONNX & MI-GAN Inpainting",
      "Windows 11 Live Captions Bridge (Audio STT, DRM-friendly)",
      "Rolling Chat Log (Alt + Shift + C) for games & livestreams",
      "BYOK AI (Gemini, OpenAI, DeepSeek, Groq, Ollama) & unlimited Glossary profiles"
    ],

    compColFeature: "Capability",
    compColFree: "Free",
    compColPro: "PRO (One-Time)",
    compRows: [
      ["Instant text popup (Alt + Shift + A) & floating icon", "Included", "Included"],
      ["On-device OS Screen OCR & OCR Copy (Alt + Shift + S)", "Included", "Included"],
      ["Google, Microsoft Edge, DeepL + RTL languages", "Included", "Included"],
      ["Live Video Subtitle Bar + Dual-Sub + PP-OCRv5", "30 trial turns", "Unlimited"],
      ["Manga In-Place + Offline Manga OCR + MI-GAN Inpainting", "30 trial turns", "Unlimited"],
      ["Windows 11 Live Captions Bridge (DRM-friendly)", "30 trial turns", "Unlimited"],
      ["Rolling Chat Log (Alt + Shift + C)", "30 trial turns", "Unlimited"],
      ["BYOK AI (Gemini, OpenAI, DeepSeek, Ollama) & Glossaries", "30 trial turns", "Unlimited"]
    ],

    galleryEyebrow: "Real App Screenshots",
    galleryTitle: "See Screen Translator in action across real desktop workflows",
    galleryExpandHint: "Click any screenshot to view full resolution",
    galleryItems: [
      {
        src: "./media/03-translation-popup.png",
        w: 1920,
        h: 1080,
        title: "Instant Text Translation Popup",
        caption: "Clean popup right beside your cursor with source comparison and one-click copy."
      },
      {
        src: "./media/05-slack-translate-message.png",
        w: 1920,
        h: 1080,
        title: "Translate Slack & Team Chat",
        caption: "Understand Japanese, Korean, or European team threads without switching tabs."
      },
      {
        src: "./media/06-excel-translate-cell.png",
        w: 1920,
        h: 1080,
        title: "Spreadsheet & Document Workflow",
        caption: "Works smoothly inside Excel, Word, PDF viewers, and native desktop tools."
      },
      {
        src: "./media/08-pro-manga-inplace-ja-vi.png",
        w: 1200,
        h: 800,
        title: "PRO: Manga In-Place Overlay",
        caption: "Offline Manga OCR + MI-GAN Inpainting replaces speech bubbles directly on the page."
      },
      {
        src: "./media/09-pro-video-watch-ja-vi.png",
        w: 1200,
        h: 800,
        title: "PRO: Live Video Subtitle Bar",
        caption: "2-tier Smart Anchor bilingual subtitle bar with Click-through and Live Watch Mode."
      },
      {
        src: "./media/07-pro-onboarding-packs.png",
        w: 812,
        h: 632,
        title: "Modular Offline OCR Packs",
        caption: "Download only the offline ONNX packs you need — keep the base app ultra-light."
      }
    ],

    faqEyebrow: "Questions & Answers",
    faqTitle: "Frequently Asked Questions",
    faqExpandAll: "Expand all",
    faqCollapseAll: "Collapse all",
    faqItems: [
      {
        q: "Is Screen Translator PRO a subscription or a one-time purchase?",
        a: "PRO is a single one-time purchase (Durable Add-on via Microsoft Store). You pay once and unlock all PRO features permanently — no monthly or yearly subscription fees."
      },
      {
        q: "How do the 30 free PRO trial turns work?",
        a: "Every fresh installation automatically includes 30 free PRO turns. You can test Live Video Subtitles, Manga In-Place OCR, Rolling Chat Log, Live Captions Bridge, and BYOK AI on your own apps before deciding to upgrade."
      },
      {
        q: "Do my screenshots or screen regions get uploaded to a server?",
        a: "No. Standard OS OCR (Windows Media OCR) and optional PRO ONNX packs (PP-OCRv5, Manga OCR, MI-GAN Inpainting) run 100% locally on your computer. Only the extracted text is sent over HTTPS to the translation or AI provider you choose — or stays completely local if you use Ollama/LM Studio."
      },
      {
        q: "Which platforms and OS versions are supported?",
        a: "Screen Translator is officially available on Windows 10 (1809+) and Windows 11 (x64) via the Microsoft Store. macOS support with PRO features is coming soon."
      },
      {
        q: "Which AI models work with BYOK (Bring Your Own Key)?",
        a: "You can plug in your own API key for Google Gemini, OpenAI, DeepSeek, Groq, OpenRouter, or any OpenAI-compatible endpoint — including 100% offline local LLMs like Ollama, LM Studio, and SakuraLLM."
      },
      {
        q: "Can I restore my PRO license on another Windows PC?",
        a: "Yes. Your PRO Add-on is tied to your Microsoft Store account. On any Windows PC signed into the same account, open Settings → PRO Upgrade and click Restore Purchase."
      }
    ],

    ctaTitle: "Ready to break language barriers on your desktop?",
    ctaSubtitle:
      "Install Screen Translator free today. Enjoy instant text & local OCR forever, plus 30 free PRO turns to experience live video, manga, and AI translation.",
    ctaWin: "Download on Microsoft Store",

    footerTagline: "Fast, private, ad-free screen translation for Windows 10 & 11.",
    footerPrivacy: "Privacy Policy",
    footerGithub: "GitHub Repository",
    footerSupport: "Support",
    footerCopyright: "© 2026 Screen Translator. Built with Tauri & Rust.",
    lightboxClose: "Close preview"
  },

  vi: {
    metaTitle: "Screen Translator — Dịch Văn Bản, OCR, Phụ Đề Video & Manga Tức Thì",
    metaDescription:
      "Ứng dụng dịch màn hình gọn nhẹ, không quảng cáo cho Windows 10 & 11. Dịch văn bản bôi đen, ảnh OCR cục bộ, phụ đề video trực tiếp, truyện tranh manga và khung chat game.",

    navFeatures: "Tính năng",
    navProDemos: "Demo PRO",
    navPricing: "Miễn phí & PRO",
    navFaq: "Hỏi đáp",
    navDownload: "Tải miễn phí",
    switchToDark: "Chuyển sang giao diện tối",
    switchToLight: "Chuyển sang giao diện sáng",

    heroBadge: "Windows 10 & 11 · v3.3.1 · Không quảng cáo",
    heroTitle: "Dịch mọi thứ trên màn hình — không cần chuyển cửa sổ.",
    heroSubtitle:
      "Bôi đen văn bản, quét ảnh OCR cục bộ, xem video nước ngoài với phụ đề song ngữ thời gian thực, đọc manga dịch đè tại chỗ hoặc theo dõi khung chat game. Gọn nhẹ, bảo mật và tức thì.",
    heroCtaWin: "Tải trên Microsoft Store",
    heroCtaPro: "Dùng thử PRO (30 lượt miễn phí)",
    heroTrust1: "OCR 100% cục bộ trên máy",
    heroTrust2: "Không cần đăng nhập",
    heroTrust3: "PRO mua 1 lần vĩnh viễn",

    hkText: "Dịch văn bản",
    hkOcr: "Quét OCR",
    hkVideo: "Phụ đề Video",
    hkManga: "Dịch Manga",
    hkChat: "Nhật ký Chat",

    heroTabPopup: "Popup tức thì",
    heroTabSlack: "Slack & Chat",
    heroTabOcr: "Quét ảnh OCR",
    heroCaptionPopup: "Bôi đen chữ ở bất kỳ ứng dụng nào rồi nhấn Alt + Shift + A để xem bản dịch ngay cạnh con trỏ.",
    heroCaptionSlack: "Đọc hiểu tin nhắn tiếng Nhật, Anh, Hàn trong Slack, Discord hay Teams mà không ngắt mạch làm việc.",
    heroCaptionOcr: "Kéo chọn vùng chữ không cho copy trong PDF scan, ảnh hoặc game với OCR cục bộ sẵn trên máy.",
    clickToZoom: "Nhấn vào ảnh để phóng to",

    proSectionEyebrow: "Screen Translator PRO",
    proSectionTitle: "Dịch thời gian thực cho video, manga, game và quy trình AI",
    proSectionSubtitle:
      "Mỗi bản cài đều tặng sẵn 30 lượt dùng thử PRO miễn phí để bạn trải nghiệm thực tế trên phim, truyện và game của mình trước khi nâng cấp.",

    tabVideoLabel: "Phụ đề Video trực tiếp",
    tabMangaLabel: "Dịch Manga tại chỗ",
    tabChatLabel: "Nhật ký Chat tự động",
    tabAiLabel: "AI BYOK & Từ điển",

    demoVideoBadge: "PRO · Alt + Shift + V",
    demoVideoTitle: "Thanh phụ đề trực tiếp chuẩn điện ảnh cho mọi Video",
    demoVideoDesc:
      "Theo dõi vùng phụ đề video/phim theo thời gian thực với thanh phụ đề 2 tầng Smart Anchor, hỗ trợ Song ngữ (Dual-Sub), xuyên chuột Click-through không che nút phát, kèm gói offline PP-OCRv5 đọc sắc nét cả hardsub và font game.",
    demoVideoP1: "Smart Anchor tự đặt phụ đề gọn gàng phía trên hoặc dưới dòng chữ gốc",
    demoVideoP2: "Chế độ Song ngữ (Dual-Sub) + Xuyên chuột Click-through thoải mái thao tác",
    demoVideoP3: "Gói offline PP-OCRv5 (~21 MB) chuyên trị chữ viền, bóng đổ và giao diện game",
    demoVideoP4: "Cầu nối Windows 11 Live Captions dịch cả video DRM qua UI Automation — không cần mic",

    demoMangaBadge: "PRO · Alt + Shift + M",
    demoMangaTitle: "Dịch Manga & Webtoon đè trực tiếp ngay trên trang truyện",
    demoMangaDesc:
      "Đọc truyện tranh tiếng Nhật tự nhiên như bản dịch hoàn chỉnh. Gói offline Manga OCR ONNX đọc chuẩn chữ dọc (tategaki) và loại bỏ furigana, kết hợp MI-GAN AI Inpainting chạy 100% trên máy giúp xóa chữ gốc mượt mà trước khi chèn bản dịch.",
    demoMangaP1: "Manga OCR ONNX chuyên sâu cho chữ Nhật dọc/ngang, chạy 100% cục bộ",
    demoMangaP2: "MI-GAN AI Inpainting hòa màu nền bóng thoại ngay trên máy, không tải ảnh lên mạng",
    demoMangaP3: "Chế độ tự động xuyên cuộn (Watch Mode) cập nhật liên tục khi đọc webtoon dài",
    demoMangaP4: "Kết hợp bộ từ điển Glossary giữ chuẩn tên nhân vật và chiêu thức xuyên suốt bộ truyện",

    demoChatBadge: "PRO · Alt + Shift + C",
    demoChatTitle: "Nhật ký Chat thời gian thực cho Game, Livestream & Họp",
    demoChatDesc:
      "Khoanh vùng khung chat trong game MMO server nước ngoài, livestream hoặc cuộc họp trực tuyến. Ứng dụng chỉ tự động dịch các dòng tin nhắn mới xuất hiện và hiển thị gọn gàng trong cửa sổ có thể ghim nổi.",
    demoChatP1: "Chỉ phát hiện và dịch dòng tin nhắn mới — siêu nhanh và tiết kiệm API",
    demoChatP2: "Bật/tắt chữ gốc, ghim cửa sổ nổi hoặc sao chép từng dòng chỉ với 1 chạm",
    demoChatP3: "Hỗ trợ hàng chục ngôn ngữ kèm hiển thị chuẩn phải-sang-trái (RTL)",

    demoAiBadge: "PRO · AI BYOK + Glossary",
    demoAiTitle: "Dịch AI theo ngữ cảnh (BYOK) & Từ điển thuật ngữ riêng",
    demoAiDesc:
      "Kết nối khóa API cá nhân của Google Gemini, OpenAI, DeepSeek, Groq, OpenRouter hoặc chạy mô hình AI cục bộ miễn phí qua Ollama, LM Studio, SakuraLLM. Tạo nhiều bộ Glossary theo từng tựa game hay bộ truyện.",
    demoAiP1: "Không phí trung gian — dùng trực tiếp API cá nhân hoặc LLM chạy trên máy",
    demoAiP2: "Tạo không giới hạn Profile từ điển tên nhân vật, thuật ngữ chuyên ngành",
    demoAiP3: "Trình cài đặt thông minh chỉ tải đúng gói OCR offline bạn thực sự cần",

    workflowVideoTitle: "Phụ đề trực tiếp đa ngôn ngữ & chuẩn phải-sang-trái (RTL)",
    workflowVideoSub: "Xem demo dịch phụ đề thời gian thực từ Tiếng Anh sang Tiếng Ả Rập với căn lề RTL chuẩn và thanh Smart Anchor.",

    freeEyebrow: "Bản Miễn Phí — Trọn Đời, Không Quảng Cáo",
    freeTitle: "Mọi tính năng dịch hằng ngày đều hoàn toàn miễn phí",
    freeSubtitle:
      "Không khóa tính năng cơ bản, không yêu cầu tài khoản, không quảng cáo. Chạy gọn dưới khay hệ thống và xuất hiện ngay khi bạn nhấn phím tắt.",

    feat1Title: "Dịch văn bản tức thì",
    feat1Desc:
      "Bôi đen chữ ở trình duyệt, tài liệu, PDF hay ứng dụng chat rồi nhấn Alt + Shift + A (hoặc bấm biểu tượng nổi). Hỗ trợ Google Translate, Microsoft Edge và DeepL tự động chuyển dự phòng.",
    feat2Title: "Quét OCR màn hình 100% cục bộ",
    feat2Desc:
      "Nhấn Alt + Shift + S và kéo chọn bất kỳ vùng ảnh, PDF scan hay giao diện nào. Dùng Windows Media OCR sẵn trong HĐH — nhanh, offline, không tốn dung lượng.",
    feat3Title: "Dùng mượt trong Excel, Slack & mọi app",
    feat3Desc:
      "Dịch ô tính Excel, tin nhắn Slack, log lỗi terminal hay ảnh thiết kế mà không cần copy sang trình duyệt. Tích hợp Sao chép 1 chạm và OCR & Copy.",
    feat4Title: "Bảo mật, siêu nhẹ & hỗ trợ RTL",
    feat4Desc:
      "Kiến trúc Rust + Tauri tối ưu RAM. Ảnh chụp màn hình không bao giờ rời khỏi máy tính, không quảng cáo, không đăng nhập, hỗ trợ đầy đủ tiếng Việt, Anh, Nhật, Hàn, Trung, Ả Rập...",

    drmEyebrow: "Giải quyết bài toán thực tế",
    drmTitle: "Cầu nối Windows 11 Live Captions — Dịch mượt cả nội dung DRM",
    drmDesc:
      "Xem bài giảng, livestream không có phụ đề hoặc phim có bảo vệ bản quyền DRM? Bật Cầu nối Windows 11 Live Captions (Win + Ctrl + L) để đọc trực tiếp phụ đề âm thanh qua UI Automation và dịch theo thời gian thực — không cần chụp màn hình hay cấp quyền micro.",
    drmTag1: "Hoạt động với video DRM",
    drmTag2: "Không cần quyền micro",
    drmTag3: "Không cần chụp màn hình",

    pricingEyebrow: "Bảng giá minh bạch",
    pricingTitle: "Dùng Miễn Phí ngay. Nâng cấp PRO 1 lần — Sở hữu vĩnh viễn.",
    pricingSubtitle:
      "Không thu phí gia hạn hằng tháng. Dùng thử đủ mọi tính năng PRO với 30 lượt tặng sẵn trước khi quyết định mua.",

    planFreeName: "Miễn phí (Free)",
    planFreeBadge: "Miễn phí trọn đời",
    planFreePrice: "0đ",
    planFreeNote: "Không quảng cáo · Không cần tài khoản",
    planFreeCta: "Tải bản miễn phí",
    planFreeItems: [
      "Dịch văn bản tức thì (Alt + Shift + A) & biểu tượng dịch nhanh",
      "Tích hợp Google Translate, Microsoft Edge & DeepL",
      "Quét vùng màn hình bằng OCR cục bộ 100% (Alt + Shift + S)",
      "Trích xuất & chép nhanh chữ từ ảnh, PDF scan (OCR & Copy)",
      "Hỗ trợ đa ngôn ngữ & hiển thị chuẩn phải-sang-trái (RTL)",
      "Tặng sẵn 30 lượt dùng thử PRO trải nghiệm toàn bộ chế độ nâng cao"
    ],

    planProName: "Screen Translator PRO",
    planProBadge: "Mua 1 lần · Vĩnh viễn",
    planProPrice: "Mua 1 lần",
    planProPriceSub: "qua Microsoft Store Add-on",
    planProNote: "Thanh toán 1 lần duy nhất · Không gia hạn · Khôi phục mọi lúc",
    planProCta: "Cài đặt & Mở khóa PRO",
    planProSecondary: "Dùng thử 30 lượt PRO miễn phí ngay trong app",
    planProItems: [
      "Bao gồm toàn bộ tính năng bản Miễn phí",
      "Chế độ Live / Phụ đề Video trực tiếp (Alt + Shift + V) + Song ngữ & Xuyên chuột",
      "Gói offline PP-OCRv5 đọc sắc nét hardsub & font game khó",
      "Dịch Manga đè tại chỗ (Alt + Shift + M) với Manga OCR ONNX & MI-GAN Inpainting",
      "Cầu nối Windows 11 Live Captions dịch phụ đề âm thanh cả nội dung DRM",
      "Nhật ký Chat tự động (Alt + Shift + C) cho game, livestream & họp",
      "Dịch AI BYOK (Gemini, OpenAI, DeepSeek, Groq, Ollama) & Glossary không giới hạn"
    ],

    compColFeature: "Tính năng",
    compColFree: "Miễn phí",
    compColPro: "PRO (Mua 1 lần)",
    compRows: [
      ["Dịch popup văn bản (Alt + Shift + A) & biểu tượng nổi", "Có sẵn", "Có sẵn"],
      ["OCR vùng màn hình cục bộ & OCR Copy (Alt + Shift + S)", "Có sẵn", "Có sẵn"],
      ["Google, Microsoft Edge, DeepL + ngôn ngữ RTL", "Có sẵn", "Có sẵn"],
      ["Thanh phụ đề Video trực tiếp + Song ngữ + PP-OCRv5", "30 lượt thử", "Không giới hạn"],
      ["Dịch Manga tại chỗ + Manga OCR + MI-GAN Inpainting", "30 lượt thử", "Không giới hạn"],
      ["Cầu nối Windows 11 Live Captions (hỗ trợ DRM)", "30 lượt thử", "Không giới hạn"],
      ["Nhật ký Chat thời gian thực (Alt + Shift + C)", "30 lượt thử", "Không giới hạn"],
      ["Dịch AI BYOK (Gemini, OpenAI, DeepSeek, Ollama) & Glossary", "30 lượt thử", "Không giới hạn"]
    ],

    galleryEyebrow: "Ảnh chụp màn hình thực tế",
    galleryTitle: "Trải nghiệm Screen Translator trên các tình huống làm việc và giải trí thật",
    galleryExpandHint: "Nhấn vào bất kỳ ảnh nào để xem độ phân giải gốc",
    galleryItems: [
      {
        src: "./media/03-translation-popup.png",
        w: 1920,
        h: 1080,
        title: "Cửa sổ dịch văn bản tức thì",
        caption: "Hiển thị gọn cạnh con trỏ chuột, so sánh nguyên văn và sao chép 1 chạm."
      },
      {
        src: "./media/05-slack-translate-message.png",
        w: 1920,
        h: 1080,
        title: "Dịch tin nhắn Slack & ứng dụng chat",
        caption: "Đọc hiểu nhanh trao đổi từ đồng nghiệp quốc tế mà không cần rời cửa sổ."
      },
      {
        src: "./media/06-excel-translate-cell.png",
        w: 1920,
        h: 1080,
        title: "Dịch nhanh trong Excel & tài liệu",
        caption: "Hoạt động trơn tru trên Excel, Word, trình đọc PDF và mọi phần mềm desktop."
      },
      {
        src: "./media/08-pro-manga-inplace-ja-vi.png",
        w: 1200,
        h: 800,
        title: "PRO: Dịch Manga đè tại chỗ",
        caption: "Offline Manga OCR + MI-GAN Inpainting xóa chữ gốc và đặt bản dịch ngay trong bóng thoại."
      },
      {
        src: "./media/09-pro-video-watch-ja-vi.png",
        w: 1200,
        h: 800,
        title: "PRO: Thanh phụ đề Video trực tiếp",
        caption: "Thanh phụ đề song ngữ Smart Anchor 2 tầng, hỗ trợ Xuyên chuột và Live Watch."
      },
      {
        src: "./media/07-pro-onboarding-packs.png",
        w: 812,
        h: 632,
        title: "Gói OCR Offline dạng mô-đun",
        caption: "Chỉ tải đúng gói mô hình ONNX bạn cần — giữ bộ cài cơ bản siêu gọn nhẹ."
      }
    ],

    faqEyebrow: "Giải đáp thắc mắc",
    faqTitle: "Câu hỏi thường gặp",
    faqExpandAll: "Mở tất cả",
    faqCollapseAll: "Thu gọn tất cả",
    faqItems: [
      {
        q: "Screen Translator PRO là gói thuê bao hằng tháng hay mua 1 lần?",
        a: "PRO là gói mua 1 lần duy nhất (Durable Add-on qua Microsoft Store). Bạn chỉ thanh toán một lần để mở khóa vĩnh viễn toàn bộ tính năng PRO, không gia hạn hàng tháng hay hàng năm."
      },
      {
        q: "30 lượt dùng thử PRO miễn phí hoạt động như thế nào?",
        a: "Mỗi lần cài đặt ứng dụng đều được tặng sẵn 30 lượt dùng thử PRO miễn phí. Bạn có thể trải nghiệm đầy đủ Phụ đề Video trực tiếp, Dịch Manga tại chỗ, Nhật ký Chat, Cầu nối Live Captions và AI BYOK trước khi quyết định nâng cấp."
      },
      {
        q: "Ảnh chụp màn hình của tôi có bị tải lên máy chủ không?",
        a: "Không. Toàn bộ OCR của HĐH (Windows Media OCR) và các gói PRO ONNX (PP-OCRv5, Manga OCR, MI-GAN Inpainting) đều chạy 100% cục bộ trên máy tính của bạn. Chỉ văn bản sau khi trích xuất mới được gửi qua HTTPS tới nhà cung cấp dịch bạn chọn — hoặc ở hoàn toàn trên máy nếu bạn dùng Ollama/LM Studio."
      },
      {
        q: "Ứng dụng hỗ trợ những hệ điều hành nào?",
        a: "Screen Translator hiện phát hành chính thức cho Windows 10 (1809+) và Windows 11 (x64) trên Microsoft Store. Phiên bản macOS hỗ trợ PRO sẽ sớm ra mắt (Coming soon)."
      },
      {
        q: "Tính năng AI BYOK hỗ trợ những mô hình nào?",
        a: "Bạn có thể nhập API key cá nhân từ Google Gemini, OpenAI, DeepSeek, Groq, OpenRouter hoặc bất kỳ endpoint tương thích OpenAI nào — bao gồm các mô hình chạy offline hoàn toàn như Ollama, LM Studio và SakuraLLM."
      },
      {
        q: "Đổi máy tính Windows mới có khôi phục được bản quyền PRO không?",
        a: "Có. Gói PRO Add-on gắn trực tiếp với tài khoản Microsoft Store của bạn. Khi cài lại trên máy Windows khác đăng nhập cùng tài khoản, chỉ cần vào Cài đặt → Nâng cấp PRO → bấm Khôi phục giao dịch (Restore Purchase)."
      }
    ],

    ctaTitle: "Sẵn sàng xóa bỏ mọi rào cản ngôn ngữ trên màn hình?",
    ctaSubtitle:
      "Cài đặt Screen Translator miễn phí ngay hôm nay. Dùng dịch văn bản & OCR cục bộ trọn đời, kèm 30 lượt dùng thử PRO cho video, manga và AI.",
    ctaWin: "Tải trên Microsoft Store",

    footerTagline: "Ứng dụng dịch màn hình nhanh, bảo mật, không quảng cáo cho Windows 10 & 11.",
    footerPrivacy: "Chính sách bảo mật",
    footerGithub: "Mã nguồn GitHub",
    footerSupport: "Hỗ trợ",
    footerCopyright: "© 2026 Screen Translator. Xây dựng bằng Tauri & Rust.",
    lightboxClose: "Đóng xem trước"
  }
};
