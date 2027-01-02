// NU Study Hub — ALL-IN-ONE Single-File Cloudflare Pages (_worker.js)
const STUDENT_HTML = "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>NU Study Hub — NU সাজেশন, অনার্স-ডিগ্রি বই, রুটিন, রেজাল্ট ও নোটিশ</title>\n  <meta name=\"description\" content=\"জাতীয় বিশ্ববিদ্যালয়ের (National University / NU) অনার্স সাজেশন, ডিগ্রি সাজেশন, প্রিলিমিনারি টু মাস্টার্স ও মাস্টার্স সাজেশন, বই, বিগত সালের প্রশ্ন, পরীক্ষার রুটিন, রেজাল্ট ও নোটিশ — উত্তরসহ ফ্রি। Honours, Degree & Masters Suggestion with answers.\" />\n  <meta name=\"keywords\" content=\"NU সাজেশন, জাতীয় বিশ্ববিদ্যালয় সাজেশন, অনার্স সাজেশন, ডিগ্রি সাজেশন, honours suggestion, degree suggestion, NU suggestion, প্রিলিমিনারি টু মাস্টার্স সাজেশন, মাস্টার্স সাজেশন, অনার্স বই, ডিগ্রি বই, বিগত সালের প্রশ্ন, প্রশ্নব্যাংক, পরীক্ষার রুটিন, NU routine, NU result, জাতীয় বিশ্ববিদ্যালয় রেজাল্ট, SSC result, HSC result, SSC রেজাল্ট, HSC রেজাল্ট, Intermediate result, বোর্ড রেজাল্ট, education board result, জাতীয় বিশ্ববিদ্যালয় নোটিশ, NU notice, ফর্ম ফিলাপ, মডেল টেস্ট, BSS suggestion\" />\n  <meta name=\"robots\" content=\"index, follow\" />\n  <link rel=\"canonical\" href=\"https://nustudyhub.pages.dev/\" />\n  <meta name=\"theme-color\" content=\"#1d6fd1\" />\n  <meta name=\"google-play-app\" content=\"app-id=com.nustudyhub.app\" />\n  <meta property=\"og:type\" content=\"website\" />\n  <meta property=\"og:site_name\" content=\"NU Study Hub\" />\n  <meta property=\"og:title\" content=\"NU Study Hub — NU সাজেশন, অনার্স-ডিগ্রি বই, রুটিন, রেজাল্ট ও নোটিশ\" />\n  <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\" />\n  <meta property=\"og:description\" content=\"অনার্স, ডিগ্রি, BSS ও মাস্টার্সের বই, সাজেশন, বিগত সালের প্রশ্ন ও মডেল টেস্ট এক জায়গায়। ওয়েবে পড়ুন, Android অ্যাপেও পড়ুন।\" />\n  <meta property=\"og:url\" content=\"https://nustudyhub.pages.dev/\" />\n  <meta property=\"og:locale\" content=\"bn_BD\" />\n  <meta name=\"twitter:card\" content=\"summary\" />\n  <meta name=\"twitter:title\" content=\"NU Study Hub — NU বই, সাজেশন ও প্রশ্নব্যাংক\" />\n  <meta name=\"twitter:description\" content=\"জাতীয় বিশ্ববিদ্যালয়ের অনার্স, ডিগ্রি, BSS ও মাস্টার্স শিক্ষার্থীদের বই, সাজেশন ও বিগত সালের প্রশ্ন।\" />\n  <script type=\"application/ld+json\">\n  {\"@context\":\"https://schema.org\",\"@graph\":[\n    {\"@type\":\"WebSite\",\"name\":\"NU Study Hub\",\"alternateName\":[\"NU সাজেশন\",\"জাতীয় বিশ্ববিদ্যালয় বই\"],\"url\":\"https://nustudyhub.pages.dev/\",\"inLanguage\":\"bn\",\"description\":\"জাতীয় বিশ্ববিদ্যালয় (National University)-এর অনার্স, ডিগ্রি, BSS ও মাস্টার্স শিক্ষার্থীদের বই, সাজেশন, প্রশ্নব্যাংক ও মডেল টেস্ট।\"},\n    {\"@type\":\"EducationalApplication\",\"name\":\"NU Study Hub\",\"applicationCategory\":\"Education\",\"operatingSystem\":\"Android, Web\",\"url\":\"https://nustudyhub.pages.dev/\",\"inLanguage\":\"bn\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"BDT\"},\"description\":\"NU honours, degree, BSS ও masters বই, NU suggestion, BSS suggestion, বিগত সালের প্রশ্নব্যাংক ও মডেল টেস্ট।\"}\n  ]}\n  </script>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n  <link href=\"https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\" />\n  <link href=\"https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&text=%E0%A7%A6%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AA%E0%A7%AB%E0%A7%AC%E0%A7%AD%E0%A7%AE%E0%A7%AF0123456789&display=swap\" rel=\"stylesheet\" />\n  <style>\n    :root {\n      --bg: #eef4fb; --card: #ffffff; --ink: #16283c; --muted: #5a6b7d;\n      --blue: #1d6fd1; --teal: #1d6fd1; --border: #d7e5f5;\n    }\n    * { box-sizing: border-box; font-family: 'Noto Sans Bengali','Inter','Hind Siliguri',system-ui,-apple-system,sans-serif; }\n    body { margin: 0; background: var(--bg); color: var(--ink); padding-bottom: 84px; }\n    header {\n      background: #faf8f3; border-bottom: 1px solid var(--border);\n      padding: 12px 16px; position: sticky; top: 0; z-index: 20;\n    }\n    .header-inner { max-width: 760px; margin: 0 auto; display: flex; align-items: center; gap: 12px; }\n    .logo {\n      width: 44px; height: 44px; border-radius: 13px; color: #fff; font-weight: 800;\n      display: grid; place-items: center; background: linear-gradient(135deg, #1d6fd1, #0b4f9e); flex-shrink: 0; overflow: hidden;\n    }\n    .container { max-width: 760px; margin: 14px auto; padding: 0 14px; display: grid; gap: 14px; }\n    .greeting {\n      background: linear-gradient(135deg, #1d6fd1, #0ea5e9); color: #fff;\n      border-radius: 22px; padding: 18px; box-shadow: 0 6px 18px rgba(29, 111, 209, 0.22);\n    }\n    .clock-pill {\n      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px;\n      border-radius: 999px; background: rgba(255,255,255,.2); font-size: 12px; font-weight: 700;\n    }\n    .card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 16px; }\n    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n    select, input {\n      width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);\n      background: #fff; font-size: 14px;\n    }\n    label { display: block; font-size: 12px; color: var(--muted); font-weight: 600; margin-bottom: 4px; }\n    .cat-tile {\n      border-radius: 14px; padding: 9px 10px; border: 1px solid var(--border); background: #fff; cursor: pointer;\n      display: flex; align-items: center; gap: 9px; min-height: 58px; text-align: left;\n      box-shadow: 0 1px 3px rgba(0,0,0,.03);\n    }\n    .cat-tile.disabled { opacity: .68; cursor: default; box-shadow: none; }\n    .cat-icon {\n      width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; flex-shrink: 0; font-size: 16px;\n    }\n    .sec-btn {\n      border-radius: 12px; padding: 7px 8px; border: 1px solid var(--border); background: #fff;\n      cursor: pointer; text-align: center;\n    }\n    .sec-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }\n    .tab-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #e8eef8; padding: 4px; border-radius: 14px; }\n    .tab-switch button { border: none; padding: 10px; border-radius: 10px; font-weight: 700; background: transparent; cursor: pointer; }\n    .tab-switch button.active { background: #fff; color: var(--blue); box-shadow: 0 2px 6px rgba(0,0,0,.06); }\n    .bottom-nav {\n      position: fixed; bottom: 0; left: 0; right: 0; background: #faf8f3; border-top: 1px solid var(--border);\n      display: flex; justify-content: space-around; padding: 8px 0; z-index: 20;\n    }\n    .nav-btn { background: none; border: none; font-weight: 700; color: var(--muted); cursor: pointer; padding: 6px 14px; border-radius: 10px; }\n    .nav-btn.active { background: #e3efff; color: #1d4ed8; }\n    .modal-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); display: none;\n      place-items: center; padding: 16px; z-index: 50;\n    }\n    .modal-card { background: #fff; border-radius: 22px; max-width: 400px; width: 100%; overflow: hidden; }\n    .modal-top { background: linear-gradient(135deg, #1d4ed8, #0f766e); color: #fff; padding: 20px; text-align: center; }\n    .btn { padding: 10px 16px; border-radius: 12px; border: none; font-weight: 700; cursor: pointer; }\n    .btn-primary { background: var(--blue); color: #fff; }\n    .btn-outline { background: #fff; border: 1px solid var(--border); color: var(--ink); }\n    .push-toast {\n      position: fixed; top: 14px; right: 14px; left: 14px; max-width: 420px; margin: 0 auto;\n      background: #1e293b; color: #fff; border-radius: 16px; padding: 14px 16px;\n      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.28); z-index: 60;\n      display: none; gap: 10px; align-items: flex-start; border: 1px solid rgba(255,255,255,.15);\n    }\n    .hidden { display: none !important; }\n    .tbl-wrap { display: block; overflow-x: auto; margin: 8px 0; -webkit-overflow-scrolling: touch; }\n    table.tbl { border-collapse: collapse; min-width: 60%; background: #fff; }\n    table.tbl th, table.tbl td { border: 1px solid #c9bfa8; padding: 6px 10px; font-size: 14.5px; line-height: 1.55; vertical-align: top; }\n    table.tbl th { background: #efe9da; font-weight: 700; }\n  \n    /* Play Store install banner: app-এর নিচের AdMob banner-এর মতো\n       ছোট strip, bottom navigation-এর ঠিক উপরে বসে। */\n    body.aib-visible { padding-bottom: 150px; }\n    .app-install-banner { position:fixed; left:50%; transform:translateX(-50%); bottom:54px; width:min(760px,100%); z-index:19; display:none; align-items:center; gap:10px; background:linear-gradient(135deg,#1a3a31,#2e5c4c); color:#fff; padding:8px 12px; border-top:2px solid #e8a13a; box-shadow:0 -4px 16px rgba(26,58,49,.25); }\n    .app-install-banner .aib-icon { width:40px; height:40px; border-radius:11px; background:linear-gradient(135deg,#e27551,#c95a36); display:grid; place-items:center; font-weight:800; font-size:15px; flex-shrink:0; }\n    .app-install-banner .aib-text { flex:1; min-width:0; }\n    .app-install-banner .aib-title { font-weight:800; font-size:14px; line-height:1.3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n    .app-install-banner .aib-sub { font-size:12px; opacity:.92; line-height:1.35; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n    .app-install-banner .aib-btn { flex-shrink:0; background:#fff; color:#1a3a31; font-weight:800; font-size:13.5px; padding:9px 15px; border-radius:999px; text-decoration:none; white-space:nowrap; box-shadow:0 3px 10px rgba(0,0,0,.18); }\n    .app-install-banner .aib-close { flex-shrink:0; background:none; border:none; color:rgba(255,255,255,.9); font-size:17px; cursor:pointer; padding:4px 2px; line-height:1; }\n  </style>\n</head>\n<body>\n  <header>\n    <div class=\"header-inner\" style=\"gap:10px;\">\n      <div id=\"webLogoBox\" class=\"logo\">\n        <img id=\"webLogoImg\" src=\"\" alt=\"Logo\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" />\n        <span id=\"webLogoFallback\" style=\"font-weight:800;font-size:16px;letter-spacing:.5px;\">NU</span>\n      </div>\n      <div style=\"flex:1;min-width:0;\">\n        <div style=\"font-weight:800;font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">NU STUDY HUB</div>\n        <div style=\"font-size:11.5px;color:var(--blue);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">জাতীয় বিশ্ববিদ্যালয় · National University</div>\n      </div>\n      <button class=\"btn btn-outline\" onclick=\"openNotices()\" style=\"width:40px;height:40px;padding:0;border-radius:999px;display:grid;place-items:center;position:relative;flex-shrink:0;\" title=\"নোটিশ\">\n        🔔<span id=\"webNoticeBadge\" class=\"hidden\" style=\"position:absolute;top:-4px;right:-4px;background:#ea580c;color:#fff;border-radius:999px;font-size:10.5px;padding:1px 5px;line-height:1.2;\"></span>\n      </button>\n      <button id=\"headerAuthBtn\" onclick=\"handleHeaderProfileClick()\" title=\"প্রোফাইল\" style=\"width:40px;height:40px;border-radius:999px;padding:0;border:2px solid var(--blue);background:#e3efff;display:grid;place-items:center;overflow:hidden;cursor:pointer;flex-shrink:0;\">\n        <img id=\"headerAvatarImg\" src=\"\" alt=\"Profile\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" />\n        <svg id=\"headerAvatarDefault\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#1d6fd1\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n          <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"></path>\n          <circle cx=\"12\" cy=\"7\" r=\"4\"></circle>\n        </svg>\n      </button>\n    </div>\n  </header>\n\n  <main class=\"container\">\n    <!-- Play Store install banner: নিচে ছোট strip (app-এর AdMob banner-এর\n         জায়গায়)। Link admin panel-এর অ্যাপ সেটিংস থেকে আসে। -->\n    <div id=\"appInstallBanner\" class=\"app-install-banner\" role=\"complementary\" aria-label=\"Android অ্যাপ ব্যবহার করুন\">\n      <div class=\"aib-icon\" aria-hidden=\"true\">NU</div>\n      <div class=\"aib-text\">\n        <div class=\"aib-title\">Android অ্যাপ ব্যবহার করুন</div>\n        <div class=\"aib-sub\">Play Store-এ আছে · ওয়েবের একই অ্যাকাউন্ট চলবে</div>\n      </div>\n      <a id=\"appInstallBtn\" class=\"aib-btn\" href=\"#\" rel=\"noopener\">ইনস্টল করুন</a>\n      <button type=\"button\" class=\"aib-close\" id=\"appInstallClose\" aria-label=\"ব্যানার বন্ধ করুন\">✕</button>\n    </div>\n    <!-- Landing / Login & Register Screen (Shown first on arrival; NO automatic Guest skip) -->\n    <section id=\"view-welcome\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div style=\"font-size:26px;font-weight:800;\">আসসালামু আলাইকুম! 👋</div>\n      <div style=\"color:var(--muted);line-height:1.6;\">NU Study Hub-এ স্বাগতম। তুমি কোন কোর্সে, কোন বর্ষে, কোন বিভাগে পড়ো বেছে নাও — তাহলে বই, প্রশ্নব্যাংক, সাজেশন, নোটিশ সব জায়গায় তোমার নিজেরগুলোই আগে দেখাবে। পরে প্রোফাইল থেকে বদলানো যাবে, আর সব কোর্স-বিভাগই খোলা থাকবে। লগইন লাগবে না, প্রোফাইল এই ডিভাইসেই সেভ হবে।</div>\n      <div style=\"font-weight:800;\">১. তোমার কোর্স</div>\n      <div id=\"welcomeCourses\" style=\"display:flex;flex-wrap:wrap;gap:8px;\"></div>\n      <div id=\"welcomeYearWrap\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n        <div style=\"font-weight:800;\">২. তোমার বর্ষ</div>\n        <div id=\"welcomeYears\" style=\"display:flex;flex-wrap:wrap;gap:8px;\"></div>\n      </div>\n      <div id=\"welcomeDeptWrap\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n        <div style=\"font-weight:800;\">৩. তোমার বিভাগ</div>\n        <div id=\"welcomeDepts\" style=\"display:flex;flex-wrap:wrap;gap:8px;\"></div>\n      </div>\n      <button id=\"welcomeDoneBtn\" class=\"btn\" disabled style=\"padding:16px;font-size:17px;font-weight:800;\" onclick=\"welcomeDone()\">শুরু করি</button>\n      <button class=\"btn btn-outline\" style=\"padding:14px;font-size:16px;font-weight:700;\" onclick=\"welcomeSkip()\">পরে করব</button>\n    </section>\n\n    <section id=\"view-auth\" style=\"display:grid;gap:14px;\">\n      <div class=\"greeting\">\n        <div style=\"font-size:22px;font-weight:800;\">শুরু করা যাক</div>\n        <div style=\"font-size:13px;opacity:.92;margin-top:4px;\">অনার্স, ডিগ্রি ও মাস্টার্সের সব বই, সাজেশন ও পরীক্ষা এক জায়গায়</div>\n      </div>\n\n      <div class=\"tab-switch\">\n        <button id=\"authTabLogin\" class=\"active\" onclick=\"setAuthMode('login')\">লগইন</button>\n        <button id=\"authTabRegister\" onclick=\"setAuthMode('register')\">নতুন অ্যাকাউন্ট</button>\n      </div>\n\n      <div class=\"card\" style=\"display:grid;gap:10px;\">\n        <div id=\"regFields\" class=\"hidden\" style=\"display:grid;gap:10px;\">\n          <div><label>পুরো নাম</label><input id=\"regName\" placeholder=\"আপনার নাম লিখুন\" /></div>\n          <div class=\"grid-2\">\n            <div><label>কোর্স</label><select id=\"regCourse\" onchange=\"syncRegFilters()\"></select></div>\n            <div><label>বর্ষ</label><select id=\"regYear\" onchange=\"syncRegFilters()\"></select></div>\n          </div>\n          <div><label>বিভাগ</label><select id=\"regDept\"></select></div>\n        </div>\n        <div><label>ইমেইল</label><input id=\"authEmail\" type=\"email\" placeholder=\"nustudyhub360@gmail.com\" /></div>\n        <div><label>পাসওয়ার্ড</label><input id=\"authPass\" type=\"password\" placeholder=\"******\" /></div>\n        <div id=\"forgotWrap\" style=\"text-align:right;\">\n          <button type=\"button\" onclick=\"openOtpModal()\" style=\"background:none;border:none;color:var(--blue);font-weight:600;cursor:pointer;\">পাসওয়ার্ড ভুলে গিয়েছেন?</button>\n        </div>\n        <div id=\"authError\" style=\"color:#dc2626;font-size:13px;\" class=\"hidden\"></div>\n        <button id=\"authSubmitBtn\" class=\"btn btn-primary\" onclick=\"submitWebAuth()\">লগইন করুন</button>\n        <div style=\"text-align:center;font-size:12px;color:var(--muted);\">অথবা</div>\n        <div id=\"webGoogleBtnHost\" style=\"display:grid;place-items:center;\"></div>\n        <button id=\"webGoogleFallbackBtn\" class=\"btn btn-outline\" style=\"display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;border-color:#dadce0;color:#1f2937;\" onclick=\"triggerWebGoogleSignIn()\">\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path fill=\"#4285F4\" d=\"M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z\"/>\n            <path fill=\"#34A853\" d=\"M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z\"/>\n            <path fill=\"#FBBC05\" d=\"M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z\"/>\n            <path fill=\"#EA4335\" d=\"M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z\"/>\n          </svg>\n          <span>Continue with Google</span>\n        </button>\n      </div>\n\n      <!-- Highlighted Guest Mode Choice right below Login/Register -->\n      <div class=\"card\" style=\"display:grid;gap:10px;background:#eef5ee;border:1.5px solid rgba(77,119,81,.55);\">\n        <button class=\"btn\" style=\"background:linear-gradient(135deg,#264e43,#3d6b59);color:#fff;font-size:15px;box-shadow:0 6px 16px rgba(38,78,67,.22);\" onclick=\"enterGuestMode()\">🧭 গেস্ট হিসেবে ঘুরে দেখুন →</button>\n        <div style=\"font-size:12px;color:#2f4f3e;\">লগইন ছাড়াই অ্যাপ ঘুরে দেখতে ওপরের বাটনে ক্লিক করুন। পরবর্তীতে প্রতিবার হোমে প্রবেশে লগইন পেজ দেখাবে; স্থায়ী সুবিধা ও পরীক্ষার জন্য লগইন করুন।</div>\n      </div>\n    </section>\n\n    <section id=\"view-home\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"greeting\">\n        <div style=\"display:flex;justify-content:space-between;align-items:flex-start;gap:10px;\">\n          <div style=\"min-width:0;flex:1;\">\n            <div style=\"font-size:13.5px;font-weight:600;opacity:.88;\">শুভেচ্ছা,</div>\n            <div id=\"greetingName\" style=\"font-size:18.5px;font-weight:800;line-height:1.25;margin-top:2px;\">গেস্ট</div>\n          </div>\n          <div class=\"clock-pill\" style=\"white-space:nowrap;flex-shrink:0;\">● <span id=\"liveClock\">০০:০০:০০</span></div>\n        </div>\n        <div id=\"todayDate\" style=\"font-size:13.5px;margin-top:6px;opacity:.94;\"></div>\n      </div>\n\n      <!-- নিজের হোমপেজ ব্যানার (house ad): অ্যাডমিন সেটিংস থেকে ছবি/লিংক আসে,\n           \"বিজ্ঞাপন\" লেবেলসহ। ছবি না থাকলে বা বন্ধ থাকলে দেখাবে না। -->\n      <div id=\"homeBanner\" class=\"hidden\" role=\"complementary\" aria-label=\"বিজ্ঞাপন\">\n        <div style=\"font-size:11px;font-weight:700;color:var(--muted);margin-bottom:4px;\">বিজ্ঞাপন</div>\n        <a id=\"homeBannerLink\" href=\"#\" rel=\"noopener sponsored\" style=\"display:block;\">\n          <img id=\"homeBannerImg\" src=\"\" alt=\"বিজ্ঞাপন\" style=\"width:100%;display:block;border-radius:18px;border:1px solid var(--border);\" />\n        </a>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"font-weight:800;color:var(--blue);margin-bottom:10px;\">আজ কী পড়বে?</div>\n        <div class=\"grid-2\" style=\"margin-bottom:10px;\">\n          <div><label>কোর্স</label><select id=\"fCourse\" onchange=\"onFilterChange('course')\"></select></div>\n          <div><label>বর্ষ</label><select id=\"fYear\" onchange=\"onFilterChange('year')\"></select></div>\n        </div>\n        <div class=\"grid-2\">\n          <div><label>বিভাগ</label><select id=\"fDept\" onchange=\"onFilterChange('dept')\"></select></div>\n          <div><label>বিষয়</label><select id=\"fSubject\" onchange=\"renderSubjects()\"></select></div>\n        </div>\n      </div>\n\n      <div id=\"webHomeUpdates\" class=\"card hidden\" style=\"display:grid;gap:8px;\"></div>\n      <div style=\"font-weight:800;\">বিষয়ভিত্তিক পাঠ্যসামগ্রী</div>\n      <div id=\"subjectList\" style=\"display:grid;gap:12px;\"></div>\n      <div id=\"webBannerSlot\" style=\"text-align:center;\"></div>\n    </section>\n\n    <section id=\"view-reader\" class=\"hidden\" style=\"display:grid;gap:9px;\">\n      <button id=\"readerBackBtn\" class=\"btn btn-outline\" onclick=\"handleWebReaderBack()\" style=\"justify-self:start;\">← ফিরে যান</button>\n      <div id=\"readerTitleCard\" class=\"card\" style=\"background:#fffdf8;padding:11px 14px;position:relative;\">\n        <button id=\"readerPaperBmBtn\" type=\"button\" class=\"hidden\" title=\"পুরো মডেল টেস্ট বুকমার্ক করুন\" onclick=\"toggleWebPaperBookmark()\" style=\"position:absolute;top:6px;right:8px;background:none;border:none;font-size:19px;line-height:1;cursor:pointer;padding:4px;\">🔖</button>\n        <div id=\"readerTitle\" style=\"font-size:16.5px;font-weight:800;line-height:1.35;\"></div>\n        <div id=\"readerMeta\" style=\"font-size:12.5px;color:var(--muted);margin-top:2px;\"></div>\n      </div>\n      <div id=\"readerChaptersCard\" class=\"card hidden\" style=\"background:#fffdf8;padding:10px 14px;\">\n        <label id=\"readerChapterLabel\" style=\"font-size:13px;\">অধ্যায় নির্বাচন করুন</label>\n        <select id=\"readerChapterSelect\" onchange=\"renderReaderSection()\"></select>\n        <div id=\"readerSectionGrid\" class=\"grid-3\" style=\"margin-top:8px;\">\n          <button class=\"sec-btn active\" onclick=\"selectQaSection('partA', this)\"><b>ক বিভাগ</b></button>\n          <button class=\"sec-btn\" onclick=\"selectQaSection('partB', this)\"><b>খ বিভাগ</b></button>\n          <button class=\"sec-btn\" onclick=\"selectQaSection('partC', this)\"><b>গ বিভাগ</b></button>\n        </div>\n      </div>\n      <div id=\"readerBody\" style=\"display:grid;gap:8px;\"></div>\n      <div class=\"card\" style=\"background:#fffdf8;\"><label id=\"readerDoneWrap\" style=\"display:flex;align-items:flex-start;gap:10px;margin-top:12px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid var(--border);cursor:pointer;color:var(--ink);\">\n          <input type=\"checkbox\" id=\"readerDoneCheck\" onchange=\"toggleWebMaterialDone()\" style=\"width:18px;height:18px;margin-top:2px;accent-color:#059669;flex-shrink:0;\" />\n          <span>\n            <b style=\"display:block;font-size:13.5px;\">পড়া সম্পন্ন হলে ও আয়ত্তে এলে টিক দিন</b>\n            <span style=\"display:block;font-size:12px;color:var(--muted);margin-top:2px;line-height:1.45;\">বই ও অধ্যায়গুলো পড়া শেষ করে আপনার আয়ত্তে চলে এলে টিক দিন; এতে প্রোফাইলের প্রস্তুতির অগ্রগতি বাড়বে ও ১০০% হলে ফাইনাল পরীক্ষা খুলবে।</span>\n          </span>\n        </label></div>\n    </section>\n\n    <section id=\"view-notices\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n      <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\">\n        <div style=\"font-size:20px;font-weight:800;\">নোটিশ ও ঘোষণা</div>\n        <button id=\"webPushEnableBtn\" class=\"btn btn-outline hidden\" style=\"padding:7px 12px;font-size:12.5px;\" onclick=\"enableBrowserPushAlerts()\">🔔 ডিভাইস পুশ চালু করুন</button>\n      </div>\n      <div style=\"display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;\">\n        <select id=\"nfCourse\" onchange=\"renderWebNotices()\" style=\"padding:10px;border:1px solid var(--border);border-radius:12px;background:#fff;font-weight:600;\">\n          <option value=\"\">সব কোর্স</option>\n          <option value=\"honours\">অনার্স</option>\n          <option value=\"ba\">ডিগ্রি BA</option>\n          <option value=\"bss\">ডিগ্রি BSS</option>\n          <option value=\"bbs\">ডিগ্রি BBS</option>\n          <option value=\"bsc\">ডিগ্রি BSc</option>\n          <option value=\"masters\">মাস্টার্স</option>\n          <option value=\"prelim_masters\">প্রিলিমিনারি টু মাস্টার্স</option>\n        </select>\n        <select id=\"nfYear\" onchange=\"renderWebNotices()\" style=\"padding:10px;border:1px solid var(--border);border-radius:12px;background:#fff;font-weight:600;\">\n          <option value=\"\">সব বর্ষ</option>\n          <option value=\"1\">১ম বর্ষ</option>\n          <option value=\"2\">২য় বর্ষ</option>\n          <option value=\"3\">৩য় বর্ষ</option>\n          <option value=\"4\">৪র্থ বর্ষ</option>\n        </select>\n        <select id=\"nfType\" onchange=\"renderWebNotices()\" style=\"padding:10px;border:1px solid var(--border);border-radius:12px;background:#fff;font-weight:600;\">\n          <option value=\"\">সব ধরন</option>\n          <option value=\"admission\">🎓 ভর্তি</option>\n          <option value=\"incourse\">📚 ইনকোর্স</option>\n          <option value=\"form\">📝 ফরম পূরণ</option>\n          <option value=\"improvement\">📝 মানোন্নয়ন</option>\n          <option value=\"routine\">🗓️ রুটিন</option>\n          <option value=\"admit\">🎫 প্রবেশপত্র</option>\n          <option value=\"centre\">🏫 কেন্দ্র তালিকা</option>\n          <option value=\"result\">🎉 রেজাল্ট</option>\n          <option value=\"recheck\">🔍 পুনঃনিরীক্ষণ</option>\n          <option value=\"registration\">🪪 রেজিস্ট্রেশন সংশোধন</option>\n          <option value=\"certificate\">🎓 সনদ/ট্রান্সক্রিপ্ট</option>\n        </select>\n      </div>\n      <div id=\"noticesList\" style=\"display:grid;gap:10px;\"></div>\n    </section>\n\n    <div id=\"webPushToast\" class=\"push-toast\">\n      <div style=\"font-size:22px;line-height:1;\">🔔</div>\n      <div style=\"flex:1;min-width:0;\">\n        <div id=\"webPushToastTitle\" style=\"font-weight:800;font-size:14px;\"></div>\n        <div id=\"webPushToastBody\" style=\"font-size:12.5px;opacity:.9;margin-top:2px;\"></div>\n      </div>\n      <button class=\"btn\" style=\"padding:6px 10px;font-size:12px;background:#f59e0b;color:#111827;\" onclick=\"openPushToastTarget()\">দেখুন</button>\n      <button class=\"btn\" style=\"padding:4px 8px;font-size:12px;background:transparent;color:#cbd5e1;\" onclick=\"document.getElementById('webPushToast').style.display='none'\">✕</button>\n    </div>\n\n    <section id=\"view-tools\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n      <div class=\"greeting\" style=\"text-align:center;\">\n        <div style=\"font-size:13px;\">সিজিপিএ ক্যালকুলেটর (NU 4.00 Scale)</div>\n        <div id=\"cgpaScore\" style=\"font-size:34px;font-weight:800;margin-top:4px;\">—</div>\n        <div id=\"cgpaMeta\" style=\"font-size:12.5px;opacity:.92;\">প্রতিটি বিষয়ের ক্রেডিট ও প্রাপ্ত নম্বর বসান</div>\n      </div>\n      <div class=\"card\" style=\"display:grid;gap:10px;\">\n        <div style=\"display:grid;grid-template-columns:1fr 74px 92px 34px;gap:8px;font-size:12px;color:var(--muted);font-weight:700;\">\n          <span>বিষয় (ঐচ্ছিক)</span><span>ক্রেডিট</span><span>নম্বর (১০০)</span><span></span>\n        </div>\n        <div id=\"cgpaRows\" style=\"display:grid;gap:8px;\"></div>\n        <div style=\"display:flex;gap:8px;\">\n          <button class=\"btn btn-outline\" style=\"flex:1;\" onclick=\"addCgpaRow()\">+ বিষয় যোগ করুন</button>\n          <button class=\"btn btn-primary\" style=\"flex:1;\" onclick=\"calcCgpa()\">সিজিপিএ হিসাব করুন</button>\n        </div>\n        <div style=\"font-size:12px;color:var(--muted);line-height:1.6;\">\n          গ্রেড পয়েন্ট (NU): ৮০+ = A+ (4.00), ৭৫+ = A (3.75), ৭০+ = A- (3.50), ৬৫+ = B+ (3.25),\n          ৬০+ = B (3.00), ৫৫+ = B- (2.75), ৫০+ = C+ (2.50), ৪৫+ = C (2.25), ৪০+ = D (2.00), ৪০-এর নিচে = F (0.00)।\n          আগের সেমিস্টার/বর্ষের সঙ্গে মিলিয়ে হিসাব করতে চাইলে আগের মোট ক্রেডিট ও সিজিপিএ-কে একটি সারি হিসেবে বসাতে পারবেন না — এটি এক বর্ষ/সেমিস্টারের হিসাব।\n        </div>\n      </div>\n      <div class=\"card\" style=\"display:grid;gap:10px;\">\n        <div style=\"font-weight:800;\">রেজাল্ট</div>\n        <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:8px;\">\n          <button class=\"btn btn-primary\" onclick=\"openWebResultPanel('nu')\">🎓 NU রেজাল্ট</button>\n          <button class=\"btn btn-primary\" onclick=\"openWebResultPanel('board')\">🏫 SSC/HSC রেজাল্ট</button>\n        </div>\n        <div id=\"webResultPanel\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n          <div id=\"webResultPanelTitle\" style=\"font-weight:700;font-size:14px;\"></div>\n          <iframe id=\"webResultFrame\" title=\"অফিসিয়াল রেজাল্ট পেজ\" style=\"width:100%;height:520px;border:1px solid var(--border);border-radius:12px;background:#fff;\" loading=\"lazy\"></iframe>\n          <div style=\"display:flex;gap:8px;flex-wrap:wrap;\">\n            <a id=\"webResultExternal\" class=\"btn btn-outline\" href=\"#\" target=\"_blank\" rel=\"noopener\" style=\"flex:1;text-align:center;\">অফিসিয়াল সাইট নতুন ট্যাবে খুলুন ↗</a>\n            <button class=\"btn btn-outline\" onclick=\"closeWebResultPanel()\">বন্ধ করুন</button>\n          </div>\n          <details style=\"font-size:12.5px;color:var(--muted);line-height:1.6;\">\n            <summary style=\"cursor:pointer;font-weight:700;\">জরুরি তথ্য</summary>\n            সব রেজাল্ট অফিসিয়াল সাইট থেকেই আসে — NU: <a href=\"https://results.nu.ac.bd/\" target=\"_blank\" rel=\"noopener\">results.nu.ac.bd</a>,\n            SSC/HSC: <a href=\"https://educationboardresults.gov.bd/\" target=\"_blank\" rel=\"noopener\">educationboardresults.gov.bd</a>।\n            অফিসিয়াল সাইটে captcha আসতে পারে, সেটি নিজে পূরণ করতে হবে; সার্ভার slow হলে এখানেও slow হবে।\n            পেজটি ভেতরে না খুললে উপরের বাটনে নতুন ট্যাবে খুলুন।\n            নিয়ম: <a href=\"/ssc-result\">SSC রেজাল্ট দেখার নিয়ম</a> · <a href=\"/hsc-result\">HSC রেজাল্ট দেখার নিয়ম</a>\n          </details>\n        </div>\n      </div>\n      <div id=\"webEventsCard\" class=\"card hidden\" style=\"display:grid;gap:10px;\">\n        <div style=\"font-weight:800;\">🗓️ পরীক্ষার countdown ও ফরম পূরণের তারিখ</div>\n        <div id=\"webEventsList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n      <div id=\"webJobsCard\" class=\"card hidden\" style=\"display:grid;gap:10px;\">\n        <div style=\"font-weight:800;\">💼 সরকারি চাকরির বিজ্ঞপ্তি</div>\n        <div style=\"font-size:12.5px;color:var(--muted);\">শুধু অফিসিয়াল উৎস (BPSC, Teletalk Alljobs, মন্ত্রণালয়/অধিদপ্তর) থেকে যাচাই করা বিজ্ঞপ্তি।</div>\n        <div id=\"webJobsList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n    </section>\n\n    <section id=\"view-profile\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n      <div class=\"greeting\" style=\"display:flex;align-items:center;gap:14px;\">\n        <div style=\"position:relative;flex-shrink:0;\">\n          <div style=\"width:58px;height:58px;border-radius:999px;background:rgba(255,255,255,.22);border:2px solid rgba(255,255,255,.75);display:grid;place-items:center;overflow:hidden;\">\n            <img id=\"profAvatarImg\" src=\"\" alt=\"Avatar\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" />\n            <svg id=\"profAvatarDefault\" width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"></path>\n              <circle cx=\"12\" cy=\"7\" r=\"4\"></circle>\n            </svg>\n          </div>\n          <button type=\"button\" onclick=\"document.getElementById('profAvatarInput').click()\" title=\"প্রোফাইল ছবি আপলোড\" style=\"position:absolute;right:-4px;bottom:-4px;width:25px;height:25px;border-radius:999px;border:1.5px solid #fff;background:#d96b48;color:#fff;font-size:12px;display:grid;place-items:center;cursor:pointer;padding:0;\">📷</button>\n          <input id=\"profAvatarInput\" type=\"file\" accept=\"image/*\" class=\"hidden\" onchange=\"uploadWebAvatar(event)\" />\n        </div>\n        <div style=\"min-width:0;flex:1;\">\n          <div id=\"profHeaderName\" style=\"font-size:19px;font-weight:800;line-height:1.25;\">গেস্ট শিক্ষার্থী</div>\n          <div id=\"profHeaderStage\" style=\"font-size:13px;opacity:.9;margin-top:4px;\"></div>\n          <div id=\"profAvatarStatus\" style=\"font-size:11.5px;opacity:.9;margin-top:2px;\"></div>\n        </div>\n      </div>\n      <div class=\"card\" style=\"display:grid;gap:10px;\">\n        <div style=\"display:flex;justify-content:space-between;align-items:center;\">\n          <div style=\"font-weight:800;\">আমার প্রস্তুতির অগ্রগতি</div>\n          <div id=\"profReadinessPct\" style=\"font-weight:800;color:var(--blue);\">০%</div>\n        </div>\n        <div class=\"grid-2\">\n          <div style=\"background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:12px;\">\n            <div id=\"profBooksDone\" style=\"font-size:18px;font-weight:800;color:#1d4ed8;\">০/০</div>\n            <div style=\"font-size:12px;color:var(--muted);\">বই সম্পন্ন (টিকমার্ক অনুযায়ী)</div>\n          </div>\n          <div style=\"background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:12px;\">\n            <div id=\"profSuggestionsDone\" style=\"font-size:18px;font-weight:800;color:#d97706;\">০/০</div>\n            <div style=\"font-size:12px;color:var(--muted);\">সাজেশন সম্পন্ন</div>\n          </div>\n        </div>\n        <button id=\"webFinalExamBtn\" class=\"btn btn-outline\" onclick=\"openWebFinalExam()\" disabled>🔒 ১০০% প্রস্তুতি পূর্ণ হলে ফাইনাল পরীক্ষা খুলবে</button>\n        <div id=\"profExamHint\" style=\"font-size:12.5px;color:var(--muted);background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:9px 11px;line-height:1.5;\">\n          নিয়মিত প্রতিটি বই, অধ্যায় ও সাজেশন পড়ে সম্পন্ন করলে আপনার প্রস্তুতির হার বাড়বে। প্রস্তুতি <b>১০০%</b> হলেই এই প্রোফাইল থেকেই <b>ফাইনাল প্রস্তুতিমূলক পরীক্ষা</b> আনলক হবে ও দিতে পারবেন।\n        </div>\n      </div>\n      <div class=\"card\" style=\"display:grid;gap:10px;\">\n        <div style=\"font-weight:800;\">প্রোফাইল ও শিক্ষাবর্ষ পরিবর্তন</div>\n        <div id=\"profSetupNotice\" class=\"hidden\" style=\"background:#fff7ed;border:1.5px solid #f3cfa4;color:#9a3412;border-radius:12px;padding:12px;font-size:13.5px;line-height:1.6;\">\n          <b>👋 স্বাগতম! আগে আপনার কোর্স, বর্ষ ও বিভাগ বেছে নিন।</b><br>\n          কোনো কিছু নিজে থেকে বসানো হয়নি — আপনি যেটা বাছবেন সেটাই সেভ হবে, আর শুধু আপনার কোর্সের নোটিশ ও আপডেটই পাবেন।\n        </div>\n        <div><label>আপনার নাম</label><input id=\"profName\" /></div>\n        <div class=\"grid-2\">\n          <div><label>কোর্স</label><select id=\"profCourse\" onchange=\"syncProfFilters()\"></select></div>\n          <div><label>বর্ষ</label><select id=\"profYear\" onchange=\"syncProfFilters()\"></select></div>\n        </div>\n        <div><label>বিভাগ</label><select id=\"profDept\" onchange=\"renderDegreeSubjectPicker()\"></select></div>\n        <div id=\"profSubjectPickerWrap\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n          <label style=\"margin:0;\">আমার বিষয়সমূহ (Degree — নিজের বিষয়গুলোতে টিক দিন)</label>\n          <div style=\"font-size:12px;color:var(--muted);line-height:1.55;\">টিক দেওয়া বিষয়ের নতুন বই/সাজেশন/প্রশ্ন এলেই শুধু সেই খবর পাবেন। কিছুতে টিক না দিলে সব খবরই পাবেন।</div>\n          <div id=\"profSubjectPicker\" style=\"display:grid;gap:6px;max-height:240px;overflow-y:auto;\"></div>\n        </div>\n        <button class=\"btn btn-primary\" onclick=\"saveWebProfile()\">সংরক্ষণ করুন</button>\n      </div>\n      <div id=\"webBookmarkCard\" class=\"card hidden\" style=\"display:grid;gap:10px;\">\n        <div style=\"font-weight:800;\">🔖 আমার বুকমার্ক</div>\n        <div id=\"webBookmarkList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n      <button id=\"profAuthActionBtn\" class=\"btn btn-outline\" onclick=\"signOutWeb()\">সাইন আউট / লগইন পেজে যান</button>\n      <div class=\"card\" style=\"display:grid;gap:8px;font-size:13.5px;\">\n        <div style=\"font-weight:800;\">গোপনীয়তা ও অ্যাকাউন্ট</div>\n        <div><a href=\"/privacy\">গোপনীয়তা নীতি (Privacy Policy)</a></div>\n        <div><a href=\"/terms\">শর্তাবলি (Terms)</a></div>\n        <div><a href=\"/delete-account\" style=\"color:#b3261e;\">অ্যাকাউন্ট মুছে ফেলুন (Delete account)</a></div>\n        <div style=\"color:var(--muted);\">NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল অ্যাপ নয়।</div>\n      </div>\n    </section>\n\n    <section id=\"view-support\" class=\"hidden\" style=\"display:grid;gap:10px;\">\n      <div style=\"display:flex;align-items:center;gap:10px;\">\n        <div style=\"width:40px;height:40px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-size:19px;\">🎧</div>\n        <div>\n          <div style=\"font-size:16px;font-weight:800;\">সাপোর্ট চ্যাট</div>\n          <div style=\"font-size:12px;color:var(--muted);\">বই, সাজেশন, result, routine — জিজ্ঞেস করুন</div>\n        </div>\n      </div>\n      <div id=\"supportMsgs\" style=\"display:grid;gap:8px;min-height:300px;align-content:start;\"></div>\n      <div style=\"display:flex;gap:6px;flex-wrap:wrap;\">\n        <button class=\"btn btn-outline\" style=\"padding:6px 11px;font-size:12.5px;\" onclick=\"sendSupportChat('বই খুঁজছি')\">📚 বই খুঁজছি</button>\n        <button class=\"btn btn-outline\" style=\"padding:6px 11px;font-size:12.5px;\" onclick=\"sendSupportChat('সাজেশন লাগবে')\">📝 সাজেশন</button>\n        <button class=\"btn btn-outline\" style=\"padding:6px 11px;font-size:12.5px;\" onclick=\"sendSupportChat('রেজাল্ট কবে আসবে?')\">📊 রেজাল্ট</button>\n        <button class=\"btn btn-outline\" style=\"padding:6px 11px;font-size:12.5px;\" onclick=\"sendSupportChat('পরীক্ষার রুটিন')\">🗓️ রুটিন</button>\n        <button class=\"btn btn-outline\" style=\"padding:6px 11px;font-size:12.5px;\" onclick=\"sendSupportChat('নোটিশ')\">🔔 নোটিশ</button>\n      </div>\n      <div style=\"display:flex;gap:8px;\">\n        <input id=\"supportInput\" type=\"text\" placeholder=\"আপনার প্রশ্ন লিখুন…\" style=\"flex:1;\" onkeydown=\"if(event.key==='Enter')sendSupportChat()\" />\n        <button class=\"btn btn-primary\" onclick=\"sendSupportChat()\">পাঠান</button>\n      </div>\n    </section>\n\n    <section id=\"view-exam\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n      <button class=\"btn btn-outline\" onclick=\"switchView('profile')\" style=\"justify-self:start;\">← প্রোফাইলে ফিরে যান</button>\n      <div class=\"greeting\">\n        <div style=\"font-size:20px;font-weight:800;\">ফাইনাল / প্রস্তুতিমূলক পরীক্ষা</div>\n        <div id=\"webExamSubTitle\" style=\"font-size:13px;opacity:.9;margin-top:4px;\"></div>\n      </div>\n      <div id=\"webExamBody\" style=\"display:grid;gap:10px;\"></div>\n    </section>\n  </main>\n\n  <footer style=\"max-width:760px;margin:18px auto 84px;padding:0 16px;text-align:center;font-size:12.5px;color:var(--muted);line-height:1.9;\">\n    <div>NU Study Hub — জাতীয় বিশ্ববিদ্যালয়ের শিক্ষার্থীদের জন্য স্বাধীন পড়াশোনার সহায়ক অ্যাপ; বিশ্ববিদ্যালয়ের অফিসিয়াল অ্যাপ নয়।</div>\n    <div><a href=\"/suggestion\">NU সাজেশন</a> · <a href=\"/notice\">জাতীয় বিশ্ববিদ্যালয় নোটিশ</a> · <a href=\"/routine\">পরীক্ষার রুটিন</a> · <a href=\"/result\">NU রেজাল্ট</a> · <a href=\"/ssc-result\">SSC রেজাল্ট</a> · <a href=\"/hsc-result\">HSC রেজাল্ট</a> · <a href=\"/jobs\">চাকরির বিজ্ঞপ্তি</a></div>\n    <div><a href=\"/privacy\">গোপনীয়তা নীতি</a> · <a href=\"/terms\">শর্তাবলি</a> · <a href=\"/delete-account\">অ্যাকাউন্ট মুছুন</a></div>\n  </footer>\n\n  <nav id=\"bottomNav\" class=\"bottom-nav hidden\">\n    <button class=\"nav-btn active\" onclick=\"switchView('home', this)\">হোম</button>\n    <button class=\"nav-btn\" onclick=\"openNotices(this)\">নোটিশ</button>\n    <button class=\"nav-btn\" onclick=\"switchView('tools', this)\">টুলস</button>\n    <button class=\"nav-btn\" id=\"supportNavBtn\" onclick=\"openSupportChat(this)\">সাপোর্ট</button>\n    <button class=\"nav-btn\" onclick=\"switchView('profile', this)\">প্রোফাইল</button>\n  </nav>\n\n  <!-- Web Adsterra Smartlink Unlock Modal (NEVER loaded in Android APK) -->\n  <div id=\"adModal\" class=\"modal-backdrop\">\n    <div class=\"modal-card\">\n      <div class=\"modal-top\">\n        <div style=\"font-size:22px;font-weight:800;\">বিজ্ঞাপন দেখুন</div>\n        <div id=\"adModalTitle\" style=\"font-size:13px;margin-top:4px;opacity:.92;\"></div>\n      </div>\n      <div style=\"padding:18px;display:grid;gap:12px;\">\n        <div id=\"adCountText\" style=\"font-size:14px;font-weight:700;color:#1e242c;\"></div>\n        <div id=\"adTimerText\" style=\"font-size:13px;color:var(--muted);\">বিজ্ঞাপন দেখলেই সম্পূর্ণ বিনামূল্যে কন্টেন্টটি পড়তে পারবেন।</div>\n        <div style=\"display:flex;gap:10px;\">\n          <button class=\"btn btn-outline\" style=\"flex:1;\" onclick=\"closeAdModal()\">না, ধন্যবাদ</button>\n          <button id=\"adWatchBtn\" class=\"btn btn-primary\" style=\"flex:1.2;\" onclick=\"startWebAdUnlock()\">বিজ্ঞাপন দেখুন ▶</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Brevo Email OTP Reset Modal -->\n  <div id=\"otpModal\" class=\"modal-backdrop\">\n    <div class=\"modal-card\" style=\"padding:18px;display:grid;gap:10px;\">\n      <h3 style=\"margin:0;\">পাসওয়ার্ড রিসেট (ইমেইল OTP)</h3>\n      <input id=\"otpEmail\" type=\"email\" placeholder=\"আপনার নিবন্ধিত ইমেইল\" />\n      <div id=\"otpStep2\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n        <input id=\"otpCode\" placeholder=\"৬-ডিজিটের OTP কোড\" />\n        <input id=\"otpNewPass\" type=\"password\" placeholder=\"নতুন পাসওয়ার্ড\" />\n      </div>\n      <div id=\"otpFeedback\" style=\"font-size:13px;color:var(--teal);\"></div>\n      <div style=\"display:flex;gap:8px;\">\n        <button class=\"btn btn-outline\" style=\"flex:1;\" onclick=\"closeOtpModal()\">বন্ধ করুন</button>\n        <button id=\"otpActionBtn\" class=\"btn btn-primary\" style=\"flex:1;\" onclick=\"submitOtpReset()\">OTP পাঠান</button>\n      </div>\n    </div>\n  </div>\n\n  <script src=\"https://accounts.google.com/gsi/client\" async defer onload=\"if(state.bootstrap)initWebGoogleSignIn()\"></script>\n  <script>\n    const CATS = [\n      { id: \"book\", label: \"বই\", bg: \"#e3efff\", color: \"#1d6fd1\" },\n      { id: \"suggestion\", label: \"সাজেশন\", bg: \"#eef5ee\", color: \"#4d7751\" },\n      { id: \"past_question\", label: \"প্রশ্নব্যাংক\", bg: \"#e3efff\", color: \"#1d4ed8\" },\n      { id: \"super_suggestion\", label: \"আপডেট সুপার সাজেশন\", bg: \"#fbf3dc\", color: \"#c98b14\" },\n      { id: \"incourse\", label: \"ইনকোর্স\", bg: \"#ecf7f6\", color: \"#2c7a7b\" },\n      { id: \"model_test\", label: \"স্পেশাল মডেল টেস্ট\", bg: \"#fbeef1\", color: \"#b84c65\" },\n    ];\n    let state = { bootstrap: null, activeDetail: null, qaSection: \"partA\", pendingMat: null, pendingSub: null, authMode: \"login\", otpSent: false, guestSession: null, revealedPartAIds: new Set() };\n\n    const toBn = (s) => String(s).replace(/[0-9]/g, (d) => \"০১২৩৪৫৬৭৮৯\"[d]);\n    const esc = (v) => String(v ?? \"\").replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\").replace(/\"/g, \"&quot;\").replace(/'/g, \"&#39;\");\n    const idq = (v) => String(v ?? \"\").replace(/[^a-zA-Z0-9_-]/g, \"\");\n    // Markdown table (| a | b | + |---|---|) in question/answer text ->\n    // real <table> like the printed paper (ছক). Cells are always escaped.\n    function mdCellsOf(line) {\n      let t = String(line || \"\").trim();\n      if (t.startsWith(\"|\")) t = t.slice(1);\n      if (t.endsWith(\"|\")) t = t.slice(0, -1);\n      return t.split(\"|\").map((c) => c.trim());\n    }\n    function mdIsTableSep(line) {\n      if (!String(line || \"\").includes(\"-\")) return false;\n      const cells = mdCellsOf(line);\n      return cells.length > 0 && cells.every((c) => /^:?-{1,}:?$/.test(c));\n    }\n    function mdTableHtml(headLine, sepLine, rowLines) {\n      const head = mdCellsOf(headLine);\n      const aligns = mdCellsOf(sepLine).map((c) =>\n        c.startsWith(\":\") && c.endsWith(\":\") ? \"center\" : c.endsWith(\":\") ? \"right\" : \"left\");\n      const cell = (tag, text, idx) =>\n        `<${tag} style=\"text-align:${aligns[idx] || \"left\"}\">${esc(text ?? \"\")}</${tag}>`;\n      return `<span class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr>` +\n        head.map((c, idx) => cell(\"th\", c, idx)).join(\"\") +\n        `</tr></thead><tbody>` +\n        rowLines.map((r) => {\n          const cells = mdCellsOf(r);\n          return `<tr>` + head.map((_, idx) => cell(\"td\", cells[idx], idx)).join(\"\") + `</tr>`;\n        }).join(\"\") +\n        `</tbody></table></span>`;\n    }\n    // Question text: tables become <table>, other lines keep line breaks.\n    function richTextHtml(raw) {\n      const lines = String(raw ?? \"\").split(/\\r?\\n/);\n      const out = [];\n      for (let i = 0; i < lines.length; i++) {\n        if (lines[i].includes(\"|\") && i + 1 < lines.length && mdIsTableSep(lines[i + 1])) {\n          const rows = [];\n          let j = i + 2;\n          while (j < lines.length && lines[j].includes(\"|\") && lines[j].trim()) { rows.push(lines[j]); j++; }\n          out.push(mdTableHtml(lines[i], lines[i + 1], rows));\n          i = j - 1;\n        } else if (lines[i].trim()) {\n          out.push(esc(lines[i].trim()));\n        }\n      }\n      return out.join(\"<br>\");\n    }\n    const fileUrl = (key) => \"/api/files/\" + String(key || \"\").split(\"/\").map(encodeURIComponent).join(\"/\");\n    // Stable per-browser device id: guest unlock claim is recorded on the\n    // server too, so enabling server-side enforcement later won't break web.\n    function webDeviceId() {\n      try {\n        let id = localStorage.getItem(\"nu_web_device_id\") || \"\";\n        if (!id) {\n          id = (window.crypto && crypto.randomUUID)\n            ? crypto.randomUUID()\n            : \"web-\" + Date.now() + \"-\" + Math.random().toString(16).slice(2);\n          localStorage.setItem(\"nu_web_device_id\", id);\n        }\n        return id;\n      } catch { return \"\"; }\n    }\n    function authHeaders(extra) {\n      const sess = getSession();\n      const h = { ...(extra || {}) };\n      const deviceId = webDeviceId();\n      if (deviceId) h[\"X-Device-Id\"] = deviceId;\n      if (sess && !sess.isGuest && sess.token) h[\"Authorization\"] = \"Bearer \" + sess.token;\n      return h;\n    }\n    setInterval(() => {\n      const now = new Date();\n      const clock = document.getElementById(\"liveClock\");\n      const dateEl = document.getElementById(\"todayDate\");\n      if (clock) clock.textContent = toBn(now.toTimeString().slice(0, 8));\n      if (dateEl) dateEl.textContent = now.toLocaleDateString(\"bn-BD\", { weekday: \"long\", year: \"numeric\", month: \"long\", day: \"numeric\" });\n    }, 1000);\n\n    function getSession() {\n      if (state.guestSession) return state.guestSession;\n      try {\n        const s = JSON.parse(localStorage.getItem(\"nu_web_session\") || \"null\");\n        if (s && (s.isGuest || !s.token)) {\n          // Old sessions without a server token are no longer trusted.\n          localStorage.removeItem(\"nu_web_session\");\n          return null;\n        }\n        return s;\n      } catch { return null; }\n    }\n    // Guest profile (Md. 2027-01-02): course/department/year chosen\n    // WITHOUT login, saved on this device (cache). Used for notice\n    // sorting + content filter; merged into the account on login.\n    function getGuestProfile() {\n      try {\n        const g = JSON.parse(localStorage.getItem(\"nu_guest_profile\") || \"null\");\n        return g && g.courseId ? { ...g, isGuest: true } : null;\n      } catch { return null; }\n    }\n    function setSession(session) {\n      if (!session || session.isGuest) {\n        state.guestSession = session || null;\n        localStorage.removeItem(\"nu_web_session\");\n        if (session && session.courseId) {\n          try {\n            localStorage.setItem(\"nu_guest_profile\", JSON.stringify({\n              id: \"guest\", fullName: session.fullName || \"গেস্ট\",\n              courseId: session.courseId,\n              departmentId: session.departmentId || \"\",\n              yearNumber: session.yearNumber || 1,\n              subjectIds: session.subjectIds || [],\n              profileCompleted: !!session.profileCompleted,\n            }));\n          } catch {}\n        }\n        return;\n      }\n      state.guestSession = null;\n      localStorage.setItem(\"nu_web_session\", JSON.stringify(session));\n    }\n\n    function isUnlockedWeb(matId) {\n      const ads = state.bootstrap?.adSettings;\n      if (!ads || !ads.web_ads_enabled) return true;\n      const exp = Number(localStorage.getItem(\"web_unlock_\" + matId) || 0);\n      return Date.now() < exp;\n    }\n\n    // Phase 2: a subject can be offered under several course/department/year\n    // combinations (common subjects such as BA + BSS). Fall back to the\n    // legacy single fields when the server sends no offerings.\n    function subjectMatchesOffering(sub, courseId, deptId, year) {\n      const offerings = Array.isArray(sub?.offerings) && sub.offerings.length\n        ? sub.offerings\n        : [{ course_id: sub?.course_id, department_id: sub?.department_id, year_number: sub?.year_number }];\n      const compulsory = [\"111501\", \"121101\", \"131001\"]\n        .includes(String(sub?.code || \"\"));\n      return offerings.some((o) => {\n        if (Number(o.year_number) !== Number(year)) return false;\n        if (o.course_id !== courseId) return false;\n        // Strict like the app: only this department's subjects\n        // (+ Degree compulsory). general_* never matches.\n        if (String(o.department_id || \"\").startsWith(\"general_\")) {\n          return compulsory;\n        }\n        return o.department_id === deptId || compulsory;\n      });\n    }\n    function deptOptionsHtml(depts) {\n      if (!depts.length) {\n        return `<option value=\"\" disabled selected>এই কোর্স/বর্ষে কোনো বিভাগ যুক্ত নেই</option>`;\n      }\n      return depts.map((d) => `<option value=\"${esc(d.id)}\">${esc(d.name_bn)}</option>`).join(\"\");\n    }\n    function accessLabelWeb(mat) {\n      // Md.'s rule: all content opens after an ad (notice/result excluded).\n      const ads = state.bootstrap?.adSettings;\n      if (ads && !ads.web_ads_enabled) return \"ফ্রি\";\n      return \"🎬 বিজ্ঞাপনে ফ্রি\";\n    }\n    function grantWebUnlock(matId) {\n      const mins = Number(state.bootstrap?.config?.unlockMinutes || state.bootstrap?.adSettings?.unlock_duration_minutes || 240);\n      localStorage.setItem(\"web_unlock_\" + matId, String(Date.now() + mins * 60000));\n      // Android app-এর মতোই server-এ unlock claim (একই account/device,\n      // একই unlock)। Locked cache মুছে দাও যাতে unlock-এর পর পুরনো\n      // খালি response না দেখায়।\n      try { sessionStorage.removeItem(\"mat_detail_\" + matId); sessionStorage.removeItem(\"mat_detail_ts_\" + matId); } catch (e) {}\n      // Server claim for signed-in AND guest (device id), same as app.\n      fetch(\"/api/materials/\" + encodeURIComponent(matId) + \"/unlock\", {\n        method: \"POST\",\n        headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n        body: JSON.stringify({ deviceId: webDeviceId() }),\n      }).catch(function () {});\n    }\n\n\n    // Play Store link: admin panel-এর অ্যাপ সেটিংস থেকে serve-এর সময় বসে।\n    // Link না থাকলে banner দেখাবে, কিন্তু click-এ কোথাও যাবে না।\n    const PLAY_STORE_URL = \"__PLAY_STORE_URL__\";\n    (function initAppInstallBanner() {\n      const banner = document.getElementById(\"appInstallBanner\");\n      const btn = document.getElementById(\"appInstallBtn\");\n      if (!banner || !btn) return;\n      // Dismiss মনে রাখা হয় ৭ দিন; তারপর banner আবার দেখায়। আগের\n      // version-এর স্থায়ী \"1\" dismiss আর মানা হয় না, যাতে banner\n      // চিরদিনের জন্য লুকিয়ে না থাকে। নতুন visitor-এর কাছে সবসময় দেখায়।\n      try {\n        const dismissedAt = Number(localStorage.getItem(\"nu_app_banner_dismissed_at\") || 0);\n        if (dismissedAt && Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000) return;\n      } catch (e) {}\n      if (PLAY_STORE_URL && /^https:\\/\\/play\\.google\\.com\\//.test(PLAY_STORE_URL)) {\n        btn.href = PLAY_STORE_URL;\n        btn.target = \"_blank\";\n        btn.rel = \"noopener noreferrer\";\n      } else {\n        btn.removeAttribute(\"href\");\n        btn.setAttribute(\"aria-disabled\", \"true\");\n        btn.addEventListener(\"click\", function (e) { e.preventDefault(); });\n      }\n      banner.style.display = \"flex\";\n      document.body.classList.add(\"aib-visible\");\n      const close = document.getElementById(\"appInstallClose\");\n      if (close) close.addEventListener(\"click\", function () {\n        banner.style.display = \"none\";\n        document.body.classList.remove(\"aib-visible\");\n        try { localStorage.setItem(\"nu_app_banner_dismissed_at\", String(Date.now())); } catch (e) {}\n      });\n    })();\n\n    function sessionFromUser(u, token) {\n      return {\n        id: u.id,\n        fullName: u.fullName || u.full_name || \"\",\n        email: u.email || \"\",\n        // New Google user: course/department stay EMPTY until they choose.\n        courseId: u.courseId || u.course_id || \"\",\n        departmentId: u.departmentId || u.department_id || \"\",\n        yearNumber: u.yearNumber || u.year_number || 1,\n        profileCompleted: !!(u.profileCompleted ?? (Number(u.profile_completed) === 1)) &&\n          !!(u.courseId || u.course_id) && !!(u.departmentId || u.department_id),\n        subjectIds: Array.isArray(u.subjectIds) ? u.subjectIds : [],\n        avatarUrl: resolveAvatarSrc(u.avatarUrl || u.avatar_r2_key || \"\"),\n        token,\n        isGuest: false,\n      };\n    }\n    function routeAfterAuth(session) {\n      // Merge: account has no course yet but this device has a guest\n      // profile — carry it into the account (Md. 2027-01-02).\n      if (!session.isGuest && !session.courseId) {\n        const g = getGuestProfile();\n        if (g) {\n          session = { ...session, courseId: g.courseId,\n            departmentId: g.departmentId, yearNumber: g.yearNumber,\n            subjectIds: g.subjectIds || [], profileCompleted: true };\n          fetch(\"/api/auth/profile\", {\n            method: \"PUT\",\n            headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n            body: JSON.stringify({ fullName: session.fullName,\n              courseId: g.courseId, departmentId: g.departmentId,\n              yearNumber: g.yearNumber, subjectIds: g.subjectIds || [] }),\n          }).catch(() => {});\n        }\n      }\n      setSession(session);\n      applySessionToUi(session);\n      if (!session.isGuest && !session.profileCompleted) {\n        // Profile setup comes to the front; nothing is defaulted.\n        switchView(\"profile\");\n        const notice = document.getElementById(\"profSetupNotice\");\n        if (notice) notice.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\n      } else {\n        switchView(\"home\");\n      }\n      loadWebNotices();\n      loadWebJobsEvents();\n    }\n\n    // Homepage house-ad banner from bootstrap config.homeBanner\n    // (admin: হোমপেজ ব্যানার). Only https / own R2 image + https/relative\n    // link are honoured; disabled or empty image hides the slot.\n    function renderHomeBanner(b) {\n      const box = document.getElementById(\"homeBanner\");\n      if (!box) return;\n      const hb = (b && (b.config?.homeBanner || b.homeBanner)) || {};\n      const imgUrl = String(hb.imageUrl || \"\").trim();\n      const linkUrl = String(hb.linkUrl || \"\").trim();\n      const imgOk = /^https:\\/\\//i.test(imgUrl) || imgUrl.indexOf(\"/api/files/\") === 0;\n      if (hb.enabled === false || !imgOk) { box.classList.add(\"hidden\"); return; }\n      const img = document.getElementById(\"homeBannerImg\");\n      const a = document.getElementById(\"homeBannerLink\");\n      img.src = imgUrl;\n      if (/^https:\\/\\//i.test(linkUrl) || /^\\/(?!\\/)/.test(linkUrl)) {\n        a.href = linkUrl;\n        if (/^https:\\/\\//i.test(linkUrl)) a.target = \"_blank\";\n        a.style.pointerEvents = \"\";\n      } else {\n        a.removeAttribute(\"href\");\n        a.style.pointerEvents = \"none\";\n      }\n      box.classList.remove(\"hidden\");\n    }\n\n    // Correction 40: প্রশ্নপত্র header-এ শুধু এক লাইনের দ্রষ্টব্য; examNote-এর\n    // ভেতরে repeat হওয়া বিষয়/পত্র/কোড/ক-খ-গ মানের অংশ বাদ।\n    function cleanExamNoteWeb(raw) {\n      const fallback = \"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\";\n      let text = String(raw || \"\").replace(/\\s+/g, \" \").trim().replace(/^\\[+/, \"\").replace(/\\]+$/, \"\").trim();\n      if (!text) return fallback;\n      const idx = text.indexOf(\"দ্রষ্টব্য\");\n      if (idx >= 0) {\n        text = text.slice(idx);\n        const cut = text.search(/ক\\s*[-–—]?\\s*বিভাগ|খ\\s*[-–—]?\\s*বিভাগ|গ\\s*[-–—]?\\s*বিভাগ|বিষয়\\s*কোড|বিষয়\\s*কোড|পূর্ণমান|সময়\\s*[:：]|সময়\\s*[:：]|যেকোনো\\s+\\S+\\s+প্রশ্নের\\s+উত্তর\\s+দাও/);\n        if (cut > 0) text = text.slice(0, cut).trim();\n        const end = text.search(/[।.]/);\n        if (end >= 0) text = text.slice(0, end + 1);\n        text = text.replace(/^দ্রষ্টব্য\\s*[:：]?\\s*/, \"দ্রষ্টব্য: \").trim();\n        if (!/[।.]$/.test(text)) text += \"।\";\n        return text.length > 12 ? text : fallback;\n      }\n      if (/^(n\\.?\\s?b\\.?|note)\\s*[:：]/i.test(text)) return text;\n      return fallback;\n    }\n\n    async function init() {\n      try {\n        const cachedRaw = localStorage.getItem(\"nu_web_bootstrap_cache\");\n        const cachedTs = Number(localStorage.getItem(\"nu_web_bootstrap_ts\") || 0);\n        if (cachedRaw && Date.now() - cachedTs < 180000) {\n          state.bootstrap = JSON.parse(cachedRaw);\n        } else {\n          const res = await fetch(\"/api/bootstrap\");\n          if (!res.ok) throw new Error(\"HTTP \" + res.status);\n          state.bootstrap = await res.json();\n          localStorage.setItem(\"nu_web_bootstrap_cache\", JSON.stringify(state.bootstrap));\n          localStorage.setItem(\"nu_web_bootstrap_ts\", String(Date.now()));\n        }\n      } catch (err) {\n        try {\n          const res = await fetch(\"/api/bootstrap\");\n          if (!res.ok) throw new Error(\"HTTP \" + res.status);\n          state.bootstrap = await res.json();\n        } catch (err2) {\n          console.warn(\"Bootstrap load failed:\", err2);\n          state.bootstrap = { courses: [], departments: [], departmentMappings: [], subjects: [], materials: [], notices: [], adSettings: null };\n        }\n      }\n      const b = state.bootstrap;\n\n      const courseOpts = (b.courses || []).map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n      document.getElementById(\"fCourse\").innerHTML = courseOpts;\n      document.getElementById(\"regCourse\").innerHTML = courseOpts;\n      document.getElementById(\"profCourse\").innerHTML = courseOpts;\n\n      syncRegFilters();\n      renderWebNotices();\n      // Raw ad HTML is intentionally never injected (stored-XSS risk).\n      // The banner slot stays empty until a safe ad integration is added.\n      if (b.adSettings?.app_logo_r2_key) {\n        const img = document.getElementById(\"webLogoImg\");\n        img.src = fileUrl(b.adSettings.app_logo_r2_key);\n        img.style.display = \"block\";\n        document.getElementById(\"webLogoFallback\").style.display = \"none\";\n      }\n      renderHomeBanner(b);\n      updateWebNoticeBadge();\n      initWebGoogleSignIn();\n\n      const session = getSession();\n      if (session) {\n        applySessionToUi(session);\n        if (!session.isGuest && session.profileCompleted === false) {\n          switchView(\"profile\");\n        } else {\n          switchView(\"home\");\n        }\n      } else if (getGuestProfile()) {\n        // Returning guest: saved local profile is the default scope.\n        const guest = getGuestProfile();\n        setSession(guest);\n        applySessionToUi(guest);\n        switchView(\"home\", null, true);\n      } else if (!localStorage.getItem(\"nu_welcome_seen\")) {\n        renderWelcome();\n        switchView(\"welcome\");\n      } else {\n        switchView(\"auth\");\n      }\n      loadWebNotices();\n      loadWebJobsEvents();\n      initWebPushPolling();\n    }\n\n    function updateWebPushButton() {\n      const btn = document.getElementById(\"webPushEnableBtn\");\n      if (!btn || typeof Notification === \"undefined\") return;\n      btn.classList.toggle(\"hidden\", Notification.permission === \"granted\" || Notification.permission === \"denied\");\n    }\n\n    async function enableBrowserPushAlerts() {\n      if (typeof Notification === \"undefined\") return;\n      const perm = await Notification.requestPermission();\n      updateWebPushButton();\n      if (perm === \"granted\") {\n        new Notification(\"NU Study Hub\", { body: \"ডিভাইস পুশ অ্যালার্ট সফলভাবে চালু হয়েছে ✅\" });\n      }\n    }\n\n    function showWebPushToast(title, body) {\n      const box = document.getElementById(\"webPushToast\");\n      if (!box) return;\n      document.getElementById(\"webPushToastTitle\").textContent = title;\n      document.getElementById(\"webPushToastBody\").textContent = body;\n      box.style.display = \"flex\";\n      setTimeout(() => { box.style.display = \"none\"; }, 9000);\n    }\n\n    function openPushToastTarget() {\n      document.getElementById(\"webPushToast\").style.display = \"none\";\n      localStorage.removeItem(\"nu_web_bootstrap_cache\");\n      openNotices();\n    }\n\n    async function pollWebPushFeed() {\n      try {\n        // Targeted feed: guest gets all; signed-in sends course/department/\n        // year + saved subjects so only relevant news arrives.\n        const s = getSession();\n        const params = new URLSearchParams({ limit: \"10\" });\n        if (!s || s.isGuest || !s.courseId) {\n          params.set(\"isGuest\", \"1\");\n        } else {\n          params.set(\"isGuest\", \"0\");\n          params.set(\"courseId\", s.courseId);\n          if (s.departmentId) params.set(\"departmentId\", s.departmentId);\n          if (s.yearNumber) params.set(\"yearNumber\", String(s.yearNumber));\n          if (Array.isArray(s.subjectIds) && s.subjectIds.length) {\n            params.set(\"subjectIds\", s.subjectIds.join(\",\"));\n          }\n        }\n        const res = await fetch(\"/api/push-feed?\" + params.toString(), {\n          cache: \"no-store\", headers: authHeaders(),\n        });\n        if (!res.ok) return;\n        const data = await res.json();\n        const events = data.events || [];\n        if (!events.length) return;\n        const seenRaw = localStorage.getItem(\"nu_web_seen_push_ids\");\n        if (seenRaw === null) {\n          localStorage.setItem(\"nu_web_seen_push_ids\", JSON.stringify(events.map((e) => e.id)));\n          return;\n        }\n        const seen = new Set(JSON.parse(seenRaw || \"[]\"));\n        const unseen = events.filter((e) => e.id && !seen.has(e.id));\n        if (!unseen.length) return;\n        const merged = Array.from(new Set([...events.map((e) => e.id), ...seen])).slice(0, 150);\n        localStorage.setItem(\"nu_web_seen_push_ids\", JSON.stringify(merged));\n        const newest = unseen[0];\n        const toastTitle = unseen.length > 1\n          ? `🔔 ${toBn(unseen.length)}টি নতুন খবর এসেছে`\n          : newest.title_bn;\n        const toastBody = unseen.length > 1\n          ? unseen.slice(0, 3).map((e) => e.title_bn).join(\" • \")\n          : newest.body_bn;\n        showWebPushToast(toastTitle, toastBody);\n        if (typeof Notification !== \"undefined\" && Notification.permission === \"granted\") {\n          try { new Notification(toastTitle, { body: toastBody }); } catch {}\n        }\n        localStorage.removeItem(\"nu_web_bootstrap_cache\");\n        const freshRes = await fetch(\"/api/bootstrap\");\n        if (freshRes.ok) {\n          state.bootstrap = await freshRes.json();\n          localStorage.setItem(\"nu_web_bootstrap_cache\", JSON.stringify(state.bootstrap));\n          localStorage.setItem(\"nu_web_bootstrap_ts\", String(Date.now()));\n          renderSubjects();\n        }\n        loadWebNotices();\n        loadWebJobsEvents();\n      } catch {}\n    }\n\n    function initWebPushPolling() {\n      updateWebPushButton();\n      pollWebPushFeed();\n      setInterval(() => {\n        if (document.visibilityState === \"visible\") pollWebPushFeed();\n      }, 45000);\n    }\n\n    function resolveAvatarSrc(val) {\n      const v = String(val || \"\").trim();\n      if (!v) return \"\";\n      if (v.startsWith(\"data:\") || v.startsWith(\"http\") || v.startsWith(\"/\")) return v;\n      return fileUrl(v);\n    }\n\n    function renderAvatarImgs(src) {\n      const clean = resolveAvatarSrc(src);\n      const hImg = document.getElementById(\"headerAvatarImg\");\n      const hDef = document.getElementById(\"headerAvatarDefault\");\n      const pImg = document.getElementById(\"profAvatarImg\");\n      const pDef = document.getElementById(\"profAvatarDefault\");\n      if (clean) {\n        if (hImg) { hImg.src = clean; hImg.style.display = \"block\"; }\n        if (hDef) hDef.style.display = \"none\";\n        if (pImg) { pImg.src = clean; pImg.style.display = \"block\"; }\n        if (pDef) pDef.style.display = \"none\";\n      } else {\n        if (hImg) { hImg.src = \"\"; hImg.style.display = \"none\"; }\n        if (hDef) hDef.style.display = \"block\";\n        if (pImg) { pImg.src = \"\"; pImg.style.display = \"none\"; }\n        if (pDef) pDef.style.display = \"block\";\n      }\n    }\n\n    function applySessionToUi(session) {\n      const name = session.isGuest ? \"গেস্ট\" : session.fullName;\n      document.getElementById(\"greetingName\").textContent = name;\n      document.getElementById(\"headerAuthBtn\").title = session.isGuest ? \"লগইন / প্রোফাইল\" : name;\n      renderAvatarImgs(session.isGuest ? \"\" : (session.avatarUrl || session.avatar_r2_key || \"\"));\n      document.getElementById(\"profHeaderName\").textContent = session.isGuest ? \"গেস্ট শিক্ষার্থী\" : name;\n      document.getElementById(\"profName\").value = name;\n      if (session.courseId) {\n        document.getElementById(\"fCourse\").value = session.courseId;\n        document.getElementById(\"profCourse\").value = session.courseId;\n      }\n      onFilterChange(\"course\");\n      syncProfFilters();\n      if (session.yearNumber) {\n        document.getElementById(\"fYear\").value = String(session.yearNumber);\n        document.getElementById(\"profYear\").value = String(session.yearNumber);\n        onFilterChange(\"year\");\n      }\n      if (session.departmentId) {\n        document.getElementById(\"fDept\").value = session.departmentId;\n        document.getElementById(\"profDept\").value = session.departmentId;\n        onFilterChange(\"dept\");\n      }\n      // Notice বাছাই filter defaults to the saved profile too.\n      const nfC = document.getElementById(\"nfCourse\");\n      const nfY = document.getElementById(\"nfYear\");\n      if (nfC && session.courseId) nfC.value = session.courseId;\n      if (nfY && session.courseId && session.yearNumber) {\n        nfY.value = String(session.yearNumber);\n      }\n      const incomplete = !session.isGuest && !session.courseId;\n      document.getElementById(\"profHeaderStage\").textContent = incomplete\n        ? \"কোর্স, বর্ষ ও বিভাগ বেছে নিন\"\n        : `${document.getElementById(\"profCourse\").selectedOptions[0]?.text || \"\"} · ${toBn(session.yearNumber || 1)}ম বর্ষ`;\n      document.getElementById(\"profAuthActionBtn\").textContent = session.isGuest ? \"লগইন / অ্যাকাউন্ট খুলুন\" : \"সাইন আউট করুন\";\n      const setupNotice = document.getElementById(\"profSetupNotice\");\n      if (setupNotice) setupNotice.classList.toggle(\"hidden\", !incomplete);\n      renderDegreeSubjectPicker();\n      updateWebProgressStats();\n      renderWebBookmarkList();\n    }\n\n    function getCompletedWebMaterials() {\n      return new Set(JSON.parse(localStorage.getItem(\"web_completed_materials\") || \"[]\"));\n    }\n\n    function toggleWebMaterialDone() {\n      if (!state.activeMatId) return;\n      const done = getCompletedWebMaterials();\n      if (document.getElementById(\"readerDoneCheck\").checked) done.add(state.activeMatId);\n      else done.delete(state.activeMatId);\n      localStorage.setItem(\"web_completed_materials\", JSON.stringify([...done]));\n      updateWebProgressStats();\n      renderSubjects();\n    }\n\n    function updateWebProgressStats() {\n      const b = state.bootstrap; if (!b) return;\n      const s = getSession();\n      const done = getCompletedWebMaterials();\n      const scopedSubjects = (b.subjects || []).filter((x) => !s || subjectMatchesOffering(x, s.courseId, s.departmentId, Number(s.yearNumber || 1)));\n      const scopedIds = new Set(scopedSubjects.map((x) => x.id));\n      const mats = (b.materials || []).filter((m) => !s || scopedIds.has(m.subject_id));\n      const books = mats.filter((m) => m.category === \"book\");\n      const sugs = mats.filter((m) => m.category === \"suggestion\" || m.category === \"super_suggestion\");\n      const bDone = books.filter((m) => done.has(m.id)).length;\n      const sDone = sugs.filter((m) => done.has(m.id)).length;\n      document.getElementById(\"profBooksDone\").textContent = books.length ? `${toBn(bDone)}/${toBn(books.length)}` : \"—\";\n      document.getElementById(\"profSuggestionsDone\").textContent = sugs.length ? `${toBn(sDone)}/${toBn(sugs.length)}` : \"—\";\n      // One progress definition (web + Android): completed chapters over\n      // total chapters of book+suggestion materials in scope; a material\n      // without chapters counts as one unit. No content => 0%, never 0/0.\n      const units = (m) => Math.max(1, Number(m.chapter_count || 0));\n      const required = [...books, ...sugs];\n      const totalUnits = required.reduce((sum, m) => sum + units(m), 0);\n      const doneUnits = required.filter((m) => done.has(m.id)).reduce((sum, m) => sum + units(m), 0);\n      const pct = totalUnits === 0 ? 0 : Math.round((doneUnits * 100) / totalUnits);\n      document.getElementById(\"profReadinessPct\").textContent = toBn(pct) + \"%\";\n      const examBtn = document.getElementById(\"webFinalExamBtn\");\n      const targetSub = scopedSubjects.find((x) => subjectHasMaterials(x.id)) || (b.subjects || []).find((x) => subjectHasMaterials(x.id));\n      if (pct >= 100 && targetSub) {\n        examBtn.disabled = false;\n        examBtn.className = \"btn btn-primary\";\n        examBtn.textContent = \"🏆 ফাইনাল / প্রস্তুতিমূলক পরীক্ষা দিন\";\n        state.examSubject = targetSub;\n      } else {\n        examBtn.disabled = true;\n        examBtn.className = \"btn btn-outline\";\n        examBtn.textContent = `🔒 ১০০% প্রস্তুতি হলে ফাইনাল পরীক্ষা খুলবে (এখন ${toBn(pct)}%)`;\n      }\n    }\n\n    async function openWebFinalExam() {\n      if (!state.examSubject) return;\n      switchView(\"exam\");\n      document.getElementById(\"webExamSubTitle\").textContent = state.examSubject.title_bn;\n      const res = await fetch(\"/api/quiz/\" + encodeURIComponent(state.examSubject.id));\n      const d = await res.json();\n      const qs = d.quizQuestions || [];\n      if (!qs.length) {\n        document.getElementById(\"webExamBody\").innerHTML = `<div class=\"card\">এই বিষয়ের জন্য এখনো ফাইনাল পরীক্ষার প্রশ্ন যোগ করা হয়নি।</div>`;\n        return;\n      }\n      state.activeQuiz = qs;\n      state.examSubmitted = false;\n      const totalSeconds = qs.length * 60;\n      document.getElementById(\"webExamBody\").innerHTML =\n        `<div class=\"card\" style=\"display:flex;justify-content:space-between;align-items:center;\"><b>⏱️ বাকি সময়</b><b id=\"webExamTimer\" style=\"color:var(--blue);font-size:17px;\"></b></div>` +\n        qs.map((q, qi) => {\n        const opts = JSON.parse(q.options_json || \"[]\");\n        return `<div class=\"card\"><b>${toBn(qi+1)}. ${esc(q.question_bn)}</b><div style=\"display:grid;gap:6px;margin-top:8px;\">` +\n          opts.map((o, oi) => `<label style=\"display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;\"><input type=\"radio\" name=\"wq_${qi}\" value=\"${oi}\" style=\"width:auto;\" /><span>${esc(o)}</span></label>`).join(\"\") +\n          `</div></div>`;\n      }).join(\"\") + `<button id=\"webExamSubmitBtn\" class=\"btn btn-primary\" onclick=\"submitWebExam()\">উত্তরপত্র জমা দিন</button><div id=\"webExamResult\" class=\"card hidden\"></div>`;\n      let remain = totalSeconds;\n      const timerEl = document.getElementById(\"webExamTimer\");\n      const renderTimer = () => {\n        if (timerEl) timerEl.textContent = toBn(String(Math.floor(remain / 60)).padStart(2, \"0\")) + \":\" + toBn(String(remain % 60).padStart(2, \"0\"));\n      };\n      renderTimer();\n      clearInterval(state.examTimer);\n      state.examTimer = setInterval(() => {\n        remain -= 1;\n        renderTimer();\n        if (remain <= 0) {\n          clearInterval(state.examTimer);\n          submitWebExam(true);\n        }\n      }, 1000);\n    }\n\n    async function submitWebExam(auto = false) {\n      if (state.examSubmitted) return;\n      state.examSubmitted = true;\n      clearInterval(state.examTimer);\n      const qs = state.activeQuiz || [];\n      const resEl = document.getElementById(\"webExamResult\");\n      resEl.classList.remove(\"hidden\");\n      const s = getSession();\n      if (!s || s.isGuest || !state.examSubject) {\n        state.examSubmitted = false;\n        resEl.innerHTML = `<b style=\"color:#b91c1c;\">স্কোর সেভ করতে আগে লগইন করুন।</b>`;\n        return;\n      }\n      const answers = qs.map((q, qi) => {\n        const sel = document.querySelector(`input[name=\"wq_${qi}\"]:checked`);\n        return { questionId: q.id, selectedIndex: sel ? Number(sel.value) : -1 };\n      });\n      resEl.textContent = \"উত্তরপত্র যাচাই হচ্ছে...\";\n      try {\n        const res = await fetch(\"/api/quiz/submit\", {\n          method: \"POST\",\n          headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n          body: JSON.stringify({ subjectId: state.examSubject.id, answers }),\n        });\n        const d = await res.json().catch(() => ({}));\n        if (!res.ok) throw new Error(d.error || \"জমা দেওয়া যায়নি\");\n        const byId = {};\n        (d.results || []).forEach((r) => { byId[r.questionId] = r; });\n        const detail = qs.map((q, qi) => {\n          const r = byId[q.id] || {};\n          const opts = JSON.parse(q.options_json || \"[]\");\n          const mark = r.correct ? \"✅\" : \"❌\";\n          const correctText = opts[Number(r.correctIndex)] || \"\";\n          return `<div style=\"padding:8px 0;border-top:1px solid var(--border);\"><b>${mark} ${toBn(qi + 1)}. ${esc(q.question_bn)}</b>` +\n            `<div style=\"font-size:13px;margin-top:3px;\">সঠিক উত্তর: ${esc(correctText)}</div>` +\n            (r.explanationBn ? `<div style=\"font-size:12.5px;color:var(--muted);margin-top:2px;\">${esc(r.explanationBn)}</div>` : \"\") +\n            `</div>`;\n        }).join(\"\");\n        resEl.innerHTML = `<b style=\"color:var(--teal);font-size:17px;\">${auto ? \"সময় শেষ — উত্তরপত্র স্বয়ংক্রিয়ভাবে জমা হয়েছে। \" : \"\"}আপনার স্কোর: ${toBn(d.score)}/${toBn(d.totalQuestions)}</b>` + detail;\n        const btn = document.getElementById(\"webExamSubmitBtn\");\n        if (btn) btn.disabled = true;\n      } catch (e) {\n        state.examSubmitted = false;\n        resEl.innerHTML = `<b style=\"color:#b91c1c;\">${esc(e.message || \"জমা দেওয়া যায়নি\")}</b>`;\n      }\n    }\n\n    function setAuthMode(mode) {\n      state.authMode = mode;\n      document.getElementById(\"authTabLogin\").classList.toggle(\"active\", mode === \"login\");\n      document.getElementById(\"authTabRegister\").classList.toggle(\"active\", mode === \"register\");\n      document.getElementById(\"regFields\").classList.toggle(\"hidden\", mode !== \"register\");\n      document.getElementById(\"forgotWrap\").classList.toggle(\"hidden\", mode !== \"login\");\n      document.getElementById(\"authSubmitBtn\").textContent = mode === \"login\" ? \"লগইন করুন\" : \"অ্যাকাউন্ট খুলুন\";\n      document.getElementById(\"authError\").classList.add(\"hidden\");\n    }\n\n    function syncRegFilters() {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const cId = document.getElementById(\"regCourse\").value;\n      const course = b.courses.find((c) => c.id === cId) || b.courses[0];\n      const prevYear = Number(document.getElementById(\"regYear\").value || 1);\n      document.getElementById(\"regYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) => `<option value=\"${i+1}\">${toBn(i+1)}ম বর্ষ</option>`).join(\"\");\n      document.getElementById(\"regYear\").value = String(Math.min(prevYear, course.duration_years || 1));\n      const yr = Number(document.getElementById(\"regYear\").value || 1);\n      const ids = new Set(b.departmentMappings.filter((m) => m.course_id === cId && m.year_number === yr).map((m) => m.department_id));\n      const depts = b.departments.filter((d) => ids.has(d.id));\n      document.getElementById(\"regDept\").innerHTML = deptOptionsHtml(depts);\n    }\n\n    function syncProfFilters() {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const cId = document.getElementById(\"profCourse\").value;\n      const course = b.courses.find((c) => c.id === cId) || b.courses[0];\n      const prevYear = Number(document.getElementById(\"profYear\").value || 1);\n      document.getElementById(\"profYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) => `<option value=\"${i+1}\">${toBn(i+1)}ম বর্ষ</option>`).join(\"\");\n      document.getElementById(\"profYear\").value = String(Math.min(prevYear, course.duration_years || 1));\n      const yr = Number(document.getElementById(\"profYear\").value || 1);\n      const ids = new Set(b.departmentMappings.filter((m) => m.course_id === cId && m.year_number === yr).map((m) => m.department_id));\n      const depts = b.departments.filter((d) => ids.has(d.id));\n      document.getElementById(\"profDept\").innerHTML = deptOptionsHtml(depts);\n      renderDegreeSubjectPicker();\n    }\n\n    const DEGREE_FAMILY_WEB = [\"degree\", \"ba\", \"bss\", \"bbs\", \"bsc\"];\n    function renderDegreeSubjectPicker() {\n      const wrap = document.getElementById(\"profSubjectPickerWrap\");\n      const list = document.getElementById(\"profSubjectPicker\");\n      if (!wrap || !list || !state.bootstrap) return;\n      const courseId = document.getElementById(\"profCourse\").value;\n      const year = Number(document.getElementById(\"profYear\").value || 1);\n      const session = getSession();\n      if (!DEGREE_FAMILY_WEB.includes(courseId) || (session && session.isGuest)) {\n        wrap.classList.add(\"hidden\");\n        list.innerHTML = \"\";\n        return;\n      }\n      const picked = new Set(session?.subjectIds || []);\n      const subs = (state.bootstrap.subjects || []).filter((s) => {\n        const offerings = Array.isArray(s.offerings) && s.offerings.length\n          ? s.offerings\n          : [{ course_id: s.course_id, department_id: s.department_id, year_number: s.year_number }];\n        return offerings.some((o) =>\n          DEGREE_FAMILY_WEB.includes(o.course_id) && Number(o.year_number) === year);\n      });\n      wrap.classList.toggle(\"hidden\", !subs.length);\n      list.innerHTML = subs.map((s) => `\n        <label style=\"display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid var(--border);border-radius:11px;background:#fffdf8;cursor:pointer;margin:0;color:var(--ink);font-weight:600;\">\n          <input type=\"checkbox\" class=\"prof-subject-check\" value=\"${esc(s.id)}\" ${picked.has(s.id) ? \"checked\" : \"\"} style=\"width:17px;height:17px;flex-shrink:0;\" />\n          <span style=\"font-size:13.5px;\">${esc(s.title_bn)}${s.code ? ` <span style=\"color:var(--muted);font-weight:500;\">(${esc(s.code)})</span>` : \"\"}</span>\n        </label>`).join(\"\");\n    }\n\n    async function submitWebAuth() {\n      const errEl = document.getElementById(\"authError\");\n      errEl.classList.add(\"hidden\");\n      if (state.authMode === \"register\") {\n        const regName = document.getElementById(\"regName\").value.trim();\n        const regCourse = document.getElementById(\"regCourse\").value;\n        const regDept = document.getElementById(\"regDept\").value;\n        if (!regName || !regCourse || !regDept) {\n          errEl.textContent = \"নাম, কোর্স, বর্ষ ও বিভাগ সঠিকভাবে বেছে নিন।\";\n          errEl.classList.remove(\"hidden\");\n          return;\n        }\n      }\n      const email = document.getElementById(\"authEmail\").value.trim();\n      const password = document.getElementById(\"authPass\").value;\n      const endpoint = state.authMode === \"login\" ? \"/api/auth/login\" : \"/api/auth/register\";\n      const payload = state.authMode === \"login\"\n        ? { email, password }\n        : {\n            fullName: document.getElementById(\"regName\").value.trim(),\n            email, password,\n            courseId: document.getElementById(\"regCourse\").value,\n            departmentId: document.getElementById(\"regDept\").value,\n            yearNumber: Number(document.getElementById(\"regYear\").value || 1),\n          };\n      const res = await fetch(endpoint, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify(payload) });\n      const data = await res.json();\n      if (!res.ok || !data.user) {\n        errEl.textContent = data.error || \"তথ্য সঠিক নয়\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      const session = sessionFromUser(data.user, data.token);\n      routeAfterAuth(session);\n    }\n\n    function initWebGoogleSignIn() {\n      const clientId = (state.bootstrap?.googleWebClientId || \"\").trim();\n      const host = document.getElementById(\"webGoogleBtnHost\");\n      const fbBtn = document.getElementById(\"webGoogleFallbackBtn\");\n      if (!clientId || !window.google?.accounts?.id) return;\n      try {\n        window.google.accounts.id.initialize({\n          client_id: clientId,\n          callback: handleWebGoogleCredential,\n        });\n        host.innerHTML = \"\";\n        window.google.accounts.id.renderButton(host, {\n          theme: \"outline\", size: \"large\", width: 280, text: \"continue_with\",\n        });\n        fbBtn.classList.add(\"hidden\");\n      } catch (e) { console.warn(\"GSI init:\", e); }\n    }\n\n    function triggerWebGoogleSignIn() {\n      const clientId = (state.bootstrap?.googleWebClientId || \"\").trim();\n      if (!clientId) {\n        alert(\"Continue with Google চালু করতে অ্যাডমিন প্যানেলের সেটিংসে আপনার Google Web Client ID বসিয়ে সেভ করুন।\");\n        return;\n      }\n      if (window.google?.accounts?.id) {\n        initWebGoogleSignIn();\n        window.google.accounts.id.prompt();\n      } else {\n        alert(\"Google সাইন-ইন স্ক্রিপ্ট লোড হচ্ছে, কয়েক সেকেন্ড পর আবার চেষ্টা করুন।\");\n      }\n    }\n\n    async function handleWebGoogleCredential(response) {\n      const errEl = document.getElementById(\"authError\");\n      const fbBtn = document.getElementById(\"webGoogleFallbackBtn\");\n      errEl.classList.add(\"hidden\");\n      if (fbBtn) { fbBtn.disabled = true; fbBtn.style.opacity = \"0.7\"; }\n      try {\n        const res = await fetch(\"/api/auth/google\", {\n          method: \"POST\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ idToken: response.credential }),\n        });\n        const data = await res.json();\n        if (!res.ok || !data.user) {\n          errEl.textContent = data.error || \"Google সাইন-ইন ব্যর্থ হয়েছে\";\n          errEl.classList.remove(\"hidden\");\n          return;\n        }\n        const session = sessionFromUser(data.user, data.token);\n        routeAfterAuth(session);\n      } catch {\n        errEl.textContent = \"Google লগইন সংযোগ ত্রুটি।\";\n        errEl.classList.remove(\"hidden\");\n      } finally {\n        if (fbBtn) { fbBtn.disabled = false; fbBtn.style.opacity = \"1\"; }\n      }\n    }\n\n    // First-open welcome page (Md. 2027-01-02): full page, big\n    // buttons, পরে করব skip. Choice = local guest profile, default\n    // for every filter, nothing locked.\n    const welcomePick = { courseId: \"\", yearNumber: 0, departmentId: \"\" };\n    const WELCOME_COURSE_LABELS = {\n      honours: \"অনার্স\", ba: \"ডিগ্রি BA\", bss: \"ডিগ্রি BSS\",\n      bbs: \"ডিগ্রি BBS\", bsc: \"ডিগ্রি BSc\", masters: \"মাস্টার্স\",\n      prelim_masters: \"প্রিলিমিনারি টু মাস্টার্স\",\n    };\n    function welcomeChip(label, selected, onclick) {\n      return `<button class=\"btn ${selected ? \"\" : \"btn-outline\"}\" style=\"padding:14px 18px;font-size:16px;font-weight:700;border-radius:999px;\" onclick=\"${onclick}\">${esc(label)}</button>`;\n    }\n    function renderWelcome() {\n      const b = state.bootstrap || {};\n      document.getElementById(\"welcomeCourses\").innerHTML =\n        (b.courses || []).map((c) => welcomeChip(\n          WELCOME_COURSE_LABELS[c.id] || c.name,\n          welcomePick.courseId === c.id,\n          `welcomePickCourse('${esc(c.id)}')`)).join(\"\");\n      const course = (b.courses || []).find(\n        (c) => c.id === welcomePick.courseId);\n      document.getElementById(\"welcomeYearWrap\")\n        .classList.toggle(\"hidden\", !course);\n      if (course) {\n        const years = course.duration_years || course.durationYears || 4;\n        document.getElementById(\"welcomeYears\").innerHTML =\n          Array.from({ length: years }, (_, i) => i + 1).map((y) =>\n            welcomeChip(\n              [\"১ম বর্ষ\", \"২য় বর্ষ\", \"৩য় বর্ষ\", \"৪র্থ বর্ষ\"][y - 1] ||\n                toBn(y) + \" বর্ষ\",\n              welcomePick.yearNumber === y,\n              `welcomePickYear(${y})`)).join(\"\");\n      }\n      const showDepts = !!course && welcomePick.yearNumber > 0;\n      document.getElementById(\"welcomeDeptWrap\")\n        .classList.toggle(\"hidden\", !showDepts);\n      if (showDepts) {\n        const ids = new Set((b.departmentMappings || [])\n          .filter((m) => m.course_id === course.id &&\n            m.year_number === welcomePick.yearNumber)\n          .map((m) => m.department_id));\n        const depts = (b.departments || []).filter(\n          (d) => ids.has(d.id) && !String(d.id).startsWith(\"general_\"));\n        document.getElementById(\"welcomeDepts\").innerHTML = depts.length\n          ? depts.map((d) => welcomeChip(\n              d.name_bn, welcomePick.departmentId === d.id,\n              `welcomePickDept('${esc(d.id)}')`)).join(\"\")\n          : `<div style=\"color:var(--muted);\">এই কোর্স-বর্ষের বিভাগ এখনো আসেনি। ‘পরে করব’ চেপে এগিয়ে যাও।</div>`;\n      }\n      document.getElementById(\"welcomeDoneBtn\").disabled =\n        !(welcomePick.courseId && welcomePick.yearNumber &&\n          welcomePick.departmentId);\n    }\n    function welcomePickCourse(id) {\n      welcomePick.courseId = id;\n      welcomePick.yearNumber = 0;\n      welcomePick.departmentId = \"\";\n      renderWelcome();\n    }\n    function welcomePickYear(y) {\n      welcomePick.yearNumber = y;\n      welcomePick.departmentId = \"\";\n      renderWelcome();\n    }\n    function welcomePickDept(id) {\n      welcomePick.departmentId = id;\n      renderWelcome();\n    }\n    function welcomeDone() {\n      const session = {\n        id: \"guest\", fullName: \"গেস্ট\", email: \"\",\n        courseId: welcomePick.courseId,\n        departmentId: welcomePick.departmentId,\n        yearNumber: welcomePick.yearNumber,\n        subjectIds: [], profileCompleted: true, isGuest: true,\n      };\n      localStorage.setItem(\"nu_welcome_seen\", \"1\");\n      setSession(session);\n      applySessionToUi(session);\n      switchView(\"home\", null, true);\n      loadWebNotices();\n      loadWebJobsEvents();\n    }\n    function welcomeSkip() {\n      localStorage.setItem(\"nu_welcome_seen\", \"1\");\n      enterGuestMode();\n    }\n\n    function enterGuestMode() {\n      const session = getGuestProfile() ||\n        { id: \"guest\", fullName: \"গেস্ট\", email: \"\", courseId: \"\", departmentId: \"\", yearNumber: 1, isGuest: true };\n      setSession(session);\n      applySessionToUi(session);\n      switchView(\"home\", null, true);\n    }\n\n    function signOutWeb() {\n      state.guestSession = null;\n      localStorage.removeItem(\"nu_web_session\");\n      renderAvatarImgs(\"\");\n      document.getElementById(\"headerAuthBtn\").title = \"লগইন\";\n      switchView(\"auth\");\n    }\n\n    async function uploadWebAvatar(ev) {\n      const file = ev.target?.files?.[0];\n      if (!file) return;\n      const st = document.getElementById(\"profAvatarStatus\");\n      const s = getSession();\n      if (!s || s.isGuest) {\n        alert(\"স্থায়ীভাবে প্রোফাইল ছবি সেভ করতে আগে লগইন করুন।\");\n        return;\n      }\n      st.textContent = \"ছবি প্রস্তুত হচ্ছে...\";\n      const reader = new FileReader();\n      reader.onload = () => {\n        const img = new Image();\n        img.onload = async () => {\n          const canvas = document.createElement(\"canvas\");\n          const size = 180;\n          canvas.width = size;\n          canvas.height = size;\n          const ctx = canvas.getContext(\"2d\");\n          const minSide = Math.min(img.width, img.height);\n          const sx = (img.width - minSide) / 2;\n          const sy = (img.height - minSide) / 2;\n          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);\n          const dataUrl = canvas.toDataURL(\"image/jpeg\", 0.82);\n          renderAvatarImgs(dataUrl);\n          try {\n            const res = await fetch(\"/api/auth/avatar\", {\n              method: \"POST\",\n              headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n              body: JSON.stringify({ avatarDataUrl: dataUrl }),\n            });\n            const d = await res.json().catch(() => ({}));\n            if (!res.ok || !d.avatarUrl) throw new Error(d.error || \"আপলোড ব্যর্থ হয়েছে\");\n            const updated = { ...s, avatarUrl: d.avatarUrl };\n            setSession(updated);\n            renderAvatarImgs(d.avatarUrl);\n            st.textContent = \"প্রোফাইল ছবি আপলোড হয়েছে ✅\";\n          } catch (e) {\n            renderAvatarImgs(s.avatarUrl || \"\");\n            st.textContent = e.message || \"ছবি আপলোড করা যায়নি, আবার চেষ্টা করুন।\";\n          }\n        };\n        img.src = String(reader.result || \"\");\n      };\n      reader.readAsDataURL(file);\n    }\n\n    function handleHeaderProfileClick() {\n      const session = getSession();\n      if (!session) { switchView(\"auth\"); return; }\n      // Guest too: profile setup works without login, saved on device.\n      switchView(\"profile\");\n    }\n\n    async function saveWebProfile() {\n      const s = getSession() || { id: \"guest\", isGuest: true };\n      const wasIncomplete = !s.isGuest && !s.courseId;\n      const courseId = document.getElementById(\"profCourse\").value;\n      const departmentId = document.getElementById(\"profDept\").value;\n      const yearNumber = Number(document.getElementById(\"profYear\").value || 1);\n      const fullName = document.getElementById(\"profName\").value.trim();\n      if (!fullName || !courseId || !departmentId) {\n        alert(\"নাম, কোর্স, বর্ষ ও বিভাগ সঠিকভাবে বেছে নিন।\");\n        return;\n      }\n      const subjectIds = DEGREE_FAMILY_WEB.includes(courseId)\n        ? [...document.querySelectorAll(\".prof-subject-check:checked\")].map((el) => el.value)\n        : (s.subjectIds || []);\n      const updated = {\n        ...s, fullName, courseId, yearNumber, departmentId,\n        subjectIds, profileCompleted: true,\n      };\n      if (!updated.isGuest) {\n        const res = await fetch(\"/api/auth/profile\", {\n          method: \"PUT\", headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n          body: JSON.stringify({ fullName, courseId, departmentId, yearNumber, subjectIds }),\n        });\n        const d = await res.json().catch(() => ({}));\n        if (!res.ok) {\n          alert(d.error || \"প্রোফাইল সংরক্ষণ করা যায়নি, আবার লগইন করে চেষ্টা করুন।\");\n          return;\n        }\n        if (d.user) {\n          const fresh = sessionFromUser(d.user, updated.token);\n          updated.subjectIds = fresh.subjectIds;\n          if (fresh.avatarUrl) updated.avatarUrl = fresh.avatarUrl;\n        }\n      }\n      setSession(updated);\n      applySessionToUi(updated);\n      loadWebNotices();\n      loadWebJobsEvents();\n      if (wasIncomplete) {\n        alert(\"ধন্যবাদ! প্রোফাইল সম্পূর্ণ হয়েছে ✅\");\n        switchView(\"home\");\n      } else {\n        alert(\"প্রোফাইল সংরক্ষিত হয়েছে!\");\n      }\n    }\n\n    // NU নোটিশ (approved) + legacy নোটিশ একসঙ্গে /api/notices থেকে আসে।\n    // Bootstrap-এ শুধু legacy নোটিশ থাকে, তাই ওটা দিয়ে NU নোটিশ দেখা যেত না।\n    // Guest সব নোটিশ পায়; লগইন করা ছাত্র নিজের কোর্স/বিভাগ/বর্ষের + সবার নোটিশ পায়।\n    async function loadWebNotices() {\n      // Own notices first: profile params sort, never filter. Works\n      // for logged-in and guest-profile (no login) alike.\n      const s = getSession();\n      const prof = (s && s.courseId) ? s : getGuestProfile();\n      let qs = \"\";\n      if (prof && prof.courseId) {\n        const p = new URLSearchParams({ pCourseId: prof.courseId });\n        if (prof.departmentId) p.set(\"pDepartmentId\", prof.departmentId);\n        if (prof.yearNumber) p.set(\"pYearNumber\", String(prof.yearNumber));\n        qs = \"?\" + p.toString();\n      }\n      try {\n        const res = await fetch(\"/api/notices\" + qs, { cache: \"no-store\" });\n        if (!res.ok) throw new Error(\"HTTP \" + res.status);\n        const data = await res.json();\n        state.webNotices = (data.notices || []).map((n) => ({\n          id: n.id, title: n.title || \"\", body: n.body || \"\",\n          sourceUrl: n.sourceUrl || \"\", publishedAt: n.publishedAt || \"\",\n          category: n.category || \"general\", courseId: n.courseId || \"\",\n          departmentId: n.departmentId || \"\",\n          yearNumber: n.yearNumber || null, expiresAt: n.expiresAt || \"\",\n        }));\n      } catch (e) {\n        // Fallback: bootstrap-এর legacy নোটিশ (title_bn/body_bn আকারে)।\n        state.webNotices = (state.bootstrap?.notices || []).map((n) => ({\n          id: n.id, title: n.title_bn || \"\", body: n.body_bn || \"\",\n          sourceUrl: \"\", publishedAt: n.published_at || \"\",\n        }));\n      }\n      renderWebNotices();\n      updateWebNoticeBadge();\n    }\n\n    const WEB_NOTICE_TYPE_LABELS = {\n      admission: \"🎓 ভর্তি\", incourse: \"📚 ইনকোর্স পরীক্ষা\",\n      form: \"📝 ফরম পূরণ\", improvement: \"📝 মানোন্নয়ন ফরম পূরণ\",\n      routine: \"🗓️ পরীক্ষার রুটিন\", admit: \"🎫 প্রবেশপত্র\",\n      centre: \"🏫 পরীক্ষার কেন্দ্র তালিকা\", result: \"🎉 রেজাল্ট\",\n      recheck: \"🔍 খাতা পুনঃনিরীক্ষণ\",\n      registration: \"🪪 রেজিস্ট্রেশন কার্ড সংশোধন\",\n      certificate: \"🎓 সনদ/ট্রান্সক্রিপ্ট\", general: \"🔔 সাধারণ নোটিশ\",\n    };\n    function renderWebNotices() {\n      const list = document.getElementById(\"noticesList\");\n      if (!list) return;\n      // Simple বাছাই filter (course/year/type), like the book filter.\n      // Server already sorted own-profile notices first.\n      const fCourse = document.getElementById(\"nfCourse\")?.value || \"\";\n      const fYear = Number(document.getElementById(\"nfYear\")?.value || 0);\n      const fType = document.getElementById(\"nfType\")?.value || \"\";\n      const DEG = [\"degree\", \"ba\", \"bss\", \"bbs\", \"bsc\"];\n      let notices = state.webNotices || [];\n      if (fCourse) notices = notices.filter((n) => {\n        const cs = String(n.courseId || \"\").split(\",\").filter(Boolean);\n        return !cs.length || cs.includes(fCourse) ||\n          (cs.includes(\"degree\") && DEG.includes(fCourse));\n      });\n      if (fYear) notices = notices.filter(\n        (n) => !n.yearNumber || n.yearNumber === fYear);\n      if (fType) notices = notices.filter((n) => n.category === fType);\n      if (!notices.length) {\n        list.innerHTML = (fCourse || fYear || fType)\n          ? `<div class=\"card\" style=\"color:var(--muted);\">এই বাছাইয়ে কোনো নোটিশ নেই।</div>`\n          : \"\";\n        return;\n      }\n      list.innerHTML = notices.map((n) => `<div class=\"card\"><div style=\"display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;\"><span style=\"background:#e3efff;color:#1d4ed8;padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:700;\">${esc(WEB_NOTICE_TYPE_LABELS[n.category] || \"🔔 নোটিশ\")}</span>${n.expiresAt ? `<span style=\"background:#e0f2fe;color:#0369a1;padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:700;\">⏳ শেষ তারিখ: ${esc(toBn(String(n.expiresAt).slice(0, 10)))}</span>` : \"\"}</div><b>${esc(n.title)}</b>${n.body ? `<p style=\"margin:6px 0 0;color:var(--muted);\">${esc(n.body)}</p>` : \"\"}${n.sourceUrl ? `<p style=\"margin:8px 0 0;\"><a href=\"${esc(n.sourceUrl)}\" target=\"_blank\" rel=\"noopener noreferrer\">মূল নোটিশ দেখুন →</a></p>` : \"\"}</div>`).join(\"\");\n    }\n\n    function updateWebNoticeBadge() {\n      const notices = state.webNotices || [];\n      const seen = new Set(JSON.parse(localStorage.getItem(\"web_seen_notices\") || \"[]\"));\n      const unread = notices.filter((n) => !seen.has(n.id)).length;\n      const badge = document.getElementById(\"webNoticeBadge\");\n      if (unread > 0) { badge.textContent = toBn(unread); badge.classList.remove(\"hidden\"); }\n      else { badge.classList.add(\"hidden\"); }\n    }\n\n    function openNotices(btn) {\n      // লগইন/guest ছাড়া ভেতরে ঢোকা যাবে না: bell চাপলেই guest হয়ে\n      // যাওয়া app-এর নিয়মের বাইরে ছিল। আগে login page, তারপর guest বেছে ঢুকতে হবে।\n      if (!getSession()) { switchView(\"auth\"); return; }\n      loadWebNotices();\n      const ids = (state.webNotices || []).map((n) => n.id);\n      localStorage.setItem(\"web_seen_notices\", JSON.stringify(ids));\n      updateWebNoticeBadge();\n      switchView(\"notices\", btn);\n    }\n\n    function onFilterChange(level) {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const courseId = document.getElementById(\"fCourse\").value;\n      const course = b.courses.find((c) => c.id === courseId) || b.courses[0];\n      if (level === \"course\") {\n        document.getElementById(\"fYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) => `<option value=\"${i+1}\">${toBn(i+1)}ম বর্ষ</option>`).join(\"\");\n      }\n      const year = Number(document.getElementById(\"fYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const deptIds = new Set(b.departmentMappings.filter((m) => m.course_id === courseId && m.year_number === year).map((m) => m.department_id));\n        const depts = b.departments.filter((d) => deptIds.has(d.id));\n        document.getElementById(\"fDept\").innerHTML = deptOptionsHtml(depts);\n      }\n      const deptId = document.getElementById(\"fDept\").value;\n      // খালি বিষয় (০টি সামগ্রী) dropdown-এও লুকানো থাকে, app-এর মতো।\n      const subs = deptId ? b.subjects.filter((s) => subjectMatchesOffering(s, courseId, deptId, year) && subjectHasMaterials(s.id)) : [];\n      document.getElementById(\"fSubject\").innerHTML = `<option value=\"\">সব বিষয়</option>` + subs.map((s) => `<option value=\"${esc(s.id)}\">${esc(s.title_bn)}</option>`).join(\"\");\n      renderSubjects();\n    }\n\n    function subjectHasMaterials(subId) {\n      return (state.bootstrap?.materials || []).some((m) => m.subject_id === subId);\n    }\n\n    function renderSubjects() {\n      const b = state.bootstrap;\n      const courseId = document.getElementById(\"fCourse\").value;\n      const year = Number(document.getElementById(\"fYear\").value || 1);\n      const deptId = document.getElementById(\"fDept\").value;\n      const subId = document.getElementById(\"fSubject\").value;\n      let subs = deptId ? b.subjects.filter((s) => subjectMatchesOffering(s, courseId, deptId, year)) : [];\n      // খালি বিষয় লুকানো (app-এর নিয়ম): সামগ্রী না থাকলে বিষয়ই দেখায় না।\n      subs = subs.filter((s) => subjectHasMaterials(s.id));\n      if (subId) subs = subs.filter((s) => s.id === subId);\n\n      if (!subs.length) {\n        document.getElementById(\"subjectList\").innerHTML = `<div class=\"card\" style=\"text-align:center;padding:24px;\"><b>এই কোর্স, বর্ষ ও বিভাগে এখনো কোনো বই যুক্ত হয়নি</b><div style=\"font-size:13px;color:var(--muted);margin-top:6px;\">নির্বাচিত শিক্ষাবর্ষের পাঠ্যবই ও সাজেশন শীঘ্রই আসছে।</div></div>`;\n        return;\n      }\n\n      const CAT_ICONS = { book: \"📖\", suggestion: \"💡\", past_question: \"❓\", super_suggestion: \"✨\", incourse: \"🎓\", model_test: \"📝\" };\n      document.getElementById(\"subjectList\").innerHTML = subs.map((s) => {\n        const mats = b.materials.filter((m) => m.subject_id === s.id);\n        // খালি category-ও লুকানো: যে category-তে সামগ্রী নেই তার tile নেই।\n        const tiles = CATS.filter((cat) => mats.some((m) => m.category === cat.id)).map((cat) => {\n          const items = mats.filter((m) => m.category === cat.id);\n          const first = items[0];\n          const unlocked = items.length > 0 && items.some((m) => isUnlockedWeb(m.id));\n          return `<button class=\"cat-tile ${first ? \"\" : \"disabled\"}\" onclick=\"${first ? `tapCategoryTile('${idq(s.id)}','${idq(cat.id)}')` : \"\"}\">\n            <div class=\"cat-icon\" style=\"background:${cat.bg};color:${cat.color};\">${CAT_ICONS[cat.id] || \"📘\"}</div>\n            <div style=\"flex:1;min-width:0;\">\n              <div style=\"font-weight:700;font-size:12.5px;line-height:1.25;color:var(--ink);\">${cat.label}</div>\n              <div style=\"font-size:11px;color:${unlocked ? \"#059669\" : \"#6b7280\"};margin-top:1px;\">${toBn(items.length)}টি সামগ্রী${first ? \" · \" + accessLabelWeb(first) : \"\"}</div>\n            </div>\n            <span style=\"color:${first && !unlocked ? cat.color : \"#9ca3af\"};font-size:13px;flex-shrink:0;\">${first && !unlocked ? \"🔒\" : \"⌄\"}</span>\n          </button>`;\n        }).join(\"\");\n        const coverMat = mats.find((m) => m.cover_url);\n        return `<div style=\"display:grid;gap:10px;\">\n          <div style=\"display:flex;align-items:center;gap:8px;\">\n            ${coverMat ? `<img src=\"${esc(coverMat.cover_url)}\" alt=\"\" style=\"width:34px;height:44px;object-fit:cover;border-radius:6px;flex-shrink:0;\" onerror=\"this.remove()\" />` : `<span style=\"width:3.5px;height:18px;border-radius:99px;background:var(--blue);flex-shrink:0;\"></span>`}\n            <div style=\"font-weight:700;font-size:16px;flex:1;\">${esc(s.title_bn)}</div>\n            <div style=\"font-size:11.5px;color:var(--blue);font-weight:600;\">${toBn(year)}ম বর্ষ</div>\n          </div>\n          <div class=\"grid-2\">${tiles}</div>\n        </div>`;\n      }).join(\"\");\n    }\n\n    function tapCategoryTile(subId, catId) {\n      const items = (state.bootstrap?.materials || []).filter((m) => m.subject_id === subId && m.category === catId);\n      if (!items.length) return;\n      if (items.length === 1) {\n        tapMaterial(items[0].id, subId);\n        return;\n      }\n      const sub = state.bootstrap.subjects.find((s) => s.id === subId);\n      const listHtml = items.map((m) => `<button class=\"btn btn-outline\" style=\"width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:10px;\" onclick=\"document.getElementById('catPickModal').style.display='none';tapMaterial('${idq(m.id)}','${idq(subId)}')\"><span style=\"display:flex;align-items:center;gap:9px;min-width:0;\">${m.cover_url ? `<img src=\"${esc(m.cover_url)}\" alt=\"\" style=\"width:30px;height:40px;object-fit:cover;border-radius:5px;flex-shrink:0;\" onerror=\"this.remove()\" />` : \"\"}<span>${esc(m.title_bn)}<span style=\"display:block;font-size:11px;color:var(--muted);\">${accessLabelWeb(m)}${Number(m.chapter_count || 0) ? \" · \" + toBn(m.chapter_count) + \"টি অধ্যায়\" : \"\"}</span></span></span><span style=\"font-size:11.5px;color:var(--muted);flex-shrink:0;\">${isUnlockedWeb(m.id) ? \"পড়ুন →\" : \"🔒\"}</span></button>`).join(\"\");\n      let modal = document.getElementById(\"catPickModal\");\n      if (!modal) {\n        modal = document.createElement(\"div\");\n        modal.id = \"catPickModal\";\n        modal.className = \"modal-backdrop\";\n        document.body.appendChild(modal);\n      }\n      modal.innerHTML = `<div class=\"modal-card\" style=\"padding:16px;display:grid;gap:10px;\"><div style=\"display:flex;justify-content:space-between;align-items:center;\"><b>${esc(sub?.title_bn || \"\")} (${toBn(items.length)}টি)</b><button class=\"btn btn-outline\" style=\"padding:4px 10px;\" onclick=\"document.getElementById('catPickModal').style.display='none'\">✕</button></div>${listHtml}</div>`;\n      modal.style.display = \"grid\";\n    }\n\n    // Admin setting: how many rewarded ads unlock one material (1/2/3).\n    function rewardedAdCountWeb() {\n      const n = Number(state.bootstrap?.adSettings?.rewardedAdCount ??\n        state.bootstrap?.config?.rewardedAdCount ?? 1);\n      return n === 2 || n === 3 ? n : 1;\n    }\n    function webSmartlink() {\n      const link = String(state.bootstrap?.adSettings?.adsterra_smartlink || \"\").trim();\n      return /^https:\\/\\//i.test(link) ? link : \"\";\n    }\n    function openAdModalFor(mat, sub, linkTarget) {\n      state.pendingMat = mat;\n      state.pendingSub = sub;\n      state.pendingLinkTarget = linkTarget || null;\n      document.getElementById(\"adModalTitle\").textContent = mat.title_bn;\n      const btn = document.getElementById(\"adWatchBtn\");\n      const text = document.getElementById(\"adTimerText\");\n      const countEl = document.getElementById(\"adCountText\");\n      state.adWatchRemaining = rewardedAdCountWeb();\n      btn.disabled = false;\n      btn.textContent = \"বিজ্ঞাপন দেখুন ▶\";\n      if (countEl) {\n        countEl.textContent = \"আনলক করতে \" + toBn(state.adWatchRemaining) + \"টি বিজ্ঞাপন দেখতে হবে\";\n      }\n      if (webSmartlink()) {\n        text.textContent = \"আনলক করতে \" + toBn(state.adWatchRemaining) +\n          \"টি বিজ্ঞাপন দেখতে হবে। সবগুলো দেখা শেষ হলেই সম্পূর্ণ বিনামূল্যে কন্টেন্টটি পড়তে পারবেন।\";\n      } else {\n        // No smartlink = no unlock (never grant without an ad).\n        text.textContent = \"বিজ্ঞাপন এখনো সেট করা হয়নি, তাই এখন আনলক করা যাচ্ছে না। কিছুক্ষণ পর আবার চেষ্টা করুন।\";\n        btn.disabled = true;\n      }\n      document.getElementById(\"adModal\").style.display = \"grid\";\n    }\n    function tapMaterial(matId, subId) {\n      const mat = state.bootstrap.materials.find((m) => m.id === matId);\n      const sub = state.bootstrap.subjects.find((s) => s.id === subId);\n      if (isUnlockedWeb(matId)) { openReader(mat, sub); return; }\n      openAdModalFor(mat, sub, null);\n    }\n\n    function startWebAdUnlock() {\n      if (state.adTimer) return; // double-click guard\n      const smartlink = webSmartlink();\n      const text = document.getElementById(\"adTimerText\");\n      if (!smartlink) {\n        text.textContent = \"বিজ্ঞাপন এখনো সেট করা হয়নি, তাই আনলক করা যাচ্ছে না।\";\n        return;\n      }\n      window.open(smartlink, \"_blank\", \"noopener\");\n      let secs = Math.min(Math.max(Number(state.bootstrap?.adSettings?.ad_duration_seconds || 10) || 10, 5), 60);\n      const btn = document.getElementById(\"adWatchBtn\");\n      btn.disabled = true;\n      btn.textContent = \"অপেক্ষা করুন…\";\n      text.textContent = `বিজ্ঞাপন চলছে — বাকি: ${toBn(secs)} সেকেন্ড... (এই পেজটি খোলা রাখুন)`;\n      state.adTimer = setInterval(() => {\n        secs -= 1;\n        if (secs > 0) {\n          text.textContent = `আনলক হতে বাকি: ${toBn(secs)} সেকেন্ড... (এই পেজটি খোলা রাখুন)`;\n          return;\n        }\n        clearInterval(state.adTimer);\n        state.adTimer = null;\n        state.adWatchRemaining = Math.max(0, Number(state.adWatchRemaining || 1) - 1);\n        if (state.adWatchRemaining > 0) {\n          // More ads required: wait for the next tap (window.open must\n          // stay inside a click handler or popup blockers stop it).\n          btn.disabled = false;\n          btn.textContent = \"পরের বিজ্ঞাপন দেখুন ▶\";\n          const countEl = document.getElementById(\"adCountText\");\n          if (countEl) {\n            countEl.textContent = \"আনলক করতে আরও \" + toBn(state.adWatchRemaining) + \"টি বিজ্ঞাপন দেখতে হবে\";\n          }\n          text.textContent = \"একটি বিজ্ঞাপন দেখা হয়েছে। আনলক করতে আরও \" +\n            toBn(state.adWatchRemaining) + \"টি বিজ্ঞাপন দেখতে হবে — নিচের বাটনে চাপ দিন।\";\n          return;\n        }\n        btn.disabled = false;\n        btn.textContent = \"বিজ্ঞাপন দেখুন ▶\";\n        const mat = state.pendingMat;\n        const sub = state.pendingSub;\n        const linkTarget = state.pendingLinkTarget;\n        state.pendingLinkTarget = null;\n        grantWebUnlock(mat.id);\n        closeAdModal();\n        renderSubjects();\n        openReader(mat, sub, linkTarget);\n      }, 1000);\n    }\n\n    function closeAdModal() {\n      state.adWatchRemaining = 0;\n      // Closing the modal stops the timer: no background unlock.\n      if (state.adTimer) {\n        clearInterval(state.adTimer);\n        state.adTimer = null;\n      }\n      const btn = document.getElementById(\"adWatchBtn\");\n      if (btn) { btn.disabled = false; btn.textContent = \"বিজ্ঞাপন দেখুন ▶\"; }\n      document.getElementById(\"adModal\").style.display = \"none\";\n    }\n\n    function handleWebReaderBack() {\n      if (state.returnFromLink) {\n        const ret = state.returnFromLink;\n        state.returnFromLink = null;\n        const m = (state.bootstrap?.materials || []).find((x) => x.id === ret.matId);\n        const s = (state.bootstrap?.subjects || []).find((x) => x.id === m?.subject_id);\n        if (m) {\n          openReader(m, s, { chapterId: ret.chapterId, sectionPart: ret.section });\n          return;\n        }\n      }\n      switchView(\"home\");\n    }\n\n    function jumpToLinkedBook(targetMatId, targetChId, targetSec, targetQIdx) {\n      const m = (state.bootstrap?.materials || []).find((x) => x.id === targetMatId);\n      if (!m) { alert(\"সংশ্লিষ্ট বইটি এখনো পাওয়া যায়নি।\"); return; }\n      const s = (state.bootstrap?.subjects || []).find((x) => x.id === m.subject_id);\n      state.returnFromLink = {\n        matId: state.activeMatId,\n        chapterId: document.getElementById(\"readerChapterSelect\")?.value || \"\",\n        section: state.qaSection,\n      };\n      const targetObj = {\n        chapterId: targetChId || \"\",\n        sectionPart: targetSec || \"partB\",\n        questionIdx: Number.isFinite(Number(targetQIdx)) && Number(targetQIdx) >= 0 ? Number(targetQIdx) : null,\n      };\n      if (isUnlockedWeb(m.id)) {\n        openReader(m, s, targetObj);\n        return;\n      }\n      openAdModalFor(m, s, targetObj);\n    }\n\n    async function openReader(mat, sub, linkTarget) {\n      state.activeMatId = mat.id;\n      state.revealedPartAIds = new Set();\n      state.highlightQuestionIdx = linkTarget?.questionIdx ?? null;\n      document.getElementById(\"readerBackBtn\").textContent = state.returnFromLink ? \"← প্রশ্নব্যাংকে ফিরে যান\" : \"← ফিরে যান\";\n      const isPqInit = mat.category === \"past_question\";\n      document.getElementById(\"readerTitleCard\").classList.toggle(\"hidden\", isPqInit);\n      document.getElementById(\"readerDoneWrap\").classList.toggle(\"hidden\", isPqInit);\n      document.getElementById(\"readerDoneCheck\").checked = getCompletedWebMaterials().has(mat.id);\n      switchView(\"reader\");\n      // Md 2027-01-02: heading = subject + পত্র + code; paper title\n      // small in subtitle; no \"— প্রশ্ন ও উত্তর\".\n      const subTitle = String(sub?.title_bn || \"\");\n      const headPart = subTitle.split(\" — \")[0].trim();\n      const paperPart = subTitle.includes(\" — \") ? subTitle.split(\" — \").slice(1).join(\" — \").trim() : \"\";\n      const codePart = String(sub?.code || \"\").trim();\n      document.getElementById(\"readerTitle\").textContent = headPart\n        ? (codePart && !headPart.includes(codePart) ? `${headPart} (${codePart})` : headPart)\n        : String(mat.title_bn || \"\").replace(/\\s*[—-]\\s*প্রশ্ন ও উত্তর\\s*$/, \"\").trim();\n      const paperBmBtn = document.getElementById(\"readerPaperBmBtn\");\n      if (paperBmBtn) {\n        paperBmBtn.classList.toggle(\"hidden\", mat.category !== \"model_test\");\n        paperBmBtn.style.opacity = getWebBookmarks().some((b) => b.key === webBookmarkKey(mat.id, \"\", \"paper\", -1)) ? \"1\" : \".4\";\n      }\n      const pagesPart = (!isPqInit && Number(mat.page_count || 0) > 0) ? `${toBn(mat.page_count)} পৃষ্ঠা · ` : \"\";\n      const courseName = (state.bootstrap?.courses || []).find((c) => c.id === sub?.course_id)?.title_bn || \"\";\n      const deptName = (state.bootstrap?.departments || []).find((d) => d.id === sub?.department_id)?.title_bn || \"\";\n      const yearPart = sub?.year_number ? `${[\"\",\"১ম\",\"২য়\",\"৩য়\",\"৪র্থ\",\"৫ম\"][Number(sub.year_number)] || toBn(sub.year_number)} বর্ষ` : \"\";\n      document.getElementById(\"readerMeta\").textContent = [paperPart, deptName, yearPart, courseName].filter(Boolean).join(\" · \")\n        + (pagesPart || mat.download_count ? ` · ${pagesPart}${toBn(mat.download_count)} বার পড়া হয়েছে` : \"\");\n      const matCacheKey = \"mat_detail_\" + mat.id;\n      const matTsKey = \"mat_detail_ts_\" + mat.id;\n      const cachedMat = sessionStorage.getItem(matCacheKey);\n      const cachedMatTs = Number(sessionStorage.getItem(matTsKey) || 0);\n      if (cachedMat && Date.now() - cachedMatTs < 600000) {\n        state.activeDetail = JSON.parse(cachedMat);\n      } else {\n        const res = await fetch(\"/api/materials/\" + encodeURIComponent(mat.id), { headers: authHeaders() });\n        state.activeDetail = await res.json();\n        if (!state.activeDetail.locked) {\n          try {\n            sessionStorage.setItem(matCacheKey, JSON.stringify(state.activeDetail));\n            sessionStorage.setItem(matTsKey, String(Date.now()));\n          } catch {}\n        }\n      }\n      if (state.activeDetail && state.activeDetail.locked) {\n        // Server enforcement (when Md. enables it): show ad unlock, not\n        // an empty reader. Guest device claim makes this pass after ad.\n        document.getElementById(\"readerBody\").innerHTML =\n          `<div class=\"card\" style=\"text-align:center;padding:24px;\"><b>🔒 এই কন্টেন্ট বিজ্ঞাপন দেখে খুলবে</b><div style=\"font-size:13px;color:var(--muted);margin-top:6px;\">নোটিশ ও রেজাল্ট ছাড়া সব কন্টেন্টই বিজ্ঞাপনে ফ্রি।</div></div>`;\n        document.getElementById(\"readerChaptersCard\").classList.add(\"hidden\");\n        openAdModalFor(mat, sub, linkTarget || null);\n        return;\n      }\n      const isPq = mat.category === \"past_question\";\n      let ch = [...(state.activeDetail.chapters || [])];\n      if (isPq) ch.sort((a, b) => Number(b.chapter_number) - Number(a.chapter_number));\n      const card = document.getElementById(\"readerChaptersCard\");\n      document.getElementById(\"readerChapterLabel\").textContent = isPq ? \"📅 পরীক্ষার সাল নির্বাচন করুন\" : \"অধ্যায় নির্বাচন করুন\";\n      document.getElementById(\"readerSectionGrid\").classList.toggle(\"hidden\", isPq || String(mat.title_bn || \"\").includes(\"121101\"));\n      document.getElementById(\"webSecSubA\").textContent = isPq ? \"অতি সংক্ষিপ্ত\" : \"জ্ঞানমূলক\";\n      document.getElementById(\"webSecSubB\").textContent = isPq ? \"সংক্ষিপ্ত প্রশ্ন\" : \"সংক্ষিপ্ত\";\n      document.getElementById(\"webSecSubC\").textContent = isPq ? \"রচনামূলক\" : \"বিস্তারিত\";\n      if (ch.length) {\n        card.classList.remove(\"hidden\");\n        const singleChapter = ch.length <= 1;\n        document.getElementById(\"readerChapterLabel\").classList.toggle(\"hidden\", singleChapter);\n        document.getElementById(\"readerChapterSelect\").classList.toggle(\"hidden\", singleChapter);\n        const sel = document.getElementById(\"readerChapterSelect\");\n        sel.innerHTML = ch.map((c) => `<option value=\"${esc(c.id)}\">${esc(c.title_bn)}</option>`).join(\"\");\n        if (linkTarget?.chapterId && ch.some((c) => c.id === linkTarget.chapterId)) {\n          sel.value = linkTarget.chapterId;\n        }\n      } else { card.classList.add(\"hidden\"); }\n      if (linkTarget?.sectionPart) {\n        state.qaSection = linkTarget.sectionPart;\n        document.querySelectorAll(\".sec-btn\").forEach((b) => {\n          b.classList.toggle(\"active\", (b.getAttribute(\"onclick\") || \"\").includes(\"'\" + linkTarget.sectionPart + \"'\"));\n        });\n      }\n      renderReaderSection();\n      if (state.highlightQuestionIdx !== null) {\n        setTimeout(() => {\n          const targetCard = document.getElementById(\"qaCard_\" + state.highlightQuestionIdx);\n          if (targetCard) targetCard.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\n        }, 80);\n      }\n    }\n\n    function selectQaSection(sec, btn) {\n      state.qaSection = sec;\n      state.highlightQuestionIdx = null;\n      document.querySelectorAll(\".sec-btn\").forEach((b) => b.classList.remove(\"active\"));\n      btn.classList.add(\"active\");\n      renderReaderSection();\n    }\n\n    function formatGuideBookParagraphs(rawText) {\n      const blocks = String(rawText || \"\").split(/\\r?\\n/).map((s) => s.trim()).filter(Boolean);\n      if (!blocks.length) return \"\";\n      const parts = [];\n      for (let i = 0; i < blocks.length; i++) {\n        const line = blocks[i];\n        if (line.includes(\"|\") && i + 1 < blocks.length && mdIsTableSep(blocks[i + 1])) {\n          const rows = [];\n          let j = i + 2;\n          while (j < blocks.length && blocks[j].includes(\"|\")) { rows.push(blocks[j]); j++; }\n          parts.push(mdTableHtml(line, blocks[i + 1], rows));\n          i = j - 1;\n          continue;\n        }\n        parts.push((() => {\n        const mt = i === 0 ? \"0\" : \"5px\";\n        if (line.startsWith(\"##\")) {\n          return `<div style=\"font-weight:800;font-size:14.5px;color:#264e43;margin-top:${i === 0 ? \"0\" : \"12px\"};margin-bottom:4px;\">${esc(line.replace(/^##+\\s*/, \"\"))}</div>`;\n        }\n        const colonIdx = line.indexOf(\":\");\n        if (colonIdx > 1 && colonIdx <= 28 && !line.startsWith(\"http\")) {\n          const head = line.slice(0, colonIdx + 1);\n          const rest = line.slice(colonIdx + 1).trim();\n          return `<p style=\"margin:${mt} 0 5px;font-size:14.5px;line-height:1.62;color:#1e242c;unicode-bidi:plaintext;text-align:start;overflow-wrap:anywhere;\"><b style=\"color:#264e43;\">${esc(head)}</b> ${esc(rest)}</p>`;\n        }\n        return `<p style=\"margin:${mt} 0 5px;font-size:14.5px;line-height:1.62;color:#1e242c;unicode-bidi:plaintext;text-align:start;overflow-wrap:anywhere;\">${esc(line)}</p>`;\n        })());\n      }\n      return parts.join(\"\");\n    }\n\n    function renderEyeIconSvg(isOpen) {\n      return isOpen\n        ? `<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>`\n        : `<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>`;\n    }\n\n    function toggleWebPartAAnswer(key) {\n      if (state.revealedPartAIds.has(key)) state.revealedPartAIds.delete(key);\n      else state.revealedPartAIds.add(key);\n      renderReaderSection();\n    }\n\n    function toggleAllWebPartAAnswers(chId, total) {\n      let allVisible = total > 0;\n      for (let i = 0; i < total; i++) {\n        if (!state.revealedPartAIds.has(`${idq(chId)}_${i}`)) { allVisible = false; break; }\n      }\n      for (let i = 0; i < total; i++) {\n        if (allVisible) state.revealedPartAIds.delete(`${idq(chId)}_${i}`);\n        else state.revealedPartAIds.add(`${idq(chId)}_${i}`);\n      }\n      renderReaderSection();\n    }\n\n    // Bookmark শুধু বই ও সাজেশনে (সুপার সাজেশনসহ); প্রশ্নব্যাংকে bookmark নেই।\n    function isBookmarkableCategory(cat) {\n      return cat === \"book\" || cat === \"suggestion\" || cat === \"super_suggestion\";\n    }\n    function getWebBookmarks() {\n      try { return JSON.parse(localStorage.getItem(\"web_bookmarks\") || \"[]\"); } catch (e) { return []; }\n    }\n    function webBookmarkKey(matId, chId, section, idx) {\n      return [matId, chId, section, idx].join(\"|\");\n    }\n    function toggleWebBookmark(key, question) {\n      const list = getWebBookmarks();\n      const at = list.findIndex((b) => b.key === key);\n      if (at >= 0) list.splice(at, 1);\n      else list.unshift({ key, matId: state.activeMatId, question: String(question || \"\").slice(0, 300), matTitle: state.activeDetail?.material?.title_bn || \"\" });\n      try { localStorage.setItem(\"web_bookmarks\", JSON.stringify(list.slice(0, 200))); } catch (e) {}\n      renderReaderSection();\n      renderWebBookmarkList();\n    }\n    // Whole-paper bookmark (Md. 2027-01-02): top-corner icon on the\n    // question-bank / model-test paper page bookmarks the whole\n    // paper/year; it shows in the bookmark list.\n    function toggleWebPaperBookmark(chId) {\n      const mat = state.activeDetail?.material;\n      if (!mat) return;\n      const chapterId = chId || \"\";\n      const key = webBookmarkKey(mat.id, chapterId, \"paper\", -1);\n      const list = getWebBookmarks();\n      const at = list.findIndex((b) => b.key === key);\n      if (at >= 0) list.splice(at, 1);\n      else {\n        const sub = (state.bootstrap?.subjects || []).find((s) => s.id === mat.subject_id);\n        const ch = (state.activeDetail?.chapters || []).find((c) => c.id === chapterId);\n        const year = (String(ch?.title_bn || \"\").replace(/[০-৯]/g, (d) => \"০১২৩৪৫৬৭৮৯\".indexOf(d)).match(/20\\d\\d/) || [])[0];\n        const catLabel = (CATS.find((c) => c.id === mat.category) || {}).label || mat.category;\n        const label = (sub?.title_bn || mat.title_bn) + \" — \" + catLabel +\n          (year ? \" (\" + toBn(year) + \")\" : ch?.title_bn ? \" — \" + ch.title_bn : \"\");\n        list.unshift({ key, matId: mat.id, chapterId, question: label, matTitle: mat.title_bn });\n      }\n      try { localStorage.setItem(\"web_bookmarks\", JSON.stringify(list.slice(0, 200))); } catch (e) {}\n      renderReaderSection();\n      renderWebBookmarkList();\n      const btn = document.getElementById(\"readerPaperBmBtn\");\n      if (btn) btn.style.opacity = getWebBookmarks().some((b) => b.key === webBookmarkKey(mat.id, \"\", \"paper\", -1)) ? \"1\" : \".4\";\n    }\n    function renderWebBookmarkList() {\n      const card = document.getElementById(\"webBookmarkCard\");\n      const listEl = document.getElementById(\"webBookmarkList\");\n      if (!card || !listEl) return;\n      const list = getWebBookmarks();\n      card.classList.toggle(\"hidden\", !list.length);\n      listEl.innerHTML = list.map((b) => `<button class=\"btn btn-outline\" style=\"text-align:left;display:grid;gap:2px;\" onclick=\"openWebBookmark('${idq(b.matId)}','${idq(b.chapterId || \"\")}')\"><span style=\"font-weight:700;\">${esc(b.question || b.matTitle)}</span><span style=\"font-size:12px;color:var(--muted);\">${esc(b.matTitle)}</span></button>`).join(\"\");\n    }\n    function openWebBookmark(matId, chapterId) {\n      const mat = (state.bootstrap?.materials || []).find((m) => m.id === matId);\n      if (!mat) { alert(\"সংশ্লিষ্ট উপকরণটি এখন পাওয়া যাচ্ছে না।\"); return; }\n      const sub = (state.bootstrap?.subjects || []).find((s) => s.id === mat.subject_id);\n      const target = chapterId ? { chapterId } : null;\n      if (isUnlockedWeb(mat.id)) { openReader(mat, sub, target); return; }\n      openAdModalFor(mat, sub, target);\n    }\n    // সাল badge শুধু বই/সাজেশনে; admin switch (config) বন্ধ থাকলে দেখায় না।\n    function webYearBadgeHtml(qa, category) {\n      if (!isBookmarkableCategory(category)) return \"\";\n      const cfg = state.bootstrap?.config;\n      if (category === \"book\" && cfg && cfg.yearBadgeBook === false) return \"\";\n      if (category !== \"book\" && cfg && cfg.yearBadgeSuggestion === false) return \"\";\n      const years = Array.isArray(qa?.examYears) ? qa.examYears.filter((y) => Number(y) > 0) : [];\n      if (!years.length) return \"\";\n      return `<span style=\"color:#b07d10;font-size:12px;font-weight:800;white-space:nowrap;\">${years.map((y) => toBn(y)).join(\", \")}</span>`;\n    }\n    // \"মতামত জানান\" প্রতি প্রশ্নে নয় — reader-এর একদম নিচে একটাই।\n    function webErrorReportHtml() {\n      const cfg = state.bootstrap?.config;\n      if (cfg && cfg.errorReportEnabled === false) return \"\";\n      return `<div class=\"card\" style=\"background:#fffdf8;display:grid;gap:8px;\">\n        <div style=\"font-weight:800;\">💬 মতামত জানান</div>\n        <div style=\"font-size:12.5px;color:var(--muted);line-height:1.55;\">কোনো প্রশ্ন বা উত্তরে ভুল পেলে এখানে লিখে জানান — কোন প্রশ্নের কোথায় ভুল, সেটা লিখলেই হবে। যাচাই করে ঠিক করা হবে।</div>\n        <textarea id=\"webErrorReportText\" rows=\"3\" placeholder=\"যেমন: ক বিভাগের ৩ নম্বর প্রশ্নের উত্তর ভুল মনে হচ্ছে, সঠিক উত্তর হবে... অথবা যেকোনো মতামত লিখুন\" oninput=\"state.errorReportDraft = this.value\">${esc(state.errorReportDraft || \"\")}</textarea>\n        <button class=\"btn btn-outline\" id=\"webErrorReportBtn\" onclick=\"submitWebErrorReport()\">মতামত পাঠান</button>\n        <div id=\"webErrorReportStatus\" style=\"font-size:13px;color:var(--muted);\"></div>\n      </div>`;\n    }\n    async function submitWebErrorReport() {\n      const textEl = document.getElementById(\"webErrorReportText\");\n      const statusEl = document.getElementById(\"webErrorReportStatus\");\n      const btn = document.getElementById(\"webErrorReportBtn\");\n      const details = String(textEl?.value || \"\").trim();\n      if (!details) { if (statusEl) statusEl.textContent = \"আগে ভুলের বিবরণ লিখুন।\"; return; }\n      if (btn) btn.disabled = true;\n      try {\n        const res = await fetch(\"/api/error-reports\", {\n          method: \"POST\",\n          headers: authHeaders({ \"Content-Type\": \"application/json\" }),\n          body: JSON.stringify({\n            materialId: state.activeMatId || \"\",\n            chapterId: document.getElementById(\"readerChapterSelect\")?.value || \"\",\n            question: state.activeDetail?.material?.title_bn || \"\",\n            details,\n          }),\n        });\n        const data = await res.json().catch(() => ({}));\n        if (!res.ok) throw new Error(data.error || \"পাঠানো যায়নি\");\n        state.errorReportDraft = \"\";\n        if (textEl) textEl.value = \"\";\n        if (statusEl) statusEl.textContent = \"✅ ধন্যবাদ! ভুলের খবর পৌঁছেছে, যাচাই করে ঠিক করা হবে।\";\n      } catch (e) {\n        if (statusEl) statusEl.textContent = \"⚠️ \" + e.message + \" — কিছুক্ষণ পর আবার চেষ্টা করুন।\";\n      } finally {\n        if (btn) btn.disabled = false;\n      }\n    }\n\n    function renderReaderSection() {\n      const d = state.activeDetail; if (!d) return;\n      const chId = document.getElementById(\"readerChapterSelect\").value;\n      const isPq = d.material?.category === \"past_question\";\n      let html = \"\";\n      if (isPq) {\n        const activeCh = (d.chapters || []).find((c) => c.id === chId);\n        let meta = {};\n        try {\n          const parsed = JSON.parse(String(activeCh?.intro_bn || \"\").trim() || \"{}\");\n          if (parsed && typeof parsed === \"object\" && !Array.isArray(parsed)) meta = parsed;\n        } catch {}\n        const pqSections = [\n          { key: \"partA\", title: meta.partATitle || \"ক-বিভাগ\", note: meta.partANote || \"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\", marks: meta.partAMarks || \"১ × ১০ = ১০\", showAns: true },\n          { key: \"partB\", title: meta.partBTitle || \"খ-বিভাগ\", note: meta.partBNote || \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\", marks: meta.partBMarks || \"৪ × ৫ = ২০\", showAns: false },\n          { key: \"partC\", title: meta.partCTitle || \"গ-বিভাগ\", note: meta.partCNote || \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\", marks: meta.partCMarks || \"১০ × ৫ = ৫০\", showAns: false },\n        ];\n        const bnLetters = [\"ক\",\"খ\",\"গ\",\"ঘ\",\"ঙ\",\"চ\",\"ছ\",\"জ\",\"ঝ\",\"ঞ\",\"ট\",\"ঠ\",\"ড\",\"ঢ\",\"ণ\",\"ত\",\"থ\",\"দ\",\"ধ\",\"ন\"];\n        const hidePartA = state.bootstrap?.adSettings?.hide_part_a_answers === undefined ? true : !!state.bootstrap.adSettings.hide_part_a_answers;\n        let bodySections = \"\";\n        let runningQNum = 2;\n        pqSections.forEach((sec) => {\n          const pages = (d.qaPages || []).filter((p) => p.chapter_id === chId && p.section_part === sec.key);\n          const items = pages.flatMap((p) => {\n            try { return JSON.parse(p.qa_json || \"[]\"); } catch { return []; }\n          });\n          if (!items.length) return;\n          const startNum = runningQNum;\n          if (sec.key !== \"partA\") runningQNum += items.length;\n          bodySections += `<div style=\"margin-top:18px;\">\n            <div style=\"text-align:center;font-weight:800;font-size:16px;color:#1e242c;\">${esc(sec.title)}</div>\n            <div style=\"display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:4px 0 8px;\">\n              <span style=\"font-size:12.5px;color:#334155;\">${esc(sec.note)}</span>\n              <span style=\"font-size:12.5px;font-weight:700;color:#264e43;white-space:nowrap;\">${esc(sec.marks)}</span>\n            </div>\n            <div style=\"display:grid;gap:10px;\">\n              ${items.map((qa, idx) => {\n                const prefix = sec.key === \"partA\" ? `(${bnLetters[idx] || toBn(idx + 1)})` : `${toBn(startNum + idx)}।`;\n                const ansTrim = String(qa.answer || \"\").trim();\n                const refLabel = qa.linkPageNote ? `উ : ${qa.linkPageNote}` : (qa.linkLabel ? `উ : ${qa.linkLabel}` : \"বই থেকে উত্তর দেখুন\");\n                const ansKey = `${idq(chId)}_${idx}`;\n                const useEyeMask = sec.showAns && hidePartA;\n                const isRevealed = !useEyeMask || state.revealedPartAIds.has(ansKey);\n                return `<div style=\"display:grid;gap:4px;\">\n                  <div style=\"display:flex;align-items:flex-start;gap:7px;font-size:15px;line-height:1.55;color:#1e242c;\">\n                    <span style=\"font-weight:800;flex-shrink:0;\">${prefix}</span>\n                    <span style=\"font-weight:600;\">${richTextHtml(qa.question)}</span>\n                  </div>\n                  ${sec.showAns && ansTrim ? (isRevealed\n                    ? `<div ${useEyeMask ? `onclick=\"toggleWebPartAAnswer('${ansKey}')\"` : \"\"} style=\"margin-left:26px;display:flex;align-items:flex-start;justify-content:space-between;gap:8px;font-size:14px;line-height:1.6;color:#1f4037;background:#f4f9f5;padding:7px 10px;border-radius:8px;border-left:3px solid #264e43;${useEyeMask ? \"cursor:pointer;\" : \"\"}\"><div><b>উত্তর :</b> ${richTextHtml(ansTrim)}</div>${useEyeMask ? `<span title=\"লুকান\" style=\"color:#264e43;flex-shrink:0;padding-top:2px;\">${renderEyeIconSvg(true)}</span>` : \"\"}</div>`\n                    : `<button type=\"button\" onclick=\"toggleWebPartAAnswer('${ansKey}')\" style=\"margin-left:26px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;color:#475569;border:1px dashed #cbd5e1;padding:6px 10px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;text-align:left;\"><span>উত্তর : •••••• <span style=\"font-size:11.5px;color:#64748b;\">(দেখতে ট্যাপ করুন)</span></span><span style=\"color:#264e43;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;\">${renderEyeIconSvg(false)}</span></button>`) : \"\"}\n                  ${!sec.showAns && ansTrim ? `<div style=\"margin-left:26px;font-size:13.5px;line-height:1.55;color:#1f4037;\"><b>উত্তর :</b> ${richTextHtml(ansTrim)}</div>` : \"\"}\n                  ${!sec.showAns && qa.linkMaterialId ? `<div style=\"margin-left:26px;display:flex;justify-content:flex-end;\">\n                    <button type=\"button\" onclick=\"jumpToLinkedBook('${idq(qa.linkMaterialId)}','${idq(qa.linkChapterId || \"\")}','${idq(qa.linkSection || \"\")}',${Number.isFinite(Number(qa.linkQuestionIdx)) ? Number(qa.linkQuestionIdx) : -1})\" style=\"background:#eef5ee;color:#264e43;border:1px solid rgba(77,119,81,.45);border-radius:8px;padding:4px 10px;font-size:12px;font-weight:700;cursor:pointer;\">📖 [${esc(refLabel)}] →</button>\n                  </div>` : (!sec.showAns && qa.linkPageNote ? `<div style=\"margin-left:26px;display:flex;justify-content:flex-end;\"><span style=\"font-size:12.5px;font-weight:700;color:#2c5282;\">[উ : ${esc(qa.linkPageNote)}]</span></div>` : \"\")}\n                </div>`;\n              }).join(\"\")}\n            </div>\n          </div>`;\n        });\n        const formattedExamHeading = String(meta.examHeading || activeCh?.title_bn || \"\").replace(/;\\s*(পরীক্ষা)/g, \";\\n$1\");\n        const paperBmKey = webBookmarkKey(state.activeMatId, chId, \"paper\", -1);\n        const paperMarked = getWebBookmarks().some((b) => b.key === paperBmKey);\n        html += `<div class=\"card\" style=\"background:#fffdf8;border:1.5px solid #d5ccb8;padding:20px 18px;position:relative;\">\n          <button type=\"button\" title=\"${paperMarked ? \"বুকমার্ক সরান\" : \"পুরো প্রশ্নপত্র বুকমার্ক করুন\"}\" onclick=\"toggleWebPaperBookmark('${idq(chId)}')\" style=\"position:absolute;top:8px;right:10px;background:none;border:none;font-size:20px;line-height:1;cursor:pointer;padding:4px;opacity:${paperMarked ? \"1\" : \".4\"};\">🔖</button>\n          <div style=\"text-align:center;border-bottom:1.5px solid #d5ccb8;padding-bottom:12px;display:grid;gap:3px;\">\n            <div style=\"font-size:18px;font-weight:800;color:#111827;\">${esc(meta.uniHeading || \"জাতীয় বিশ্ববিদ্যালয়\")}</div>\n            <div style=\"font-size:14.5px;font-weight:700;color:#1e242c;white-space:pre-line;line-height:1.45;\">${esc(formattedExamHeading)}</div>\n            ${meta.paperHeading ? `<div style=\"font-size:13.5px;font-weight:700;color:#334155;\">(${esc(meta.paperHeading)})</div>` : \"\"}\n            ${meta.subjectCode ? `<div style=\"font-size:13px;font-weight:700;color:#264e43;\">বিষয় কোড : ${esc(meta.subjectCode)}</div>` : \"\"}\n            <div style=\"font-size:15.5px;font-weight:800;color:#1e242c;\">বিষয় : ${esc(meta.subjectHeading || d.material?.title_bn || \"\")}</div>\n            <div style=\"font-size:13px;font-weight:700;color:#334155;\">সময় : ${esc(meta.examTime || \"৩ ঘণ্টা ৩০ মিনিট\")} &nbsp;;&nbsp; পূর্ণমান : ${esc(meta.totalMarks || \"৮০\")}</div>\n            <div style=\"font-size:12px;color:#475569;margin-top:3px;\">${esc(cleanExamNoteWeb(meta.examNote))}</div>\n          </div>\n          ${bodySections || `<div style=\"padding:14px 0;color:var(--muted);text-align:center;\">এই পরীক্ষার সালের প্রশ্নপত্র এখনো যুক্ত করা হয়নি।</div>`}\n        </div>`;\n      } else {\n        const pages = (d.qaPages || []).filter((p) => p.chapter_id === chId && p.section_part === state.qaSection);\n        const allItems = pages.flatMap((p) => { try { return JSON.parse(p.qa_json || \"[]\"); } catch { return []; } });\n        const hidePartA = state.bootstrap?.adSettings?.hide_part_a_answers === undefined ? true : !!state.bootstrap.adSettings.hide_part_a_answers;\n        const isPartA = state.qaSection === \"partA\" && hidePartA;\n        const isEnglishBook = String(d.material?.title_bn || \"\").includes(\"121101\");\n        allItems.forEach((qa, idx) => {\n          const ansTrim = String(qa.answer || \"\").trim();\n          if (isEnglishBook) {\n            const bmKey = webBookmarkKey(state.activeMatId, chId, state.qaSection, idx);\n            const marked = getWebBookmarks().some((b) => b.key === bmKey);\n            html += `<div class=\"card\" style=\"background:#fffdf8;gap:6px;\">\n              <div style=\"display:flex;align-items:flex-start;gap:8px;\">\n                <div style=\"flex:1;min-width:0;\">${formatGuideBookParagraphs(ansTrim)}</div>\n                <button type=\"button\" title=\"${marked ? \"বুকমার্ক সরান\" : \"বুকমার্ক করুন\"}\" onclick=\"toggleWebBookmark('${esc(bmKey)}', this.dataset.q)\" data-q=\"${esc(qa.question || \"\")}\" style=\"background:none;border:none;padding:2px;font-size:17px;line-height:1;cursor:pointer;flex-shrink:0;opacity:${marked ? \"1\" : \".45\"};\">🔖</button>\n              </div>\n            </div>`;\n            return;\n          }\n          const hi = state.highlightQuestionIdx === idx;\n          const ansKey = `${idq(chId)}_${idx}`;\n          const isRevealed = !isPartA || state.revealedPartAIds.has(ansKey);\n          html += `<div id=\"qaCard_${idx}\" class=\"card\" style=\"background:#fffdf8;gap:7px;padding:12px;border-radius:14px;${hi ? \"border:2px solid var(--blue);\" : \"\"}\">\n            <div style=\"display:flex;align-items:flex-start;gap:8px;\">\n              <span style=\"background:#fdf0ea;color:#d96b48;padding:3px 9px;border-radius:8px;font-weight:800;font-size:12.5px;flex-shrink:0;\">প্রশ্ন ${toBn(idx+1)}</span>\n              <b style=\"font-size:14.5px;line-height:1.4;color:#1e242c;flex:1;unicode-bidi:plaintext;text-align:start;overflow-wrap:anywhere;white-space:pre-wrap;\">${richTextHtml(qa.question)} ${webYearBadgeHtml(qa, d.material?.category || \"\")}</b>\n            </div>\n            ${ansTrim ? (isRevealed\n              ? `<div style=\"border-top:1px solid var(--border);padding-top:7px;display:flex;align-items:flex-start;gap:8px;\">\n                  <span style=\"display:inline-block;background:#eef5ee;color:#264e43;padding:3px 9px;border-radius:8px;font-weight:800;font-size:12.5px;flex-shrink:0;\">উত্তর</span>\n                  <div style=\"flex:1;min-width:0;\">${formatGuideBookParagraphs(ansTrim)}</div>\n                  ${isPartA ? `<button type=\"button\" onclick=\"toggleWebPartAAnswer('${ansKey}')\" title=\"উত্তর লুকান\" style=\"background:#eef5ee;color:#264e43;border:1px solid rgba(77,119,81,.35);border-radius:8px;padding:5px 8px;cursor:pointer;display:grid;place-items:center;flex-shrink:0;\">${renderEyeIconSvg(true)}</button>` : \"\"}\n                </div>`\n              : `<button type=\"button\" onclick=\"toggleWebPartAAnswer('${ansKey}')\" style=\"margin-top:2px;width:100%;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;color:#475569;\">\n                  <span style=\"font-size:13px;font-weight:600;\">উত্তর : •••••• <span style=\"font-size:11.5px;color:#64748b;\">(দেখতে চোখের আইকনে ক্লিক করুন)</span></span>\n                  <span style=\"background:#eef5ee;color:#264e43;padding:4px 8px;border-radius:7px;display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;\">${renderEyeIconSvg(false)} দেখুন</span>\n                </button>`) : \"\"}\n            ${qa.linkPageNote ? `<div style=\"background:#eef3f9;color:#2c5282;padding:7px 10px;border-radius:9px;font-size:12.5px;font-weight:600;\">📘 ${esc(qa.linkPageNote)}</div>` : \"\"}\n            ${qa.linkMaterialId ? `<button class=\"btn btn-outline\" style=\"width:100%;background:#eef5ee;color:#264e43;border-color:rgba(77,119,81,.45);font-size:13px;\" onclick=\"jumpToLinkedBook('${idq(qa.linkMaterialId)}','${idq(qa.linkChapterId || \"\")}','${idq(qa.linkSection || \"\")}',${Number.isFinite(Number(qa.linkQuestionIdx)) ? Number(qa.linkQuestionIdx) : -1})\">📖 উত্তর দেখুন${qa.linkLabel ? \" (\" + esc(qa.linkLabel) + \")\" : \" (বই থেকে)\"} →</button>` : \"\"}\n            ${(() => { const cat = d.material?.category || \"\"; const badge = webYearBadgeHtml(qa, cat); const bmKey = webBookmarkKey(state.activeMatId, chId, state.qaSection, idx); const marked = getWebBookmarks().some((b) => b.key === bmKey); const bm = isBookmarkableCategory(cat) ? `<button type=\"button\" onclick=\"toggleWebBookmark('${esc(bmKey)}', this.dataset.q)\" data-q=\"${esc(qa.question || \"\")}\" style=\"background:${marked ? \"#fdf0ea\" : \"#f8fafc\"};color:${marked ? \"#c2410c\" : \"#475569\"};border:1px solid ${marked ? \"#f3c4a8\" : \"#e2e8f0\"};border-radius:999px;padding:4px 11px;font-size:12px;font-weight:700;cursor:pointer;\">${marked ? \"🔖 বুকমার্ক করা হয়েছে\" : \"🔖 বুকমার্ক\"}</button>` : \"\"; return (badge || bm) ? `<div style=\"display:flex;align-items:center;gap:8px;flex-wrap:wrap;\">${badge}${bm}</div>` : \"\"; })()}\n          </div>`;\n        });\n      }\n      if (d.material?.body_text_bn) {\n        html += `<div class=\"card\" style=\"background:#fffdf8;\">${formatGuideBookParagraphs(d.material.body_text_bn)}</div>`;\n      }\n      html += webErrorReportHtml();\n      document.getElementById(\"readerBody\").innerHTML = html || `<div class=\"card\">কোনো প্রশ্নোত্তর পাওয়া যায়নি।</div>`;\n    }\n\n    // NU grade point from marks out of 100 (4.00 scale).\n    function nuGradePoint(marks) {\n      const m = Number(marks);\n      if (!Number.isFinite(m) || m < 0 || m > 100) return null;\n      if (m >= 80) return 4.0;\n      if (m >= 75) return 3.75;\n      if (m >= 70) return 3.5;\n      if (m >= 65) return 3.25;\n      if (m >= 60) return 3.0;\n      if (m >= 55) return 2.75;\n      if (m >= 50) return 2.5;\n      if (m >= 45) return 2.25;\n      if (m >= 40) return 2.0;\n      return 0.0;\n    }\n    function addCgpaRow(credit = 4, marks = \"\") {\n      const wrap = document.getElementById(\"cgpaRows\");\n      if (!wrap) return;\n      const row = document.createElement(\"div\");\n      row.className = \"cgpa-row\";\n      row.style.cssText = \"display:grid;grid-template-columns:1fr 74px 92px 34px;gap:8px;align-items:center;\";\n      row.innerHTML =\n        `<input class=\"cgpa-name\" placeholder=\"বিষয়ের নাম\" />` +\n        `<input class=\"cgpa-credit\" type=\"number\" min=\"0\" step=\"0.5\" value=\"${esc(credit)}\" />` +\n        `<input class=\"cgpa-marks\" type=\"number\" min=\"0\" max=\"100\" step=\"0.5\" value=\"${esc(marks)}\" placeholder=\"নম্বর\" />` +\n        `<button class=\"btn btn-outline\" style=\"padding:6px 0;\" title=\"সারি মুছুন\" onclick=\"this.parentElement.remove();calcCgpa()\">✕</button>`;\n      row.querySelectorAll(\"input\").forEach((el) => el.addEventListener(\"input\", calcCgpa));\n      wrap.appendChild(row);\n    }\n    function calcCgpa() {\n      const rows = [...document.querySelectorAll(\"#cgpaRows .cgpa-row\")];\n      let totalCredit = 0, totalPoints = 0, counted = 0, invalid = false;\n      for (const row of rows) {\n        const credit = Number(row.querySelector(\".cgpa-credit\").value);\n        const marksRaw = row.querySelector(\".cgpa-marks\").value;\n        if (marksRaw === \"\" || !(credit > 0)) continue;\n        const gp = nuGradePoint(marksRaw);\n        if (gp === null) { invalid = true; continue; }\n        totalCredit += credit;\n        totalPoints += credit * gp;\n        counted += 1;\n      }\n      const scoreEl = document.getElementById(\"cgpaScore\");\n      const metaEl = document.getElementById(\"cgpaMeta\");\n      if (!counted || totalCredit <= 0) {\n        scoreEl.textContent = \"—\";\n        metaEl.textContent = invalid ? \"নম্বর ০–১০০-এর মধ্যে বসান\" : \"প্রতিটি বিষয়ের ক্রেডিট ও প্রাপ্ত নম্বর বসান\";\n        return;\n      }\n      const cgpa = totalPoints / totalCredit;\n      scoreEl.textContent = toBn(cgpa.toFixed(2));\n      metaEl.textContent = `${toBn(counted)}টি বিষয় · মোট ক্রেডিট ${toBn(totalCredit)} · মোট গ্রেড পয়েন্ট ${toBn(totalPoints.toFixed(2))}`;\n    }\n    function initCgpa() {\n      const wrap = document.getElementById(\"cgpaRows\");\n      if (wrap && !wrap.children.length) {\n        for (let i = 0; i < 5; i++) addCgpaRow();\n      }\n    }\n\n    function openWebResultPanel(kind) {\n      const panel = document.getElementById(\"webResultPanel\");\n      const frame = document.getElementById(\"webResultFrame\");\n      const title = document.getElementById(\"webResultPanelTitle\");\n      const external = document.getElementById(\"webResultExternal\");\n      if (kind === \"nu\") {\n        title.textContent = \"জাতীয় বিশ্ববিদ্যালয় (NU) রেজাল্ট — অফিসিয়াল পেজ\";\n        frame.src = \"https://results.nu.ac.bd/\";\n        external.href = \"https://results.nu.ac.bd/\";\n      } else {\n        title.textContent = \"SSC/HSC (বোর্ড) রেজাল্ট — অফিসিয়াল পেজ\";\n        frame.src = \"https://educationboardresults.gov.bd/\";\n        external.href = \"https://educationboardresults.gov.bd/\";\n      }\n      panel.classList.remove(\"hidden\");\n      panel.scrollIntoView({ behavior: \"smooth\", block: \"start\" });\n    }\n    function closeWebResultPanel() {\n      const panel = document.getElementById(\"webResultPanel\");\n      const frame = document.getElementById(\"webResultFrame\");\n      if (frame) frame.src = \"about:blank\";\n      if (panel) panel.classList.add(\"hidden\");\n    }\n\n    function bdTodayWeb() {\n      return new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);\n    }\n    function daysUntilBd(dateStr) {\n      const today = Date.parse(bdTodayWeb() + \"T00:00:00Z\");\n      const target = Date.parse(String(dateStr || \"\").slice(0, 10) + \"T00:00:00Z\");\n      if (!Number.isFinite(target)) return null;\n      return Math.round((target - today) / 86400000);\n    }\n    function countdownText(dateStr) {\n      const d = daysUntilBd(dateStr);\n      if (d === null) return \"\";\n      if (d < 0) return \"সময় শেষ\";\n      if (d === 0) return \"আজই!\";\n      if (d === 1) return \"আগামীকাল\";\n      return \"আর \" + toBn(d) + \" দিন\";\n    }\n\n    async function loadWebJobsEvents() {\n      const s = getSession();\n      const params = new URLSearchParams();\n      if (s && !s.isGuest && s.courseId) {\n        params.set(\"courseId\", s.courseId);\n        if (s.departmentId) params.set(\"departmentId\", s.departmentId);\n        if (s.yearNumber) params.set(\"yearNumber\", String(s.yearNumber));\n      }\n      let jobs = [];\n      let events = [];\n      try {\n        const [jobsRes, eventsRes] = await Promise.all([\n          fetch(\"/api/jobs\", { cache: \"no-store\" }),\n          fetch(\"/api/events\" + (params.toString() ? \"?\" + params.toString() : \"\"), { cache: \"no-store\" }),\n        ]);\n        if (jobsRes.ok) jobs = (await jobsRes.json()).jobs || [];\n        if (eventsRes.ok) events = (await eventsRes.json()).events || [];\n      } catch { /* cards stay hidden on failure */ }\n      state.webJobs = jobs;\n      state.webEvents = events;\n      renderWebJobsEvents();\n    }\n\n    function renderWebJobsEvents() {\n      const jobs = state.webJobs || [];\n      const events = state.webEvents || [];\n      const jobsCard = document.getElementById(\"webJobsCard\");\n      const jobsList = document.getElementById(\"webJobsList\");\n      if (jobsCard && jobsList) {\n        jobsCard.classList.toggle(\"hidden\", !jobs.length);\n        jobsList.innerHTML = jobs.map((j) => `\n          <div style=\"border:1px solid var(--border);border-radius:13px;padding:11px 13px;display:grid;gap:4px;background:#fffdf8;\">\n            <b style=\"font-size:14.5px;line-height:1.45;\">${esc(j.title)}</b>\n            <div style=\"font-size:12.5px;color:var(--muted);\">${esc(j.organization || \"\")}${j.deadline ? ` · শেষ তারিখ: ${esc(String(j.deadline).slice(0, 10))} (${countdownText(j.deadline)})` : \"\"}</div>\n            ${j.body ? `<div style=\"font-size:13px;line-height:1.55;\">${esc(j.body)}</div>` : \"\"}\n            ${j.applyUrl ? `<a href=\"${esc(j.applyUrl)}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"font-size:13px;font-weight:700;\">আবেদন করুন (অফিসিয়াল) →</a>` : \"\"}\n          </div>`).join(\"\");\n      }\n      const eventsCard = document.getElementById(\"webEventsCard\");\n      const eventsList = document.getElementById(\"webEventsList\");\n      if (eventsCard && eventsList) {\n        eventsCard.classList.toggle(\"hidden\", !events.length);\n        eventsList.innerHTML = events.map((e) => `\n          <div style=\"border:1px solid var(--border);border-radius:13px;padding:11px 13px;display:grid;gap:3px;background:#fffdf8;\">\n            <b style=\"font-size:14.5px;line-height:1.45;\">${e.type === \"form\" ? \"📝\" : \"✍️\"} ${esc(e.title)}</b>\n            <div style=\"font-size:12.5px;color:var(--muted);\">তারিখ: ${esc(String(e.eventDate || \"\").slice(0, 10))} · <b style=\"color:var(--blue);\">${countdownText(e.eventDate)}</b></div>\n            ${e.body ? `<div style=\"font-size:13px;line-height:1.55;\">${esc(e.body)}</div>` : \"\"}\n          </div>`).join(\"\");\n      }\n      const home = document.getElementById(\"webHomeUpdates\");\n      if (home) {\n        const nextEvent = events[0];\n        if (!nextEvent && !jobs.length) {\n          home.classList.add(\"hidden\");\n          home.innerHTML = \"\";\n        } else {\n          home.classList.remove(\"hidden\");\n          home.innerHTML =\n            (nextEvent ? `<div style=\"display:flex;justify-content:space-between;gap:10px;align-items:center;\">\n              <div style=\"min-width:0;\"><b style=\"font-size:14px;\">${nextEvent.type === \"form\" ? \"📝 ফরম পূরণ\" : \"✍️ পরীক্ষা\"}: ${esc(nextEvent.title)}</b>\n              <div style=\"font-size:12.5px;color:var(--muted);\">তারিখ: ${esc(String(nextEvent.eventDate || \"\").slice(0, 10))}</div></div>\n              <div style=\"font-weight:800;color:var(--blue);white-space:nowrap;\">${countdownText(nextEvent.eventDate)}</div>\n            </div>` : \"\") +\n            (jobs.length ? `<button class=\"btn btn-outline\" onclick=\"switchView('tools')\" style=\"justify-self:start;\">💼 ${toBn(jobs.length)}টি সরকারি চাকরির বিজ্ঞপ্তি দেখুন →</button>` : \"\");\n        }\n      }\n    }\n\n\n    // Support chatbot (Md. 2027-01-01/02): manager-style talk first,\n    // understand the question, then link. Greetings never return\n    // content. Cards: Degree পত্র style / Honours full subject name\n    // + course · department · year. No external AI/API.\n    let supportStarted = false;\n    let supportPendingTopic = null;\n    function openSupportChat(btn) {\n      if (state.bootstrap?.config?.supportChatEnabled === false) return;\n      if (!getSession()) { switchView(\"auth\"); return; }\n      switchView(\"support\", btn);\n      if (!supportStarted) {\n        supportStarted = true;\n        addSupportMsg(true, \"আসসালামু আলাইকুম! আমি সাপোর্ট ম্যানেজার, কিভাবে সাহায্য করতে পারি? কোন বই, সাজেশন বা প্রশ্নব্যাংক লাগলে বিষয়ের নাম বলুন — যেমন \\\"অনার্স রাষ্ট্রবিজ্ঞান ১ম বর্ষ সাজেশন\\\"। Result, routine বা notice-এর খবরও জিজ্ঞেস করতে পারেন।\");\n      }\n    }\n    function addSupportMsg(fromBot, text, cards) {\n      const box = document.getElementById(\"supportMsgs\");\n      const wrap = document.createElement(\"div\");\n      wrap.style.cssText = \"display:grid;gap:6px;justify-items:\" + (fromBot ? \"start\" : \"end\") + \";\";\n      const bubble = document.createElement(\"div\");\n      bubble.style.cssText = \"max-width:88%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.6;white-space:pre-wrap;\" +\n        (fromBot ? \"background:#fff;border:1px solid var(--border);border-bottom-left-radius:4px;\"\n                 : \"background:var(--blue);color:#fff;border-bottom-right-radius:4px;\");\n      bubble.textContent = text;\n      wrap.appendChild(bubble);\n      (cards || []).forEach((c) => {\n        const b = document.createElement(\"button\");\n        b.style.cssText = \"width:min(88%,420px);text-align:left;background:#fff;border:1px solid var(--border);border-radius:12px;padding:10px 13px;cursor:pointer;display:grid;gap:2px;\";\n        b.innerHTML = `<b style=\"font-size:14px;color:#1e242c;\">${esc(c.title)}</b><span style=\"font-size:12px;color:var(--muted);\">${esc(c.subtitle)}</span>`;\n        b.onclick = c.onClick;\n        wrap.appendChild(b);\n      });\n      box.appendChild(wrap);\n      wrap.scrollIntoView({ behavior: \"smooth\", block: \"end\" });\n    }\n    function supportNorm(raw) {\n      return String(raw || \"\").toLowerCase().replace(/[০-৯]/g, (d) => \"০১২৩৪৫৬৭৮৯\".indexOf(d));\n    }\n    function supportTokens(query) {\n      const stop = new Set([\"আমি\",\"আমার\",\"লাগবে\",\"চাই\",\"দাও\",\"দিন\",\"খুঁজছি\",\"সাজেশন\",\"বই\",\"প্রশ্নব্যাংক\",\"প্রশ্ন\",\"রকেট\",\"rocket\",\"suggestion\",\"book\",\"আছে\",\"কি\",\"কী\",\"এর\",\"জন্য\",\"একটা\",\"কোনো\",\"পাবো\",\"পাব\",\"দরকার\",\"please\",\"অনার্স\",\"honours\",\"ডিগ্রি\",\"degree\",\"মাস্টার্স\",\"masters\",\"প্রিলিমিনারি\",\"বর্ষ\",\"year\",\"বিভাগ\",\"department\",\"কোর্স\",\"course\",\"সালের\",\"পরীক্ষা\",\"exam\",\"দেখতে\",\"দেখাও\",\"খুলুন\",\"link\",\"লিংক\"]);\n      return supportNorm(query).split(/[^\\p{L}\\p{M}\\p{N}]+/u).filter((t) =>\n        t && !stop.has(t) && (t.length >= 3 || /^\\d(ম|য়|র্থ)$/.test(t) ||\n          (/^\\d+$/.test(t) && t.length >= 4)));\n    }\n    function supportSearch(query, category) {\n      const tokens = supportTokens(query);\n      if (!tokens.length) return [];\n      const q = supportNorm(query);\n      const wantCourse = /অনার্স|honours/.test(q) ? \"honours\"\n        : /মাস্টার্স|masters/.test(q) ? \"masters\"\n        : /প্রিলিমিনারি/.test(q) ? \"prelim_masters\"\n        : /ডিগ্রি|degree/.test(q) ? \"degree\" : null;\n      const yearMap = [[\"1ম\",1],[\"প্রথম\",1],[\"2য়\",2],[\"দ্বিতীয়\",2],[\"3য়\",3],[\"তৃতীয়\",3],[\"4র্থ\",4],[\"চতুর্থ\",4]];\n      const wantYear = (yearMap.find(([w]) => q.includes(w)) || [])[1] || null;\n      const subById = new Map((state.bootstrap?.subjects || []).map((s) => [s.id, s]));\n      const words = (t) => supportNorm(t).split(/[^\\p{L}\\p{M}\\p{N}]+/u).filter(Boolean);\n      const hit = (token, ws) => ws.some((w) => w === token ||\n        (token.length >= 4 && w.startsWith(token)) ||\n        (w.length >= 4 && token.startsWith(w)));\n      return (state.bootstrap?.materials || [])\n        .filter((mat) => !category || mat.category === category)\n        .map((mat) => {\n          const sub = subById.get(mat.subject_id);\n          const subWords = words((sub?.title_bn || \"\") + \" \" + (sub?.title_en || \"\"));\n          const headWords = words(String(sub?.title_bn || \"\").split(\" — \")[0]);\n          const deptName = (state.bootstrap?.departments || [])\n            .find((d) => d.id === sub?.department_id)?.name_bn || \"\";\n          const deptWords = words(deptName);\n          const titleWords = words(mat.title_bn);\n          let score = 0;\n          for (const token of tokens) {\n            if (sub && token === String(sub.code || \"\")) score += 6;\n            else if (hit(token, subWords)) {\n              score += 3;\n              if (hit(token, headWords)) score += 2;\n              if (hit(token, deptWords)) score += 3;\n              if (supportNorm(deptName).trim() === token) score += 3;\n            }\n            else if (hit(token, deptWords)) score += 4;\n            else if (hit(token, titleWords)) score += 2;\n          }\n          if (score > 0 && sub) {\n            if (wantCourse) {\n              const degreeFamily = [\"degree\",\"ba\",\"bss\",\"bsc\",\"bbs\"];\n              const courseHit = sub.course_id === wantCourse ||\n                (sub.offerings || []).some((o) => o.course_id === wantCourse) ||\n                (wantCourse === \"degree\" && degreeFamily.includes(sub.course_id));\n              // Student named a course: other courses never lead.\n              score += courseHit ? 3 : -100;\n            }\n            if (wantYear) score += Number(sub.year_number) === wantYear ? 2 : -2;\n          }\n          return { mat, sub, score };\n        })\n        .filter((x) => x.score >= 3)\n        .sort((a, b) => b.score - a.score)\n        .slice(0, 5);\n    }\n    function supportCard(x) {\n      const catLabel = (CATS.find((c) => c.id === x.mat.category) || {}).label || x.mat.category;\n      const courseName = (state.bootstrap?.courses || []).find((c) => c.id === x.sub?.course_id)?.name || \"\";\n      const deptName = (state.bootstrap?.departments || []).find((d) => d.id === x.sub?.department_id)?.name_bn || \"\";\n      const yearLabel = x.sub?.year_number\n        ? ([\"\",\"১ম বর্ষ\",\"২য় বর্ষ\",\"৩য় বর্ষ\",\"৪র্থ বর্ষ\",\"৫ম বর্ষ\"][Number(x.sub.year_number)] || \"\") : \"\";\n      const pqYear = x.mat.category === \"past_question\"\n        ? ((supportNorm(x.mat.title_bn).match(/20\\d\\d/) || [])[0] || \"\") : \"\";\n      return {\n        title: (x.sub?.title_bn || x.mat.title_bn) + \" — \" + catLabel +\n          (pqYear ? \" (\" + toBn(pqYear) + \")\" : \"\"),\n        subtitle: [courseName, deptName, yearLabel].filter(Boolean).join(\" · \") || catLabel,\n        onClick: () => tapMaterial(x.mat.id, x.mat.subject_id),\n      };\n    }\n    function supportAskEmail(topic, what) {\n      supportPendingTopic = topic;\n      addSupportMsg(true, \"দুঃখিত, \" + what + \" এখনো আমাদের অ্যাপে আসেনি। এলে আমি email করে জানিয়ে দেব — আপনার ইমেইলটা দেবেন please?\");\n    }\n    function sendSupportChat(preset) {\n      const input = document.getElementById(\"supportInput\");\n      const query = String(preset || input.value || \"\").trim();\n      if (!query) return;\n      input.value = \"\";\n      addSupportMsg(false, query);\n      const q = supportNorm(query);\n      const email = (query.match(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/) || [])[0];\n      if (email && supportPendingTopic) {\n        const topic = supportPendingTopic; supportPendingTopic = null;\n        fetch(\"/api/support/waitlist\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ email, topic, query }) }).catch(() => {});\n        addSupportMsg(true, \"ধন্যবাদ! আপনার email save করে রাখলাম। জিনিসটা এলেই email করে জানিয়ে দেব, ইনশাআল্লাহ।\");\n        return;\n      }\n      const hasContentWord = /বই|সাজেশন|প্রশ্ন|রেজাল্ট|result|রুটিন|routine|নোটিশ|notice|book|suggestion/.test(q);\n      const trimmed = q.trim().replace(/[.!?,।]+$/, \"\");\n      const greetings = new Set([\"hi\",\"hii\",\"hello\",\"hey\",\"হাই\",\"হ্যালো\",\"আসসালামু আলাইকুম\",\"আসসালামুআলাইকুম\",\"সালাম\",\"assalamu alaikum\",\"salam\",\"শুভ সকাল\",\"শুভ বিকাল\",\"ok\",\"ওকে\",\"আচ্ছা\",\"হুম\",\"হ্যাঁ\",\"না\"]);\n      const smallTalk = /কেমন আছ|how are you|তুমি কে|আপনি কে|তোমার নাম|আপনার নাম|ধন্যবাদ|thank|আল্লাহ হাফেজ|bye/.test(q);\n      if (!hasContentWord && (greetings.has(trimmed) || smallTalk)) {\n        const lead = /ধন্যবাদ|thank/.test(q) ? \"আপনাকেও অনেক ধন্যবাদ! 😊\"\n          : /কেমন আছ|how are you/.test(q) ? \"আলহামদুলিল্লাহ, ভালো আছি। আপনি কেমন আছেন?\"\n          : /তুমি কে|আপনি কে|নাম/.test(q) ? \"আমি NU Study Hub-এর সাপোর্ট ম্যানেজার।\"\n          : /আল্লাহ হাফেজ|bye/.test(q) ? \"আল্লাহ হাফেজ! পড়াশোনায় শুভকামনা রইল।\"\n          : \"ওয়ালাইকুম আসসালাম! 😊\";\n        addSupportMsg(true, lead + \" আমি সাপোর্ট ম্যানেজার, কিভাবে সাহায্য করতে পারি? কোন বই, সাজেশন বা প্রশ্নব্যাংক লাগলে বিষয়ের নাম বলুন — যেমন \\\"ডিগ্রি ইতিহাস ১ম পত্র বই\\\" বা \\\"অনার্স রাষ্ট্রবিজ্ঞান সাজেশন\\\"। Result, routine, notice-এর খবরও জিজ্ঞেস করতে পারেন।\");\n        return;\n      }\n      if (/রুটিন|routine/.test(q)) {\n        addSupportMsg(true, \"পরীক্ষার রুটিনের সর্বশেষ নোটিশ দেখতে নিচের বোতামে ট্যাপ করুন — রুটিন এলেই ওখানে পাবেন:\",\n          [{ title: \"নোটিশ ও রুটিন দেখুন\", subtitle: \"সর্বশেষ নোটিশ\", onClick: () => openNotices() }]);\n        return;\n      }\n      if (/রেজাল্ট|result|ফলাফল/.test(q)) {\n        addSupportMsg(true, \"Result দেখতে নিচের বোতামে ট্যাপ করুন — অফিসিয়াল result পেজ খুলবে, roll/registration দিয়ে নিজের result দেখতে পারবেন:\",\n          [{ title: \"Result দেখুন\", subtitle: \"টুলস পেজে result অপশন\", onClick: () => switchView(\"tools\") }]);\n        return;\n      }\n      if (/নোটিশ|notice|ঘোষণা/.test(q) && !/সাজেশন|বই|প্রশ্ন/.test(q)) {\n        addSupportMsg(true, \"সর্বশেষ নোটিশগুলো দেখতে নিচের বোতামে ট্যাপ করুন:\",\n          [{ title: \"নোটিশ দেখুন\", subtitle: \"সর্বশেষ নোটিশ\", onClick: () => openNotices() }]);\n        return;\n      }\n      if (/সাজেশন|suggestion|রকেট|rocket/.test(q)) {\n        // Suggestions live inside the book in our app, so book is a\n        // valid suggestion result too.\n        const found = [...supportSearch(query, \"suggestion\"), ...supportSearch(query, \"super_suggestion\"), ...supportSearch(query, \"book\")]\n          .filter((x, i, arr) => arr.findIndex((y) => y.mat.id === x.mat.id) === i).slice(0, 5);\n        if (!found.length) {\n          if (!supportTokens(query).length) {\n            addSupportMsg(true, \"অবশ্যই, সাজেশন দিয়ে দিচ্ছি। কোন বিষয়ের সাজেশন লাগবে বলুন — কোর্স, বিভাগ আর বর্ষসহ বললে ঠিকটাই দিতে পারব। যেমন: \\\"অনার্স সমাজবিজ্ঞান ১ম বর্ষ সাজেশন\\\"।\");\n          } else supportAskEmail(\"suggestion\", \"এই সাজেশন\");\n          return;\n        }\n        const rocket = /রকেট|rocket/.test(q);\n        addSupportMsg(true, rocket\n          ? \"রকেট সাজেশন লাগবে না — রকেটের থেকেও advance সাজেশন আমরা দিয়ে রেখেছি। এই নিন, ট্যাপ করলেই সরাসরি সাজেশনে চলে যাবেন:\"\n          : \"আপনার জন্য সাজেশন খুঁজে দিলাম। ট্যাপ করলেই সরাসরি খুলে যাবে:\",\n          found.map(supportCard));\n        return;\n      }\n      if (/বই|book|প্রশ্নব্যাংক|প্রশ্ন|question/.test(q)) {\n        const category = /প্রশ্ন|question/.test(q) && !/বই|book/.test(q) ? \"past_question\" : \"book\";\n        const found = supportSearch(query, category);\n        if (!found.length) {\n          if (!supportTokens(query).length) {\n            addSupportMsg(true, \"অবশ্যই। কোন বিষয়ের \" + (category === \"book\" ? \"বই\" : \"প্রশ্নব্যাংক\") +\n              \" লাগবে বলুন — কোর্স, বিভাগ আর বর্ষসহ। যেমন: \\\"ডিগ্রি ইতিহাস ১ম পত্র বই\\\"।\");\n          } else supportAskEmail(category, category === \"book\" ? \"এই বই\" : \"এই প্রশ্নব্যাংক\");\n          return;\n        }\n        addSupportMsg(true, \"খুঁজে পেয়েছি। ট্যাপ করলেই সরাসরি ওখানে চলে যাবেন:\", found.map(supportCard));\n        return;\n      }\n      const found = supportSearch(query, null);\n      if (!found.length) {\n        addSupportMsg(true, \"বুঝতে পেরেছি, কিন্তু ঠিক কোনটা লাগবে সেটা বুঝতে পারিনি। বিষয়ের নাম বা বিষয় কোড বলুন — যেমন \\\"রাষ্ট্রবিজ্ঞান সাজেশন\\\" বা \\\"ইংরেজি বই\\\"। Result, routine, notice-এর খবরও জিজ্ঞেস করতে পারেন।\");\n        return;\n      }\n      addSupportMsg(true, \"আপনার জন্য খুঁজে দিলাম:\", found.map(supportCard));\n    }\n\n    function switchView(name, btn, allowGuestHome = false) {\n      if (name === \"home\" && !allowGuestHome) {\n        const s = getSession();\n        if (!s || s.isGuest) {\n          state.guestSession = null;\n          name = \"auth\";\n        }\n      }\n      [\"welcome\",\"auth\",\"home\",\"reader\",\"notices\",\"tools\",\"profile\",\"exam\",\"support\"].forEach((v) => document.getElementById(\"view-\" + v).classList.add(\"hidden\"));\n      document.getElementById(\"view-\" + name).classList.remove(\"hidden\");\n      if (name === \"tools\") { initCgpa(); loadWebJobsEvents(); }\n      if (name === \"profile\") renderWebBookmarkList();\n      if (name !== \"exam\") clearInterval(state.examTimer);\n      document.getElementById(\"bottomNav\").classList.toggle(\"hidden\", name === \"auth\" || name === \"welcome\");\n      const supBtn = document.getElementById(\"supportNavBtn\");\n      if (supBtn) supBtn.classList.toggle(\"hidden\", state.bootstrap?.config?.supportChatEnabled === false);\n      if (btn) {\n        document.querySelectorAll(\".nav-btn\").forEach((b) => b.classList.remove(\"active\"));\n        btn.classList.add(\"active\");\n      }\n    }\n\n    function openOtpModal() {\n      state.otpSent = false;\n      document.getElementById(\"otpStep2\").classList.add(\"hidden\");\n      document.getElementById(\"otpActionBtn\").textContent = \"OTP পাঠান\";\n      document.getElementById(\"otpFeedback\").textContent = \"\";\n      document.getElementById(\"otpEmail\").value = document.getElementById(\"authEmail\").value;\n      document.getElementById(\"otpModal\").style.display = \"grid\";\n    }\n    function closeOtpModal() { document.getElementById(\"otpModal\").style.display = \"none\"; }\n    async function submitOtpReset() {\n      const fb = document.getElementById(\"otpFeedback\");\n      const email = document.getElementById(\"otpEmail\").value.trim();\n      if (!state.otpSent) {\n        const res = await fetch(\"/api/auth/forgot-password\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ email }) });\n        const d = await res.json();\n        fb.textContent = d.message || d.error;\n        if (res.ok) {\n          state.otpSent = true;\n          document.getElementById(\"otpStep2\").classList.remove(\"hidden\");\n          document.getElementById(\"otpActionBtn\").textContent = \"পাসওয়ার্ড সেট করুন\";\n        }\n      } else {\n        const res = await fetch(\"/api/auth/reset-password\", {\n          method: \"POST\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ email, otp: document.getElementById(\"otpCode\").value, newPassword: document.getElementById(\"otpNewPass\").value }),\n        });\n        const d = await res.json();\n        fb.textContent = d.message || d.error;\n      }\n    }\n\n    init();\n  </script>\n</body>\n</html>\n";
const ADMIN_HTML = "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>NU STUDY HUB — অ্যাডমিন ড্যাশবোর্ড</title>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n  <link href=\"https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\" />\n  <link href=\"https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&text=%E0%A7%A6%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AA%E0%A7%AB%E0%A7%AC%E0%A7%AD%E0%A7%AE%E0%A7%AF0123456789&display=swap\" rel=\"stylesheet\" />\n  <style>\n    :root {\n      --bg: #f5f2ea;\n      --header-bg: #faf8f3;\n      --card: #ffffff;\n      --ink: #1e242c;\n      --muted: #6b7280;\n      --coral: #d96b48;\n      --sage: #5c7f5e;\n      --amber: #dda520;\n      --border: #e8e2d5;\n      --soft-input: #f7f4ec;\n    }\n    * { box-sizing: border-box; font-family: 'Noto Sans Bengali','Inter','Hind Siliguri',system-ui,-apple-system,sans-serif; }\n    body { margin: 0; background: var(--bg); color: var(--ink); padding-bottom: 84px; }\n\n    /* Header matching Lovable screenshots */\n    header {\n      background: var(--header-bg);\n      border-bottom: 1px solid var(--border);\n      padding: 10px 14px;\n      position: sticky;\n      top: 0;\n      z-index: 30;\n    }\n    .header-inner {\n      max-width: 780px;\n      margin: 0 auto;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n    }\n    .header-left { display: flex; align-items: center; gap: 10px; }\n    .menu-btn {\n      background: none; border: none; font-size: 22px; color: var(--ink);\n      cursor: pointer; padding: 4px 6px; line-height: 1;\n    }\n    .logo-badge {\n      width: 40px; height: 40px; border-radius: 12px;\n      background: var(--coral); color: #fff; font-weight: 800;\n      display: grid; place-items: center; font-size: 15px; flex-shrink: 0; overflow: hidden;\n    }\n    .header-right { display: flex; align-items: center; gap: 8px; }\n    .icon-circle {\n      width: 36px; height: 36px; border-radius: 999px; border: 1px solid var(--border);\n      background: #fff; display: grid; place-items: center; cursor: pointer; font-size: 15px;\n    }\n    .avatar-circle {\n      width: 36px; height: 36px; border-radius: 999px; border: 1px solid #d5ddd3;\n      background: #e2e8df; color: #364538; font-weight: 700; font-size: 14px;\n      display: grid; place-items: center; cursor: pointer;\n    }\n\n    /* Drawer Menu */\n    .drawer-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);\n      z-index: 60; display: none;\n    }\n    .drawer-panel {\n      position: fixed; top: 0; left: 0; bottom: 0; width: 290px; max-width: 84vw;\n      background: var(--header-bg); border-right: 1px solid var(--border);\n      padding: 18px 14px; z-index: 61; display: grid; align-content: start; gap: 8px;\n      overflow-y: auto;\n    }\n    .drawer-item {\n      background: #fff; border: 1px solid var(--border); border-radius: 14px;\n      padding: 12px 14px; text-align: left; font-weight: 700; font-size: 14px;\n      color: var(--ink); cursor: pointer; display: flex; align-items: center; gap: 10px;\n    }\n\n    .container { max-width: 780px; margin: 14px auto; padding: 0 16px; display: grid; gap: 14px; }\n\n    /* 3 Stat Cards matching screenshot with subtle depth */\n    .stats-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n    .stat-card {\n      border-radius: 18px; padding: 17px 14px; color: #fff;\n      box-shadow: 0 6px 16px rgba(0,0,0,.08);\n      transition: transform .15s ease;\n    }\n    .stat-card:hover { transform: translateY(-2px); }\n    .stat-card .num { font-size: 28px; font-weight: 800; line-height: 1.1; }\n    .stat-card .lbl { font-size: 13px; margin-top: 8px; opacity: .95; font-weight: 600; }\n\n    /* Action List Cards: 1-col on mobile (exact screenshot), 2-col on laptop */\n    .action-list { display: grid; gap: 10px; }\n    @media (min-width: 640px) {\n      .action-list { grid-template-columns: 1fr 1fr; }\n    }\n    .action-card {\n      background: var(--card); border: 1px solid var(--border); border-radius: 18px;\n      padding: 14px 16px; display: flex; align-items: center; gap: 14px; cursor: pointer;\n      width: 100%; text-align: left; box-shadow: 0 2px 8px rgba(30,36,44,.035);\n      transition: transform .14s ease, box-shadow .14s ease, border-color .14s ease;\n    }\n    .action-card:hover {\n      transform: translateY(-1px);\n      border-color: rgba(217, 107, 72, 0.45);\n      box-shadow: 0 6px 16px rgba(217, 107, 72, 0.08);\n    }\n    .action-icon {\n      width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center;\n      font-size: 20px; flex-shrink: 0;\n    }\n    .action-title { font-size: 15px; font-weight: 800; color: var(--ink); }\n    .action-sub { font-size: 12px; color: var(--muted); margin-top: 3px; }\n    .chev { color: #94a3b8; font-size: 19px; font-weight: 600; margin-left: auto; }\n\n    /* Upload Stepper matching screenshot 3 & 4 */\n    .upload-head { display: flex; align-items: center; gap: 12px; }\n    .back-btn {\n      width: 38px; height: 38px; border-radius: 999px; border: 1px solid var(--border);\n      background: #fff; cursor: pointer; font-size: 18px; display: grid; place-items: center;\n    }\n    .stepper {\n      display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px;\n      background: #fff; border: 1px solid var(--border); border-radius: 999px; padding: 5px;\n    }\n    .step-pill {\n      border: none; border-radius: 999px; padding: 9px 10px; font-size: 13px; font-weight: 800;\n      cursor: pointer; background: #ede9df; color: var(--muted);\n    }\n    .step-pill.active { background: var(--coral); color: #fff; }\n    .sec-tab-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }\n    .sec-pill {\n      border: 1px solid var(--border); border-radius: 14px; padding: 9px 6px; font-size: 12px;\n      font-weight: 800; background: #fff; color: var(--ink); cursor: pointer; text-align: center;\n    }\n    .sec-pill.active { background: var(--sage); color: #fff; border-color: var(--sage); }\n    .ch-chip {\n      border: 1px solid var(--border); border-radius: 999px; padding: 6px 12px; font-size: 12px;\n      font-weight: 700; background: #fff; color: var(--ink); cursor: pointer;\n    }\n    .ch-chip.active { background: #fdede7; color: var(--coral); border-color: var(--coral); }\n    .badge-pill {\n      display: inline-block; padding: 3px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;\n      background: #eef5ee; color: #264e43;\n    }\n\n    .card {\n      background: var(--card); border: 1px solid var(--border); border-radius: 22px;\n      padding: 16px; display: grid; gap: 11px; box-shadow: 0 2px 10px rgba(30,36,44,.04);\n    }\n    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n    input, select, textarea {\n      width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--border);\n      background: var(--soft-input); font-size: 14px; color: var(--ink); outline: none;\n    }\n    input:focus, select:focus, textarea:focus { border-color: var(--coral); background: #fff; }\n    label { display: block; font-size: 12px; font-weight: 700; color: var(--muted); margin-bottom: 4px; }\n\n    .btn-coral {\n      background: var(--coral); color: #fff; border: none; border-radius: 999px;\n      padding: 13px 18px; font-size: 15px; font-weight: 800; cursor: pointer; width: 100%;\n    }\n    .btn-sage {\n      background: var(--sage); color: #fff; border: none; border-radius: 12px;\n      padding: 10px 14px; font-size: 13px; font-weight: 700; cursor: pointer;\n    }\n    .btn-outline {\n      background: #fff; color: var(--ink); border: 1px solid var(--border);\n      border-radius: 12px; padding: 9px 12px; font-size: 13px; font-weight: 700; cursor: pointer;\n    }\n    .btn-danger {\n      background: #fee2e2; color: #b91c1c; border: none; border-radius: 10px;\n      padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer;\n    }\n    .info-banner {\n      background: #fbf2db; color: #5c4b23; border-radius: 14px;\n      padding: 11px 14px; font-size: 12.5px; line-height: 1.45;\n    }\n    .status { font-size: 13px; font-weight: 700; color: var(--sage); }\n    .hidden { display: none !important; }\n\n    /* Admin Secret Modal (only shown when unlocked key isn't connected yet) */\n    .modal-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); display: none;\n      place-items: center; padding: 16px; z-index: 80;\n    }\n    .modal-card {\n      background: #fff; border-radius: 22px; max-width: 420px; width: 100%; padding: 20px;\n      display: grid; gap: 10px; border: 1px solid var(--border);\n    }\n\n    /* Bottom nav EXACT match to screenshots */\n    .bottom-nav {\n      position: fixed; bottom: 0; left: 0; right: 0; background: var(--header-bg);\n      border-top: 1px solid var(--border); display: flex; justify-content: space-around;\n      padding: 8px 6px; z-index: 30;\n    }\n    .nav-btn {\n      background: none; border: none; color: var(--muted); font-size: 11.5px; font-weight: 700;\n      cursor: pointer; display: grid; place-items: center; gap: 2px; padding: 4px 12px;\n      text-decoration: none;\n    }\n    .nav-btn.active { color: var(--coral); }\n  </style>\n</head>\n<body>\n  <!-- STRICT ADMIN LOGIN LOCK SCREEN (Dashboard stays completely hidden until valid ADMIN_SECRET is verified!) -->\n  <section id=\"adminLoginGate\" style=\"min-height:100vh;display:grid;place-items:center;padding:18px;background:radial-gradient(circle at top,#fdfaf2,var(--bg));\">\n    <div class=\"card\" style=\"max-width:420px;width:100%;padding:26px;text-align:center;box-shadow:0 12px 32px rgba(30,36,44,.07);\">\n      <div class=\"logo-badge\" style=\"width:60px;height:60px;font-size:21px;margin:0 auto 6px;box-shadow:0 6px 16px rgba(217,107,72,.3);\">NU</div>\n      <div style=\"font-size:22px;font-weight:800;\">অ্যাডমিন প্যানেল লগইন</div>\n      <div style=\"font-size:13px;color:var(--muted);\">প্রবেশ করতে আপনার নির্ধারিত Admin Secret Key দিন।</div>\n      <div style=\"position:relative;\">\n        <input id=\"adminKey\" type=\"password\" placeholder=\"Admin Secret Key লিখুন\" style=\"padding-right:44px;\" onkeydown=\"if(event.key==='Enter')loginAdmin()\" />\n        <button type=\"button\" onclick=\"toggleAdminPassVis()\" style=\"position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:17px;cursor:pointer;\" title=\"দেখুন\">👁️</button>\n      </div>\n      <div id=\"loginError\" style=\"color:#dc2626;font-size:13px;font-weight:700;\" class=\"hidden\"></div>\n      <button id=\"adminLoginBtn\" class=\"btn-coral\" onclick=\"loginAdmin()\">লগইন করুন</button>\n      <a href=\"/\" style=\"font-size:13px;color:var(--muted);text-decoration:none;margin-top:4px;\">← মূল ওয়েবসাইটে ফিরে যান</a>\n    </div>\n  </section>\n\n  <!-- PROTECTED ADMIN SHELL (Shown ONLY after server-verified ADMIN_SECRET) -->\n  <div id=\"adminAppShell\" class=\"hidden\">\n  <header>\n    <div class=\"header-inner\">\n      <div class=\"header-left\">\n        <button class=\"menu-btn\" onclick=\"openDrawer()\" aria-label=\"মেনু\">☰</button>\n        <div class=\"logo-badge\">\n          <img id=\"headerLogoImg\" src=\"\" alt=\"\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" />\n          <span id=\"headerLogoText\">NU</span>\n        </div>\n        <div>\n          <div style=\"font-weight:800;font-size:17px;letter-spacing:-.2px;\">NU STUDY HUB</div>\n          <div style=\"font-size:12px;color:var(--muted);\">জাতীয় বিশ্ববিদ্যালয়</div>\n        </div>\n      </div>\n      <div class=\"header-right\">\n        <button class=\"icon-circle\" title=\"সেটিংস\" onclick=\"openTab('ads')\">⚙️</button>\n        <button class=\"icon-circle\" title=\"নোটিশ\" onclick=\"openTab('notices')\">🔔</button>\n        <button class=\"avatar-circle\" id=\"connPill\" title=\"অ্যাডমিন কী\" onclick=\"openAuthModal()\">F</button>\n      </div>\n    </div>\n  </header>\n\n  <!-- Side Drawer Menu (☰) for extra Admin tools without cluttering Dashboard -->\n  <div id=\"drawerBackdrop\" class=\"drawer-backdrop\" onclick=\"closeDrawer()\"></div>\n  <aside id=\"drawerPanel\" class=\"drawer-panel hidden\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;\">\n      <b style=\"font-size:16px;\">অ্যাডমিন মেনু</b>\n      <button class=\"icon-circle\" onclick=\"closeDrawer()\">✕</button>\n    </div>\n    <button class=\"drawer-item\" onclick=\"openTab('dashboard');closeDrawer()\">🛡️ অ্যাডমিন ড্যাশবোর্ড</button>\n    <button class=\"drawer-item\" onclick=\"openTab('materials');closeDrawer()\">📚 সব প্রকাশিত কনটেন্ট</button>\n    <button class=\"drawer-item\" onclick=\"openTab('users');closeDrawer()\">👥 ইউজার ও অ্যাকাউন্ট</button>\n    <button class=\"drawer-item\" onclick=\"openCourseBuilder();closeDrawer()\">📚 কোর্স তৈরি</button>\n    <button class=\"drawer-item\" onclick=\"openDepartmentBuilder();closeDrawer()\">🏛️ বিভাগ তৈরি</button>\n    <button class=\"drawer-item\" onclick=\"openTab('curriculum');closeDrawer()\">🎓 কোর্স, বিভাগ ও বিষয়</button>\n    <button class=\"drawer-item\" onclick=\"openTab('notices');closeDrawer()\">📣 পুশ নোটিফিকেশন ও নোটিশ</button>\n    <button class=\"drawer-item\" onclick=\"openTab('ads');closeDrawer()\">⚙️ সেটিংস (ক-বিভাগ, বিজ্ঞাপন, লোগো)</button>\n    <button class=\"drawer-item\" onclick=\"autoInitDatabase();closeDrawer()\">⚡ ১-ক্লিকে ডেটাবেস সেটআপ</button>\n    <button class=\"drawer-item\" onclick=\"logoutAdmin()\" style=\"color:#b91c1c;\">🔒 লগআউট / লক করুন</button>\n  </aside>\n\n  <!-- Custom Safe Delete Confirmation Modal (Prevents accidental 1-click delete) -->\n  <div id=\"deleteConfirmModal\" class=\"modal-backdrop\">\n    <div class=\"modal-card\" style=\"text-align:center;\">\n      <div style=\"font-size:32px;line-height:1;\">⚠️</div>\n      <div style=\"font-size:18px;font-weight:800;color:#b91c1c;\">ডিলিট নিশ্চিত করুন</div>\n      <div id=\"deleteConfirmMsg\" style=\"font-size:13.5px;color:var(--ink);line-height:1.5;\">আপনি কি এটি ডিলিট করতে চান?</div>\n      <div style=\"display:flex;gap:10px;margin-top:6px;\">\n        <button class=\"btn-outline\" style=\"flex:1;\" onclick=\"closeDeleteConfirm(false)\">বাতিল</button>\n        <button class=\"btn-coral\" style=\"flex:1;background:#dc2626;\" onclick=\"closeDeleteConfirm(true)\">হ্যাঁ, ডিলিট করুন</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- DB Setup Prompt Card Modal (only usable after Admin login) -->\n  <div id=\"authModal\" class=\"modal-backdrop\">\n    <div class=\"modal-card\">\n      <div style=\"font-size:18px;font-weight:800;\">ডেটাবেস স্ট্যাটাস</div>\n      <div id=\"connFeedback\" class=\"status\">ডেটাবেস সেটআপ প্রয়োজন হতে পারে।</div>\n      <button class=\"btn-sage\" onclick=\"autoInitDatabase()\">⚡ ১-ক্লিকে ডেটাবেস ও টেবিল তৈরি করুন</button>\n      <button class=\"btn-outline\" onclick=\"closeAuthModal()\">বন্ধ করুন</button>\n    </div>\n  </div>\n\n  <main class=\"container\">\n    <!-- 1. ADMIN DASHBOARD HOME (exact match to screenshots 1 & 2) -->\n    <section id=\"tab-dashboard\" style=\"display:grid;gap:16px;\">\n      <div style=\"display:flex;justify-content:space-between;align-items:center;\">\n        <div style=\"font-size:25px;font-weight:800;\">অ্যাডমিন ড্যাশবোর্ড</div>\n        <button id=\"dbWarningBtn\" class=\"btn-sage hidden\" onclick=\"autoInitDatabase()\">⚡ ১-ক্লিকে DB সেটআপ</button>\n      </div>\n\n      <div class=\"stats-3\">\n        <div class=\"stat-card\" style=\"background:linear-gradient(135deg,#e0724d,#c85835);cursor:pointer;\" onclick=\"openMaterialsFilter('book')\">\n          <div id=\"statBooks\" class=\"num\">০</div>\n          <div class=\"lbl\">বই</div>\n        </div>\n        <div class=\"stat-card\" style=\"background:linear-gradient(135deg,#668b68,#4d6c4f);cursor:pointer;\" onclick=\"openTab('users')\">\n          <div id=\"statUsers\" class=\"num\">০</div>\n          <div class=\"lbl\">ইউজার</div>\n        </div>\n        <div class=\"stat-card\" style=\"background:linear-gradient(135deg,#e4ae29,#c99114);cursor:pointer;\" onclick=\"openMaterialsFilter('suggestion')\">\n          <div id=\"statSuggestions\" class=\"num\">০</div>\n          <div class=\"lbl\">সাজেশন</div>\n        </div>\n      </div>\n\n      <div id=\"statsExtra\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:10px;\"></div>\n\n      <div>\n        <div style=\"font-size:19px;font-weight:800;\">নতুন আপলোড</div>\n        <div style=\"font-size:13px;color:var(--muted);margin-top:2px;\">যে ধরনের কন্টেন্ট যোগ করবেন সেটি বেছে নিন</div>\n      </div>\n\n      <div class=\"action-list\">\n        <button class=\"action-card\" onclick=\"openUploadFlow('book')\">\n          <div class=\"action-icon\" style=\"background:#fdede7;color:var(--coral);\">📖</div>\n          <div>\n            <div class=\"action-title\">বই আপলোড</div>\n            <div class=\"action-sub\">তথ্য, অধ্যায়, ক/খ/গ বিভাগ ও প্রশ্নোত্তর</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openUploadFlow('suggestion')\">\n          <div class=\"action-icon\" style=\"background:#edf3ed;color:var(--sage);\">💡</div>\n          <div>\n            <div class=\"action-title\">সাজেশন আপলোড</div>\n            <div class=\"action-sub\">বিষয়ভিত্তিক সাজেশন প্রকাশ করুন</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openUploadFlow('past_question')\">\n          <div class=\"action-icon\" style=\"background:#edf1f5;color:#475569;\">❓</div>\n          <div>\n            <div class=\"action-title\">প্রশ্নব্যাংক আপলোড</div>\n            <div class=\"action-sub\">বিগত সালের প্রশ্ন আলাদাভাবে সাজান</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openUploadFlow('super_suggestion')\">\n          <div class=\"action-icon\" style=\"background:#fdede7;color:var(--coral);\">✨</div>\n          <div>\n            <div class=\"action-title\">সুপার সাজেশন</div>\n            <div class=\"action-sub\">আপডেট সুপার সাজেশন প্রকাশ করুন</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openUploadFlow('incourse')\">\n          <div class=\"action-icon\" style=\"background:#edf3ed;color:var(--sage);\">🎓</div>\n          <div>\n            <div class=\"action-title\">ইনকোর্স</div>\n            <div class=\"action-sub\">ইনকোর্স পরীক্ষার প্রস্তুতি</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openUploadFlow('model_test')\">\n          <div class=\"action-icon\" style=\"background:#fbf3de;color:#b45309;\">📝</div>\n          <div>\n            <div class=\"action-title\">স্পেশাল মডেল টেস্ট</div>\n            <div class=\"action-sub\">বিশেষ মডেল টেস্ট যোগ করুন</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openExamBuilder()\">\n          <div class=\"action-icon\" style=\"background:#ede9fe;color:#6d28d9;\">🏆</div>\n          <div>\n            <div class=\"action-title\">ফাইনাল / প্রস্তুতিমূলক পরীক্ষা</div>\n            <div class=\"action-sub\">১০০% প্রগ্রেস পূর্ণ হলে শিক্ষার্থী ফাইনাল পরীক্ষা দিতে পারবে</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openTab('notices')\">\n          <div class=\"action-icon\" style=\"background:#fef3c7;color:#b45309;\">📣</div>\n          <div>\n            <div class=\"action-title\">পুশ নোটিফিকেশন ও নোটিশ</div>\n            <div class=\"action-sub\">কোনো আপডেট ছাড়াই সরাসরি সব ইউজারের ডিভাইসে মেসেজ পাঠান</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n\n        <button class=\"action-card\" onclick=\"openTab('ads')\">\n          <div class=\"action-icon\" style=\"background:#e0f2fe;color:#0369a1;\">⚙️</div>\n          <div>\n            <div class=\"action-title\">সেটিংস (অ্যাপ ও কন্টেন্ট)</div>\n            <div class=\"action-sub\">ক-বিভাগ হাইড/শো, লোগো, বিজ্ঞাপন ও Google লগইন নিয়ন্ত্রণ</div>\n          </div>\n          <span class=\"chev\">›</span>\n        </button>\n      </div>\n    </section>\n\n    <!-- 2. STREAMLINED UPLOAD & DIRECT CHAPTER/QA BUILDER -->\n    <section id=\"tab-upload\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div id=\"uploadCatHeading\" style=\"font-size:22px;font-weight:800;\">বই আপলোড</div>\n      </div>\n\n      <div class=\"stepper\">\n        <button id=\"stepBtn1\" class=\"step-pill active\" onclick=\"setUploadStep(1)\">১ · বই / পাঠ্য তথ্য</button>\n        <button id=\"stepBtn2\" class=\"step-pill\" onclick=\"setUploadStep(2)\">২ · অধ্যায় / সাল ও প্রশ্ন</button>\n      </div>\n\n      <div id=\"uploadStep1\" class=\"card\">\n        <div id=\"matTitlePagesWrap\" style=\"display:grid;grid-template-columns:1fr 96px;gap:10px;\">\n          <div>\n            <label>বই / পাঠ্যের শিরোনাম</label>\n            <input id=\"matTitle\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞান\" />\n          </div>\n          <div>\n            <label>পৃষ্ঠা (ঐচ্ছিক)</label>\n            <input id=\"matPages\" type=\"number\" placeholder=\"২০\" value=\"20\" />\n          </div>\n        </div>\n\n        <div class=\"grid-2\">\n          <div>\n            <label>কোর্স</label>\n            <select id=\"upCourse\" onchange=\"syncUploadCascade('course')\"></select>\n          </div>\n          <div>\n            <label>বর্ষ</label>\n            <select id=\"upYear\" onchange=\"syncUploadCascade('year')\"></select>\n          </div>\n        </div>\n\n        <div id=\"upDegreeBranchWrap\" class=\"hidden\">\n          <label>ডিগ্রির শাখা</label>\n          <select id=\"upDegreeBranch\">\n            <option value=\"BA / BSS (উভয় শাখার জন্য)\">BA ও BSS (উভয়ই)</option>\n            <option value=\"BA (বিএ)\">BA (বিএ)</option>\n            <option value=\"BSS (বিএসএস)\">BSS (বিএসএস)</option>\n            <option value=\"BBS (বিবিএস)\">BBS (বিবিএস)</option>\n            <option value=\"BSc (বিএসসি)\">BSc (বিএসসি)</option>\n          </select>\n        </div>\n\n        <div>\n          <label>বিভাগ</label>\n          <select id=\"upDept\" onchange=\"syncUploadCascade('dept')\"></select>\n        </div>\n\n        <div>\n          <label>আগের বিষয় বাছাই করুন (থাকলে duplicate হবে না)</label>\n          <select id=\"upSubjectSelect\" onchange=\"onPickExistingSubject()\">\n            <option value=\"\">-- নতুন বিষয় লিখব --</option>\n          </select>\n        </div>\n\n        <div>\n          <label id=\"upSubjectLabel\">মূল বইয়ের নাম / পত্র বা খণ্ড (এটিই অধ্যায় ও ক্যাটালগে দেখাবে)</label>\n          <input id=\"upSubjectInline\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞান প্রথম পত্র\" />\n        </div>\n\n        <div class=\"grid-2\">\n          <div>\n            <label>বিষয় কোড (ঐচ্ছিক, unique)</label>\n            <input id=\"upSubjectCode\" placeholder=\"যেমন: ১৩১৯০১\" />\n          </div>\n          <div>\n            <label>অবস্থা (Status)</label>\n            <select id=\"matStatus\">\n              <option value=\"published\">প্রকাশিত (Published)</option>\n              <option value=\"draft\">খসড়া (Draft — শিক্ষার্থী দেখবে না)</option>\n              <option value=\"archived\">আর্কাইভ (Archived)</option>\n            </select>\n          </div>\n        </div>\n\n        <div class=\"grid-2\">\n          <div>\n            <label>অ্যাক্সেস (Access)</label>\n            <select id=\"matAccess\">\n              <option value=\"ad_unlock\" selected>🎬 বিজ্ঞাপন দেখে ফ্রি (Ad unlock)</option>\n            </select>\n            <div style=\"font-size:11.5px;color:#9a3412;line-height:1.5;margin-top:3px;\">⚠️ নিয়ম: নোটিশ/রেজাল্ট ছাড়া সব কন্টেন্ট বিজ্ঞাপন দেখেই খুলবে — ফ্রি/premium বাছাই সরিয়ে দেওয়া হয়েছে যাতে ভুলে ফ্রি না হয়।</div>\n          </div>\n          <div>\n            <label>কভার ছবির URL (ঐচ্ছিক, https)</label>\n            <input id=\"matCoverUrl\" placeholder=\"https://...\" />\n          </div>\n        </div>\n\n        <div class=\"grid-2\">\n          <div>\n            <label>কভার ছবি আপলোড (ঐচ্ছিক)</label>\n            <input id=\"matCoverFile\" type=\"file\" accept=\"image/png,image/jpeg,image/webp\" />\n            <div id=\"matCoverCurrent\" style=\"font-size:11.5px;color:var(--muted);margin-top:3px;\"></div>\n          </div>\n        </div>\n\n        <div>\n          <label>আরও যেসব কোর্সে এই বিষয় দেখাবে (common subject — যেমন BA + BSS)</label>\n          <div id=\"upAdditionalCourses\" style=\"display:flex;flex-wrap:wrap;gap:8px;\"></div>\n        </div>\n\n        <div id=\"catPastYearWrap\" class=\"hidden\">\n          <label>পরীক্ষার সাল (প্রশ্নব্যাংক)</label>\n          <input id=\"catPastYear\" placeholder=\"যেমন: ২০২৩, ২০২২, ২০২১\" />\n        </div>\n        <div id=\"pqStep1HeaderWrap\" class=\"hidden\" style=\"background:#f8f6f0;border:1px solid var(--border);border-radius:14px;padding:12px;display:grid;gap:8px;\">\n          <div style=\"font-size:12.5px;font-weight:800;color:#4a6fa5;\">📄 বোর্ড প্রশ্নপত্রের তথ্য (ডিফল্ট দেওয়া আছে — চাইলে পরিবর্তন করুন)</div>\n          <div style=\"display:grid;grid-template-columns:92px 1fr;gap:8px;\">\n            <div>\n              <label style=\"font-size:11px;\">পরীক্ষার সাল</label>\n              <input id=\"pqStep1Year\" type=\"number\" value=\"2023\" style=\"padding:8px;font-size:13px;\" />\n            </div>\n            <div>\n              <label style=\"font-size:11px;\">অনুষ্ঠিতব্য তারিখ (ঐচ্ছিক)</label>\n              <input id=\"pqHeldDate\" placeholder=\"যেমন: ০৬/০২/২০১৮\" style=\"padding:8px;font-size:13px;\" />\n            </div>\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">বোর্ড / বিশ্ববিদ্যালয় শিরোনাম</label>\n            <input id=\"pqUniHeading\" value=\"জাতীয় বিশ্ববিদ্যালয়\" placeholder=\"জাতীয় বিশ্ববিদ্যালয়\" style=\"padding:8px;font-size:12.5px;\" />\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">কোর্স ও পরীক্ষা (খালি থাকলে ডিফল্ট ২ লাইনে বসবে)</label>\n            <textarea id=\"pqExamHeading\" rows=\"2\" placeholder=\"যেমন: [ডিগ্রি পাস ও সার্টিফিকেট কোর্স তৃতীয় বর্ষ;&#10;পরীক্ষা-২০১৬ (অনুষ্ঠিত-০৬/০২/২০১৮)]\" style=\"padding:8px;font-size:12.5px;resize:vertical;\"></textarea>\n          </div>\n          <div class=\"grid-2\">\n            <div>\n              <label style=\"font-size:11px;\">পত্র / বইয়ের নাম (ঐচ্ছিক)</label>\n              <input id=\"pqPaperHeading\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞান-ষষ্ঠ পত্র\" style=\"padding:8px;font-size:12.5px;\" />\n            </div>\n            <div>\n              <label style=\"font-size:11px;\">বিষয় কোড (ঐচ্ছিক)</label>\n              <input id=\"pqSubjectCode\" placeholder=\"যেমন: ১৩১৯০৩\" style=\"padding:8px;font-size:12.5px;\" />\n            </div>\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">প্রশ্নপত্রে বিষয়ের নাম (খালি থাকলে উপরের বিষয়ের নামই থাকবে)</label>\n            <input id=\"pqSubjectHeading\" placeholder=\"যেমন: নারী ও রাজনীতি\" style=\"padding:8px;font-size:12.5px;\" />\n          </div>\n          <div class=\"grid-2\">\n            <div>\n              <label style=\"font-size:11px;\">সময়</label>\n              <input id=\"pqExamTime\" value=\"৩ ঘণ্টা ৩০ মিনিট\" placeholder=\"৩ ঘণ্টা ৩০ মিনিট\" style=\"padding:8px;font-size:12.5px;\" />\n            </div>\n            <div>\n              <label style=\"font-size:11px;\">পূর্ণমান</label>\n              <input id=\"pqTotalMarks\" value=\"৮০\" placeholder=\"৮০\" style=\"padding:8px;font-size:12.5px;\" />\n            </div>\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">দ্রষ্টব্য</label>\n            <input id=\"pqExamNote\" value=\"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\" style=\"padding:8px;font-size:12px;\" />\n          </div>\n          <details style=\"background:#fff;border:1px solid var(--border);border-radius:10px;padding:8px 10px;\">\n            <summary style=\"font-size:11.5px;font-weight:700;color:var(--sage);cursor:pointer;\">ক, খ, গ বিভাগের শিরোনাম ও নির্দেশনা (ডিফল্ট সেট আছে · চাইলে বদলান)</summary>\n            <div style=\"display:grid;gap:6px;margin-top:8px;\">\n              <div style=\"display:grid;grid-template-columns:0.8fr 1.5fr 0.8fr;gap:5px;\">\n                <input id=\"pqPartATitle\" value=\"ক-বিভাগ\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartANote\" value=\"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartAMarks\" value=\"১ × ১০ = ১০\" style=\"padding:6px;font-size:11.5px;\" />\n              </div>\n              <div style=\"display:grid;grid-template-columns:0.8fr 1.5fr 0.8fr;gap:5px;\">\n                <input id=\"pqPartBTitle\" value=\"খ-বিভাগ\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartBNote\" value=\"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartBMarks\" value=\"৪ × ৫ = ২০\" style=\"padding:6px;font-size:11.5px;\" />\n              </div>\n              <div style=\"display:grid;grid-template-columns:0.8fr 1.5fr 0.8fr;gap:5px;\">\n                <input id=\"pqPartCTitle\" value=\"গ-বিভাগ\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartCNote\" value=\"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\" style=\"padding:6px;font-size:11.5px;\" />\n                <input id=\"pqPartCMarks\" value=\"১০ × ৫ = ৫০\" style=\"padding:6px;font-size:11.5px;\" />\n              </div>\n            </div>\n          </details>\n        </div>\n        <div id=\"catSuperPctWrap\" class=\"hidden\">\n          <label>সুপার সাজেশন কমন (%) ব্যাজ</label>\n          <input id=\"catSuperPct\" placeholder=\"যেমন: ৯৯% কমন (চূড়ান্ত)\" value=\"৯৯% কমন\" />\n        </div>\n        <div id=\"catIncourseWrap\" class=\"hidden\">\n          <label>ইনকোর্স নম্বর ও নির্দেশনা</label>\n          <input id=\"catIncourseInfo\" placeholder=\"যেমন: ২০ নম্বর · ১ম ইনকোর্স / অ্যাসাইনমেন্ট\" />\n        </div>\n        <div id=\"catModelWrap\" class=\"hidden\">\n          <label>মডেল টেস্ট সময় ও পূর্ণমান</label>\n          <input id=\"catModelInfo\" placeholder=\"যেমন: সময় ৬০ মিনিট · পূর্ণমান ১০০\" />\n        </div>\n\n        <div id=\"matBodyWrap\">\n          <label id=\"matBodyLabel\">ভূমিকা বা মূল টেক্সট (ঐচ্ছিক — প্যারা দিয়ে লিখুন)</label>\n          <textarea id=\"matBody\" rows=\"3\" placeholder=\"বইয়ের অধ্যায় ও প্রশ্নোত্তর পরের ধাপেই সরাসরি যোগ করতে পারবেন। এখানে ভূমিকা বা নোট চাইলে লিখুন...\"></textarea>\n        </div>\n\n        <div style=\"display:flex;gap:8px;\">\n          <button id=\"cancelEditBtn\" class=\"btn-outline hidden\" style=\"flex:0.55;\" onclick=\"cancelMaterialEdit()\">বাতিল</button>\n          <button id=\"publishMatBtn\" class=\"btn-coral\" style=\"flex:1;\" onclick=\"publishMaterial()\">সেভ করে অধ্যায়ে যান →</button>\n        </div>\n        <div id=\"uploadStatus\" class=\"status\"></div>\n      </div>\n\n      <!-- Unified Step 2: Chapters + ক/খ/গ Tabs + Instant Multi-Paragraph Q&A Save -->\n      <div id=\"uploadStep2\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n        <div class=\"card\" style=\"padding:10px 12px;gap:8px;\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;\">\n            <div style=\"min-width:0;flex:1;display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;\">\n              <span style=\"font-size:11px;font-weight:700;color:var(--muted);\">সক্রিয় বই:</span>\n              <span id=\"activeBookBanner\" style=\"font-size:15px;font-weight:800;color:var(--coral);\">বই নির্বাচন করুন</span>\n            </div>\n            <button class=\"btn-outline\" style=\"padding:4px 9px;font-size:11.5px;flex-shrink:0;\" onclick=\"setUploadStep(1)\">✏️ মূল তথ্য</button>\n          </div>\n          <select id=\"chMaterial\" class=\"hidden\" onchange=\"loadBookChaptersForEditor(true)\"></select>\n\n          <div style=\"display:grid;gap:4px;\">\n            <label id=\"chDropdownLabel\" style=\"margin:0;font-size:11.5px;\">অধ্যায় নির্বাচন করুন</label>\n            <div style=\"display:flex;gap:6px;align-items:center;\">\n              <select id=\"chSelectDropdown\" style=\"flex:1;padding:8px 10px;font-size:13.5px;\" onchange=\"onPickChapterDropdown()\"></select>\n              <button type=\"button\" class=\"btn-outline\" style=\"padding:7px 11px;font-size:14px;flex-shrink:0;\" title=\"নতুন যোগ বা এডিট করুন\" onclick=\"openChapterModal()\">✏️</button>\n              <button type=\"button\" class=\"btn-outline\" style=\"padding:7px 9px;font-size:13px;flex-shrink:0;\" title=\"আগের অবস্থানে নিন\" onclick=\"moveChapter(-1)\">⬆️</button>\n              <button type=\"button\" class=\"btn-outline\" style=\"padding:7px 9px;font-size:13px;flex-shrink:0;\" title=\"পরের অবস্থানে নিন\" onclick=\"moveChapter(1)\">⬇️</button>\n              <button type=\"button\" class=\"btn-danger\" style=\"padding:7px 9px;font-size:13px;flex-shrink:0;\" title=\"এই অধ্যায় মুছুন\" onclick=\"deleteCurrentChapter()\">🗑️</button>\n            </div>\n            <div id=\"chapterMetaStatus\" class=\"status\" style=\"font-size:11.5px;min-height:0;margin:0;\"></div>\n          </div>\n          <input id=\"chNumber\" type=\"hidden\" value=\"1\" />\n          <input id=\"chTitle\" type=\"hidden\" value=\"\" />\n        </div>\n\n        <div class=\"card\" style=\"gap:10px;\">\n          <div class=\"sec-tab-row\">\n            <button type=\"button\" id=\"secTabPartA\" class=\"sec-pill active\" onclick=\"pickQaSectionTab('partA')\">ক বিভাগ<br><span id=\"secSubA\" style=\"font-weight:500;font-size:10.5px;\">জ্ঞানমূলক</span></button>\n            <button type=\"button\" id=\"secTabPartB\" class=\"sec-pill\" onclick=\"pickQaSectionTab('partB')\">খ বিভাগ<br><span id=\"secSubB\" style=\"font-weight:500;font-size:10.5px;\">সংক্ষিপ্ত</span></button>\n            <button type=\"button\" id=\"secTabPartC\" class=\"sec-pill\" onclick=\"pickQaSectionTab('partC')\">গ বিভাগ<br><span id=\"secSubC\" style=\"font-weight:500;font-size:10.5px;\">বিস্তারিত</span></button>\n          </div>\n          <input id=\"chPart\" type=\"hidden\" value=\"partA\" />\n          <div id=\"chPartHint\" class=\"info-banner\">ক বিভাগ: ১–২ লাইনের জ্ঞানমূলক প্রশ্ন ও সংক্ষিপ্ত উত্তর লিখুন।</div>\n\n          <div id=\"qaSingleWrap\">\n            <label id=\"qaFormHeading\">নতুন প্রশ্ন লিখুন</label>\n            <input id=\"qaQInput\" placeholder=\"প্রশ্নটি লিখুন...\" />\n          </div>\n          <div id=\"qaPastWrap\" class=\"hidden\" style=\"display:grid;gap:8px;\">\n            <label id=\"qaPastHeading\" style=\"margin:0;\">বোর্ড পরীক্ষার প্রশ্ন লিখুন (১টি করে প্রশ্ন)</label>\n            <input id=\"qaPastSingleInput\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞানের জনক কে? / সার্বভৌমত্ব কী?\" />\n            <div id=\"qaBookLinkWrap\" style=\"background:#f8f6f0;border:1px dashed var(--border);border-radius:14px;padding:10px 12px;display:grid;gap:8px;\">\n              <div style=\"font-size:12px;font-weight:800;color:var(--sage);\">🔗 বইয়ের উত্তরের সাথে লিংক করুন (ঐচ্ছিক — খ ও গ বিভাগ)</div>\n              <div style=\"display:flex;gap:6px;\">\n                <input id=\"linkQuestionSearch\" placeholder=\"🔍 প্রশ্ন লিখে বইয়ে উত্তর খুঁজুন...\" oninput=\"runBookAnswerSearch()\" style=\"flex:1;padding:8px 10px;font-size:12.5px;\" />\n                <button type=\"button\" class=\"btn-outline\" style=\"padding:6px 10px;font-size:11.5px;white-space:nowrap;\" onclick=\"searchCurrentPastQuestion()\">ওপরের প্রশ্ন খুঁজুন</button>\n              </div>\n              <div id=\"linkSearchResults\" class=\"hidden\" style=\"display:grid;gap:5px;max-height:190px;overflow-y:auto;\"></div>\n              <div id=\"linkSelectedBadge\" class=\"hidden\" style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;background:#eef5ee;border:1px solid rgba(77,119,81,.4);border-radius:9px;padding:6px 10px;font-size:12px;color:#264e43;font-weight:700;\">\n                <span id=\"linkSelectedText\"></span>\n                <button type=\"button\" class=\"btn-outline\" style=\"padding:2px 8px;font-size:11px;\" onclick=\"clearBookLinkSelection()\">✕ বাদ দিন</button>\n              </div>\n              <details id=\"linkManualDetails\" style=\"background:#fff;border:1px solid var(--border);border-radius:10px;padding:7px 9px;\">\n                <summary style=\"font-size:11.5px;font-weight:700;color:var(--muted);cursor:pointer;\">অথবা তালিকা থেকে বই, অধ্যায় ও প্রশ্ন বাছাই করুন</summary>\n                <div style=\"display:grid;gap:6px;margin-top:8px;\">\n                  <div class=\"grid-2\">\n                    <select id=\"linkMatSelect\" onchange=\"loadLinkedBookChapters()\">\n                      <option value=\"\">-- বইয়ের উত্তর লিংক নেই --</option>\n                    </select>\n                    <select id=\"linkChapterSelect\" onchange=\"syncLinkedBookQuestions()\" disabled>\n                      <option value=\"\">-- অধ্যায় --</option>\n                    </select>\n                  </div>\n                  <div class=\"grid-2\">\n                    <select id=\"linkSectionSelect\" onchange=\"syncLinkedBookQuestions()\">\n                      <option value=\"partB\">খ বিভাগ (সংক্ষিপ্ত)</option>\n                      <option value=\"partC\">গ বিভাগ (রচনামূলক)</option>\n                      <option value=\"partA\">ক বিভাগ (জ্ঞানমূলক)</option>\n                    </select>\n                    <select id=\"linkQuestionSelect\" onchange=\"refreshSelectedLinkBadge()\" disabled>\n                      <option value=\"\">-- প্রশ্ন বাছাই --</option>\n                    </select>\n                  </div>\n                </div>\n              </details>\n              <input id=\"linkPageNote\" placeholder=\"(ঐচ্ছিক) মূল বইয়ের পৃষ্ঠা / প্রশ্ন নং — না চাইলে ফাঁকা রাখুন\" style=\"padding:8px 10px;font-size:12.5px;\" />\n            </div>\n          </div>\n          <div id=\"qaAnswerWrap\" style=\"display:grid;gap:8px;\">\n            <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;\">\n              <label style=\"margin:0;\">উত্তর লিখুন (গাইড বইয়ের মতো প্যারা আকারে)</label>\n              <button type=\"button\" id=\"addExtraParaTopBtn\" class=\"btn-outline\" style=\"padding:4px 9px;font-size:11.5px;\" onclick=\"addExtraParaField()\">+ আরও প্যারা</button>\n            </div>\n            <div id=\"qaParaInputs\" style=\"display:grid;gap:8px;\"></div>\n          </div>\n          <div style=\"display:flex;gap:8px;\">\n            <button type=\"button\" id=\"cancelQaEditBtn\" class=\"btn-outline hidden\" style=\"flex:0.45;\" onclick=\"cancelQaItemEdit()\">বাতিল</button>\n            <button type=\"button\" id=\"saveQaBtn\" class=\"btn-coral\" style=\"flex:1;\" onclick=\"saveAndPublishSingleQa()\">✅ প্রশ্ন-উত্তর সেভ করুন</button>\n          </div>\n          <div id=\"chapterStatus\" class=\"status\"></div>\n\n          <div style=\"border-top:1px dashed var(--border);padding-top:10px;display:grid;gap:8px;\">\n            <div id=\"activeChSummary\" style=\"font-weight:800;font-size:13.5px;color:var(--sage);\">এই অধ্যায় ও বিভাগের প্রশ্নোত্তর তালিকা</div>\n            <div id=\"qaDraftList\" style=\"display:grid;gap:8px;\"></div>\n          </div>\n          <div id=\"pqFullPaperPreview\" class=\"hidden\" style=\"border:1.5px solid rgba(74,111,165,.35);border-radius:16px;background:#fffdf8;padding:14px;display:grid;gap:10px;\"></div>\n        </div>\n      </div>\n    </section>\n\n    <!-- 2B. OPTION 7: FINAL PREPARATORY EXAM BUILDER -->\n    <section id=\"tab-exam\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">ফাইনাল / প্রস্তুতিমূলক পরীক্ষা</div>\n      </div>\n      <div class=\"info-banner\">\n        এই পরীক্ষা শুধুমাত্র তখনই শিক্ষার্থীর জন্য আনলক হবে, যখন তার ওই বর্ষ/বিষয়ের বই ও সাজেশন পড়া **১০০% সম্পূর্ণ** হবে।\n      </div>\n      <div class=\"card\">\n        <div class=\"grid-2\">\n          <select id=\"exDept\" onchange=\"syncExamCascade('dept')\"></select>\n          <select id=\"exYear\" onchange=\"syncExamCascade('year')\"></select>\n        </div>\n        <select id=\"exCourse\" onchange=\"syncExamCascade('course')\"></select>\n        <input id=\"exSubjectInline\" placeholder=\"বিষয় লিখুন অথবা নিচে বাছাই করুন\" />\n        <select id=\"exSubjectSelect\"></select>\n        <input id=\"exQuestion\" placeholder=\"MCQ প্রশ্ন লিখুন...\" />\n        <div class=\"grid-2\">\n          <input id=\"exOpt0\" placeholder=\"অপশন ক\" />\n          <input id=\"exOpt1\" placeholder=\"অপশন খ\" />\n          <input id=\"exOpt2\" placeholder=\"অপশন গ\" />\n          <input id=\"exOpt3\" placeholder=\"অপশন ঘ\" />\n        </div>\n        <select id=\"exCorrect\">\n          <option value=\"0\">সঠিক উত্তর: অপশন ক</option>\n          <option value=\"1\">সঠিক উত্তর: অপশন খ</option>\n          <option value=\"2\">সঠিক উত্তর: অপশন গ</option>\n          <option value=\"3\">সঠিক উত্তর: অপশন ঘ</option>\n        </select>\n        <input id=\"exExplanation\" placeholder=\"সংক্ষিপ্ত ব্যাখ্যা (ঐচ্ছিক)\" />\n        <button class=\"btn-coral\" onclick=\"saveExamQuestion()\">প্রশ্ন সেভ করুন</button>\n        <div id=\"examStatus\" class=\"status\"></div>\n      </div>\n    </section>\n\n    <!-- 3. PUBLISHED MATERIALS LIST -->\n    <section id=\"tab-materials\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">সব প্রকাশিত কনটেন্ট</div>\n      </div>\n      <div id=\"materialsList\" style=\"display:grid;gap:10px;\"></div>\n    </section>\n\n    <!-- 4. CURRICULUM (COURSES + DEPARTMENTS + SUBJECTS FULL CRUD) -->\n    <section id=\"tab-curriculum\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">কোর্স, বিভাগ ও বিষয়</div>\n      </div>\n\n      <div class=\"sec-tab-row\">\n        <button type=\"button\" id=\"curTabCourses\" class=\"sec-pill active\" onclick=\"pickCurTab('courses')\">📚 কোর্স</button>\n        <button type=\"button\" id=\"curTabDepts\" class=\"sec-pill\" onclick=\"pickCurTab('depts')\">🏛️ বিভাগ</button>\n        <button type=\"button\" id=\"curTabSubjects\" class=\"sec-pill\" onclick=\"pickCurTab('subjects')\">📖 বিষয়</button>\n      </div>\n      <div id=\"curriculumStatus\" class=\"status\"></div>\n\n      <!-- Courses Manager -->\n      <div id=\"curPanelCourses\" style=\"display:grid;gap:12px;\">\n        <div class=\"card\">\n          <div style=\"font-weight:800;\">+ নতুন কোর্স তৈরি করুন (যেমন: অনার্স, ডিগ্রি, ইন্টারমিডিয়েট)</div>\n          <div style=\"display:grid;grid-template-columns:1fr 96px;gap:8px;\">\n            <input id=\"courseName\" placeholder=\"কোর্সের নাম লিখুন...\" />\n            <input id=\"courseYears\" type=\"number\" min=\"1\" max=\"5\" value=\"3\" title=\"বছর\" />\n          </div>\n          <button class=\"btn-coral\" onclick=\"addCourse()\">✅ নতুন কোর্স যুক্ত করুন</button>\n        </div>\n        <div class=\"card\">\n          <div style=\"font-weight:800;\">সকল কোর্স (চালু / বন্ধ বা ডিলিট করুন)</div>\n          <div id=\"coursesToggleList\" style=\"display:grid;gap:8px;\"></div>\n        </div>\n      </div>\n\n      <!-- Departments Manager -->\n      <div id=\"curPanelDepts\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n        <div class=\"card\" style=\"border-color:#c6dcc7;background:#f8fbf8;\">\n          <div style=\"font-weight:800;font-size:15.5px;color:#1e4625;\">🏛️ কোর্স অনুযায়ী বিভাগ তৈরি ও যুক্ত করুন</div>\n          <div>\n            <label>১. আগে কোর্স বেছে নিন</label>\n            <select id=\"deptCourse\" onchange=\"renderCourseDeptChips()\"></select>\n          </div>\n          <div>\n            <label>২. নতুন বিভাগের নাম লিখুন (একই নামে আগে থাকলে সরাসরি এই কোর্সে যুক্ত হবে)</label>\n            <input id=\"deptNameBn\" placeholder=\"যেমন: অর্থনীতি, বাংলা, ইংরেজি, ইতিহাস...\" />\n          </div>\n          <button class=\"btn-coral\" onclick=\"addDepartment()\">✅ এই কোর্সে বিভাগ তৈরি ও যুক্ত করুন</button>\n\n          <div style=\"border-top:1px dashed var(--border);padding-top:10px;margin-top:4px;display:grid;gap:8px;\">\n            <div style=\"font-size:12.5px;font-weight:700;color:var(--ink);\">অথবা আগের তৈরি করা বিভাগগুলো থেকে ১-ক্লিকে এই কোর্সে যোগ / বাদ দিন:</div>\n            <div id=\"quickCourseDeptsGrid\" style=\"display:flex;flex-wrap:wrap;gap:6px;\"></div>\n          </div>\n        </div>\n\n        <div class=\"card\">\n          <div id=\"courseMappedDeptsHeading\" style=\"font-weight:800;\">এই কোর্সের যুক্ত বিভাগসমূহ</div>\n          <div id=\"courseMappedDeptsList\" style=\"display:grid;gap:8px;\"></div>\n        </div>\n\n        <div class=\"card\">\n          <div style=\"font-weight:800;\">সকল বিভাগ (সব কোর্স মিলে চালু / বন্ধ বা ডিলিট)</div>\n          <div id=\"deptsToggleList\" style=\"display:grid;gap:8px;\"></div>\n        </div>\n      </div>\n\n      <!-- Subjects Manager -->\n      <div id=\"curPanelSubjects\" class=\"hidden\" style=\"display:grid;gap:12px;\">\n        <div class=\"card\">\n          <div style=\"font-weight:800;\">+ নতুন বিষয় তৈরি করুন</div>\n          <div style=\"display:grid;grid-template-columns:1fr 96px;gap:8px;\">\n            <input id=\"subNewTitle\" placeholder=\"বিষয়ের নাম লিখুন...\" />\n            <input id=\"subNewCode\" placeholder=\"কোড\" />\n          </div>\n          <div class=\"grid-2\">\n            <select id=\"subNewCourse\" onchange=\"syncSubjectFormYears()\"></select>\n            <select id=\"subNewYear\"></select>\n          </div>\n          <select id=\"subNewDept\"></select>\n          <div class=\"grid-2\">\n            <div>\n              <label>ক্রেডিট (ঐচ্ছিক)</label>\n              <input id=\"subNewCredits\" type=\"number\" min=\"0\" step=\"0.5\" placeholder=\"যেমন: 4\" />\n            </div>\n            <div>\n              <label>আরও যেসব কোর্সে দেখাবে (common subject)</label>\n              <div id=\"subAdditionalCourses\" style=\"display:flex;flex-wrap:wrap;gap:6px;\"></div>\n            </div>\n          </div>\n          <button class=\"btn-coral\" onclick=\"addSubjectAdmin()\">✅ নতুন বিষয় যুক্ত করুন</button>\n        </div>\n        <div class=\"card\">\n          <div style=\"font-weight:800;\">সকল বিষয় (চালু / বন্ধ বা ডিলিট করুন)</div>\n          <div id=\"subjectsToggleList\" style=\"display:grid;gap:8px;\"></div>\n        </div>\n      </div>\n    </section>\n\n    <!-- 5. PUSH NOTIFICATIONS & NOTICES -->\n    <section id=\"tab-notices\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">পুশ নোটিফিকেশন ও নোটিশ</div>\n      </div>\n\n      <div class=\"card\" style=\"border-color:#f3cfa4;background:#fffbf5;\">\n        <div style=\"display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;color:#9a3412;\">\n          <span>📣</span><span>কাস্টম পুশ নোটিফিকেশন পাঠান</span>\n        </div>\n        <div style=\"font-size:12.5px;color:var(--muted);line-height:1.5;\">\n          কোনো বই বা প্রশ্ন আপলোড না করেও সরাসরি সব ইউজারের ডিভাইসে মেসেজ পাঠাতে পারবেন। (বই, সাজেশন, সুপার সাজেশন, প্রশ্নব্যাংক, অধ্যায়/প্রশ্ন বা টেস্ট যোগ করলেও স্বয়ংক্রিয়ভাবে নোটিফিকেশন চলে যাবে।)\n        </div>\n        <input id=\"pushTitleInput\" placeholder=\"পুশ শিরোনাম (যেমন: 📢 জরুরি ঘোষণা বা পরীক্ষার আপডেট)\" />\n        <textarea id=\"pushBodyInput\" rows=\"3\" placeholder=\"ইউজারদের ডিভাইসে যে মেসেজ পাঠাতে চান তা লিখুন...\"></textarea>\n        <label>কাদের কাছে পাঠাবেন?</label>\n        <select id=\"pushAudienceType\" onchange=\"syncPushAudience()\">\n          <option value=\"all\">সকল ইউজার</option>\n          <option value=\"course\">নির্দিষ্ট কোর্সের শিক্ষার্থী</option>\n          <option value=\"department\">নির্দিষ্ট বিভাগের শিক্ষার্থী</option>\n          <option value=\"course_department\">নির্দিষ্ট কোর্স + বিভাগ</option>\n        </select>\n        <div id=\"pushCourseWrap\" class=\"hidden\">\n          <label>কোর্স বেছে নিন</label>\n          <select id=\"pushAudienceCourse\"></select>\n        </div>\n        <div id=\"pushDeptWrap\" class=\"hidden\">\n          <label>বিভাগ বেছে নিন</label>\n          <select id=\"pushAudienceDept\"></select>\n        </div>\n        <div style=\"font-size:12px;color:var(--muted);line-height:1.5;\">বই/সাজেশন/প্রশ্নব্যাংক আপলোড করলে নোটিফিকেশন এমনিতেই শুধু সেই কোর্স ও বিভাগের শিক্ষার্থীদের কাছে যাবে। গেস্ট মোডে সব নোটিফিকেশন যাবে।</div>\n        <label style=\"display:flex;align-items:center;gap:8px;cursor:pointer;\">\n          <input id=\"pushSaveToNotice\" type=\"checkbox\" style=\"width:auto;\" checked />\n          <span>অ্যাপের 'নোটিশ ও ঘোষণা' বোর্ডেও প্রকাশ করুন</span>\n        </label>\n        <button class=\"btn-coral\" onclick=\"sendCustomPush()\">📣 এখনই পুশ নোটিফিকেশন পাঠান</button>\n        <div id=\"pushStatus\" class=\"status\"></div>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"font-weight:800;font-size:15px;\">🔔 ছবিসহ বিস্তারিত নোটিশ প্রকাশ</div>\n        <input id=\"noticeTitle\" placeholder=\"নোটিশের শিরোনাম\" />\n        <textarea id=\"noticeBody\" rows=\"4\" placeholder=\"বিস্তারিত লিখুন...\"></textarea>\n        <label>ঐচ্ছিক নোটিশ ছবি</label>\n        <input id=\"noticeImage\" type=\"file\" accept=\"image/*\" />\n        <button class=\"btn-sage\" onclick=\"publishNotice()\">নোটিশ প্রকাশ করুন</button>\n        <div id=\"noticeStatus\" class=\"status\"></div>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"display:flex;justify-content:space-between;align-items:center;\">\n          <div style=\"font-weight:800;\">📜 সাম্প্রতিক পাঠানো পুশ নোটিফিকেশন</div>\n          <button class=\"btn-outline\" style=\"padding:5px 10px;font-size:12px;\" onclick=\"loadOverview(false)\">↻ রিফ্রেশ</button>\n        </div>\n        <div id=\"pushHistoryList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"font-weight:800;\">📋 প্রকাশিত নোটিশ তালিকা</div>\n        <div id=\"adminNoticesList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n    </section>\n\n    <!-- 6. CENTRALIZED ADMIN SETTINGS -->\n    <section id=\"tab-ads\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">⚙️ সেটিংস</div>\n      </div>\n\n      <div class=\"card\" style=\"border-color:#c6dcc7;background:#f8fbf8;\">\n        <div style=\"font-weight:800;font-size:15.5px;color:#1e4625;\">👁️ ক-বিভাগ উত্তর প্রদর্শন ও পঠন সেটিংস</div>\n        <div style=\"font-size:12.5px;color:var(--muted);line-height:1.5;\">\n          সকল বই, সাজেশন, সুপার সাজেশন ও প্রশ্নব্যাংকের ক-বিভাগের উত্তর কীভাবে দেখাবে তা এখান থেকে নিয়ন্ত্রণ করুন।\n        </div>\n        <label style=\"display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:#fff;cursor:pointer;color:var(--ink);font-weight:700;margin:0;\">\n          <input id=\"hidePartAAnswers\" type=\"checkbox\" style=\"width:18px;height:18px;margin-top:2px;flex-shrink:0;\" checked onchange=\"saveAdSettings()\" />\n          <span>\n            <span style=\"display:block;\">ক-বিভাগের উত্তর চোখের (👁️) আইকনে হাইড করে রাখুন</span>\n            <span style=\"display:block;font-size:11.5px;color:var(--muted);font-weight:500;margin-top:2px;\">চালু থাকলে 👁️ আইকনে ক্লিক করলে উত্তর দৃশ্যমান হবে; বন্ধ করলে সব উত্তর সবসময় খোলা থাকবে।</span>\n          </span>\n        </label>\n        <button class=\"btn-sage\" onclick=\"saveAdSettings()\">প্রদর্শন সেটিংস সেভ করুন</button>\n        <div id=\"displaySettingsStatus\" class=\"status\"></div>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"font-weight:800;\">🎨 অ্যাপ ও ওয়েবসাইট লোগো (শুধুমাত্র অ্যাডমিন)</div>\n        <div style=\"display:flex;align-items:center;gap:12px;\">\n          <img id=\"brandLogoPreview\" src=\"\" alt=\"\" style=\"width:48px;height:48px;border-radius:12px;object-fit:cover;display:none;border:1px solid var(--border);\" />\n          <div style=\"font-size:12.5px;color:var(--muted);\">লোগো না দিলে সবার কাছে 'NU' দেখাবে। আপলোড করলে সবার কাছে চলে যাবে।</div>\n        </div>\n        <input id=\"brandLogoFile\" type=\"file\" accept=\"image/*\" />\n        <div style=\"display:flex;gap:8px;\">\n          <button class=\"btn-coral\" style=\"flex:1;\" onclick=\"uploadBrandLogo()\">লোগো আপলোড করুন</button>\n          <button class=\"btn-danger\" onclick=\"deleteBrandLogo()\">🗑️ লোগো মুছুন</button>\n        </div>\n        <div id=\"logoStatus\" class=\"status\"></div>\n      </div>\n\n      <div class=\"card\">\n        <div style=\"font-weight:800;\">📢 বিজ্ঞাপন (AdMob / Adsterra) ও Google লগইন সেটিংস</div>\n        <label><input id=\"adsEnabled\" type=\"checkbox\" style=\"width:auto;margin-right:8px;\" checked />Android অ্যাপে AdMob চালু রাখুন</label>\n        <input id=\"admobAppId\" placeholder=\"AdMob App ID (ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY)\" />\n        <input id=\"rewardedUnitId\" placeholder=\"Rewarded Ad Unit ID (ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY)\" />\n        <input id=\"bannerUnitId\" placeholder=\"Banner Ad Unit ID (ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY)\" />\n        <div class=\"grid-2\">\n          <div><label>অ্যাডের সময় (সেকেন্ড)</label><input id=\"adDuration\" type=\"number\" value=\"30\" /></div>\n          <div><label>আনলক সময় (মিনিট)</label><input id=\"unlockMinutes\" type=\"number\" value=\"240\" /></div>\n        </div>\n        <label><input id=\"webAdsEnabled\" type=\"checkbox\" style=\"width:auto;margin-right:8px;\" checked />ওয়েবে বিজ্ঞাপন (Smartlink) চালু রাখুন</label>\n        <input id=\"adsterraSmartlink\" placeholder=\"ওয়েব বিজ্ঞাপনের Smartlink (https://...)\" />\n        <div style=\"font-size:11.5px;color:var(--muted);line-height:1.5;\">ওয়েবে কন্টেন্ট আনলক এই Smartlink দিয়েই হয় — Smartlink খালি থাকলে ওয়েবে আনলক হবে না।</div>\n        <div style=\"border-top:1px dashed var(--border);padding-top:10px;margin-top:4px;display:grid;gap:6px;\">\n          <label style=\"margin:0;\">Continue with Google — Web Client ID</label>\n          <input id=\"googleWebClientId\" placeholder=\"xxxxx.apps.googleusercontent.com (Google Cloud Web Client ID)\" />\n          <div style=\"font-size:11px;color:var(--muted);line-height:1.45;\">সেভ করলে অ্যাপ রিবিল্ড ছাড়াই Web ও Android অ্যাপে Continue with Google চালু হবে। Google Cloud Console-এ Android Client-এর জন্য Package: <b>com.nustudyhub.app</b> এবং Debug SHA-1: <b>22:9F:03:7C:72:85:94:EA:F5:93:71:00:D9:38:A2:6D:3B:EE:22:21</b> যুক্ত করুন।</div>\n        </div>\n        <button class=\"btn-coral\" onclick=\"saveAdSettings()\">সব সেটিংস সেভ করুন</button>\n        <div id=\"adStatus\" class=\"status\"></div>\n      </div>\n\n      <div class=\"card\" style=\"gap:10px;\">\n        <div style=\"font-weight:800;\">🔧 অন্যান্য ম্যানেজমেন্ট শর্টকাট</div>\n        <button class=\"btn-outline\" onclick=\"openTab('curriculum')\">🎓 কোর্স, বিভাগ ও বিষয় পরিচালনা →</button>\n        <button class=\"btn-outline\" onclick=\"openTab('users')\">👥 নিবন্ধিত ইউজার ম্যানেজ করুন →</button>\n        <button class=\"btn-outline\" onclick=\"openTab('notices')\">📣 পুশ নোটিফিকেশন ও নোটিশ →</button>\n      </div>\n    </section>\n\n    <!-- 7. DEDICATED ADMIN USER MANAGEMENT -->\n    <section id=\"tab-users\" class=\"hidden\" style=\"display:grid;gap:14px;\">\n      <div class=\"upload-head\">\n        <button class=\"back-btn\" onclick=\"openTab('dashboard')\">‹</button>\n        <div style=\"font-size:21px;font-weight:800;\">ইউজার ও অ্যাকাউন্ট ম্যানেজমেন্ট</div>\n      </div>\n      <div class=\"card\" style=\"gap:10px;\">\n        <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\">\n          <div style=\"font-weight:800;font-size:15px;\">নিবন্ধিত শিক্ষার্থী (<span id=\"usersTotalCount\">০</span> জন)</div>\n          <button class=\"btn-outline\" style=\"padding:5px 10px;font-size:12px;\" onclick=\"loadOverview(false)\">↻ রিফ্রেশ</button>\n        </div>\n        <div style=\"display:grid;grid-template-columns:1fr 110px;gap:8px;\">\n          <input id=\"userSearchInput\" placeholder=\"নাম বা ইমেইল দিয়ে খুঁজুন...\" oninput=\"renderUsersList()\" />\n          <select id=\"userProviderFilter\" onchange=\"renderUsersList()\">\n            <option value=\"all\">সবাই</option>\n            <option value=\"google\">Google</option>\n            <option value=\"email\">Email</option>\n          </select>\n        </div>\n        <div id=\"usersList\" style=\"display:grid;gap:8px;\"></div>\n      </div>\n    </section>\n  </main>\n\n  <!-- Bottom 4-Tab Nav matching exact Lovable screenshots -->\n  <nav class=\"bottom-nav\">\n    <a class=\"nav-btn\" href=\"/\"><span>🏠</span><span>হোম</span></a>\n    <button class=\"nav-btn\" onclick=\"openTab('notices', this)\"><span>🔔</span><span>নোটিশ</span></button>\n    <button class=\"nav-btn\" onclick=\"openTab('ads', this)\"><span>⚙️</span><span>সেটিংস</span></button>\n    <button class=\"nav-btn active\" onclick=\"openTab('dashboard', this)\"><span>🛡️</span><span>অ্যাডমিন</span></button>\n  </nav>\n  </div>\n\n  <!-- Compact Chapter / Exam Year Modal -->\n  <div id=\"chapterModal\" class=\"modal-backdrop\">\n    <div class=\"modal-card\" style=\"max-width:420px;max-height:90vh;overflow-y:auto;padding:14px;display:grid;gap:10px;\">\n      <div style=\"display:flex;justify-content:space-between;align-items:center;\">\n        <div id=\"chModalHeaderTitle\" style=\"font-weight:800;font-size:15px;color:var(--sage);\">অধ্যায় যোগ ও এডিট</div>\n        <button type=\"button\" class=\"btn-outline\" style=\"padding:3px 9px;font-size:12px;\" onclick=\"closeChapterModal()\">✕</button>\n      </div>\n      <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f3efe4;padding:4px;border-radius:11px;\">\n        <button type=\"button\" id=\"chModalTabNew\" class=\"sec-pill active\" style=\"padding:6px 8px;font-size:12.5px;\" onclick=\"setChapterModalMode('new')\">➕ নতুন</button>\n        <button type=\"button\" id=\"chModalTabEdit\" class=\"sec-pill\" style=\"padding:6px 8px;font-size:12.5px;\" onclick=\"setChapterModalMode('edit')\">✏️ এডিট</button>\n      </div>\n      <div id=\"modalEditSelectWrap\" class=\"hidden\">\n        <label id=\"modalEditSelectLabel\" style=\"font-size:11.5px;\">কোনটি এডিট করবেন?</label>\n        <select id=\"modalEditChPick\" style=\"padding:8px 10px;font-size:13px;\" onchange=\"onPickModalEditChapter()\"></select>\n      </div>\n      <div style=\"display:grid;grid-template-columns:82px 1fr;gap:8px;\">\n        <div>\n          <label id=\"modalChNumLabel\" style=\"font-size:11.5px;\">অধ্যায় নং</label>\n          <input id=\"modalChNumber\" type=\"number\" value=\"1\" style=\"padding:8px;font-size:13.5px;\" />\n        </div>\n        <div>\n          <label id=\"modalChTitleLabel\" style=\"font-size:11.5px;\">অধ্যায়ের নাম</label>\n          <input id=\"modalChTitle\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞানের প্রকৃতি\" style=\"padding:8px 10px;font-size:13.5px;\" />\n        </div>\n      </div>\n      <div id=\"modalPqHeaderWrap\" class=\"hidden\" style=\"background:#f8f6f0;border:1px solid var(--border);border-radius:12px;padding:10px;display:grid;gap:7px;\">\n        <div style=\"font-size:12px;font-weight:800;color:#4a6fa5;\">📄 বোর্ড প্রশ্নপত্রের উপরের শিরোনাম ও তথ্য</div>\n        <div class=\"grid-2\">\n          <div>\n            <label style=\"font-size:11px;\">অনুষ্ঠিতব্য তারিখ (ঐচ্ছিক)</label>\n            <input id=\"modalHeldDate\" placeholder=\"যেমন: ০৬/০২/২০১৮\" style=\"padding:7px 9px;font-size:12px;\" />\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">বোর্ড / বিশ্ববিদ্যালয় শিরোনাম</label>\n            <input id=\"modalUniHeading\" value=\"জাতীয় বিশ্ববিদ্যালয়\" placeholder=\"জাতীয় বিশ্ববিদ্যালয়\" style=\"padding:7px 9px;font-size:12px;\" />\n          </div>\n        </div>\n        <div>\n          <label style=\"font-size:11px;\">কোর্স ও পরীক্ষা (খালি থাকলে ডিফল্ট ২ লাইনে বসবে)</label>\n          <textarea id=\"modalExamHeading\" rows=\"2\" placeholder=\"যেমন: [ডিগ্রি পাস ও সার্টিফিকেট কোর্স তৃতীয় বর্ষ;&#10;পরীক্ষা-২০১৬ (অনুষ্ঠিত-০৬/০২/২০১৮)]\" style=\"padding:7px 9px;font-size:12px;resize:vertical;\"></textarea>\n        </div>\n        <div>\n          <label style=\"font-size:11px;\">পত্র / বইয়ের নাম (ঐচ্ছিক)</label>\n          <input id=\"modalPaperHeading\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞান-ষষ্ঠ পত্র\" style=\"padding:7px 9px;font-size:12.5px;\" />\n        </div>\n        <div>\n          <label style=\"font-size:11px;\">বিষয়ের নাম (প্রশ্নপত্রে যেমন থাকে)</label>\n          <input id=\"modalSubjectHeading\" placeholder=\"যেমন: নারী ও রাজনীতি\" style=\"padding:7px 9px;font-size:12.5px;\" />\n        </div>\n        <div style=\"display:grid;grid-template-columns:1fr 1fr 0.8fr;gap:6px;\">\n          <div>\n            <label style=\"font-size:11px;\">বিষয় কোড</label>\n            <input id=\"modalSubjectCode\" placeholder=\"১১১৫০১\" style=\"padding:7px 8px;font-size:12px;\" />\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">সময়</label>\n            <input id=\"modalExamTime\" placeholder=\"৩ ঘণ্টা ৩০ মিনিট\" style=\"padding:7px 8px;font-size:12px;\" />\n          </div>\n          <div>\n            <label style=\"font-size:11px;\">পূর্ণমান</label>\n            <input id=\"modalTotalMarks\" placeholder=\"৮০\" style=\"padding:7px 8px;font-size:12px;\" />\n          </div>\n        </div>\n        <div>\n          <label style=\"font-size:11px;\">দ্রষ্টব্য</label>\n          <input id=\"modalExamNote\" placeholder=\"দ্রষ্টব্য: প্রতিটি বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\" style=\"padding:7px 9px;font-size:12px;\" />\n        </div>\n        <div style=\"font-size:11px;font-weight:800;color:var(--sage);margin-top:2px;\">ক, খ, গ বিভাগের নির্দেশনা ও মান (ঐচ্ছিক)</div>\n        <div style=\"display:grid;grid-template-columns:1.35fr 0.85fr;gap:6px;\">\n          <input id=\"modalPartANote\" placeholder=\"ক: (যে কোনো ১০টি প্রশ্নের উত্তর দাও)\" style=\"padding:6px 8px;font-size:11.5px;\" />\n          <input id=\"modalPartAMarks\" placeholder=\"মান - ১০×১ = ১০\" style=\"padding:6px 8px;font-size:11.5px;\" />\n        </div>\n        <div style=\"display:grid;grid-template-columns:1.35fr 0.85fr;gap:6px;\">\n          <input id=\"modalPartBNote\" placeholder=\"খ: (যে কোনো ৫টি প্রশ্নের উত্তর দাও)\" style=\"padding:6px 8px;font-size:11.5px;\" />\n          <input id=\"modalPartBMarks\" placeholder=\"মান - ৫×৪ = ২০\" style=\"padding:6px 8px;font-size:11.5px;\" />\n        </div>\n        <div style=\"display:grid;grid-template-columns:1.35fr 0.85fr;gap:6px;\">\n          <input id=\"modalPartCNote\" placeholder=\"গ: (যে কোনো ৫টি প্রশ্নের উত্তর দাও)\" style=\"padding:6px 8px;font-size:11.5px;\" />\n          <input id=\"modalPartCMarks\" placeholder=\"মান - ৫×১০ = ৫০\" style=\"padding:6px 8px;font-size:11.5px;\" />\n        </div>\n      </div>\n      <div id=\"modalChapterStatus\" class=\"status\" style=\"font-size:11.5px;min-height:0;margin:0;\"></div>\n      <div style=\"display:flex;gap:8px;\">\n        <button type=\"button\" class=\"btn-outline\" style=\"flex:0.45;padding:8px;font-size:13px;\" onclick=\"closeChapterModal()\">বাতিল</button>\n        <button type=\"button\" id=\"chModalSaveBtn\" class=\"btn-sage\" style=\"flex:1;padding:8px;font-size:13px;\" onclick=\"saveNewChapterFromModal()\">✅ অধ্যায় সেভ করুন</button>\n      </div>\n    </div>\n  </div>\n\n  <script>\n    const CAT_LABELS = {\n      book: \"বই আপলোড\",\n      suggestion: \"সাজেশন আপলোড\",\n      past_question: \"প্রশ্নব্যাংক আপলোড\",\n      super_suggestion: \"সুপার সাজেশন\",\n      incourse: \"ইনকোর্স\",\n      model_test: \"স্পেশাল মডেল টেস্ট\",\n    };\n\n    const toBn = (s) => String(s).replace(/[0-9]/g, (d) => \"০১২৩৪৫৬৭৮৯\"[d]);\n    const esc = (v) => String(v ?? \"\").replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\").replace(/\"/g, \"&quot;\").replace(/'/g, \"&#39;\");\n    const idq = (v) => String(v ?? \"\").replace(/[^a-zA-Z0-9_-]/g, \"\");\n    const fileUrl = (key) => \"/api/files/\" + String(key || \"\").split(\"/\").map(encodeURIComponent).join(\"/\");\n    let adminData = null;\n    let activeCategory = \"book\";\n    let editingMaterialId = null;\n    let editingCoverR2Key = null;\n    let editingDescriptionBn = \"\";\n    let qaDraftItems = [];\n\n    // Admin key lives in memory + sessionStorage (same tab session only,\n    // cleared on logout/tab close) so /admin/import can reuse the login.\n    let adminKeyMemory = \"\";\n    const headers = () => ({\n      \"Content-Type\": \"application/json\",\n      \"X-Admin-Key\": adminKeyMemory,\n    });\n    const adminAuthHeaders = () => ({ \"X-Admin-Key\": adminKeyMemory });\n\n    function logoutAdmin() {\n      adminKeyMemory = \"\";\n      try { sessionStorage.removeItem(\"nu_admin_key\"); } catch (e) {}\n      document.getElementById(\"adminKey\").value = \"\";\n      document.getElementById(\"adminAppShell\").classList.add(\"hidden\");\n      document.getElementById(\"adminLoginGate\").classList.remove(\"hidden\");\n      closeDrawer();\n    }\n\n    function toggleAdminPassVis() {\n      const inp = document.getElementById(\"adminKey\");\n      inp.type = inp.type === \"password\" ? \"text\" : \"password\";\n    }\n\n    async function loginAdmin() {\n      const errEl = document.getElementById(\"loginError\");\n      const btn = document.getElementById(\"adminLoginBtn\");\n      errEl.classList.add(\"hidden\");\n      const k = document.getElementById(\"adminKey\").value.trim();\n      if (!k) {\n        errEl.textContent = \"আগে Admin Secret Key লিখুন।\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      if (btn) { btn.disabled = true; btn.textContent = \"যাচাই হচ্ছে...\"; }\n      const res = await fetch(\"/api/admin/verify\", { headers: { \"X-Admin-Key\": k } });\n      if (btn) { btn.disabled = false; btn.textContent = \"লগইন করুন\"; }\n      if (!res.ok) {\n        adminKeyMemory = \"\";\n        const d = await res.json().catch(() => ({}));\n        errEl.textContent = d.error || \"ভুল Admin Secret Key! সঠিক পাসওয়ার্ড দিন।\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      adminKeyMemory = k;\n      try { sessionStorage.setItem(\"nu_admin_key\", k); } catch (e) {}\n      document.getElementById(\"adminKey\").value = \"\";\n      document.getElementById(\"adminLoginGate\").classList.add(\"hidden\");\n      document.getElementById(\"adminAppShell\").classList.remove(\"hidden\");\n      await loadOverview(false);\n    }\n\n    function openDrawer() {\n      document.getElementById(\"drawerBackdrop\").style.display = \"block\";\n      document.getElementById(\"drawerPanel\").classList.remove(\"hidden\");\n    }\n    function closeDrawer() {\n      document.getElementById(\"drawerBackdrop\").style.display = \"none\";\n      document.getElementById(\"drawerPanel\").classList.add(\"hidden\");\n    }\n    function openAuthModal() { document.getElementById(\"authModal\").style.display = \"grid\"; }\n    function closeAuthModal() { document.getElementById(\"authModal\").style.display = \"none\"; }\n\n    function openTab(name, navBtn) {\n      [\"dashboard\", \"upload\", \"exam\", \"materials\", \"curriculum\", \"notices\", \"ads\", \"users\"].forEach((t) => {\n        document.getElementById(\"tab-\" + t).classList.add(\"hidden\");\n      });\n      document.getElementById(\"tab-\" + name).classList.remove(\"hidden\");\n      if (navBtn) {\n        document.querySelectorAll(\".nav-btn\").forEach((b) => b.classList.remove(\"active\"));\n        navBtn.classList.add(\"active\");\n      }\n      window.scrollTo({ top: 0, behavior: \"smooth\" });\n    }\n\n    function openUploadFlow(cat, keepEditId) {\n      if (!keepEditId) {\n        editingMaterialId = null;\n        document.getElementById(\"matTitle\").value = \"\";\n        document.getElementById(\"matPages\").value = \"20\";\n        document.getElementById(\"matBody\").value = \"\";\n        document.getElementById(\"upSubjectInline\").value = \"\";\n        document.getElementById(\"upSubjectSelect\").value = \"\";\n        document.getElementById(\"upSubjectCode\").value = \"\";\n        document.getElementById(\"matStatus\").value = \"published\";\n        document.getElementById(\"matAccess\").value = \"ad_unlock\";\n        document.getElementById(\"matCoverUrl\").value = \"\";\n        document.getElementById(\"matCoverFile\").value = \"\";\n        document.getElementById(\"matCoverCurrent\").textContent = \"\";\n        editingCoverR2Key = null;\n        editingDescriptionBn = \"\";\n        renderAdditionalCourseChecks([]);\n        document.getElementById(\"upDept\").value = \"\";\n        document.getElementById(\"publishMatBtn\").textContent =\n          cat === \"book\" ? \"বই সেভ করে অধ্যায়ে যান →\" :\n          cat === \"suggestion\" ? \"সাজেশন সেভ করে অধ্যায়ে যান →\" :\n          cat === \"past_question\" ? \"প্রশ্নব্যাংক সেভ করে সাল ও প্রশ্নে যান →\" :\n          \"সেভ করে অধ্যায়ে যান →\";\n        document.getElementById(\"cancelEditBtn\").classList.add(\"hidden\");\n      }\n      activeCategory = cat;\n      const isPq = cat === \"past_question\";\n      const isChapterStructured = cat === \"book\" || cat === \"suggestion\" || isPq;\n      document.getElementById(\"stepBtn2\").textContent = isPq ? \"২ · সাল ও বোর্ড প্রশ্ন\" : \"২ · অধ্যায় ও ক/খ/গ প্রশ্ন\";\n      document.getElementById(\"uploadCatHeading\").textContent = (editingMaterialId ? \"সম্পাদনা: \" : \"\") + (CAT_LABELS[cat] || \"আপলোড\");\n      document.getElementById(\"matTitlePagesWrap\").classList.toggle(\"hidden\", isPq);\n      const upSubLbl = document.getElementById(\"upSubjectLabel\");\n      if (upSubLbl) upSubLbl.textContent = isPq\n        ? \"বিষয়ের নাম / পত্র (যেমন: রাষ্ট্রবিজ্ঞান প্রথম পত্র)\"\n        : \"মূল বইয়ের নাম / পত্র বা খণ্ড (এটিই অধ্যায় ও ক্যাটালগে দেখাবে)\";\n      document.getElementById(\"matBodyWrap\").classList.toggle(\"hidden\", isChapterStructured);\n      document.getElementById(\"matBody\").rows = 6;\n      document.getElementById(\"matBodyLabel\").textContent = \"মূল লেখা / প্রশ্নোত্তর (প্যারা দিয়ে লিখুন)\";\n      document.getElementById(\"catPastYearWrap\").classList.add(\"hidden\");\n      document.getElementById(\"pqStep1HeaderWrap\").classList.toggle(\"hidden\", !isPq || !!keepEditId);\n      if (isPq && !keepEditId) {\n        document.getElementById(\"pqStep1Year\").value = \"2023\";\n        document.getElementById(\"pqHeldDate\").value = \"\";\n        document.getElementById(\"pqUniHeading\").value = \"জাতীয় বিশ্ববিদ্যালয়\";\n        document.getElementById(\"pqExamHeading\").value = \"\";\n        document.getElementById(\"pqPaperHeading\").value = \"\";\n        document.getElementById(\"pqSubjectCode\").value = \"\";\n        document.getElementById(\"pqSubjectHeading\").value = \"\";\n        document.getElementById(\"pqExamTime\").value = \"৩ ঘণ্টা ৩০ মিনিট\";\n        document.getElementById(\"pqTotalMarks\").value = \"৮০\";\n        document.getElementById(\"pqExamNote\").value = \"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\";\n        document.getElementById(\"pqPartATitle\").value = \"ক-বিভাগ\";\n        document.getElementById(\"pqPartANote\").value = \"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\";\n        document.getElementById(\"pqPartAMarks\").value = \"১ × ১০ = ১০\";\n        document.getElementById(\"pqPartBTitle\").value = \"খ-বিভাগ\";\n        document.getElementById(\"pqPartBNote\").value = \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\";\n        document.getElementById(\"pqPartBMarks\").value = \"৪ × ৫ = ২০\";\n        document.getElementById(\"pqPartCTitle\").value = \"গ-বিভাগ\";\n        document.getElementById(\"pqPartCNote\").value = \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\";\n        document.getElementById(\"pqPartCMarks\").value = \"১০ × ৫ = ৫০\";\n      }\n      document.getElementById(\"catSuperPctWrap\").classList.toggle(\"hidden\", cat !== \"super_suggestion\");\n      document.getElementById(\"catIncourseWrap\").classList.toggle(\"hidden\", cat !== \"incourse\");\n      document.getElementById(\"catModelWrap\").classList.toggle(\"hidden\", cat !== \"model_test\");\n      document.getElementById(\"uploadStatus\").textContent = \"\";\n      setUploadStep(1);\n      openTab(\"upload\");\n    }\n\n    function cancelMaterialEdit() {\n      editingMaterialId = null;\n      openTab(\"materials\");\n    }\n\n    function setUploadStep(step) {\n      [1, 2].forEach((n) => {\n        document.getElementById(\"uploadStep\" + n).classList.toggle(\"hidden\", n !== step);\n        document.getElementById(\"stepBtn\" + n).classList.toggle(\"active\", n === step);\n      });\n      if (step === 2) loadBookChaptersForEditor();\n    }\n\n    async function autoInitDatabase() {\n      const fb = document.getElementById(\"connFeedback\");\n      fb.textContent = \"ডেটাবেস সেটআপ চলছে...\";\n      const res = await fetch(\"/api/admin/init-db\", { method: \"POST\", headers: headers() });\n      const data = await res.json().catch(() => ({}));\n      fb.textContent = data.message || data.error || \"ত্রুটি হয়েছে।\";\n      if (res.ok) loadOverview(true);\n    }\n\n    function subjectMatchesOfferingAdmin(sub, courseId, deptId, year) {\n      const offerings = Array.isArray(sub?.offerings) && sub.offerings.length\n        ? sub.offerings\n        : [{ course_id: sub?.course_id, department_id: sub?.department_id, year_number: sub?.year_number }];\n      return offerings.some((o) =>\n        o.course_id === courseId && o.department_id === deptId && Number(o.year_number) === Number(year));\n    }\n    function statusLabelAdmin(m) {\n      const st = String(m?.status || (Number(m?.is_published) ? \"published\" : \"draft\"));\n      return st === \"draft\" ? \"📝 খসড়া\" : st === \"archived\" ? \"🗄️ আর্কাইভ\" : \"✅ প্রকাশিত\";\n    }\n    function accessLabelAdmin(m) {\n      return \"🎬 বিজ্ঞাপনে ফ্রি\";\n    }\n    async function uploadAdminFile(file, folder) {\n      const fd = new FormData();\n      fd.append(\"file\", file);\n      fd.append(\"folder\", folder);\n      const res = await fetch(\"/api/admin/upload-file\", { method: \"POST\", headers: adminAuthHeaders(), body: fd });\n      const data = await res.json().catch(() => ({}));\n      if (!res.ok || !data.key) throw new Error(data.error || \"ফাইল আপলোড করা যায়নি\");\n      return data.key;\n    }\n    function renderAdditionalCourseChecks(selectedIds) {\n      const wrap = document.getElementById(\"upAdditionalCourses\");\n      if (!wrap || !adminData) return;\n      const current = document.getElementById(\"upCourse\").value;\n      const selected = new Set(selectedIds || [...wrap.querySelectorAll(\"input:checked\")].map((el) => el.value));\n      wrap.innerHTML = (adminData.courses || []).filter((c) => c.is_active && c.id !== current).map((c) =>\n        `<label style=\"display:flex;align-items:center;gap:5px;margin:0;font-size:12.5px;cursor:pointer;border:1px solid var(--border);border-radius:999px;padding:5px 10px;background:#fffdf8;\">\n           <input type=\"checkbox\" value=\"${esc(c.id)}\" ${selected.has(c.id) ? \"checked\" : \"\"} style=\"width:auto;\" /> ${esc(c.name)}\n         </label>`).join(\"\");\n    }\n    function refreshUploadSubjectOptions(keepId) {\n      const sel = document.getElementById(\"upSubjectSelect\");\n      if (!sel || !adminData) return;\n      const courseId = document.getElementById(\"upCourse\").value;\n      const deptId = document.getElementById(\"upDept\").value;\n      const year = Number(document.getElementById(\"upYear\").value || 1);\n      const subs = deptId\n        ? (adminData.subjects || []).filter((x) => subjectMatchesOfferingAdmin(x, courseId, deptId, year))\n        : [];\n      const prev = keepId !== undefined ? keepId : sel.value;\n      sel.innerHTML = `<option value=\"\">-- নতুন বিষয় লিখব --</option>` +\n        subs.map((x) => `<option value=\"${esc(x.id)}\">${esc(x.title_bn)}${x.code ? \" (\" + esc(x.code) + \")\" : \"\"}</option>`).join(\"\");\n      if (prev && subs.some((x) => x.id === prev)) sel.value = prev;\n    }\n    function onPickExistingSubject() {\n      const id = document.getElementById(\"upSubjectSelect\").value;\n      if (!id) return;\n      const sub = (adminData?.subjects || []).find((x) => x.id === id);\n      if (!sub) return;\n      document.getElementById(\"upSubjectInline\").value = sub.title_bn || \"\";\n      document.getElementById(\"upSubjectCode\").value = sub.code || \"\";\n      const extra = [...new Set((sub.offerings || []).map((o) => o.course_id))]\n        .filter((c) => c !== document.getElementById(\"upCourse\").value);\n      renderAdditionalCourseChecks(extra);\n    }\n    async function deleteCurrentChapter() {\n      const matId = document.getElementById(\"chMaterial\").value;\n      const num = Number(document.getElementById(\"chSelectDropdown\").value || 0);\n      const ch = (activeBookChapters.chapters || []).find((c) => Number(c.chapter_number) === num);\n      if (!matId || !ch) return;\n      askDelete(`অধ্যায়: ${ch.title_bn || num}`, async () => {\n        const res = await fetch(\"/api/admin/chapters/\" + encodeURIComponent(ch.id), { method: \"DELETE\", headers: headers() });\n        if (!res.ok) { const d = await res.json().catch(() => ({})); alert(d.error || \"অধ্যায় মোছা যায়নি\"); return; }\n        document.getElementById(\"chapterStatus\").textContent = \"অধ্যায় মুছে ফেলা হয়েছে।\";\n        loadBookChaptersForEditor(true);\n      });\n    }\n    async function moveChapter(dir) {\n      const matId = document.getElementById(\"chMaterial\").value;\n      const activeMat = (adminData?.materials || []).find((m) => m.id === matId);\n      if (activeMat && activeMat.category === \"past_question\") {\n        alert(\"প্রশ্নব্যাংকে অধ্যায় নম্বরই পরীক্ষার সাল — ক্রম বদলালে সাল নষ্ট হয়ে যাবে, তাই reorder করা যাবে না। সাল বদলাতে অধ্যায় সম্পাদনা করুন।\");\n        return;\n      }\n      const num = Number(document.getElementById(\"chSelectDropdown\").value || 0);\n      const chs = [...(activeBookChapters.chapters || [])].sort((a, b) => Number(a.chapter_number) - Number(b.chapter_number));\n      const idx = chs.findIndex((c) => Number(c.chapter_number) === num);\n      const swap = idx + dir;\n      if (!matId || idx < 0 || swap < 0 || swap >= chs.length) return;\n      [chs[idx], chs[swap]] = [chs[swap], chs[idx]];\n      const res = await fetch(\"/api/admin/chapters/reorder\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ materialId: matId, orderedIds: chs.map((c) => c.id) }),\n      });\n      if (!res.ok) { const d = await res.json().catch(() => ({})); alert(d.error || \"ক্রম বদলানো যায়নি\"); return; }\n      document.getElementById(\"chNumber\").value = String(swap + 1);\n      loadBookChaptersForEditor(false);\n    }\n\n    async function loadOverview(closeModalOnSuccess) {\n      const fb = document.getElementById(\"connFeedback\");\n      const res = await fetch(\"/api/admin/overview\", { headers: headers() });\n      if (!res.ok) {\n        const err = await res.json().catch(() => ({}));\n        if (res.status === 401) {\n          logoutAdmin();\n          return;\n        }\n        fb.textContent = err.error || \"ডেটাবেস এখনো সেটআপ করা হয়নি।\";\n        document.getElementById(\"dbWarningBtn\").classList.remove(\"hidden\");\n        if (err.error && String(err.error).includes(\"no such table\")) {\n          openAuthModal();\n        } else if (err.error) {\n          alert(err.error);\n        }\n        return;\n      }\n      adminData = await res.json();\n      fb.textContent = \"সংযুক্ত হয়েছে ✅\";\n      document.getElementById(\"dbWarningBtn\").classList.add(\"hidden\");\n      if (closeModalOnSuccess) closeAuthModal();\n\n      document.getElementById(\"statBooks\").textContent = toBn(adminData.stats.books ?? 0);\n      document.getElementById(\"statUsers\").textContent = toBn(adminData.stats.users ?? 0);\n      document.getElementById(\"statSuggestions\").textContent = toBn(adminData.stats.suggestions ?? 0);\n      const st = adminData.stats || {};\n      const extraStats = [\n        [\"প্রশ্নব্যাংক\", st.pastQuestions, \"past_question\"],\n        [\"সুপার সাজেশন\", st.superSuggestions, \"super_suggestion\"],\n        [\"ইনকোর্স\", st.incourse, \"incourse\"],\n        [\"মডেল টেস্ট\", st.modelTests, \"model_test\"],\n        [\"MCQ প্রশ্ন\", st.quizQuestions, null],\n        [\"বিষয়\", st.subjects, null],\n        [\"প্রকাশিত\", st.published, null],\n        [\"খসড়া\", st.drafts, null],\n      ];\n      renderSubAdditionalCourses();\n      document.getElementById(\"statsExtra\").innerHTML = extraStats.map(([label, val, cat]) =>\n        `<div class=\"card\" style=\"padding:10px 12px;text-align:center;${cat ? \"cursor:pointer;\" : \"\"}\" ${cat ? `onclick=\"openMaterialsFilter('${cat}')\"` : \"\"}>\n           <div style=\"font-size:19px;font-weight:800;color:var(--blue);\">${toBn(val ?? 0)}</div>\n           <div style=\"font-size:11.5px;color:var(--muted);\">${label}</div>\n         </div>`).join(\"\");\n\n      renderMaterialsList(\"all\");\n\n      const allCourses = adminData.courses || [];\n      const activeCourses = allCourses.filter((c) => c.is_active);\n      const upCourses = activeCourses.length ? activeCourses : allCourses;\n      const prevUpCourse = document.getElementById(\"upCourse\").value;\n      const prevUpYear = document.getElementById(\"upYear\").value;\n      const prevUpDept = document.getElementById(\"upDept\").value;\n      document.getElementById(\"upCourse\").innerHTML = upCourses.map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n      if (prevUpCourse && upCourses.some((c) => c.id === prevUpCourse)) {\n        document.getElementById(\"upCourse\").value = prevUpCourse;\n      }\n      document.getElementById(\"exCourse\").innerHTML = upCourses.map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n      const prevDeptCourse = document.getElementById(\"deptCourse\").value;\n      document.getElementById(\"deptCourse\").innerHTML = allCourses.map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n      if (prevDeptCourse && allCourses.some((c) => c.id === prevDeptCourse)) {\n        document.getElementById(\"deptCourse\").value = prevDeptCourse;\n      }\n      document.getElementById(\"subNewCourse\").innerHTML = allCourses.map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n      document.getElementById(\"subNewDept\").innerHTML = (adminData.departments || []).map((d) => `<option value=\"${esc(d.id)}\">${esc(d.name_bn)}</option>`).join(\"\");\n      syncSubjectFormYears();\n      syncUploadCascade(\"course\", prevUpYear, prevUpDept);\n      syncExamCascade(\"course\");\n\n      const subById = Object.fromEntries((adminData.subjects || []).map((s) => [s.id, s]));\n      document.getElementById(\"chMaterial\").innerHTML = (adminData.materials || []).map((m) => {\n        const subTitle = subById[m.subject_id]?.title_bn || \"\";\n        const label = subTitle\n          ? (subTitle === m.title_bn || subTitle.includes(m.title_bn) ? subTitle : `${m.title_bn} · ${subTitle}`)\n          : m.title_bn;\n        return `<option value=\"${esc(m.id)}\">${esc(label)}</option>`;\n      }).join(\"\");\n\n      document.getElementById(\"coursesToggleList\").innerHTML = allCourses.map((c) => `\n        <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n          <div><b>${esc(c.name)}</b> <span style=\"font-size:12px;color:var(--muted);\">(${toBn(c.duration_years)} বছর)</span></div>\n          <div style=\"display:flex;gap:6px;flex-shrink:0;\">\n            <button class=\"${c.is_active ? \"btn-sage\" : \"btn-outline\"}\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"toggleCourse('${idq(c.id)}', ${c.is_active ? 0 : 1})\">\n              ${c.is_active ? \"চালু আছে\" : \"বন্ধ\"}\n            </button>\n            <button class=\"btn-danger\" data-label=\"কোর্স: ${esc(c.name)}\" onclick=\"askDelete(this.dataset.label, () => deleteCourse('${idq(c.id)}'))\">🗑️</button>\n          </div>\n        </div>\n      `).join(\"\") || `<div style=\"color:var(--muted);font-size:13px;\">কোনো কোর্স নেই—ওপর থেকে তৈরি করুন।</div>`;\n\n      document.getElementById(\"deptsToggleList\").innerHTML = (adminData.departments || []).map((d) => `\n        <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n          <div><b>${esc(d.name_bn)}</b></div>\n          <div style=\"display:flex;gap:6px;flex-shrink:0;\">\n            <button class=\"${d.is_active ? \"btn-sage\" : \"btn-outline\"}\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"toggleDept('${idq(d.id)}', ${d.is_active ? 0 : 1})\">\n              ${d.is_active ? \"চালু আছে\" : \"বন্ধ\"}\n            </button>\n            <button class=\"btn-danger\" data-label=\"বিভাগ: ${esc(d.name_bn)}\" onclick=\"askDelete(this.dataset.label, () => deleteDept('${idq(d.id)}'))\">🗑️</button>\n          </div>\n        </div>\n      `).join(\"\") || `<div style=\"color:var(--muted);font-size:13px;\">কোনো বিভাগ নেই—ওপর থেকে তৈরি করুন।</div>`;\n\n      const courseMap = Object.fromEntries(allCourses.map((c) => [c.id, c.name]));\n      const deptMap = Object.fromEntries((adminData.departments || []).map((d) => [d.id, d.name_bn]));\n      document.getElementById(\"subjectsToggleList\").innerHTML = (adminData.subjects || []).map((s) => `\n        <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n          <div style=\"min-width:0;\">\n            <b style=\"font-size:14px;\">${esc(s.title_bn)}</b>\n            <div style=\"font-size:11.5px;color:var(--muted);\">${esc(courseMap[s.course_id] || s.course_id)} · ${toBn(s.year_number)}ম বর্ষ · ${esc(deptMap[s.department_id] || s.department_id)}${s.code ? \" · কোড \" + esc(s.code) : \"\"}${(s.offerings || []).length > 1 ? \" · আরও: \" + esc([...new Set(s.offerings.map((o) => courseMap[o.course_id] || o.course_id))].join(\", \")) : \"\"}</div>\n          </div>\n          <div style=\"display:flex;gap:6px;flex-shrink:0;\">\n            <button class=\"${s.is_active ? \"btn-sage\" : \"btn-outline\"}\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"toggleSubjectAdmin('${idq(s.id)}', ${s.is_active ? 0 : 1})\">\n              ${s.is_active ? \"চালু\" : \"বন্ধ\"}\n            </button>\n            <button class=\"btn-danger\" data-label=\"বিষয়: ${esc(s.title_bn)}\" onclick=\"askDelete(this.dataset.label, () => deleteSubjectAdmin('${idq(s.id)}'))\">🗑️</button>\n          </div>\n        </div>\n      `).join(\"\") || `<div style=\"color:var(--muted);font-size:13px;\">কোনো বিষয় নেই—ওপর থেকে তৈরি করুন।</div>`;\n\n      renderCourseDeptChips();\n      renderUsersList();\n      renderPushAndNoticesHistory();\n\n      if (adminData.adSettings) {\n        const a = adminData.adSettings;\n        document.getElementById(\"adsEnabled\").checked = !!a.ads_enabled;\n        document.getElementById(\"admobAppId\").value = a.admob_app_id || \"\";\n        document.getElementById(\"rewardedUnitId\").value = a.rewarded_unit_id || \"\";\n        document.getElementById(\"bannerUnitId\").value = a.banner_unit_id || \"\";\n        document.getElementById(\"adDuration\").value = a.ad_duration_seconds || 30;\n        document.getElementById(\"unlockMinutes\").value = a.unlock_duration_minutes || 240;\n        document.getElementById(\"webAdsEnabled\").checked = !!a.web_ads_enabled;\n        document.getElementById(\"adsterraSmartlink\").value = a.adsterra_smartlink || \"\";\n        document.getElementById(\"googleWebClientId\").value = a.google_web_client_id || \"\";\n        document.getElementById(\"hidePartAAnswers\").checked = a.hide_part_a_answers === undefined ? true : !!a.hide_part_a_answers;\n        if (a.app_logo_r2_key) {\n          const url = fileUrl(a.app_logo_r2_key);\n          const p = document.getElementById(\"brandLogoPreview\");\n          p.src = url; p.style.display = \"block\";\n          const h = document.getElementById(\"headerLogoImg\");\n          h.src = url; h.style.display = \"block\";\n          document.getElementById(\"headerLogoText\").style.display = \"none\";\n        }\n      }\n    }\n\n    function syncUploadCascade(level, keepYear, keepDept) {\n      if (!adminData) return;\n      const courseId = document.getElementById(\"upCourse\").value;\n      const course = (adminData.courses || []).find((c) => c.id === courseId);\n      const isDeg = courseId === \"degree\" || [\"ba\", \"bss\", \"bbs\", \"bsc\"].includes(courseId);\n      document.getElementById(\"upDegreeBranchWrap\").classList.toggle(\"hidden\", !isDeg);\n\n      if (level === \"course\" && course) {\n        const prevYr = keepYear || document.getElementById(\"upYear\").value;\n        document.getElementById(\"upYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =>\n          `<option value=\"${i + 1}\">${toBn(i + 1)}ম বর্ষ</option>`\n        ).join(\"\");\n        if (prevYr && Number(prevYr) >= 1 && Number(prevYr) <= Number(course.duration_years || 1)) {\n          document.getElementById(\"upYear\").value = String(prevYr);\n        }\n      }\n      const year = Number(document.getElementById(\"upYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const mappedIds = new Set((adminData.departmentMappings || [])\n          .filter((m) => m.course_id === courseId && m.year_number === year)\n          .map((m) => m.department_id));\n        const activeDepts = (adminData.departments || []).filter((d) => d.is_active !== 0);\n        const matched = activeDepts.filter((d) => mappedIds.has(d.id));\n        const prevDept = keepDept !== undefined ? keepDept : document.getElementById(\"upDept\").value;\n        document.getElementById(\"upDept\").innerHTML = matched.length\n          ? `<option value=\"\">-- বিভাগ বেছে নিন --</option>` +\n            matched.map((d) => `<option value=\"${esc(d.id)}\">${esc(d.name_bn)}</option>`).join(\"\")\n          : `<option value=\"\" disabled selected>এই কোর্স/বর্ষে কোনো বিভাগ যুক্ত নেই</option>`;\n        if (prevDept && matched.some((d) => d.id === prevDept)) {\n          document.getElementById(\"upDept\").value = prevDept;\n        }\n      }\n      refreshUploadSubjectOptions();\n      renderAdditionalCourseChecks();\n    }\n\n    function openExamBuilder() {\n      document.getElementById(\"examStatus\").textContent = \"\";\n      syncExamCascade(\"course\");\n      openTab(\"exam\");\n    }\n\n    function syncExamCascade(level) {\n      if (!adminData) return;\n      const courseId = document.getElementById(\"exCourse\").value;\n      const course = (adminData.courses || []).find((c) => c.id === courseId);\n      if (level === \"course\" && course) {\n        document.getElementById(\"exYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =>\n          `<option value=\"${i + 1}\">${toBn(i + 1)}ম বর্ষ</option>`\n        ).join(\"\");\n      }\n      const year = Number(document.getElementById(\"exYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const mappedIds = new Set((adminData.departmentMappings || [])\n          .filter((m) => m.course_id === courseId && m.year_number === year)\n          .map((m) => m.department_id));\n        const activeDepts = (adminData.departments || []).filter((d) => d.is_active !== 0);\n        const matched = activeDepts.filter((d) => mappedIds.has(d.id));\n        document.getElementById(\"exDept\").innerHTML = matched.length\n          ? matched.map((d) => `<option value=\"${esc(d.id)}\">${esc(d.name_bn)}</option>`).join(\"\")\n          : `<option value=\"\" disabled selected>এই কোর্স/বর্ষে কোনো বিভাগ যুক্ত নেই</option>`;\n      }\n      const deptId = document.getElementById(\"exDept\").value;\n      const subs = deptId ? (adminData.subjects || []).filter((s) => subjectMatchesOfferingAdmin(s, courseId, deptId, year)) : [];\n      document.getElementById(\"exSubjectSelect\").innerHTML =\n        `<option value=\"\">-- বিষয় বাছাই (ঐচ্ছিক) --</option>` +\n        subs.map((s) => `<option value=\"${esc(s.id)}\">${esc(s.title_bn)}</option>`).join(\"\");\n    }\n\n    async function saveExamQuestion() {\n      const st = document.getElementById(\"examStatus\");\n      const optionsBn = [\n        document.getElementById(\"exOpt0\").value.trim(),\n        document.getElementById(\"exOpt1\").value.trim(),\n        document.getElementById(\"exOpt2\").value.trim(),\n        document.getElementById(\"exOpt3\").value.trim(),\n      ];\n      if (!document.getElementById(\"exQuestion\").value.trim() || optionsBn.some((o) => !o)) {\n        st.textContent = \"প্রশ্ন ও ৪টি অপশন পূরণ করুন।\";\n        return;\n      }\n      const res = await fetch(\"/api/admin/quiz-questions\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({\n          subjectId: document.getElementById(\"exSubjectSelect\").value,\n          subjectTitleBn: document.getElementById(\"exSubjectInline\").value.trim(),\n          courseId: document.getElementById(\"exCourse\").value,\n          departmentId: document.getElementById(\"exDept\").value,\n          yearNumber: Number(document.getElementById(\"exYear\").value || 1),\n          questionBn: document.getElementById(\"exQuestion\").value.trim(),\n          optionsBn,\n          correctIndex: Number(document.getElementById(\"exCorrect\").value || 0),\n          explanationBn: document.getElementById(\"exExplanation\").value.trim(),\n        }),\n      });\n      const data = await res.json().catch(() => ({}));\n      if (res.ok) {\n        st.textContent = \"প্রস্তুতিমূলক পরীক্ষার প্রশ্ন সেভ হয়েছে ✅\";\n        [\"exQuestion\", \"exOpt0\", \"exOpt1\", \"exOpt2\", \"exOpt3\", \"exExplanation\"].forEach((id) => document.getElementById(id).value = \"\");\n        loadOverview(false);\n      } else {\n        st.textContent = data.error || \"সেভ করা যায়নি।\";\n      }\n    }\n\n    function renderMaterialsList(filterCat) {\n      const list = (adminData?.materials || []).filter((m) => {\n        if (!filterCat || filterCat === \"all\") return true;\n        if (filterCat === \"suggestion\") return m.category === \"suggestion\" || m.category === \"super_suggestion\";\n        return m.category === filterCat;\n      });\n      const subMap = Object.fromEntries((adminData?.subjects || []).map((s) => [s.id, s]));\n      const crsMap = Object.fromEntries((adminData?.courses || []).map((c) => [c.id, c.name]));\n      const deptMap = Object.fromEntries((adminData?.departments || []).map((d) => [d.id, d.name_bn]));\n      document.getElementById(\"materialsList\").innerHTML = list.map((m) => {\n        const sub = subMap[m.subject_id];\n        const pathLabel = sub\n          ? `${crsMap[sub.course_id] || sub.course_id} · ${toBn(sub.year_number || 1)}ম বর্ষ · ${deptMap[sub.department_id] || sub.department_id}${sub.title_bn ? \" · \" + sub.title_bn : \"\"}`\n          : \"\";\n        return `\n        <div class=\"card\" style=\"padding:12px 14px;gap:6px;\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\">\n            <div style=\"min-width:0;flex:1;\">\n              <div style=\"font-weight:800;font-size:14.5px;\">${m.cover_url ? `<img src=\"${esc(m.cover_url)}\" alt=\"\" style=\"width:26px;height:34px;object-fit:cover;border-radius:4px;vertical-align:middle;margin-right:7px;\" onerror=\"this.remove()\" />` : \"\"}${esc(m.title_bn)}</div>\n              <div style=\"font-size:12px;color:var(--muted);\">${esc(CAT_LABELS[m.category] || m.category)} · ${toBn(m.page_count)} পৃষ্ঠা · ${statusLabelAdmin(m)} · ${accessLabelAdmin(m)}</div>\n              ${pathLabel ? `<div style=\"font-size:11.5px;color:#3f5e47;font-weight:600;margin-top:2px;\">${esc(pathLabel)}</div>` : \"\"}\n            </div>\n            <div style=\"display:flex;gap:6px;\">\n              <button class=\"btn-outline\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"startEditMaterial('${idq(m.id)}')\">✏️ এডিট</button>\n              <button class=\"btn-outline\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"editChaptersFor('${idq(m.id)}')\">+ অধ্যায়</button>\n              <button class=\"btn-danger\" onclick=\"deleteMaterial('${idq(m.id)}')\">মুছুন</button>\n            </div>\n          </div>\n        </div>\n      `;\n      }).join(\"\") || `<div class=\"card\">এই ক্যাটাগরিতে এখনো কোনো কনটেন্ট নেই।</div>`;\n    }\n\n    function openMaterialsFilter(filterCat) {\n      renderMaterialsList(filterCat);\n      openTab(\"materials\");\n    }\n\n    function startEditMaterial(matId) {\n      const m = (adminData?.materials || []).find((x) => x.id === matId);\n      if (!m) return;\n      editingMaterialId = m.id;\n      openUploadFlow(m.category, true);\n      document.getElementById(\"matTitle\").value = m.title_bn || \"\";\n      document.getElementById(\"matPages\").value = m.page_count || 10;\n      document.getElementById(\"matBody\").value = m.body_text_bn || \"\";\n      document.getElementById(\"matStatus\").value =\n        [\"draft\", \"published\", \"archived\"].includes(String(m.status || \"\"))\n          ? String(m.status)\n          : (Number(m.is_published) ? \"published\" : \"draft\");\n      document.getElementById(\"matAccess\").value = \"ad_unlock\";\n      editingCoverR2Key = m.cover_r2_key || null;\n      editingDescriptionBn = m.description_bn || \"\";\n      document.getElementById(\"matCoverUrl\").value =\n        m.cover_r2_key ? \"\" : String(m.cover_url || \"\");\n      document.getElementById(\"matCoverFile\").value = \"\";\n      document.getElementById(\"matCoverCurrent\").textContent =\n        m.cover_r2_key ? \"বর্তমান কভার আছে — নতুন ফাইল দিলে বদলে যাবে।\" : \"\";\n      // Restore category-specific description parts so re-save does not wipe them.\n      const desc = String(m.description_bn || \"\");\n      const branchMatch = desc.match(/শাখা:\\s*([^·]+)/);\n      if (branchMatch) {\n        const branchSel = document.getElementById(\"upDegreeBranch\");\n        const wanted = branchMatch[1].trim();\n        if ([...branchSel.options].some((o) => o.value === wanted)) branchSel.value = wanted;\n      }\n      const yearMatch = desc.match(/পরীক্ষার সাল:\\s*([^·]+)/);\n      if (yearMatch) document.getElementById(\"catPastYear\").value = yearMatch[1].trim();\n      if (m.category === \"super_suggestion\") document.getElementById(\"catSuperPct\").value = desc.replace(/^শাখা:[^·]*·?\\s*/, \"\");\n      if (m.category === \"incourse\") document.getElementById(\"catIncourseInfo\").value = desc.replace(/^শাখা:[^·]*·?\\s*/, \"\");\n      if (m.category === \"model_test\") document.getElementById(\"catModelInfo\").value = desc.replace(/^শাখা:[^·]*·?\\s*/, \"\");\n      const sub = (adminData?.subjects || []).find((s) => s.id === m.subject_id);\n      if (sub) {\n        document.getElementById(\"upCourse\").value = sub.course_id;\n        syncUploadCascade(\"course\");\n        document.getElementById(\"upYear\").value = String(sub.year_number || 1);\n        syncUploadCascade(\"year\");\n        document.getElementById(\"upDept\").value = sub.department_id;\n        syncUploadCascade(\"dept\");\n        document.getElementById(\"upSubjectInline\").value = sub.title_bn || \"\";\n        document.getElementById(\"upSubjectCode\").value = sub.code || \"\";\n        refreshUploadSubjectOptions(sub.id);\n        const extra = [...new Set((sub.offerings || []).map((o) => o.course_id))]\n          .filter((c) => c !== sub.course_id);\n        renderAdditionalCourseChecks(extra);\n      }\n      document.getElementById(\"publishMatBtn\").textContent = \"আপডেট সেভ করুন\";\n      document.getElementById(\"cancelEditBtn\").classList.remove(\"hidden\");\n    }\n\n    let activeBookChapters = { chapters: [], qaPages: [] };\n\n    let editingQaIndex = -1;\n\n    function renderUsersList() {\n      const users = adminData?.users || [];\n      document.getElementById(\"usersTotalCount\").textContent = toBn(users.length);\n      const q = (document.getElementById(\"userSearchInput\")?.value || \"\").trim().toLowerCase();\n      const prov = document.getElementById(\"userProviderFilter\")?.value || \"all\";\n      const filtered = users.filter((u) => {\n        const matchesText = !q || (u.full_name || \"\").toLowerCase().includes(q) || (u.email || \"\").toLowerCase().includes(q);\n        const p = (u.auth_provider || \"email\").toLowerCase();\n        const matchesProv = prov === \"all\" || p === prov;\n        return matchesText && matchesProv;\n      });\n      const courseMap = Object.fromEntries((adminData?.courses || []).map((c) => [c.id, c.name]));\n      const deptMap = Object.fromEntries((adminData?.departments || []).map((d) => [d.id, d.name_bn]));\n      document.getElementById(\"usersList\").innerHTML = filtered.map((u) => {\n        const init = String(u.full_name || \"U\").trim().charAt(0).toUpperCase();\n        const provLabel = (u.auth_provider || \"email\") === \"google\" ? \"Google\" : \"Email\";\n        return `<div style=\"display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:16px;background:#fffdf8;\">\n          <div style=\"width:42px;height:42px;border-radius:999px;background:#fdede7;color:var(--coral);display:grid;place-items:center;font-weight:800;font-size:16px;flex-shrink:0;\">${esc(init)}</div>\n          <div style=\"flex:1;min-width:0;\">\n            <div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\">\n              <b style=\"font-size:14.5px;\">${esc(u.full_name)}</b>\n              <span class=\"badge-pill\">${provLabel}</span>\n            </div>\n            <div style=\"font-size:12px;color:var(--muted);word-break:break-all;\">${esc(u.email)}</div>\n            <div style=\"font-size:11.5px;color:#3f5e47;margin-top:3px;\">${esc(courseMap[u.course_id] || u.course_id || \"-\")} · ${toBn(u.year_number || 1)}ম বর্ষ · ${esc(deptMap[u.department_id] || u.department_id || \"-\")}</div>\n          </div>\n          <button class=\"btn-danger\" data-name=\"${esc(u.full_name || \"\")}\" onclick=\"deleteUserAccount('${idq(u.id)}', this.dataset.name)\">মুছুন</button>\n        </div>`;\n      }).join(\"\") || `<div style=\"text-align:center;color:var(--muted);padding:16px;\">কোনো নিবন্ধিত শিক্ষার্থী পাওয়া যায়নি।</div>`;\n    }\n\n    let pendingDeleteCallback = null;\n\n    function askDelete(label, onConfirmFn) {\n      pendingDeleteCallback = onConfirmFn;\n      document.getElementById(\"deleteConfirmMsg\").textContent = `আপনি কি নিশ্চিতভাবে \"${label}\" ডিলিট করতে চান? ডিলিট করলে এটি আর ফিরে পাওয়া যাবে না।`;\n      document.getElementById(\"deleteConfirmModal\").style.display = \"grid\";\n    }\n\n    async function closeDeleteConfirm(confirmed) {\n      document.getElementById(\"deleteConfirmModal\").style.display = \"none\";\n      const cb = pendingDeleteCallback;\n      pendingDeleteCallback = null;\n      if (confirmed && typeof cb === \"function\") {\n        await cb();\n      }\n    }\n\n    function pickCurTab(tab) {\n      [\"courses\", \"depts\", \"subjects\"].forEach((k) => {\n        document.getElementById(\"curPanel\" + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle(\"hidden\", k !== tab);\n      });\n      document.getElementById(\"curTabCourses\").classList.toggle(\"active\", tab === \"courses\");\n      document.getElementById(\"curTabDepts\").classList.toggle(\"active\", tab === \"depts\");\n      document.getElementById(\"curTabSubjects\").classList.toggle(\"active\", tab === \"subjects\");\n    }\n\n    function syncSubjectFormYears() {\n      const cid = document.getElementById(\"subNewCourse\")?.value;\n      const crs = (adminData?.courses || []).find((c) => c.id === cid);\n      const yrs = Number(crs?.duration_years || 4);\n      document.getElementById(\"subNewYear\").innerHTML = Array.from({ length: yrs }, (_, i) =>\n        `<option value=\"${i + 1}\">${toBn(i + 1)}ম বর্ষ</option>`\n      ).join(\"\");\n    }\n\n    async function deleteUserAccount(uid, name) {\n      askDelete(`ইউজার: ${name}`, async () => {\n        await fetch(\"/api/admin/users/\" + encodeURIComponent(uid), { method: \"DELETE\", headers: headers() });\n        loadOverview(false);\n      });\n    }\n\n    function pickQaSectionTab(part) {\n      document.getElementById(\"chPart\").value = part;\n      document.getElementById(\"secTabPartA\").classList.toggle(\"active\", part === \"partA\");\n      document.getElementById(\"secTabPartB\").classList.toggle(\"active\", part === \"partB\");\n      document.getElementById(\"secTabPartC\").classList.toggle(\"active\", part === \"partC\");\n      editingQaIndex = -1;\n      document.getElementById(\"qaFormHeading\").textContent = \"নতুন প্রশ্ন লিখুন\";\n      document.getElementById(\"qaQInput\").value = \"\";\n      document.getElementById(\"saveQaBtn\").textContent = \"✅ প্রশ্ন-উত্তর সেভ করুন\";\n      document.getElementById(\"cancelQaEditBtn\").classList.add(\"hidden\");\n      syncSelectedChapterQa();\n    }\n\n    function editChaptersFor(matId) {\n      const m = (adminData?.materials || []).find((x) => x.id === matId);\n      openUploadFlow(m?.category || \"book\", true);\n      document.getElementById(\"chMaterial\").value = matId;\n      setUploadStep(2);\n    }\n\n    function isPqMode() {\n      const matId = document.getElementById(\"chMaterial\")?.value;\n      const m = (adminData?.materials || []).find((x) => x.id === matId);\n      return (m?.category || activeCategory) === \"past_question\";\n    }\n\n    function formatChapterChipLabel(c, pq) {\n      const t = String(c.title_bn || \"\").trim();\n      if (pq) return t || `${toBn(c.chapter_number)} সালের বোর্ড প্রশ্ন`;\n      return t.startsWith(\"অধ্যায়\") ? t : `অধ্যায় ${toBn(c.chapter_number)}: ${t}`;\n    }\n\n    async function loadBookChaptersForEditor(resetChapterSelection) {\n      const matId = document.getElementById(\"chMaterial\").value;\n      const matObj = (adminData?.materials || []).find((m) => m.id === matId);\n      const subObj = matObj ? (adminData?.subjects || []).find((s) => s.id === matObj.subject_id) : null;\n      const subTitle = String(subObj?.title_bn || \"\").trim();\n      const matTitle = String(matObj?.title_bn || \"\").trim();\n      let bannerText = \"বই নির্বাচন করুন\";\n      if (matObj) {\n        if (subTitle) {\n          bannerText = (subTitle === matTitle || subTitle.includes(matTitle) || !matTitle)\n            ? subTitle\n            : `${matTitle} · ${subTitle}`;\n        } else {\n          bannerText = matTitle || \"বই নির্বাচন করুন\";\n        }\n      }\n      document.getElementById(\"activeBookBanner\").textContent = bannerText;\n      const pq = isPqMode();\n      document.getElementById(\"chDropdownLabel\").textContent = pq ? \"📅 পরীক্ষার সাল নির্বাচন করুন\" : \"অধ্যায় নির্বাচন করুন\";\n      document.getElementById(\"secSubA\").textContent = pq ? \"অতি সংক্ষিপ্ত (উত্তরসহ)\" : \"জ্ঞানমূলক\";\n      document.getElementById(\"secSubB\").textContent = pq ? \"সংক্ষিপ্ত প্রশ্ন\" : \"সংক্ষিপ্ত\";\n      document.getElementById(\"secSubC\").textContent = pq ? \"রচনামূলক\" : \"বিস্তারিত\";\n      if (!matId) return;\n      populateLinkBookSelect(matId);\n      const res = await fetch(\"/api/materials/\" + encodeURIComponent(matId) + \"?t=\" + Date.now(), { cache: \"no-store\", headers: adminAuthHeaders() });\n      if (!res.ok) return;\n      activeBookChapters = await res.json();\n      const chs = [...(activeBookChapters.chapters || [])].sort((a, b) =>\n        pq ? (Number(b.chapter_number) - Number(a.chapter_number)) : (Number(a.chapter_number) - Number(b.chapter_number))\n      );\n      const dd = document.getElementById(\"chSelectDropdown\");\n      if (!chs.length) {\n        dd.innerHTML = `<option value=\"\">${pq ? \"-- পরীক্ষার সাল নেই; পাশের ✏️ চাপুন --\" : \"-- অধ্যায় নেই; পাশের ✏️ চাপুন --\"}</option>`;\n        document.getElementById(\"chNumber\").value = pq ? \"2024\" : \"1\";\n        document.getElementById(\"chTitle\").value = \"\";\n      } else {\n        dd.innerHTML = chs.map((c) => `<option value=\"${esc(c.chapter_number)}\">${esc(formatChapterChipLabel(c, pq))}</option>`).join(\"\");\n        const prevNum = resetChapterSelection ? 0 : Number(document.getElementById(\"chNumber\").value || 0);\n        const target = chs.find((c) => Number(c.chapter_number) === prevNum) || chs[0];\n        dd.value = String(target.chapter_number);\n        document.getElementById(\"chNumber\").value = target.chapter_number;\n        document.getElementById(\"chTitle\").value = target.title_bn || \"\";\n      }\n      syncSelectedChapterQa();\n    }\n\n    function onPickChapterDropdown() {\n      const dd = document.getElementById(\"chSelectDropdown\");\n      const num = Number(dd.value || 0);\n      const ch = (activeBookChapters.chapters || []).find((c) => Number(c.chapter_number) === num);\n      document.getElementById(\"chNumber\").value = num || 1;\n      document.getElementById(\"chTitle\").value = ch ? (ch.title_bn || \"\") : \"\";\n      editingQaIndex = -1;\n      document.getElementById(\"cancelQaEditBtn\").classList.add(\"hidden\");\n      syncSelectedChapterQa();\n    }\n\n    let chModalMode = \"new\";\n    let editingChapterRowId = null;\n\n    function openChapterModal() {\n      const pq = isPqMode();\n      const chs = [...(activeBookChapters.chapters || [])].sort((a, b) =>\n        pq ? (Number(b.chapter_number) - Number(a.chapter_number)) : (Number(a.chapter_number) - Number(b.chapter_number))\n      );\n      document.getElementById(\"chModalHeaderTitle\").textContent = pq ? \"📅 পরীক্ষার সাল যোগ ও এডিট\" : \"অধ্যায় যোগ ও এডিট\";\n      document.getElementById(\"chModalTabNew\").textContent = pq ? \"➕ নতুন সাল\" : \"➕ নতুন অধ্যায়\";\n      document.getElementById(\"chModalTabEdit\").textContent = pq ? \"✏️ এডিট সাল\" : \"✏️ এডিট অধ্যায়\";\n      document.getElementById(\"modalChNumLabel\").textContent = pq ? \"পরীক্ষার সাল\" : \"অধ্যায় নং\";\n      document.getElementById(\"modalChTitleLabel\").textContent = pq ? \"বোর্ড শিরোনাম (ঐচ্ছিক)\" : \"অধ্যায়ের নাম\";\n      document.getElementById(\"modalChTitle\").placeholder = pq ? \"যেমন: ২০২৩ সালের বোর্ড প্রশ্ন\" : \"যেমন: রাষ্ট্রবিজ্ঞানের প্রকৃতি\";\n\n      const editBtn = document.getElementById(\"chModalTabEdit\");\n      editBtn.disabled = chs.length === 0;\n      editBtn.style.opacity = chs.length ? \"1\" : \"0.45\";\n      const pick = document.getElementById(\"modalEditChPick\");\n      pick.innerHTML = chs.map((c) => `<option value=\"${esc(c.id)}\">${esc(formatChapterChipLabel(c, pq))}</option>`).join(\"\");\n      const activeNum = Number(document.getElementById(\"chSelectDropdown\").value || 0);\n      const activeCh = chs.find((c) => Number(c.chapter_number) === activeNum) || chs[0];\n      if (activeCh) pick.value = activeCh.id;\n\n      document.getElementById(\"modalChapterStatus\").textContent = \"\";\n      setChapterModalMode(\"new\");\n      document.getElementById(\"chapterModal\").style.display = \"grid\";\n      setTimeout(() => document.getElementById(pq ? \"modalChNumber\" : \"modalChTitle\").focus(), 40);\n    }\n\n    function setChapterModalMode(mode) {\n      chModalMode = mode;\n      const pq = isPqMode();\n      const chs = activeBookChapters.chapters || [];\n      if (mode === \"edit\" && !chs.length) { chModalMode = \"new\"; }\n      document.getElementById(\"chModalTabNew\").classList.toggle(\"active\", chModalMode === \"new\");\n      document.getElementById(\"chModalTabEdit\").classList.toggle(\"active\", chModalMode === \"edit\");\n      document.getElementById(\"modalEditSelectWrap\").classList.toggle(\"hidden\", chModalMode !== \"edit\");\n      document.getElementById(\"modalPqHeaderWrap\").classList.toggle(\"hidden\", !pq);\n      document.getElementById(\"chModalSaveBtn\").textContent = chModalMode === \"edit\" ? \"✅ পরিবর্তন সেভ করুন\" : (pq ? \"✅ পরীক্ষার সাল ও প্রশ্নপত্র হেডার সেভ করুন\" : \"✅ নতুন অধ্যায় সেভ করুন\");\n      if (chModalMode === \"new\") {\n        editingChapterRowId = null;\n        if (pq) {\n          const minYr = chs.reduce((m, c) => Math.min(m, Number(c.chapter_number || 2025)), 2025);\n          const defYr = chs.length ? Math.max(1990, minYr - 1) : 2024;\n          document.getElementById(\"modalChNumber\").value = defYr;\n          const matId = document.getElementById(\"chMaterial\").value;\n          const m = (adminData?.materials || []).find((x) => x.id === matId);\n          const sub = m ? (adminData?.subjects || []).find((s) => s.id === m.subject_id) : null;\n          const crs = sub ? (adminData?.courses || []).find((c) => c.id === sub.course_id) : null;\n          fillPqModalHeaderFields({\n            heldDate: \"\",\n            uniHeading: \"জাতীয় বিশ্ববিদ্যালয়\",\n            examHeading: formatDefaultPqExamHeading(sub?.course_id || \"\", sub?.year_number || 1, defYr, \"\"),\n            paperHeading: \"\",\n            subjectHeading: sub?.title_bn || m?.title_bn || \"\",\n            subjectCode: sub?.code || \"\",\n            examTime: \"৩ ঘণ্টা ৩০ মিনিট\",\n            totalMarks: \"৮০\",\n            examNote: \"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\",\n            partATitle: \"ক-বিভাগ\",\n            partANote: \"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\",\n            partAMarks: \"১ × ১০ = ১০\",\n            partBTitle: \"খ-বিভাগ\",\n            partBNote: \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\",\n            partBMarks: \"৪ × ৫ = ২০\",\n            partCTitle: \"গ-বিভাগ\",\n            partCNote: \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\",\n            partCMarks: \"১০ × ৫ = ৫০\",\n          });\n        } else {\n          const nextNum = chs.reduce((m, c) => Math.max(m, Number(c.chapter_number || 0)), 0) + 1;\n          document.getElementById(\"modalChNumber\").value = nextNum;\n        }\n        document.getElementById(\"modalChTitle\").value = \"\";\n      } else {\n        onPickModalEditChapter();\n      }\n    }\n\n    // Correction 40: preview-তেও শুধু এক লাইনের দ্রষ্টব্য (repeat অংশ বাদ)।\n    function cleanExamNoteAdmin(raw) {\n      const fallback = \"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\";\n      let text = String(raw || \"\").replace(/\\s+/g, \" \").trim().replace(/^\\[+/, \"\").replace(/\\]+$/, \"\").trim();\n      if (!text) return fallback;\n      const idx = text.indexOf(\"দ্রষ্টব্য\");\n      if (idx >= 0) {\n        text = text.slice(idx);\n        const cut = text.search(/ক\\s*[-–—]?\\s*বিভাগ|খ\\s*[-–—]?\\s*বিভাগ|গ\\s*[-–—]?\\s*বিভাগ|বিষয়\\s*কোড|বিষয়\\s*কোড|পূর্ণমান|সময়\\s*[:：]|সময়\\s*[:：]|যেকোনো\\s+\\S+\\s+প্রশ্নের\\s+উত্তর\\s+দাও/);\n        if (cut > 0) text = text.slice(0, cut).trim();\n        const end = text.search(/[।.]/);\n        if (end >= 0) text = text.slice(0, end + 1);\n        text = text.replace(/^দ্রষ্টব্য\\s*[:：]?\\s*/, \"দ্রষ্টব্য: \").trim();\n        if (!/[।.]$/.test(text)) text += \"।\";\n        return text.length > 12 ? text : fallback;\n      }\n      if (/^(n\\.?\\s?b\\.?|note)\\s*[:：]/i.test(text)) return text;\n      return fallback;\n    }\n    function parsePqMetaFromIntro(introBn) {\n      try {\n        const parsed = JSON.parse(String(introBn || \"\").trim() || \"{}\");\n        return (parsed && typeof parsed === \"object\" && !Array.isArray(parsed)) ? parsed : {};\n      } catch { return {}; }\n    }\n\n    function fillPqModalHeaderFields(meta) {\n      const m = meta || {};\n      document.getElementById(\"modalHeldDate\").value = m.heldDate || \"\";\n      document.getElementById(\"modalUniHeading\").value = m.uniHeading || \"জাতীয় বিশ্ববিদ্যালয়\";\n      document.getElementById(\"modalExamHeading\").value = m.examHeading || \"\";\n      document.getElementById(\"modalPaperHeading\").value = m.paperHeading || \"\";\n      document.getElementById(\"modalSubjectHeading\").value = m.subjectHeading || \"\";\n      document.getElementById(\"modalSubjectCode\").value = m.subjectCode || \"\";\n      document.getElementById(\"modalExamTime\").value = m.examTime || \"৩ ঘণ্টা ৩০ মিনিট\";\n      document.getElementById(\"modalTotalMarks\").value = m.totalMarks || \"৮০\";\n      document.getElementById(\"modalExamNote\").value = m.examNote || \"\";\n      document.getElementById(\"modalPartANote\").value = m.partANote || \"\";\n      document.getElementById(\"modalPartAMarks\").value = m.partAMarks || \"\";\n      document.getElementById(\"modalPartBNote\").value = m.partBNote || \"\";\n      document.getElementById(\"modalPartBMarks\").value = m.partBMarks || \"\";\n      document.getElementById(\"modalPartCNote\").value = m.partCNote || \"\";\n      document.getElementById(\"modalPartCMarks\").value = m.partCMarks || \"\";\n    }\n\n    function collectPqModalHeaderJson() {\n      const matId = document.getElementById(\"chMaterial\").value;\n      const m = (adminData?.materials || []).find((x) => x.id === matId);\n      const sub = m ? (adminData?.subjects || []).find((s) => s.id === m.subject_id) : null;\n      const chNum = Number(document.getElementById(\"modalChNumber\").value || 2023);\n      const heldDate = document.getElementById(\"modalHeldDate\").value.trim();\n      const rawExam = document.getElementById(\"modalExamHeading\").value.trim();\n      const obj = {\n        heldDate,\n        uniHeading: document.getElementById(\"modalUniHeading\").value.trim() || \"জাতীয় বিশ্ববিদ্যালয়\",\n        examHeading: rawExam || formatDefaultPqExamHeading(sub?.course_id || \"\", sub?.year_number || 1, chNum, heldDate),\n        paperHeading: document.getElementById(\"modalPaperHeading\").value.trim(),\n        subjectHeading: document.getElementById(\"modalSubjectHeading\").value.trim(),\n        subjectCode: document.getElementById(\"modalSubjectCode\").value.trim(),\n        examTime: document.getElementById(\"modalExamTime\").value.trim() || \"৩ ঘণ্টা ৩০ মিনিট\",\n        totalMarks: document.getElementById(\"modalTotalMarks\").value.trim() || \"৮০\",\n        examNote: document.getElementById(\"modalExamNote\").value.trim(),\n        partANote: document.getElementById(\"modalPartANote\").value.trim(),\n        partAMarks: document.getElementById(\"modalPartAMarks\").value.trim(),\n        partBNote: document.getElementById(\"modalPartBNote\").value.trim(),\n        partBMarks: document.getElementById(\"modalPartBMarks\").value.trim(),\n        partCNote: document.getElementById(\"modalPartCNote\").value.trim(),\n        partCMarks: document.getElementById(\"modalPartCMarks\").value.trim(),\n      };\n      return JSON.stringify(obj);\n    }\n\n    function onPickModalEditChapter() {\n      const id = document.getElementById(\"modalEditChPick\").value;\n      const ch = (activeBookChapters.chapters || []).find((c) => c.id === id);\n      if (!ch) return;\n      editingChapterRowId = ch.id;\n      document.getElementById(\"modalChNumber\").value = ch.chapter_number || 1;\n      document.getElementById(\"modalChTitle\").value = ch.title_bn || \"\";\n      if (isPqMode()) fillPqModalHeaderFields(parsePqMetaFromIntro(ch.intro_bn));\n    }\n\n    function closeChapterModal() {\n      document.getElementById(\"chapterModal\").style.display = \"none\";\n    }\n\n    function syncSelectedChapterQa() {\n      const num = Number(document.getElementById(\"chNumber\").value || 1);\n      const title = document.getElementById(\"chTitle\").value.trim() || (\"অধ্যায় \" + toBn(num));\n      const part = document.getElementById(\"chPart\").value;\n      const partNames = { partA: \"ক বিভাগ\", partB: \"খ বিভাগ\", partC: \"গ বিভাগ\" };\n      document.getElementById(\"activeChSummary\").textContent = `${title} · ${partNames[part] || \"ক বিভাগ\"} (${toBn(qaDraftItems.length)}টি প্রশ্ন)`;\n      const pq = isPqMode();\n      const pqQuestionsOnly = pq && part !== \"partA\";\n      document.getElementById(\"qaSingleWrap\").classList.toggle(\"hidden\", pqQuestionsOnly);\n      document.getElementById(\"qaPastWrap\").classList.toggle(\"hidden\", !pqQuestionsOnly);\n      document.getElementById(\"qaAnswerWrap\").classList.toggle(\"hidden\", pqQuestionsOnly);\n      if (editingQaIndex < 0) {\n        document.getElementById(\"saveQaBtn\").textContent = pqQuestionsOnly ? \"✅ বোর্ড প্রশ্ন সেভ করুন\" : \"✅ প্রশ্ন-উত্তর সেভ করুন\";\n      }\n      const hints = pq\n        ? {\n            partA: \"ক-বিভাগ (অতি সংক্ষিপ্ত): বোর্ড পরীক্ষার প্রশ্ন ও তার সংক্ষিপ্ত উত্তর লিখুন।\",\n            partB: \"খ-বিভাগ (সংক্ষিপ্ত প্রশ্ন): ১টি করে বোর্ড প্রশ্ন লিখুন এবং চাইলে নিচে সার্চ করে মূল বইয়ের উত্তরের সাথে লিংক করুন।\",\n            partC: \"গ-বিভাগ (রচনামূলক প্রশ্ন): ১টি করে বোর্ড প্রশ্ন লিখুন এবং চাইলে নিচে সার্চ করে মূল বইয়ের উত্তরের সাথে লিংক করুন।\",\n          }\n        : {\n            partA: \"ক বিভাগ: ১–২ লাইনের জ্ঞানমূলক প্রশ্ন ও সংক্ষিপ্ত উত্তর লিখুন।\",\n            partB: \"খ বিভাগ: প্রথমে ভূমিকা, মাঝে মূল সংক্ষিপ্ত ব্যাখ্যা (প্রয়োজনে আরও প্যারা যোগ করুন) ও শেষে উপসংহার লিখুন।\",\n            partC: \"গ বিভাগ: মূল ভূমিকা, সংক্ষিপ্ত বর্ণনা, বিস্তারিত ব্যাখ্যা (প্রয়োজনে আরও প্যারা যোগ করুন) ও উপসংহার লিখুন।\",\n          };\n      document.getElementById(\"chPartHint\").textContent = hints[part] || hints.partA;\n      if (!pqQuestionsOnly) {\n        const defaultParaCount = (!pq && part === \"partC\") ? 4 : (!pq && part === \"partB\") ? 3 : 1;\n        renderParaInputFields(defaultParaCount, []);\n      } else {\n        populateLinkBookSelect(document.getElementById(\"chMaterial\").value);\n        const linkSec = document.getElementById(\"linkSectionSelect\");\n        if (linkSec && editingQaIndex < 0) linkSec.value = part;\n        if (editingQaIndex < 0) {\n          const linkQ = document.getElementById(\"linkQuestionSelect\");\n          if (linkQ) linkQ.value = \"\";\n          const linkNote = document.getElementById(\"linkPageNote\");\n          if (linkNote) linkNote.value = \"\";\n        }\n      }\n\n      const ch = (activeBookChapters.chapters || []).find((c) => Number(c.chapter_number) === num);\n      if (ch) {\n        if (!document.getElementById(\"chTitle\").value.trim()) document.getElementById(\"chTitle\").value = ch.title_bn || \"\";\n        const page = (activeBookChapters.qaPages || []).find((p) => p.chapter_id === ch.id && p.section_part === part);\n        try {\n          qaDraftItems = page ? JSON.parse(page.qa_json || \"[]\") : [];\n        } catch { qaDraftItems = []; }\n      } else {\n        qaDraftItems = [];\n      }\n      document.getElementById(\"activeChSummary\").textContent = `${document.getElementById(\"chTitle\").value.trim() || (\"অধ্যায় \" + toBn(num))} · ${partNames[part] || \"ক বিভাগ\"} (${toBn(qaDraftItems.length)}টি প্রশ্ন)`;\n      renderQaDraftList();\n    }\n\n    let linkedBookCache = {};\n\n    function populateLinkBookSelect(currentMatId) {\n      const sel = document.getElementById(\"linkMatSelect\");\n      if (!sel || !adminData) return;\n      const prevVal = sel.value;\n      const curMat = (adminData.materials || []).find((m) => m.id === currentMatId);\n      const curSubId = curMat?.subject_id || \"\";\n      const books = (adminData.materials || []).filter((m) => m.category === \"book\" || m.category === \"suggestion\");\n      const sorted = [...books].sort((a, b) => {\n        const am = a.subject_id === curSubId ? 0 : 1;\n        const bm = b.subject_id === curSubId ? 0 : 1;\n        if (am !== bm) return am - bm;\n        if (a.category !== b.category) return a.category === \"book\" ? -1 : 1;\n        return String(a.title_bn || \"\").localeCompare(String(b.title_bn || \"\"));\n      });\n      const subById = Object.fromEntries((adminData.subjects || []).map((s) => [s.id, s.title_bn]));\n      sel.innerHTML = `<option value=\"\">-- বইয়ের উত্তর লিংক নেই --</option>` + sorted.map((b) => {\n        const sameSub = b.subject_id === curSubId ? \"★ \" : \"\";\n        const subName = subById[b.subject_id] || \"\";\n        const label = `${sameSub}${b.title_bn}${subName && subName !== b.title_bn ? \" · \" + subName : \"\"}`;\n        return `<option value=\"${esc(b.id)}\">${esc(label)}</option>`;\n      }).join(\"\");\n      if (prevVal && sorted.some((b) => b.id === prevVal)) sel.value = prevVal;\n    }\n\n    async function loadLinkedBookChapters(preChapterId, preSection, preQIdx) {\n      const matId = document.getElementById(\"linkMatSelect\")?.value || \"\";\n      const chSel = document.getElementById(\"linkChapterSelect\");\n      const qSel = document.getElementById(\"linkQuestionSelect\");\n      const secSel = document.getElementById(\"linkSectionSelect\");\n      if (!matId) {\n        chSel.innerHTML = `<option value=\"\">-- অধ্যায় --</option>`;\n        chSel.disabled = true;\n        qSel.innerHTML = `<option value=\"\">-- প্রশ্ন বাছাই --</option>`;\n        qSel.disabled = true;\n        return;\n      }\n      chSel.disabled = false;\n      if (!linkedBookCache[matId]) {\n        chSel.innerHTML = `<option value=\"\">লোড হচ্ছে...</option>`;\n        const res = await fetch(\"/api/materials/\" + encodeURIComponent(matId) + \"?t=\" + Date.now(), { cache: \"no-store\", headers: adminAuthHeaders() });\n        if (res.ok) linkedBookCache[matId] = await res.json();\n      }\n      const data = linkedBookCache[matId] || { chapters: [], qaPages: [] };\n      const chs = [...(data.chapters || [])].sort((a, b) => Number(a.chapter_number) - Number(b.chapter_number));\n      chSel.innerHTML = chs.length\n        ? chs.map((c) => `<option value=\"${esc(c.id)}\">${esc(formatChapterChipLabel(c, false))}</option>`).join(\"\")\n        : `<option value=\"\">-- কোনো অধ্যায় নেই --</option>`;\n      if (preChapterId && chs.some((c) => c.id === preChapterId)) chSel.value = preChapterId;\n      if (secSel && preSection) secSel.value = preSection;\n      syncLinkedBookQuestions(preQIdx);\n    }\n\n    function syncLinkedBookQuestions(preQIdx) {\n      const matId = document.getElementById(\"linkMatSelect\")?.value || \"\";\n      const chId = document.getElementById(\"linkChapterSelect\")?.value || \"\";\n      const sec = document.getElementById(\"linkSectionSelect\")?.value || \"partB\";\n      const qSel = document.getElementById(\"linkQuestionSelect\");\n      if (!matId || !chId || !linkedBookCache[matId]) {\n        qSel.innerHTML = `<option value=\"\">-- প্রশ্ন বাছাই --</option>`;\n        qSel.disabled = true;\n        return;\n      }\n      const data = linkedBookCache[matId];\n      const page = (data.qaPages || []).find((p) => p.chapter_id === chId && p.section_part === sec);\n      let items = [];\n      try { items = page ? JSON.parse(page.qa_json || \"[]\") : []; } catch { items = []; }\n      qSel.disabled = items.length === 0;\n      qSel.innerHTML = items.length\n        ? `<option value=\"\">-- প্রশ্নের শুরুতে যান --</option>` + items.map((it, idx) => {\n            const qTxt = String(it.question || \"\").trim();\n            const shortQ = qTxt.length > 48 ? qTxt.slice(0, 48) + \"...\" : qTxt;\n            return `<option value=\"${idx}\">${toBn(idx + 1)}. ${esc(shortQ)}</option>`;\n          }).join(\"\")\n        : `<option value=\"\">-- এই বিভাগে প্রশ্ন নেই --</option>`;\n      if (preQIdx !== undefined && preQIdx !== null && String(preQIdx) !== \"\" && items[Number(preQIdx)]) {\n        qSel.value = String(preQIdx);\n      }\n      refreshSelectedLinkBadge();\n    }\n\n    let linkSearchTimer = null;\n\n    async function ensureBooksCachedForSearch() {\n      const books = (adminData?.materials || []).filter((m) => m.category === \"book\" || m.category === \"suggestion\");\n      const curMat = (adminData?.materials || []).find((m) => m.id === document.getElementById(\"chMaterial\")?.value);\n      const curSubId = curMat?.subject_id || \"\";\n      const prioritized = [...books].sort((a, b) => (a.subject_id === curSubId ? 0 : 1) - (b.subject_id === curSubId ? 0 : 1)).slice(0, 18);\n      await Promise.all(prioritized.map(async (b) => {\n        if (linkedBookCache[b.id]) return;\n        try {\n          const r = await fetch(\"/api/materials/\" + encodeURIComponent(b.id) + \"?t=\" + Date.now(), { cache: \"no-store\", headers: adminAuthHeaders() });\n          if (r.ok) linkedBookCache[b.id] = await r.json();\n        } catch {}\n      }));\n    }\n\n    function searchCurrentPastQuestion() {\n      const qVal = (document.getElementById(\"qaPastSingleInput\")?.value || \"\").trim().replace(/^[০-৯0-9]+[\\.\\)]\\s*/, \"\");\n      if (!qVal) { alert(\"আগে উপরের ঘরে প্রশ্নটি লিখুন অথবা সার্চ ঘরে প্রশ্ন লিখুন।\"); return; }\n      document.getElementById(\"linkQuestionSearch\").value = qVal;\n      runBookAnswerSearch();\n    }\n\n    async function runBookAnswerSearch() {\n      const box = document.getElementById(\"linkSearchResults\");\n      const qRaw = (document.getElementById(\"linkQuestionSearch\")?.value || \"\").trim().toLowerCase();\n      if (!box) return;\n      if (qRaw.length < 2) { box.classList.add(\"hidden\"); box.innerHTML = \"\"; return; }\n      box.classList.remove(\"hidden\");\n      box.innerHTML = `<div style=\"font-size:12px;color:var(--muted);padding:4px;\">বইগুলোতে খোঁজা হচ্ছে...</div>`;\n      clearTimeout(linkSearchTimer);\n      linkSearchTimer = setTimeout(async () => {\n        await ensureBooksCachedForSearch();\n        const tokens = qRaw.replace(/[?।!.,]/g, \" \").split(/\\s+/).filter((t) => t.length >= 2);\n        const curMat = (adminData?.materials || []).find((m) => m.id === document.getElementById(\"chMaterial\")?.value);\n        const curSubId = curMat?.subject_id || \"\";\n        const books = (adminData?.materials || []).filter((m) => m.category === \"book\" || m.category === \"suggestion\");\n        const matches = [];\n        const partNames = { partA: \"ক-বিভাগ\", partB: \"খ-বিভাগ\", partC: \"গ-বিভাগ\" };\n        books.forEach((b) => {\n          const det = linkedBookCache[b.id];\n          if (!det) return;\n          const chMap = Object.fromEntries((det.chapters || []).map((c) => [c.id, c]));\n          (det.qaPages || []).forEach((p) => {\n            let items = [];\n            try { items = JSON.parse(p.qa_json || \"[]\"); } catch { items = []; }\n            items.forEach((it, idx) => {\n              const qTxt = String(it.question || \"\").trim();\n              const low = qTxt.toLowerCase();\n              const exact = low.includes(qRaw);\n              const tokenHits = tokens.filter((t) => low.includes(t)).length;\n              if (exact || (tokens.length && tokenHits >= Math.min(2, tokens.length))) {\n                const ch = chMap[p.chapter_id];\n                const score = (b.subject_id === curSubId ? 100 : 0) + (exact ? 50 : 0) + tokenHits * 10;\n                matches.push({\n                  score,\n                  matId: b.id,\n                  matTitle: b.title_bn,\n                  chId: p.chapter_id,\n                  chLabel: ch ? formatChapterChipLabel(ch, false) : \"\",\n                  sec: p.section_part,\n                  secLabel: partNames[p.section_part] || p.section_part,\n                  qIdx: idx,\n                  question: qTxt,\n                });\n              }\n            });\n          });\n        });\n        matches.sort((a, b) => b.score - a.score);\n        if (!matches.length) {\n          box.innerHTML = `<div style=\"font-size:12px;color:var(--muted);background:#fff;padding:8px;border-radius:8px;border:1px solid var(--border);\">কোনো বইয়ে মিল পাওয়া যায়নি—আরেকটি শব্দ লিখে খুঁজুন অথবা তালিকা থেকে বাছাই করুন।</div>`;\n          return;\n        }\n        box.innerHTML = matches.slice(0, 12).map((m) => `\n          <button type=\"button\" onclick=\"applySearchedBookLink('${idq(m.matId)}','${idq(m.chId)}','${idq(m.sec)}',${m.qIdx})\" style=\"text-align:left;background:#fff;border:1px solid var(--border);border-radius:9px;padding:7px 9px;cursor:pointer;display:grid;gap:2px;\">\n            <div style=\"font-size:11px;font-weight:700;color:#264e43;\">📘 ${esc(m.matTitle)} · ${esc(m.chLabel)} (${esc(m.secLabel)})</div>\n            <div style=\"font-size:12.5px;font-weight:600;color:#1e242c;\">${toBn(m.qIdx + 1)}. ${esc(m.question)}</div>\n          </button>\n        `).join(\"\");\n      }, 150);\n    }\n\n    async function applySearchedBookLink(matId, chId, sec, qIdx) {\n      document.getElementById(\"linkMatSelect\").value = matId;\n      await loadLinkedBookChapters(chId, sec, qIdx);\n      const box = document.getElementById(\"linkSearchResults\");\n      if (box) { box.classList.add(\"hidden\"); box.innerHTML = \"\"; }\n      refreshSelectedLinkBadge();\n    }\n\n    function clearBookLinkSelection() {\n      document.getElementById(\"linkMatSelect\").value = \"\";\n      document.getElementById(\"linkQuestionSearch\").value = \"\";\n      loadLinkedBookChapters();\n      const badge = document.getElementById(\"linkSelectedBadge\");\n      if (badge) badge.classList.add(\"hidden\");\n    }\n\n    function refreshSelectedLinkBadge() {\n      const badge = document.getElementById(\"linkSelectedBadge\");\n      const txt = document.getElementById(\"linkSelectedText\");\n      if (!badge || !txt) return;\n      const matId = document.getElementById(\"linkMatSelect\")?.value || \"\";\n      const chId = document.getElementById(\"linkChapterSelect\")?.value || \"\";\n      const sec = document.getElementById(\"linkSectionSelect\")?.value || \"partB\";\n      const qVal = document.getElementById(\"linkQuestionSelect\")?.value;\n      if (!matId || !chId) { badge.classList.add(\"hidden\"); return; }\n      const matObj = (adminData?.materials || []).find((m) => m.id === matId);\n      const chObj = (linkedBookCache[matId]?.chapters || []).find((c) => c.id === chId);\n      const partNames = { partA: \"ক-বিভাগ\", partB: \"খ-বিভাগ\", partC: \"গ-বিভাগ\" };\n      const qLabel = (qVal !== undefined && qVal !== \"\") ? ` · প্রশ্ন ${toBn(Number(qVal) + 1)}` : \"\";\n      txt.textContent = `✅ লিংকড: ${matObj?.title_bn || \"বই\"} · ${chObj ? `অধ্যায় ${toBn(chObj.chapter_number)}` : partNames[sec]}${qLabel}`;\n      badge.classList.remove(\"hidden\");\n    }\n\n    function buildPendingLinkFields() {\n      const out = {};\n      const linkPageNote = (document.getElementById(\"linkPageNote\")?.value || \"\").trim();\n      if (linkPageNote) out.linkPageNote = linkPageNote;\n      const matId = document.getElementById(\"linkMatSelect\")?.value || \"\";\n      const chId = document.getElementById(\"linkChapterSelect\")?.value || \"\";\n      if (matId && chId) {\n        const sec = document.getElementById(\"linkSectionSelect\")?.value || \"partB\";\n        const qVal = document.getElementById(\"linkQuestionSelect\")?.value;\n        const matObj = (adminData?.materials || []).find((m) => m.id === matId);\n        const chObj = (linkedBookCache[matId]?.chapters || []).find((c) => c.id === chId);\n        const partNames = { partA: \"ক বিভাগ\", partB: \"খ বিভাগ\", partC: \"গ বিভাগ\" };\n        out.linkMaterialId = matId;\n        out.linkChapterId = chId;\n        out.linkSection = sec;\n        if (qVal !== undefined && qVal !== \"\") out.linkQuestionIdx = Number(qVal);\n        out.linkLabel = `${matObj?.title_bn || \"মূল বই\"} · ${chObj ? `অধ্যায় ${toBn(chObj.chapter_number)}` : partNames[sec] || sec}`;\n      }\n      return out;\n    }\n\n    function formatDefaultPqExamHeading(courseId, yearNumber, examYear, heldDate) {\n      const crs = (adminData?.courses || []).find((c) => c.id === courseId);\n      const cid = String(courseId || \"\").toLowerCase();\n      let courseLabel = \"ডিগ্রি পাস ও সার্টিফিকেট কোর্স\";\n      if (cid === \"honours\" || (crs?.name || \"\").includes(\"অনার্স\")) courseLabel = \"অনার্স\";\n      else if (cid === \"masters\" || (crs?.name || \"\").includes(\"মাস্টার্স\")) courseLabel = \"মাস্টার্স\";\n      else if (cid === \"degree\" || [\"ba\", \"bss\", \"bbs\", \"bsc\"].includes(cid) || (crs?.name || \"\").includes(\"ডিগ্রি\")) courseLabel = \"ডিগ্রি পাস ও সার্টিফিকেট কোর্স\";\n      else if (crs?.name) courseLabel = crs.name;\n      const ordMap = { 1: \"প্রথম বর্ষ\", 2: \"দ্বিতীয় বর্ষ\", 3: \"তৃতীয় বর্ষ\", 4: \"চতুর্থ বর্ষ\" };\n      const yrLabel = ordMap[Number(yearNumber)] || `${toBn(yearNumber || 1)}ম বর্ষ`;\n      const heldPart = heldDate ? ` (অনুষ্ঠিত-${heldDate})` : \"\";\n      return `[${courseLabel} ${yrLabel};\\nপরীক্ষা-${toBn(examYear)}${heldPart}]`;\n    }\n\n    function buildPqHeaderJsonFromStep1(courseId, yearNumber, subjectTitleBn, examYear) {\n      const val = (id, def) => (document.getElementById(id)?.value || \"\").trim() || def;\n      const heldDate = (document.getElementById(\"pqHeldDate\")?.value || \"\").trim();\n      return JSON.stringify({\n        heldDate,\n        uniHeading: val(\"pqUniHeading\", \"জাতীয় বিশ্ববিদ্যালয়\"),\n        examHeading: val(\"pqExamHeading\", formatDefaultPqExamHeading(courseId, yearNumber, examYear, heldDate)),\n        paperHeading: (document.getElementById(\"pqPaperHeading\")?.value || \"\").trim(),\n        subjectCode: (document.getElementById(\"pqSubjectCode\")?.value || \"\").trim(),\n        subjectHeading: val(\"pqSubjectHeading\", subjectTitleBn),\n        examTime: val(\"pqExamTime\", \"৩ ঘণ্টা ৩০ মিনিট\"),\n        totalMarks: val(\"pqTotalMarks\", \"৮০\"),\n        examNote: val(\"pqExamNote\", \"দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।\"),\n        partATitle: val(\"pqPartATitle\", \"ক-বিভাগ\"),\n        partANote: val(\"pqPartANote\", \"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\"),\n        partAMarks: val(\"pqPartAMarks\", \"১ × ১০ = ১০\"),\n        partBTitle: val(\"pqPartBTitle\", \"খ-বিভাগ\"),\n        partBNote: val(\"pqPartBNote\", \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\"),\n        partBMarks: val(\"pqPartBMarks\", \"৪ × ৫ = ২০\"),\n        partCTitle: val(\"pqPartCTitle\", \"গ-বিভাগ\"),\n        partCNote: val(\"pqPartCNote\", \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\"),\n        partCMarks: val(\"pqPartCMarks\", \"১০ × ৫ = ৫০\"),\n      });\n    }\n\n    async function publishMaterial() {\n      const status = document.getElementById(\"uploadStatus\");\n      const existingSubjectId = document.getElementById(\"upSubjectSelect\").value || \"\";\n      const subjectInput = document.getElementById(\"upSubjectInline\").value.trim();\n      const rawTitle = document.getElementById(\"matTitle\").value.trim();\n      const isPqCat = activeCategory === \"past_question\";\n      const titleBn = rawTitle || (isPqCat && subjectInput ? `${subjectInput} — প্রশ্নব্যাংক` : \"\");\n      if (!titleBn) { status.textContent = isPqCat ? \"আগে বিষয়ের নাম / পত্র লিখুন।\" : \"আগে বই বা পাঠ্যের শিরোনাম লিখুন।\"; return; }\n      if (!existingSubjectId && !subjectInput) { status.textContent = \"আগের বিষয় বাছাই করুন অথবা নতুন বিষয়ের নাম লিখুন।\"; return; }\n\n      const courseId = document.getElementById(\"upCourse\").value;\n      const isDeg = courseId === \"degree\" || [\"ba\", \"bss\", \"bbs\", \"bsc\"].includes(courseId);\n      const branch = document.getElementById(\"upDegreeBranch\").value;\n      let descParts = [];\n      if (isDeg) descParts.push(\"শাখা: \" + branch);\n      if (activeCategory === \"past_question\" && document.getElementById(\"catPastYear\").value.trim()) {\n        descParts.push(\"পরীক্ষার সাল: \" + document.getElementById(\"catPastYear\").value.trim());\n      } else if (activeCategory === \"super_suggestion\" && document.getElementById(\"catSuperPct\").value.trim()) {\n        descParts.push(document.getElementById(\"catSuperPct\").value.trim());\n      } else if (activeCategory === \"incourse\" && document.getElementById(\"catIncourseInfo\").value.trim()) {\n        descParts.push(document.getElementById(\"catIncourseInfo\").value.trim());\n      } else if (activeCategory === \"model_test\" && document.getElementById(\"catModelInfo\").value.trim()) {\n        descParts.push(document.getElementById(\"catModelInfo\").value.trim());\n      }\n      // Editing with no category metadata typed: keep the stored description.\n      const descriptionBn = descParts.length ? descParts.join(\" · \") : (editingMaterialId ? editingDescriptionBn : \"\");\n\n      // Common subject: checked courses + degree-branch pair (BA/BSS etc.)\n      const additionalCourseIds = new Set(\n        [...document.querySelectorAll(\"#upAdditionalCourses input:checked\")].map((el) => el.value)\n      );\n      if (isDeg) {\n        // Select values are full labels (\"BA / BSS (উভয় শাখার জন্য)\" etc.);\n        // map them (and short forms) to branch courses. BA+BSS = common.\n        const branchCourses = {\n          \"BA / BSS (উভয় শাখার জন্য)\": [\"ba\", \"bss\"],\n          \"BA (বিএ)\": [\"ba\"], \"BSS (বিএসএস)\": [\"bss\"],\n          \"BBS (বিবিএস)\": [\"bbs\"], \"BSc (বিএসসি)\": [\"bsc\"],\n          \"BA\": [\"ba\"], \"BSS\": [\"bss\"], \"BBS\": [\"bbs\"], \"BSc\": [\"bsc\"],\n          \"BA/BSS\": [\"ba\", \"bss\"],\n        }[branch] || [];\n        branchCourses.forEach((c) => { if (c !== courseId) additionalCourseIds.add(c); });\n        if (branchCourses.length) additionalCourseIds.add(\"degree\");\n        additionalCourseIds.delete(courseId);\n      }\n\n      const subjectTitleBn = subjectInput || titleBn;\n      const departmentId = document.getElementById(\"upDept\").value;\n      if (!departmentId) { status.textContent = \"আগে সঠিক বিভাগ নির্বাচন করুন। এই কোর্স/বর্ষে বিভাগ যুক্ত না থাকলে Management থেকে যোগ করুন।\"; return; }\n      const targetId = editingMaterialId || undefined;\n      const matStatusValue = document.getElementById(\"matStatus\").value;\n      status.textContent = \"সেভ হচ্ছে...\";\n      let coverR2Key = editingCoverR2Key;\n      try {\n        const coverFile = document.getElementById(\"matCoverFile\").files?.[0];\n        if (coverFile) coverR2Key = await uploadAdminFile(coverFile, \"covers\");\n      } catch (e) {\n        status.textContent = e.message || \"ফাইল আপলোড করা যায়নি।\";\n        return;\n      }\n      const bodyValue = document.getElementById(\"matBody\").value;\n      const payload = {\n        id: targetId,\n        subjectId: existingSubjectId || undefined,\n        subjectTitleBn,\n        subjectCode: document.getElementById(\"upSubjectCode\").value.trim() || undefined,\n        courseId,\n        departmentId,\n        yearNumber: Number(document.getElementById(\"upYear\").value || 1),\n        additionalCourseIds: [...additionalCourseIds],\n        degreeBranch: isDeg ? branch : undefined,\n        category: activeCategory,\n        titleBn,\n        descriptionBn,\n        pageCount: isPqCat ? 0 : Number(document.getElementById(\"matPages\").value || 20),\n        status: matStatusValue,\n        accessType: \"ad_unlock\",\n        coverR2Key: coverR2Key || undefined,\n        coverUrl: document.getElementById(\"matCoverUrl\").value.trim() || undefined,\n      };\n      // Never wipe stored body text on edit: omit the field when left empty\n      // for chapter-structured categories (server preserves existing value).\n      if (bodyValue.trim() || !targetId) payload.bodyTextBn = bodyValue;\n      const res = await fetch(\"/api/admin/materials\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify(payload),\n      });\n      const data = await res.json().catch(() => ({}));\n      if (!res.ok) { status.textContent = data.error || \"সেভ করতে সমস্যা হয়েছে।\"; return; }\n      editingMaterialId = data.id || editingMaterialId;\n      editingCoverR2Key = coverR2Key;\n      editingDescriptionBn = descriptionBn;\n      const savedMatId = data.id || editingMaterialId;\n      if (isPqCat && savedMatId && !targetId) {\n        const examYear = Number(document.getElementById(\"pqStep1Year\")?.value || 2023);\n        const yearNum = Number(document.getElementById(\"upYear\").value || 1);\n        await fetch(\"/api/admin/chapters\", {\n          method: \"POST\",\n          headers: headers(),\n          body: JSON.stringify({\n            materialId: savedMatId,\n            chapterNumber: examYear,\n            titleBn: `${toBn(examYear)} সালের বোর্ড প্রশ্ন`,\n            introBn: buildPqHeaderJsonFromStep1(courseId, yearNum, subjectTitleBn, examYear),\n          }),\n        });\n      }\n      document.getElementById(\"publishMatBtn\").textContent = \"আপডেট সেভ করে অধ্যায়ে যান →\";\n      document.getElementById(\"cancelEditBtn\").classList.remove(\"hidden\");\n      await loadOverview(false);\n      if (savedMatId) {\n        document.getElementById(\"chMaterial\").value = savedMatId;\n      }\n      const statusNote = matStatusValue === \"draft\"\n        ? \"খসড়া হিসেবে সেভ হয়েছে (শিক্ষার্থীরা এখনো দেখবে না)। \"\n        : matStatusValue === \"archived\"\n          ? \"আর্কাইভ হিসেবে সেভ হয়েছে। \"\n          : \"\";\n      document.getElementById(\"chapterStatus\").textContent =\n        statusNote + (data.warning ? data.warning + \" \" : \"\") +\n        (isPqCat ? \"প্রশ্নব্যাংক ও হেডার তথ্য সেভ হয়েছে ✅ এবার ক, খ, গ প্রশ্ন যোগ করুন!\" : \"সেভ হয়েছে ✅ এখন অধ্যায় ও প্রশ্নোত্তর যোগ করুন!\");\n      setUploadStep(2);\n    }\n\n    function deleteMaterial(id) {\n      const m = (adminData?.materials || []).find((x) => x.id === id);\n      askDelete(m ? m.title_bn : \"কনটেন্টটি\", async () => {\n        await fetch(`/api/admin/materials/${encodeURIComponent(id)}`, { method: \"DELETE\", headers: headers() });\n        loadOverview(false);\n      });\n    }\n\n    let structuredQaState = { intro: \"\", shortDesc: \"\", details: [\"\"], outro: \"\" };\n\n    function renderStructuredPartFields(part, st) {\n      structuredQaState = {\n        intro: st.intro || \"\",\n        shortDesc: st.shortDesc || \"\",\n        details: (st.details && st.details.length) ? [...st.details] : [\"\"],\n        outro: st.outro || \"\",\n      };\n      const wrap = document.getElementById(\"qaParaInputs\");\n      const escText = (s) => esc(s);\n      const isC = part === \"partC\";\n      wrap.innerHTML = `\n        <div style=\"display:grid;gap:4px;\">\n          <label style=\"margin:0;color:var(--sage);font-weight:700;\">${isC ? \"১. মূল ভূমিকা\" : \"১. ভূমিকা (ছোট প্যারা)\"}</label>\n          <textarea id=\"qaSecIntro\" rows=\"2\" placeholder=\"${isC ? \"মূল ভূমিকা লিখুন...\" : \"ছোট্ট ভূমিকা লিখুন...\"}\">${escText(structuredQaState.intro)}</textarea>\n        </div>\n        ${isC ? `\n        <div style=\"display:grid;gap:4px;\">\n          <label style=\"margin:0;color:var(--sage);font-weight:700;\">২. সংক্ষিপ্ত বর্ণনা</label>\n          <textarea id=\"qaSecShort\" rows=\"2\" placeholder=\"বিষয়টির সংক্ষিপ্ত বর্ণনা লিখুন...\">${escText(structuredQaState.shortDesc)}</textarea>\n        </div>` : \"\"}\n        <div style=\"display:grid;gap:6px;background:#faf8f3;border:1px solid var(--border);border-radius:12px;padding:10px;\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;\">\n            <label style=\"margin:0;color:var(--sage);font-weight:700;\">${isC ? \"৩. বিস্তারিত ব্যাখ্যা\" : \"২. মূল সংক্ষিপ্ত ব্যাখ্যা\"}</label>\n            <button type=\"button\" class=\"btn-outline\" style=\"padding:3px 9px;font-size:11.5px;\" onclick=\"addExtraParaField()\">${isC ? \"+ বিস্তারিত প্যারা\" : \"+ ব্যাখ্যায় প্যারা\"}</button>\n          </div>\n          ${structuredQaState.details.map((v, i) => `\n            <textarea class=\"qa-detail-para\" rows=\"3\" placeholder=\"${isC ? \"বিস্তারিত ব্যাখ্যা\" : \"সংক্ষিপ্ত ব্যাখ্যা\"}${structuredQaState.details.length > 1 ? \" (প্যারা \" + toBn(i + 1) + \")\" : \"\"} লিখুন...\">${escText(v)}</textarea>\n          `).join(\"\")}\n        </div>\n        <div style=\"display:grid;gap:4px;\">\n          <label style=\"margin:0;color:var(--sage);font-weight:700;\">${isC ? \"৪. উপসংহার\" : \"৩. উপসংহার (ছোট প্যারা)\"}</label>\n          <textarea id=\"qaSecOutro\" rows=\"2\" placeholder=\"ছোট্ট উপসংহার লিখুন...\">${escText(structuredQaState.outro)}</textarea>\n        </div>\n      `;\n    }\n\n    function parseStructuredPart(part, raw) {\n      const blocks = String(raw || \"\").split(/\\r?\\n+/).map((s) => s.trim()).filter(Boolean);\n      if (!blocks.length) return { intro: \"\", shortDesc: \"\", details: [\"\"], outro: \"\" };\n      let intro = \"\", shortDesc = \"\", outro = \"\";\n      const details = [];\n      blocks.forEach((b, idx) => {\n        if (b.startsWith(\"ভূমিকা:\") || b.startsWith(\"মূল ভূমিকা:\")) {\n          intro = b.replace(/^(মূল\\s*)?ভূমিকা:/, \"\").trim();\n        } else if (b.startsWith(\"সংক্ষিপ্ত বর্ণনা:\")) {\n          shortDesc = b.slice(\"সংক্ষিপ্ত বর্ণনা:\".length).trim();\n        } else if (b.startsWith(\"উপসংহার:\")) {\n          outro = b.slice(\"উপসংহার:\".length).trim();\n        } else if (b.startsWith(\"সংক্ষিপ্ত ব্যাখ্যা:\") || b.startsWith(\"বিস্তারিত ব্যাখ্যা:\")) {\n          details.push(b.replace(/^(সংক্ষিপ্ত|বিস্তারিত) ব্যাখ্যা:/, \"\").trim());\n        } else if (idx === 0 && !intro && blocks.length >= 2) {\n          intro = b;\n        } else if (part === \"partC\" && idx === 1 && !shortDesc && blocks.length >= 4) {\n          shortDesc = b;\n        } else if (idx === blocks.length - 1 && !outro && blocks.length >= 3) {\n          outro = b;\n        } else {\n          details.push(b);\n        }\n      });\n      return { intro, shortDesc, details: details.length ? details : [\"\"], outro };\n    }\n\n    function renderParaInputFields(count, values) {\n      const part = document.getElementById(\"chPart\").value;\n      const isStructured = !isPqMode() && (part === \"partB\" || part === \"partC\");\n      const topBtn = document.getElementById(\"addExtraParaTopBtn\");\n      if (topBtn) topBtn.classList.toggle(\"hidden\", isStructured || (isPqMode() && part === \"partA\"));\n      if (isStructured) {\n        if (Array.isArray(values) && values.length) {\n          renderStructuredPartFields(part, parseStructuredPart(part, values.join(\"\\n\\n\")));\n        } else {\n          renderStructuredPartFields(part, { intro: \"\", shortDesc: \"\", details: [\"\"], outro: \"\" });\n        }\n        return;\n      }\n      const total = Math.max(count, (values || []).length, 1);\n      const wrap = document.getElementById(\"qaParaInputs\");\n      wrap.innerHTML = Array.from({ length: total }, (_, i) => {\n        const val = (values && values[i]) ? esc(values[i]) : \"\";\n        return `<textarea class=\"qa-para-input\" rows=\"2\" placeholder=\"সংক্ষিপ্ত উত্তর লিখুন...\">${val}</textarea>`;\n      }).join(\"\");\n    }\n\n    function addExtraParaField() {\n      const part = document.getElementById(\"chPart\").value;\n      if (part === \"partB\" || part === \"partC\") {\n        const intro = document.getElementById(\"qaSecIntro\")?.value || \"\";\n        const shortDesc = document.getElementById(\"qaSecShort\")?.value || \"\";\n        const details = Array.from(document.querySelectorAll(\".qa-detail-para\")).map((el) => el.value);\n        const outro = document.getElementById(\"qaSecOutro\")?.value || \"\";\n        details.push(\"\");\n        renderStructuredPartFields(part, { intro, shortDesc, details, outro });\n        return;\n      }\n      const current = Array.from(document.querySelectorAll(\".qa-para-input\")).map((el) => el.value);\n      current.push(\"\");\n      renderParaInputFields(current.length, current);\n    }\n\n    function collectAnswerFromParas() {\n      const part = document.getElementById(\"chPart\").value;\n      if (part === \"partB\" || part === \"partC\") {\n        const out = [];\n        const isC = part === \"partC\";\n        const intro = (document.getElementById(\"qaSecIntro\")?.value || \"\").trim();\n        const shortDesc = (document.getElementById(\"qaSecShort\")?.value || \"\").trim();\n        const details = Array.from(document.querySelectorAll(\".qa-detail-para\")).map((el) => el.value.trim()).filter(Boolean);\n        const outro = (document.getElementById(\"qaSecOutro\")?.value || \"\").trim();\n        if (intro) out.push(/^(মূল\\s*)?ভূমিকা:/.test(intro) ? intro : `${isC ? \"মূল ভূমিকা\" : \"ভূমিকা\"}: ${intro}`);\n        if (isC && shortDesc) out.push(shortDesc.startsWith(\"সংক্ষিপ্ত বর্ণনা:\") ? shortDesc : `সংক্ষিপ্ত বর্ণনা: ${shortDesc}`);\n        const detailPrefix = isC ? \"বিস্তারিত ব্যাখ্যা:\" : \"সংক্ষিপ্ত ব্যাখ্যা:\";\n        details.forEach((txt, idx) => {\n          out.push(idx === 0 && !/^(সংক্ষিপ্ত|বিস্তারিত) ব্যাখ্যা:/.test(txt) ? `${detailPrefix} ${txt}` : txt);\n        });\n        if (outro) out.push(outro.startsWith(\"উপসংহার:\") ? outro : `উপসংহার: ${outro}`);\n        return out.join(\"\\n\\n\");\n      }\n      return Array.from(document.querySelectorAll(\".qa-para-input\"))\n        .map((el) => el.value.trim())\n        .filter(Boolean)\n        .join(\"\\n\\n\");\n    }\n\n    function editQaItem(idx) {\n      const item = qaDraftItems[idx];\n      if (!item) return;\n      editingQaIndex = idx;\n      const part = document.getElementById(\"chPart\").value;\n      const pqQuestionsOnly = isPqMode() && part !== \"partA\";\n      if (pqQuestionsOnly) {\n        document.getElementById(\"qaPastHeading\").textContent = `প্রশ্ন ${toBn(idx + 1)} সম্পাদনা করুন`;\n        document.getElementById(\"qaPastSingleInput\").value = item.question || \"\";\n        document.getElementById(\"linkQuestionSearch\").value = \"\";\n        const sBox = document.getElementById(\"linkSearchResults\");\n        if (sBox) { sBox.classList.add(\"hidden\"); sBox.innerHTML = \"\"; }\n        document.getElementById(\"linkPageNote\").value = item.linkPageNote || \"\";\n        populateLinkBookSelect(document.getElementById(\"chMaterial\").value);\n        document.getElementById(\"linkMatSelect\").value = item.linkMaterialId || \"\";\n        loadLinkedBookChapters(item.linkChapterId || \"\", item.linkSection || part, item.linkQuestionIdx);\n        document.getElementById(\"saveQaBtn\").textContent = \"✅ বোর্ড প্রশ্ন আপডেট করুন\";\n        document.getElementById(\"cancelQaEditBtn\").classList.remove(\"hidden\");\n        document.getElementById(\"qaPastSingleInput\").focus();\n        return;\n      }\n      document.getElementById(\"qaFormHeading\").textContent = `প্রশ্ন ${toBn(idx + 1)} সম্পাদনা করুন`;\n      document.getElementById(\"qaQInput\").value = item.question || \"\";\n      const isStructured = !isPqMode() && (part === \"partB\" || part === \"partC\");\n      if (isStructured) {\n        const topBtn = document.getElementById(\"addExtraParaTopBtn\");\n        if (topBtn) topBtn.classList.add(\"hidden\");\n        renderStructuredPartFields(part, parseStructuredPart(part, item.answer || \"\"));\n      } else {\n        const parts = String(item.answer || \"\").split(/\\r?\\n+/).map((s) => s.trim()).filter(Boolean);\n        renderParaInputFields(1, parts);\n      }\n      document.getElementById(\"saveQaBtn\").textContent = \"✅ আপডেট সেভ করুন\";\n      document.getElementById(\"cancelQaEditBtn\").classList.remove(\"hidden\");\n      document.getElementById(\"qaQInput\").focus();\n    }\n\n    function cancelQaItemEdit() {\n      editingQaIndex = -1;\n      const part = document.getElementById(\"chPart\").value;\n      const pqQuestionsOnly = isPqMode() && part !== \"partA\";\n      if (pqQuestionsOnly) {\n        document.getElementById(\"qaPastHeading\").textContent = \"বোর্ড পরীক্ষার প্রশ্ন লিখুন (১টি করে প্রশ্ন)\";\n        document.getElementById(\"qaPastSingleInput\").value = \"\";\n        document.getElementById(\"linkPageNote\").value = \"\";\n        const sBox = document.getElementById(\"linkSearchResults\");\n        if (sBox) { sBox.classList.add(\"hidden\"); sBox.innerHTML = \"\"; }\n        clearBookLinkSelection();\n        document.getElementById(\"saveQaBtn\").textContent = \"✅ বোর্ড প্রশ্ন সেভ করুন\";\n        document.getElementById(\"cancelQaEditBtn\").classList.add(\"hidden\");\n        return;\n      }\n      document.getElementById(\"qaFormHeading\").textContent = \"নতুন প্রশ্ন লিখুন\";\n      document.getElementById(\"qaQInput\").value = \"\";\n      renderParaInputFields((!isPqMode() && part === \"partC\") ? 4 : (!isPqMode() && part === \"partB\") ? 3 : 1, []);\n      document.getElementById(\"saveQaBtn\").textContent = \"✅ প্রশ্ন-উত্তর সেভ করুন\";\n      document.getElementById(\"cancelQaEditBtn\").classList.add(\"hidden\");\n    }\n\n    function removeQaItem(idx) {\n      askDelete(`প্রশ্ন ${toBn(idx + 1)}`, async () => {\n        qaDraftItems.splice(idx, 1);\n        await persistChapterQaToServer(\"প্রশ্ন মুছে ফেলা হয়েছে ✅\");\n      });\n    }\n\n    function formatPreviewParas(txt) {\n      return String(txt || \"\").split(/\\n+/).map((p) => p.trim()).filter(Boolean)\n        .map((p) => `<div style=\"margin-top:5px;line-height:1.55;\">${esc(p)}</div>`).join(\"\");\n    }\n\n    function renderQaDraftList() {\n      const pq = isPqMode();\n      document.getElementById(\"qaDraftList\").innerHTML = qaDraftItems.map((item, i) => `\n        <div style=\"background:#fffdf8;border:1px solid var(--border);border-radius:14px;padding:12px;display:grid;gap:6px;\">\n          <div style=\"display:flex;justify-content:space-between;align-items:flex-start;gap:8px;\">\n            <div style=\"font-size:14px;font-weight:800;\">${toBn(i + 1)}. ${esc(item.question)}</div>\n            <div style=\"display:flex;gap:5px;flex-shrink:0;\">\n              <button type=\"button\" class=\"btn-outline\" style=\"padding:4px 8px;font-size:11.5px;\" onclick=\"editQaItem(${i})\">✏️</button>\n              <button type=\"button\" class=\"btn-danger\" style=\"padding:4px 8px;font-size:11.5px;\" onclick=\"removeQaItem(${i})\">🗑️</button>\n            </div>\n          </div>\n          ${String(item.answer || \"\").trim() ? `<div style=\"font-size:13px;color:#334155;border-top:1px dashed var(--border);padding-top:4px;\">${formatPreviewParas(item.answer)}</div>` : \"\"}\n          ${(item.linkPageNote || item.linkMaterialId) ? `<div style=\"display:flex;flex-wrap:wrap;gap:6px;margin-top:2px;\">\n            ${item.linkPageNote ? `<span class=\"badge-pill\" style=\"background:#edf5ef;color:#2f5e42;\">📘 ${esc(item.linkPageNote)}</span>` : \"\"}\n            ${item.linkMaterialId ? `<span class=\"badge-pill\" style=\"background:#fdf3e7;color:#9a5b13;\">🔗 ${esc(item.linkLabel || \"বইয়ের উত্তরের সাথে লিংক করা\")}</span>` : \"\"}\n          </div>` : \"\"}\n        </div>\n      `).join(\"\") || `<div style=\"font-size:12.5px;color:var(--muted);\">${pq ? \"এই বিভাগে এখনো কোনো বোর্ড প্রশ্ন যোগ করা হয়নি।\" : \"এই বিভাগে এখনো কোনো প্রশ্নোত্তর যোগ করা হয়নি।\"}</div>`;\n      renderPqFullPaperPreview();\n    }\n\n    function renderPqFullPaperPreview() {\n      const box = document.getElementById(\"pqFullPaperPreview\");\n      if (!box) return;\n      const pq = isPqMode();\n      box.classList.toggle(\"hidden\", !pq);\n      if (!pq) { box.innerHTML = \"\"; return; }\n      const chNum = Number(document.getElementById(\"chNumber\")?.value || 0);\n      const ch = (activeBookChapters.chapters || []).find((c) => Number(c.chapter_number) === chNum);\n      if (!ch) { box.innerHTML = `<div style=\"font-size:12.5px;color:var(--muted);text-align:center;\">📄 এক পেজের প্রশ্নপত্র দেখতে ওপরে একটি পরীক্ষার সাল নির্বাচন করুন।</div>`; return; }\n      const curPart = document.getElementById(\"chPart\")?.value || \"partA\";\n      const meta = parsePqMetaFromIntro(ch.intro_bn);\n      const secs = [\n        { key: \"partA\", title: meta.partATitle || \"ক-বিভাগ\", note: meta.partANote || \"১। নিচের যেকোনো দশটি প্রশ্নের উত্তর দাও।\", marks: meta.partAMarks || \"১ × ১০ = ১০\", showAns: true },\n        { key: \"partB\", title: meta.partBTitle || \"খ-বিভাগ\", note: meta.partBNote || \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\", marks: meta.partBMarks || \"৪ × ৫ = ২০\", showAns: false },\n        { key: \"partC\", title: meta.partCTitle || \"গ-বিভাগ\", note: meta.partCNote || \"[যেকোনো পাঁচটি প্রশ্নের উত্তর দাও।]\", marks: meta.partCMarks || \"১০ × ৫ = ৫০\", showAns: false },\n      ];\n      let html = `<div style=\"text-align:center;border-bottom:1.5px solid var(--border);padding-bottom:10px;display:grid;gap:2px;\">\n        <div style=\"font-size:11px;font-weight:800;color:#4a6fa5;\">📄 শিক্ষার্থীরা যেভাবে ১ পেজে প্রশ্নপত্রটি দেখবে</div>\n        <div style=\"font-size:15px;font-weight:800;color:#111827;margin-top:2px;\">${esc(meta.uniHeading || \"জাতীয় বিশ্ববিদ্যালয়\")}</div>\n        <div style=\"font-size:13px;font-weight:700;color:#1e242c;white-space:pre-line;line-height:1.4;\">${esc(String(meta.examHeading || ch.title_bn || \"\").replace(/;\\s*(পরীক্ষা)/g, \";\\n$1\"))}</div>\n        ${meta.paperHeading ? `<div style=\"font-size:12.5px;font-weight:600;color:#334155;\">(${esc(meta.paperHeading)})</div>` : \"\"}\n        ${meta.subjectCode ? `<div style=\"font-size:12px;font-weight:700;color:#264e43;\">বিষয় কোড : ${esc(meta.subjectCode)}</div>` : \"\"}\n        <div style=\"font-size:14px;font-weight:800;color:#1e242c;\">বিষয় : ${esc(meta.subjectHeading || document.getElementById(\"activeBookBanner\")?.textContent || \"\")}</div>\n        <div style=\"font-size:12px;font-weight:600;color:var(--muted);\">সময় : ${esc(meta.examTime || \"৩ ঘণ্টা ৩০ মিনিট\")} &nbsp;;&nbsp; পূর্ণমান : ${esc(meta.totalMarks || \"৮০\")}</div>\n        <div style=\"font-size:11.5px;color:var(--muted);margin-top:2px;\">${esc(cleanExamNoteAdmin(meta.examNote))}</div>\n      </div>`;\n      let totalQ = 0;\n      const bnLetters = [\"ক\",\"খ\",\"গ\",\"ঘ\",\"ঙ\",\"চ\",\"ছ\",\"জ\",\"ঝ\",\"ঞ\",\"ট\",\"ঠ\",\"ড\",\"ঢ\",\"ণ\",\"ত\",\"থ\",\"দ\",\"ধ\",\"ন\"];\n      secs.forEach((sec) => {\n        let list = [];\n        if (sec.key === curPart) {\n          list = qaDraftItems;\n        } else {\n          const p = (activeBookChapters.qaPages || []).find((x) => x.chapter_id === ch.id && x.section_part === sec.key);\n          try { list = p ? JSON.parse(p.qa_json || \"[]\") : []; } catch { list = []; }\n        }\n        if (!list.length) return;\n        totalQ += list.length;\n        html += `<div style=\"margin-top:10px;\">\n          <div style=\"text-align:center;font-weight:800;font-size:14px;color:#1e242c;\">${esc(sec.title)}</div>\n          <div style=\"display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:2px 0 6px;font-size:11.5px;\">\n            <span style=\"color:var(--muted);\">${esc(sec.note || \"\")}</span>\n            <span style=\"font-weight:700;color:#264e43;white-space:nowrap;\">${esc(sec.marks || \"\")}</span>\n          </div>\n          ${list.map((q, i) => {\n            const prefix = sec.key === \"partA\" ? `(${bnLetters[i] || toBn(i + 1)})` : `${toBn(i + 1)}।`;\n            const refText = q.linkPageNote ? `উ : ${q.linkPageNote}` : (q.linkLabel ? `উ : ${q.linkLabel}` : \"\");\n            return `<div style=\"font-size:13px;line-height:1.5;margin-bottom:6px;\">\n              <div><b>${prefix}</b> ${esc(q.question)}</div>\n              ${sec.showAns && q.answer ? `<div style=\"font-size:12.5px;color:#1f4037;margin-left:18px;margin-top:2px;\"><b>উত্তর :</b> ${esc(q.answer)}</div>` : \"\"}\n              ${!sec.showAns && (refText || q.linkMaterialId) ? `<div style=\"margin-left:18px;margin-top:2px;font-size:12px;color:#264e43;font-weight:700;\">[${esc(refText || \"উ : বই থেকে উত্তর দেখুন\")}]${q.linkMaterialId ? \" 🔗\" : \"\"}</div>` : \"\"}\n            </div>`;\n          }).join(\"\")}\n        </div>`;\n      });\n      if (!totalQ) html += `<div style=\"font-size:12.5px;color:var(--muted);text-align:center;\">ক, খ বা গ বিভাগে প্রশ্ন যোগ করলেই এখানে সম্পূর্ণ প্রশ্নপত্রটি দেখাবে।</div>`;\n      box.innerHTML = html;\n    }\n\n    async function saveNewChapterFromModal() {\n      const matId = document.getElementById(\"chMaterial\").value;\n      if (!matId) { alert(\"আগে বই নির্বাচন বা সেভ করুন।\"); return; }\n      const pq = isPqMode();\n      const chNum = Number(document.getElementById(\"modalChNumber\").value || (pq ? 2024 : 1));\n      const rawTitle = document.getElementById(\"modalChTitle\").value.trim();\n      const mst = document.getElementById(\"modalChapterStatus\");\n      if (!pq && !rawTitle) { mst.textContent = \"আগে অধ্যায়ের নাম লিখুন।\"; return; }\n      const fullTitle = pq\n        ? (rawTitle || `${toBn(chNum)} সালের বোর্ড প্রশ্ন`)\n        : (rawTitle.startsWith(\"অধ্যায়\") ? rawTitle : `অধ্যায় ${toBn(chNum)}: ${rawTitle}`);\n      const existingCh = (activeBookChapters.chapters || []).find((c) => c.id === editingChapterRowId);\n      const introBn = pq ? collectPqModalHeaderJson() : (existingCh?.intro_bn || \"\");\n      mst.textContent = \"সেভ হচ্ছে...\";\n      const res = await fetch(\"/api/admin/chapters\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify({\n          id: chModalMode === \"edit\" ? editingChapterRowId : undefined,\n          materialId: matId,\n          chapterNumber: chNum,\n          titleBn: fullTitle,\n          introBn,\n        }),\n      });\n      if (res.ok) {\n        closeChapterModal();\n        document.getElementById(\"chNumber\").value = chNum;\n        document.getElementById(\"chTitle\").value = fullTitle;\n        await loadBookChaptersForEditor(false);\n        document.getElementById(\"chapterMetaStatus\").textContent = `${fullTitle} সেভ হয়েছে ✅`;\n      } else {\n        const err = await res.json().catch(() => ({}));\n        mst.textContent = err.error || \"সেভ করা যায়নি।\";\n      }\n    }\n\n    async function saveAndPublishSingleQa() {\n      const pq = isPqMode();\n      const part = document.getElementById(\"chPart\").value;\n      const pqQuestionsOnly = pq && part !== \"partA\";\n      if (!document.getElementById(\"chSelectDropdown\").value && !document.getElementById(\"chTitle\").value.trim()) {\n        alert(pq ? \"আগে পাশের ✏️ বাটনে চাপ দিয়ে পরীক্ষার সাল তৈরি ও সেভ করুন।\" : \"আগে পাশের ✏️ বাটনে চাপ দিয়ে অধ্যায় তৈরি ও সেভ করুন।\");\n        return;\n      }\n      if (pqQuestionsOnly) {\n        const qSingle = document.getElementById(\"qaPastSingleInput\").value.trim().replace(/^[০-৯0-9]+[\\.\\)]\\s*/, \"\");\n        if (!qSingle) { alert(\"বোর্ড পরীক্ষার প্রশ্নটি লিখুন।\"); return; }\n        const linkFields = buildPendingLinkFields();\n        const itemObj = { question: qSingle, answer: \"\", ...linkFields };\n        if (editingQaIndex >= 0 && editingQaIndex < qaDraftItems.length) {\n          qaDraftItems[editingQaIndex] = itemObj;\n        } else {\n          qaDraftItems.push(itemObj);\n        }\n        await persistChapterQaToServer(editingQaIndex >= 0 ? \"বোর্ড প্রশ্ন আপডেট হয়েছে ✅\" : \"বোর্ড প্রশ্ন সেভ হয়েছে ✅\");\n        cancelQaItemEdit();\n        return;\n      }\n      const q = document.getElementById(\"qaQInput\").value.trim();\n      const a = collectAnswerFromParas();\n      if (!q || !a) { alert(\"প্রশ্ন ও অন্তত একটি প্যারা উত্তর লিখুন\"); return; }\n      if (editingQaIndex >= 0 && editingQaIndex < qaDraftItems.length) {\n        qaDraftItems[editingQaIndex] = { question: q, answer: a };\n      } else {\n        qaDraftItems.push({ question: q, answer: a });\n      }\n      await persistChapterQaToServer(editingQaIndex >= 0 ? \"প্রশ্ন-উত্তর আপডেট হয়েছে ✅\" : \"প্রশ্ন-উত্তর সেভ হয়েছে ✅\");\n      cancelQaItemEdit();\n    }\n\n    async function persistChapterQaToServer(okMessage) {\n      const matId = document.getElementById(\"chMaterial\").value;\n      if (!matId) { alert(\"আগে বই নির্বাচন বা সেভ করুন।\"); return; }\n      const chNum = Number(document.getElementById(\"chNumber\").value || 1);\n      const existingCh = (activeBookChapters.chapters || []).find((c) => Number(c.chapter_number) === chNum);\n      document.getElementById(\"chapterStatus\").textContent = \"সেভ হচ্ছে...\";\n      const res = await fetch(\"/api/admin/chapters\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify({\n          materialId: matId,\n          chapterNumber: chNum,\n          titleBn: document.getElementById(\"chTitle\").value.trim() || (\"অধ্যায় \" + toBn(chNum)),\n          introBn: existingCh?.intro_bn || \"\",\n          sectionPart: document.getElementById(\"chPart\").value,\n          pageNumber: 1,\n          qaItems: qaDraftItems,\n        }),\n      });\n      if (res.ok) {\n        await loadBookChaptersForEditor();\n      }\n      document.getElementById(\"chapterStatus\").textContent = res.ok ? okMessage : \"ত্রুটি হয়েছে।\";\n    }\n\n    async function toggleCourse(id, isActive) {\n      await fetch(\"/api/admin/courses/toggle\", {\n        method: \"POST\", headers: headers(), body: JSON.stringify({ id, isActive }),\n      });\n      loadOverview(false);\n    }\n\n    async function deleteCourse(id) {\n      await fetch(\"/api/admin/courses/\" + encodeURIComponent(id), { method: \"DELETE\", headers: headers() });\n      document.getElementById(\"curriculumStatus\").textContent = \"কোর্স ডিলিট হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    async function addCourse() {\n      const name = document.getElementById(\"courseName\").value.trim();\n      if (!name) { alert(\"কোর্সের নাম লিখুন\"); return; }\n      const res = await fetch(\"/api/admin/courses\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ name, durationYears: Number(document.getElementById(\"courseYears\").value || 3) }),\n      });\n      if (res.ok) {\n        document.getElementById(\"courseName\").value = \"\";\n        document.getElementById(\"curriculumStatus\").textContent = \"নতুন কোর্স যুক্ত হয়েছে ✅\";\n        loadOverview(false);\n      }\n    }\n\n    function openCourseBuilder() {\n      openTab(\"curriculum\");\n      pickCurTab(\"courses\");\n    }\n\n    function openDepartmentBuilder() {\n      openTab(\"curriculum\");\n      pickCurTab(\"depts\");\n      renderCourseDeptChips();\n    }\n\n    function renderCourseDeptChips() {\n      if (!adminData) return;\n      const cid = document.getElementById(\"deptCourse\")?.value || \"\";\n      const crs = (adminData.courses || []).find((c) => c.id === cid);\n      const mappedSet = new Set(\n        (adminData.departmentMappings || [])\n          .filter((m) => m.course_id === cid)\n          .map((m) => m.department_id)\n      );\n      const depts = adminData.departments || [];\n      const quickEl = document.getElementById(\"quickCourseDeptsGrid\");\n      if (quickEl) {\n        quickEl.innerHTML = depts.map((d) => {\n          const on = mappedSet.has(d.id);\n          return `<button type=\"button\" onclick=\"toggleCourseDeptMap('${idq(d.id)}', ${!on})\" style=\"padding:6px 11px;border-radius:999px;font-size:12.5px;font-weight:700;cursor:pointer;border:1.5px solid ${on ? \"#4d7751\" : \"var(--border)\"};background:${on ? \"#e7f3e8\" : \"#fff\"};color:${on ? \"#1e4625\" : \"var(--ink)\"};\">${on ? \"✓\" : \"+\"} ${escapeSafeHtml(d.name_bn)}</button>`;\n        }).join(\"\") || `<div style=\"font-size:12.5px;color:var(--muted);\">কোনো বিভাগ পাওয়া যায়নি।</div>`;\n      }\n      const headEl = document.getElementById(\"courseMappedDeptsHeading\");\n      if (headEl) {\n        headEl.textContent = (crs ? crs.name + \" — \" : \"\") + `যুক্ত বিভাগসমূহ (${toBn(mappedSet.size)}টি)`;\n      }\n      const listEl = document.getElementById(\"courseMappedDeptsList\");\n      if (listEl) {\n        const mappedDepts = depts.filter((d) => mappedSet.has(d.id));\n        listEl.innerHTML = mappedDepts.map((d) => `\n          <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n            <div><b>${escapeSafeHtml(d.name_bn)}</b></div>\n            <button class=\"btn-outline\" style=\"padding:5px 10px;font-size:12px;color:#b91c1c;\" onclick=\"toggleCourseDeptMap('${idq(d.id)}', false)\">এই কোর্স থেকে সরান</button>\n          </div>\n        `).join(\"\") || `<div style=\"font-size:13px;color:var(--muted);\">এই কোর্সে এখনো কোনো বিভাগ যুক্ত করা হয়নি—ওপর থেকে তৈরি বা ট্যাপ করে যোগ করুন।</div>`;\n      }\n    }\n\n    async function toggleCourseDeptMap(departmentId, mapped) {\n      const courseId = document.getElementById(\"deptCourse\").value;\n      const res = await fetch(\"/api/admin/departments/course-map\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ courseId, departmentId, mapped }),\n      });\n      if (res.ok) {\n        document.getElementById(\"curriculumStatus\").textContent = mapped ? \"বিভাগটি এই কোর্সে যুক্ত হয়েছে ✅\" : \"বিভাগটি এই কোর্স থেকে সরানো হয়েছে ✅\";\n        loadOverview(false);\n      }\n    }\n\n    async function addDepartment() {\n      const nameBn = document.getElementById(\"deptNameBn\").value.trim();\n      const courseId = document.getElementById(\"deptCourse\").value;\n      if (!nameBn) { alert(\"বিভাগের নাম লিখুন\"); return; }\n      const res = await fetch(\"/api/admin/departments\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ nameBn, courseId }),\n      });\n      if (res.ok) {\n        document.getElementById(\"deptNameBn\").value = \"\";\n        document.getElementById(\"curriculumStatus\").textContent = \"বিভাগটি এই কোর্সে যুক্ত হয়েছে ✅\";\n        loadOverview(false);\n      }\n    }\n\n    async function toggleDept(id, isActive) {\n      await fetch(\"/api/admin/departments/toggle\", {\n        method: \"POST\", headers: headers(), body: JSON.stringify({ id, isActive }),\n      });\n      loadOverview(false);\n    }\n\n    async function deleteDept(id) {\n      await fetch(\"/api/admin/departments/\" + encodeURIComponent(id), { method: \"DELETE\", headers: headers() });\n      document.getElementById(\"curriculumStatus\").textContent = \"বিভাগ ডিলিট হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    function renderSubAdditionalCourses() {\n      const wrap = document.getElementById(\"subAdditionalCourses\");\n      if (!wrap || !adminData) return;\n      const current = document.getElementById(\"subNewCourse\")?.value;\n      const selected = new Set([...wrap.querySelectorAll(\"input:checked\")].map((el) => el.value));\n      wrap.innerHTML = (adminData.courses || []).filter((c) => c.is_active && c.id !== current).map((c) =>\n        `<label style=\"display:flex;align-items:center;gap:4px;margin:0;font-size:12px;cursor:pointer;border:1px solid var(--border);border-radius:999px;padding:4px 9px;background:#fffdf8;\">\n           <input type=\"checkbox\" value=\"${esc(c.id)}\" ${selected.has(c.id) ? \"checked\" : \"\"} style=\"width:auto;\" /> ${esc(c.name)}\n         </label>`).join(\"\");\n    }\n\n    async function addSubjectAdmin(force) {\n      const titleBn = document.getElementById(\"subNewTitle\").value.trim();\n      if (!titleBn) { alert(\"বিষয়ের নাম লিখুন\"); return; }\n      const additionalCourseIds = [...document.querySelectorAll(\"#subAdditionalCourses input:checked\")].map((el) => el.value);\n      const res = await fetch(\"/api/admin/subjects\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({\n          titleBn,\n          code: document.getElementById(\"subNewCode\").value.trim(),\n          courseId: document.getElementById(\"subNewCourse\").value,\n          yearNumber: Number(document.getElementById(\"subNewYear\").value || 1),\n          departmentId: document.getElementById(\"subNewDept\").value,\n          credits: Number(document.getElementById(\"subNewCredits\").value || 0) || undefined,\n          additionalCourseIds,\n          force: !!force,\n        }),\n      });\n      const data = await res.json().catch(() => ({}));\n      if (res.status === 409 && data.duplicateSubjectId && !force) {\n        if (confirm((data.error || \"একই নামের বিষয় আগেই আছে।\") + \"\\nতবুও নতুন করে তৈরি করবেন?\")) {\n          return addSubjectAdmin(true);\n        }\n        document.getElementById(\"curriculumStatus\").textContent = data.error || \"Duplicate বিষয় তৈরি করা হয়নি।\";\n        return;\n      }\n      if (!res.ok) {\n        document.getElementById(\"curriculumStatus\").textContent = data.error || \"বিষয় যুক্ত করা যায়নি।\";\n        return;\n      }\n      document.getElementById(\"subNewTitle\").value = \"\";\n      document.getElementById(\"subNewCode\").value = \"\";\n      document.getElementById(\"subNewCredits\").value = \"\";\n      document.getElementById(\"curriculumStatus\").textContent = \"নতুন বিষয় যুক্ত হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    async function toggleSubjectAdmin(id, isActive) {\n      await fetch(\"/api/admin/subjects/toggle\", {\n        method: \"POST\", headers: headers(), body: JSON.stringify({ id, isActive }),\n      });\n      loadOverview(false);\n    }\n\n    async function deleteSubjectAdmin(id) {\n      await fetch(\"/api/admin/subjects/\" + encodeURIComponent(id), { method: \"DELETE\", headers: headers() });\n      document.getElementById(\"curriculumStatus\").textContent = \"বিষয় ডিলিট হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    function escapeSafeHtml(str) {\n      return String(str || \"\")\n        .replace(/&/g, \"&amp;\")\n        .replace(/</g, \"&lt;\")\n        .replace(/>/g, \"&gt;\")\n        .replace(/\"/g, \"&quot;\")\n        .replace(/'/g, \"&#39;\");\n    }\n\n    function syncPushAudience() {\n      const t = document.getElementById(\"pushAudienceType\")?.value || \"all\";\n      const cw = document.getElementById(\"pushCourseWrap\");\n      const dw = document.getElementById(\"pushDeptWrap\");\n      if (cw) cw.classList.toggle(\"hidden\", !(t === \"course\" || t === \"course_department\"));\n      if (dw) dw.classList.toggle(\"hidden\", !(t === \"department\" || t === \"course_department\"));\n    }\n    function renderPushAudienceOptions() {\n      const courseSel = document.getElementById(\"pushAudienceCourse\");\n      const deptSel = document.getElementById(\"pushAudienceDept\");\n      if (courseSel && adminData?.courses) {\n        const prev = courseSel.value;\n        courseSel.innerHTML = (adminData.courses || []).filter((c) => c.is_active !== 0)\n          .map((c) => `<option value=\"${esc(c.id)}\">${esc(c.name)}</option>`).join(\"\");\n        if (prev) courseSel.value = prev;\n      }\n      if (deptSel && adminData?.departments) {\n        const prev = deptSel.value;\n        deptSel.innerHTML = (adminData.departments || [])\n          .map((d) => `<option value=\"${esc(d.id)}\">${esc(d.name_bn || d.name || d.id)}</option>`).join(\"\");\n        if (prev) deptSel.value = prev;\n      }\n      syncPushAudience();\n    }\n    function renderPushAndNoticesHistory() {\n      renderPushAudienceOptions();\n      const pBox = document.getElementById(\"pushHistoryList\");\n      const nBox = document.getElementById(\"adminNoticesList\");\n      if (pBox) {\n        const events = adminData?.pushEvents || [];\n        pBox.innerHTML = events.map((ev) => `\n          <div style=\"display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n            <div style=\"min-width:0;\">\n              <div style=\"font-weight:800;font-size:13.5px;\">${escapeSafeHtml(ev.title_bn)}</div>\n              <div style=\"font-size:12.5px;color:var(--muted);margin-top:2px;\">${escapeSafeHtml(ev.body_bn)}</div>\n              <div style=\"font-size:11px;color:#94a3b8;margin-top:4px;\">ধরন: ${escapeSafeHtml(ev.event_type)} · ${escapeSafeHtml(ev.created_at || \"\")}</div>\n            </div>\n            <button class=\"btn-danger\" style=\"flex-shrink:0;\" data-label=\"পুশ লগ: ${esc(ev.title_bn)}\" onclick=\"askDelete(this.dataset.label, () => deletePushLog('${idq(ev.id)}'))\">🗑️</button>\n          </div>\n        `).join(\"\") || `<div style=\"color:var(--muted);font-size:13px;\">এখনো কোনো পুশ নোটিফিকেশন পাঠানো হয়নি।</div>`;\n      }\n      if (nBox) {\n        const notices = adminData?.notices || [];\n        nBox.innerHTML = notices.map((n) => `\n          <div style=\"display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:#fffdf8;\">\n            <div style=\"min-width:0;\">\n              <div style=\"font-weight:800;font-size:13.5px;\">${escapeSafeHtml(n.title_bn)}</div>\n              <div style=\"font-size:12.5px;color:var(--muted);margin-top:2px;\">${escapeSafeHtml(n.body_bn)}</div>\n            </div>\n            <button class=\"btn-danger\" style=\"flex-shrink:0;\" data-label=\"নোটিশ: ${esc(n.title_bn)}\" onclick=\"askDelete(this.dataset.label, () => deleteNoticeAdmin('${idq(n.id)}'))\">🗑️</button>\n          </div>\n        `).join(\"\") || `<div style=\"color:var(--muted);font-size:13px;\">কোনো নোটিশ প্রকাশিত হয়নি।</div>`;\n      }\n    }\n\n    async function sendCustomPush() {\n      const st = document.getElementById(\"pushStatus\");\n      const titleBn = document.getElementById(\"pushTitleInput\").value.trim();\n      const bodyBn = document.getElementById(\"pushBodyInput\").value.trim();\n      const alsoSaveNotice = document.getElementById(\"pushSaveToNotice\").checked;\n      const audienceType = document.getElementById(\"pushAudienceType\")?.value || \"all\";\n      const audienceCourseId = document.getElementById(\"pushAudienceCourse\")?.value || \"\";\n      const audienceDepartmentId = document.getElementById(\"pushAudienceDept\")?.value || \"\";\n      if (!titleBn && !bodyBn) {\n        st.textContent = \"শিরোনাম বা বার্তা লিখুন।\";\n        return;\n      }\n      st.textContent = \"পুশ নোটিফিকেশন পাঠানো হচ্ছে...\";\n      const res = await fetch(\"/api/admin/push-notifications\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify({ titleBn, bodyBn, alsoSaveNotice, audienceType, audienceCourseId, audienceDepartmentId }),\n      });\n      const d = await res.json().catch(() => ({}));\n      if (res.ok) {\n        st.textContent = d.fcm && d.fcm.configured\n          ? \"পুশ নোটিফিকেশন পাঠানো হয়েছে ✅ \" + (d.fcm.sent || 0) + \"টি ডিভাইসে পৌঁছেছে।\"\n          : \"পুশ নোটিফিকেশন সেভ হয়েছে ✅ অ্যাপ খুললেই শিক্ষার্থীরা পেয়ে যাবে। (App বন্ধ থাকলেও পাঠাতে Firebase/FCM setup বাকি আছে।)\";\n        document.getElementById(\"pushTitleInput\").value = \"\";\n        document.getElementById(\"pushBodyInput\").value = \"\";\n        loadOverview(false);\n      } else {\n        st.textContent = d.error || \"পাঠানো যায়নি।\";\n      }\n    }\n\n    async function deletePushLog(id) {\n      await fetch(\"/api/admin/push-notifications/\" + encodeURIComponent(id), { method: \"DELETE\", headers: headers() });\n      loadOverview(false);\n    }\n\n    async function deleteNoticeAdmin(id) {\n      await fetch(\"/api/admin/notices/\" + encodeURIComponent(id), { method: \"DELETE\", headers: headers() });\n      loadOverview(false);\n    }\n\n    async function publishNotice() {\n      const st = document.getElementById(\"noticeStatus\");\n      const titleBn = document.getElementById(\"noticeTitle\").value.trim();\n      if (!titleBn) { st.textContent = \"আগে নোটিশের শিরোনাম লিখুন।\"; return; }\n      let imageR2Key = null;\n      const imgInput = document.getElementById(\"noticeImage\");\n      if (imgInput.files.length > 0) {\n        st.textContent = \"ছবি আপলোড হচ্ছে...\";\n        const fd = new FormData();\n        fd.append(\"file\", imgInput.files[0]);\n        fd.append(\"folder\", \"notices\");\n        const upRes = await fetch(\"/api/admin/upload-file\", {\n          method: \"POST\", headers: adminAuthHeaders(), body: fd,\n        });\n        const upJson = await upRes.json();\n        if (upRes.ok) imageR2Key = upJson.key;\n      }\n      const res = await fetch(\"/api/admin/notices\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ titleBn, bodyBn: document.getElementById(\"noticeBody\").value, imageR2Key }),\n      });\n      if (res.ok) {\n        st.textContent = \"নোটিশ ও পুশ নোটিফিকেশন প্রকাশিত হয়েছে ✅\";\n        document.getElementById(\"noticeTitle\").value = \"\";\n        document.getElementById(\"noticeBody\").value = \"\";\n        imgInput.value = \"\";\n        loadOverview(false);\n      } else {\n        st.textContent = \"ত্রুটি হয়েছে।\";\n      }\n    }\n\n    async function uploadBrandLogo() {\n      const fileInput = document.getElementById(\"brandLogoFile\");\n      const st = document.getElementById(\"logoStatus\");\n      if (!fileInput.files.length) { st.textContent = \"আগে লোগো ছবি বেছে নিন।\"; return; }\n      const fd = new FormData();\n      fd.append(\"file\", fileInput.files[0]);\n      fd.append(\"folder\", \"brand\");\n      const upRes = await fetch(\"/api/admin/upload-file\", {\n        method: \"POST\", headers: adminAuthHeaders(), body: fd,\n      });\n      const upJson = await upRes.json();\n      if (!upRes.ok || !upJson.key) { st.textContent = \"লোগো আপলোড ব্যর্থ হয়েছে।\"; return; }\n      await saveAdSettings(upJson.key);\n      st.textContent = \"লোগো সেভ হয়েছে ✅ সবার অ্যাপে আপডেট হবে।\";\n      loadOverview(false);\n    }\n\n    async function deleteBrandLogo() {\n      if (!confirm(\"লোগো মুছে ফেলবেন? সবার কাছে আবার 'NU' দেখাবে।\")) return;\n      const st = document.getElementById(\"logoStatus\");\n      const ok = await saveAdSettings(\"\", true);\n      if (ok) {\n        const p = document.getElementById(\"brandLogoPreview\");\n        p.src = \"\"; p.style.display = \"none\";\n        const h = document.getElementById(\"headerLogoImg\");\n        h.src = \"\"; h.style.display = \"none\";\n        document.getElementById(\"headerLogoText\").style.display = \"\";\n        st.textContent = \"লোগো মুছে ফেলা হয়েছে ✅ এখন 'NU' দেখাবে।\";\n        loadOverview(false);\n      }\n    }\n\n    async function saveAdSettings(appLogoR2Key = \"\", clearAppLogo = false) {\n      const admobAppId = document.getElementById(\"admobAppId\").value.trim();\n      const rewardedUnitId = document.getElementById(\"rewardedUnitId\").value.trim();\n      const bannerUnitId = document.getElementById(\"bannerUnitId\").value.trim();\n      const smartlink = document.getElementById(\"adsterraSmartlink\").value.trim();\n      const fail = (msg) => {\n        document.getElementById(\"adStatus\").textContent = \"⚠️ \" + msg;\n        const ds = document.getElementById(\"displaySettingsStatus\");\n        if (ds) ds.textContent = \"⚠️ \" + msg;\n        return false;\n      };\n      if (admobAppId && !/^ca-app-pub-\\d{16}~\\d{10}$/.test(admobAppId)) {\n        return fail(\"AdMob App ID সঠিক নয় — ফরম্যাট: ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY\");\n      }\n      if (rewardedUnitId && !/^ca-app-pub-\\d{16}\\/\\d{10}$/.test(rewardedUnitId)) {\n        return fail(\"Rewarded Ad Unit ID সঠিক নয় — ফরম্যাট: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY\");\n      }\n      if (bannerUnitId && !/^ca-app-pub-\\d{16}\\/\\d{10}$/.test(bannerUnitId)) {\n        return fail(\"Banner Ad Unit ID সঠিক নয় — ফরম্যাট: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY\");\n      }\n      if (smartlink && !/^https:\\/\\//i.test(smartlink)) {\n        return fail(\"ওয়েব বিজ্ঞাপনের Smartlink https:// দিয়ে শুরু হতে হবে, অথবা খালি রাখুন।\");\n      }\n      const res = await fetch(\"/api/admin/ad-settings\", {\n        method: \"PUT\", headers: headers(),\n        body: JSON.stringify({\n          adsEnabled: document.getElementById(\"adsEnabled\").checked,\n          admobAppId,\n          rewardedUnitId,\n          bannerUnitId,\n          adDurationSeconds: Number(document.getElementById(\"adDuration\").value),\n          unlockDurationMinutes: Number(document.getElementById(\"unlockMinutes\").value),\n          webAdsEnabled: document.getElementById(\"webAdsEnabled\").checked,\n          adsterraSmartlink: smartlink,\n          googleWebClientId: document.getElementById(\"googleWebClientId\").value.trim(),\n          hidePartAAnswers: document.getElementById(\"hidePartAAnswers\").checked,\n          appLogoR2Key: clearAppLogo ? null : appLogoR2Key,\n          clearAppLogo,\n        }),\n      });\n      const data = await res.json().catch(() => ({}));\n      if (!res.ok) return fail(data.error || \"সেটিংস সেভ করা যায়নি।\");\n      const msg = \"সেটিংস সংরক্ষিত হয়েছে ✅\";\n      document.getElementById(\"adStatus\").textContent = msg;\n      const ds = document.getElementById(\"displaySettingsStatus\");\n      if (ds) ds.textContent = msg;\n      return true;\n    }\n\n  </script>\n</body>\n</html>\n";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Key, Authorization",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

function json(data, status = 200, cacheSeconds = 0) {
  const cacheHeader =
    cacheSeconds > 0
      ? `public, max-age=${cacheSeconds}, s-maxage=${cacheSeconds}`
      : "no-store";
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheHeader,
      ...CORS,
    },
  });
}

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ---------- SECURITY HELPERS (Phase 1) ----------
// Admin auth fails closed: without ADMIN_SECRET in the environment nobody is
// authorized. There is intentionally no hardcoded fallback secret.
function timingSafeEqual(a, b) {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  const len = Math.max(ea.length, eb.length);
  for (let i = 0; i < len; i++) {
    diff |= (ea[i % Math.max(ea.length, 1)] || 0) ^ (eb[i % Math.max(eb.length, 1)] || 0);
  }
  return diff === 0 && ea.length === eb.length;
}

function isAdminAuthorized(request, env) {
  const secret = String(env.ADMIN_SECRET || "").trim();
  if (!secret) return false;
  const headerKey = request.headers.get("X-Admin-Key") || "";
  return headerKey.length > 0 && timingSafeEqual(headerKey, secret);
}

// Best-effort in-memory rate limiting (per Worker isolate). This slows down
// brute force on the free tier; it is not a substitute for Cloudflare WAF rules.
const rateBuckets = new Map();
function clientIp(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "unknown"
  );
}
function rateLimitExceeded(key, limit, windowMs) {
  const now = Date.now();
  const hits = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  rateBuckets.set(key, hits);
  return hits.length >= limit;
}
function recordRateHit(key, windowMs) {
  const now = Date.now();
  const hits = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  hits.push(now);
  rateBuckets.set(key, hits);
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      if (!v.length || now - v[v.length - 1] >= windowMs) rateBuckets.delete(k);
    }
  }
}

// Strict boolean parsing: "0"/"false"/"no"/"off" are OFF (never truthy).
function parseBoolValue(value, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (["1", "true", "yes", "on"].includes(v)) return true;
    if (["0", "false", "no", "off", ""].includes(v)) return false;
  }
  return fallback;
}

// Body-size guard for public endpoints (admin content can be large, so
// admin routes use a generous cap). Returns a 413 response or null.
function bodyTooLarge(request, maxBytes) {
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > maxBytes) {
    return json({ error: "অনুরোধটি অনেক বড়" }, 413);
  }
  return null;
}

// Returns a 429 response when the per-IP limit is hit, else records + null.
// Invalid JSON body must be a clean 400-style empty object, never a 500.
async function readJson(request) {
  try {
    const data = await request.json();
    return data && typeof data === "object" ? data : {};
  } catch { return {}; }
}

// Malformed % escapes in a path id must not throw a 500.
function decodeId(value) {
  try { return decodeURIComponent(String(value || "")); }
  catch { return String(value || ""); }
}

// Bangladesh calendar date (UTC+6, no DST) as YYYY-MM-DD.
function bdTodayStr(now = new Date()) {
  return new Date(now.getTime() + 6 * 60 * 60_000).toISOString().slice(0, 10);
}
// Real calendar-date check: 2026-02-31 / 2026-99-99 are rejected.
function isValidDateStr(value) {
  const s = String(value || "").trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  if (y < 2000 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function rateLimited(request, bucket, limit, windowMs) {
  const key = bucket + ":" + clientIp(request);
  if (rateLimitExceeded(key, limit, windowMs)) {
    return json({ error: "অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
  }
  recordRateHit(key, windowMs);
  return null;
}

function sessionSecret(env) {
  // Prefer a dedicated SESSION_SECRET; fall back to ADMIN_SECRET so existing
  // deployments keep working. Never a hardcoded value: if neither env var is
  // set, session issuing/verification fails closed.
  return String(env.SESSION_SECRET || env.ADMIN_SECRET || "").trim();
}

function b64UrlEncode(bytes) {
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64UrlDecode(text) {
  const b64 = text.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (text.length % 4)) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function b64Encode(bytes) {
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function b64Decode(text) {
  const bin = atob(text);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacSign(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return b64UrlEncode(new Uint8Array(sig));
}

const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60;
async function issueSessionToken(env, user) {
  const secret = sessionSecret(env);
  if (!secret) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: String(user.id),
    email: String(user.email || ""),
    tv: Number(user.token_version || 0),
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    typ: "user",
  };
  const body = "v1." + b64UrlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  return body + "." + (await hmacSign(secret, body));
}

async function verifySessionToken(env, token) {
  const secret = sessionSecret(env);
  if (!secret || !token) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;
  const expected = await hmacSign(secret, parts[0] + "." + parts[1]);
  if (!timingSafeEqual(expected, parts[2])) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(b64UrlDecode(parts[1]))) ;
    if (payload.typ !== "user" || !payload.sub) return null;
    if (Number(payload.exp || 0) < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

let authColumnsEnsured = false;
async function ensureAuthColumns(db) {
  if (authColumnsEnsured) return;
  const alters = [
    "ALTER TABLE users ADD COLUMN google_sub TEXT",
    "ALTER TABLE users ADD COLUMN token_version INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE password_resets ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0",
  ];
  for (const sql of alters) {
    try { await db.prepare(sql).run(); } catch { /* column already exists */ }
  }
  try {
    await db.prepare("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_sub ON users(google_sub)").run();
    await db.prepare("CREATE INDEX IF NOT EXISTS idx_password_resets_email ON password_resets(email, created_at)").run();
  } catch { /* index may already exist */ }
  authColumnsEnsured = true;
}

// Resolve the authenticated user from the Bearer token only. The request body
// userId is never trusted.
async function requireUser(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const payload = await verifySessionToken(env, token);
  if (!payload) return null;
  await ensureAuthColumns(env.DB);
  const user = (await env.DB.prepare(
    "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed, role, token_version, rating_clicked_at FROM users WHERE id = ?"
  ).bind(String(payload.sub)).first());
  if (!user) return null;
  if (Number(user.token_version || 0) !== Number(payload.tv || 0)) return null;
  return user;
}

// ---------- SERVER-SIDE CONTENT ACCESS (ad-unlock enforcement) ----------
// Free app, ads-only income: "premium" materials open after a rewarded ad.
// Enforcement is OFF unless env ENFORCE_CONTENT_ACCESS === "1", so the
// current live app/web keep working until the new app is rolled out.
// Rewarded-ad completion is client-reported (AdMob has no server callback
// in this setup), so this stops casual API scraping, not a determined user.
async function ensureContentUnlocksTable(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS content_unlocks (
       user_id TEXT NOT NULL, material_id TEXT NOT NULL,
       unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
       expires_at TEXT NOT NULL,
       PRIMARY KEY (user_id, material_id)
     )`
  ).run();
}

async function hasValidContentUnlock(env, userId, materialId) {
  try {
    await ensureContentUnlocksTable(env.DB);
    const row = await env.DB.prepare(
      "SELECT expires_at FROM content_unlocks WHERE user_id = ? AND material_id = ? AND expires_at > datetime('now')"
    ).bind(String(userId), String(materialId)).first();
    return !!row;
  } catch { return false; }
}

async function signedFileUrl(env, key, ttlSeconds) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const sig = await hmacSign(sessionSecret(env), "file:" + key + ":" + exp);
  const encodedKey = key.split("/").map(encodeURIComponent).join("/");
  return `/api/files/${encodedKey}?exp=${exp}&sig=${sig}`;
}

async function ensureUserSubjectsTable(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS user_subjects (
       user_id TEXT NOT NULL, subject_id TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT (datetime('now')),
       PRIMARY KEY (user_id, subject_id)
     )`
  ).run();
}

async function getUserSubjectIds(db, userId) {
  try {
    await ensureUserSubjectsTable(db);
    const rows = await db.prepare(
      "SELECT subject_id FROM user_subjects WHERE user_id = ? ORDER BY created_at, subject_id"
    ).bind(String(userId)).all();
    return (rows.results || []).map((r) => String(r.subject_id));
  } catch { return []; }
}

async function publicUser(env, user) {
  const out = { ...user };
  delete out.token_version;
  delete out.password_hash;
  delete out.google_sub;
  // CamelCase mirrors so web/Android never guess field names; an incomplete
  // Google profile keeps EMPTY course/department (no silent defaults).
  out.fullName = user.full_name || "";
  out.courseId = user.course_id || "";
  out.departmentId = user.department_id || "";
  out.yearNumber = Number(user.year_number || 0) || 0;
  out.profileCompleted = Number(user.profile_completed) === 1 && !!user.course_id && !!user.department_id;
  out.subjectIds = user.id ? await getUserSubjectIds(env.DB, user.id) : [];
  // Rating state for the app (boolean only, no timestamp exposed).
  out.ratingClicked = !!user.rating_clicked_at;
  delete out.rating_clicked_at;
  const avatarKey = String(user.avatar_r2_key || "");
  if (avatarKey && !avatarKey.startsWith("data:") && sessionSecret(env)) {
    out.avatarUrl = await signedFileUrl(env, avatarKey, SESSION_TTL_SECONDS);
  } else if (avatarKey.startsWith("data:")) {
    out.avatarUrl = avatarKey;
  }
  return out;
}

// PBKDF2-HMAC-SHA256 password hashing with per-user salt.
// Stored format: pbkdf2$<iterations>$<salt b64>$<hash b64>
const PBKDF2_ITERATIONS = 100000;
async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS }, key, 256
  );
  return `pbkdf2$${PBKDF2_ITERATIONS}$${b64Encode(salt)}$${b64Encode(new Uint8Array(bits))}`;
}

async function verifyPassword(password, stored) {
  const value = String(stored || "");
  if (!value) return { ok: false, needsUpgrade: false };
  if (value.startsWith("pbkdf2$")) {
    const parts = value.split("$");
    if (parts.length !== 4) return { ok: false, needsUpgrade: false };
    const iterations = Math.min(Math.max(Number(parts[1]) || 0, 1), 1000000);
    try {
      const salt = b64Decode(parts[2]);
      const key = await crypto.subtle.importKey(
        "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]
      );
      const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256
      );
      const ok = timingSafeEqual(b64Encode(new Uint8Array(bits)), parts[3]);
      return { ok, needsUpgrade: ok && iterations < PBKDF2_ITERATIONS };
    } catch {
      return { ok: false, needsUpgrade: false };
    }
  }
  // Legacy unsalted SHA-256 hash: verify once, then upgrade on login.
  const legacy = await sha256Hex(password);
  const ok = timingSafeEqual(legacy, value);
  return { ok, needsUpgrade: ok };
}

async function otpHash(env, email, otp) {
  return hmacSign(sessionSecret(env), "otp:" + email + ":" + otp);
}

const UPLOAD_RULES = {
  brand: { maxBytes: 5 * 1024 * 1024, types: {} },
  notices: { maxBytes: 5 * 1024 * 1024, types: {} },
  covers: { maxBytes: 5 * 1024 * 1024, types: {} },
};
const IMAGE_TYPES = {
  "image/png": { ext: "png", magic: (b) => b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  "image/jpeg": { ext: "jpg", magic: (b) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/webp": { ext: "webp", magic: (b) => b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 },
};
UPLOAD_RULES.brand.types = IMAGE_TYPES;
UPLOAD_RULES.notices.types = IMAGE_TYPES;
UPLOAD_RULES.covers.types = IMAGE_TYPES;

function isPublicFileKey(key) {
  return key.startsWith("brand/") || key.startsWith("notices/") || key.startsWith("covers/");
}

const CATEGORY_PUSH_LABELS = {
  book: "বই",
  suggestion: "সাজেশন",
  past_question: "বিগত সালের প্রশ্নব্যাংক",
  super_suggestion: "সুপার সাজেশন",
  incourse: "ইনকোর্স প্রস্তুতি",
  model_test: "স্পেশাল মডেল টেস্ট",
};

const SECTION_PUSH_LABELS = {
  A: "ক বিভাগ",
  B: "খ বিভাগ",
  C: "গ বিভাগ",
};

// ---------- TARGETED PUSH (audience) + FCM ----------
// Audience rule (Md.'s instruction): a content update goes only to students
// of that course/department (and year when set). Guests receive everything
// because a guest cannot be tracked to one course. Admin custom push can
// target all / one course / one department / course+department.
// True push uses FCM HTTP v1 and works while the app is closed; it switches
// on when the worker secret FCM_SERVICE_ACCOUNT_JSON is set (Firebase
// service-account JSON). Until then events are stored and the app polling
// fallback delivers them with the same audience filter. No secret in code.
let pushSchemaEnsured = false;
async function ensurePushTable(db) {
  if (pushSchemaEnsured) return;
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS push_events (
       id TEXT PRIMARY KEY,
       title_bn TEXT NOT NULL,
       body_bn TEXT NOT NULL,
       event_type TEXT NOT NULL DEFAULT 'update',
       target_type TEXT NOT NULL DEFAULT 'notice',
       target_id TEXT,
       audience_type TEXT NOT NULL DEFAULT 'all',
       audience_course_id TEXT,
       audience_department_id TEXT,
       audience_year_number INTEGER,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
     )`
  ).run();
  const alters = [
    "ALTER TABLE push_events ADD COLUMN audience_type TEXT NOT NULL DEFAULT 'all'",
    "ALTER TABLE push_events ADD COLUMN audience_course_id TEXT",
    "ALTER TABLE push_events ADD COLUMN audience_department_id TEXT",
    "ALTER TABLE push_events ADD COLUMN audience_year_number INTEGER",
    "ALTER TABLE push_events ADD COLUMN audience_subject_id TEXT",
    "ALTER TABLE device_tokens ADD COLUMN subject_ids_json TEXT NOT NULL DEFAULT '[]'",
  ];
  for (const sql of alters) {
    try { await db.prepare(sql).run(); } catch { /* column already exists */ }
  }
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS device_tokens (
       token TEXT PRIMARY KEY,
       user_id TEXT,
       course_id TEXT,
       department_id TEXT,
       year_number INTEGER,
       is_guest INTEGER NOT NULL DEFAULT 1,
       platform TEXT NOT NULL DEFAULT 'android',
       subject_ids_json TEXT NOT NULL DEFAULT '[]',
       updated_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`
  ).run();
  try {
    await db.prepare(
      "ALTER TABLE device_tokens ADD COLUMN subject_ids_json TEXT NOT NULL DEFAULT '[]'"
    ).run();
  } catch { /* column already exists */ }
  try {
    await db.prepare(
      "CREATE INDEX IF NOT EXISTS idx_device_tokens_audience ON device_tokens(course_id, department_id, is_guest)"
    ).run();
  } catch { /* index may already exist */ }
  // Audit-fix indexes (migration 0008 parity; additive only).
  for (const sql of [
    "CREATE INDEX IF NOT EXISTS idx_materials_subject_status ON materials(subject_id, status)",
    "CREATE INDEX IF NOT EXISTS idx_material_chapters_material ON material_chapters(material_id, chapter_number)",
    "CREATE INDEX IF NOT EXISTS idx_material_qa_pages_chapter ON material_qa_pages(chapter_id)",
    "CREATE INDEX IF NOT EXISTS idx_quiz_questions_subject ON quiz_questions(subject_id)",
    "CREATE INDEX IF NOT EXISTS idx_notices_published ON notices(is_published, published_at)",
    "CREATE INDEX IF NOT EXISTS idx_push_events_target ON push_events(target_type, target_id, created_at)",
    "CREATE INDEX IF NOT EXISTS idx_device_tokens_updated ON device_tokens(updated_at)",
    "CREATE INDEX IF NOT EXISTS idx_device_tokens_user ON device_tokens(user_id)",
    "CREATE INDEX IF NOT EXISTS idx_user_exam_results_user ON user_exam_results(user_id)",
    "CREATE INDEX IF NOT EXISTS idx_error_reports_material ON error_reports(material_id)",
    "CREATE INDEX IF NOT EXISTS idx_error_reports_user ON error_reports(user_id)",
    "CREATE INDEX IF NOT EXISTS idx_content_unlocks_expires ON content_unlocks(expires_at)",
  ]) {
    try { await db.prepare(sql).run(); } catch { /* table/index may not exist yet */ }
  }
  pushSchemaEnsured = true;
}

const DEGREE_FAMILY = ["degree", "ba", "bss", "bbs", "bsc"];

// Audience course/department may be a LIST (common subject: BA + BSS).
// Stored comma-joined in the existing columns ("ba,bss") so old rows and
// old clients keep working; matching below understands the list form.
function audienceIdList(value) {
  const raw = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(raw.map((v) => String(v || "").trim()).filter(Boolean))];
}

function normalizeAudience(opts) {
  const courseIds = audienceIdList(opts.audienceCourseIds ?? opts.audienceCourseId);
  const deptIds = audienceIdList(opts.audienceDepartmentIds ?? opts.audienceDepartmentId);
  let type = ["all", "course", "department", "course_department"].includes(opts.audienceType)
    ? opts.audienceType : "all";
  if (type === "all" && (courseIds.length || deptIds.length)) {
    type = courseIds.length && deptIds.length ? "course_department"
      : courseIds.length ? "course" : "department";
  }
  return {
    audienceType: type,
    audienceCourseId: type === "course" || type === "course_department"
      ? (courseIds.join(",") || null) : null,
    audienceDepartmentId: type === "department" || type === "course_department"
      ? (deptIds.join(",") || null) : null,
    audienceCourseIds: courseIds,
    audienceDepartmentIds: deptIds,
    // Year applies to course and department audiences too:
    // course+year means ONLY that year of that course.
    audienceYearNumber: type !== "all" && Number(opts.audienceYearNumber) > 0
      ? Number(opts.audienceYearNumber) : null,
    // Content push for one subject: students who saved their own subject
    // list (Degree) only get pushes for subjects they picked.
    audienceSubjectId: String(opts.audienceSubjectId || "").trim() || null,
  };
}

// SQL condition: stored audience list (comma-joined or single) matches the
// student's course. "degree" audience reaches the whole Degree family and
// a generic-Degree student matches any branch audience.
function audienceCourseMatchSql(column, courseId) {
  const binds = [];
  const parts = [`${column} IS NULL`, `instr(',' || ${column} || ',', ',' || ? || ',') > 0`];
  binds.push(courseId);
  if (DEGREE_FAMILY.includes(courseId)) {
    parts.push(`instr(',' || ${column} || ',', ',degree,') > 0`);
  }
  if (courseId === "degree") {
    for (const branch of ["ba", "bss", "bbs", "bsc"]) {
      parts.push(`instr(',' || ${column} || ',', ',${branch},') > 0`);
    }
  }
  return { sql: "(" + parts.join(" OR ") + ")", binds };
}

function audienceDeptMatchSql(column, departmentId) {
  return {
    sql: `(${column} IS NULL OR instr(',' || ${column} || ',', ',' || ? || ',') > 0)`,
    binds: [departmentId],
  };
}

// SQL fragment + binds selecting device_tokens for an audience.
// Guests (is_guest=1) always match: guest mode receives every update.
// A signed-in token with a saved subject list only matches content pushes
// for those subjects; no list saved yet = no subject filtering (legacy).
function audienceTokenQuery(aud) {
  const courseIds = audienceIdList(aud.audienceCourseIds ?? aud.audienceCourseId);
  const deptIds = audienceIdList(aud.audienceDepartmentIds ?? aud.audienceDepartmentId);
  const subjectId = String(aud.audienceSubjectId || "").trim();
  const match = [];
  const binds = [];
  if (aud.audienceType !== "all" && courseIds.length) {
    const wanted = new Set(courseIds);
    if (wanted.has("degree")) DEGREE_FAMILY.forEach((c) => wanted.add(c));
    if ([...wanted].some((c) => DEGREE_FAMILY.includes(c))) wanted.add("degree");
    const list = [...wanted];
    match.push(`course_id IN (${list.map(() => "?").join(",")})`);
    binds.push(...list);
  }
  if (aud.audienceType !== "all" && deptIds.length) {
    match.push(`department_id IN (${deptIds.map(() => "?").join(",")})`);
    binds.push(...deptIds);
  }
  if (aud.audienceType !== "all" && aud.audienceYearNumber) {
    match.push("year_number = ?");
    binds.push(aud.audienceYearNumber);
  }
  if (subjectId) {
    match.push("(subject_ids_json IS NULL OR subject_ids_json = '[]' OR instr(subject_ids_json, ?) > 0)");
    binds.push('"' + subjectId + '"');
  }
  if (!match.length) return { where: "1 = 1", binds: [] };
  return { where: "(is_guest = 1 OR (" + match.join(" AND ") + "))", binds };
}

function fcmServiceAccount(env) {
  try {
    if (env.FCM_SERVICE_ACCOUNT_JSON) {
      const sa = JSON.parse(String(env.FCM_SERVICE_ACCOUNT_JSON));
      if (sa.project_id && sa.client_email && sa.private_key) return sa;
    }
  } catch { /* fall through to split vars */ }
  if (env.FCM_PROJECT_ID && env.FCM_CLIENT_EMAIL && env.FCM_PRIVATE_KEY) {
    return {
      project_id: String(env.FCM_PROJECT_ID),
      client_email: String(env.FCM_CLIENT_EMAIL),
      private_key: String(env.FCM_PRIVATE_KEY).replace(/\\n/g, "\n"),
    };
  }
  return null;
}

let fcmTokenCache = { token: "", exp: 0 };
async function fcmAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  if (fcmTokenCache.token && fcmTokenCache.exp > now + 60) return fcmTokenCache.token;
  const header = b64UrlEncode(new TextEncoder().encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claims = b64UrlEncode(new TextEncoder().encode(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })));
  const unsigned = header + "." + claims;
  const pem = String(sa.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const key = await crypto.subtle.importKey(
    "pkcs8", b64Decode(pem),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned)
  );
  const jwt = unsigned + "." + b64UrlEncode(new Uint8Array(sig));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") +
      "&assertion=" + encodeURIComponent(jwt),
  });
  if (!res.ok) throw new Error("FCM auth failed: " + res.status);
  const data = await res.json();
  fcmTokenCache = { token: String(data.access_token || ""), exp: now + Number(data.expires_in || 3600) };
  return fcmTokenCache.token;
}

// Send one push event via FCM to the given device tokens.
// Data-only payload (no notification block): the app itself shows the
// notification, so its on/off toggle and FCM+polling duplicate guard hold.
async function sendFcmMessages(env, event, tokens) {
  const result = { configured: false, matched: tokens.length, sent: 0, failed: 0 };
  try {
    const sa = fcmServiceAccount(env);
    if (!sa) return result;
    result.configured = true;
    if (!tokens.length) return result;
    const accessToken = await fcmAccessToken(sa);
    const endpoint = `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(sa.project_id)}/messages:send`;
    const sendOne = async (token) => {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + accessToken,
          },
          body: JSON.stringify({
            message: {
              token,
              data: {
                title: String(event.titleBn || ""),
                body: String(event.bodyBn || ""),
                event_id: String(event.id || ""),
                event_type: String(event.eventType || "update"),
                target_type: String(event.targetType || "notice"),
                target_id: String(event.targetId || ""),
                audience_type: String(event.audienceType || "all"),
                audience_course_id: String(event.audienceCourseId || ""),
                audience_department_id: String(event.audienceDepartmentId || ""),
                audience_year_number: String(event.audienceYearNumber || ""),
                audience_subject_id: String(event.audienceSubjectId || ""),
              },
              android: { priority: "HIGH" },
            },
          }),
        });
        if (res.ok) { result.sent++; return; }
        result.failed++;
        // Drop only truly dead tokens; INVALID_ARGUMENT can also mean a
        // payload problem and must not delete a healthy device.
        if (res.status === 404 || res.status === 400) {
          const text = await res.text().catch(() => "");
          if (/UNREGISTERED|not-registered/i.test(text)) {
            await env.DB.prepare("DELETE FROM device_tokens WHERE token = ?").bind(token).run();
          }
        }
      } catch { result.failed++; }
    };
    for (let i = 0; i < tokens.length; i += 20) {
      await Promise.all(tokens.slice(i, i + 20).map(sendOne));
    }
  } catch { /* push is best-effort; polling fallback still delivers */ }
  return result;
}

// Send one push event via FCM to every matching device token.
// Returns { configured, matched, sent, failed } and never throws: a push
// failure must not break the admin/content request that triggered it.
async function sendFcmToAudience(env, event) {
  const result = { configured: false, matched: 0, sent: 0, failed: 0 };
  try {
    if (!fcmServiceAccount(env)) return result;
    result.configured = true;
    await ensurePushTable(env.DB);
    const q = audienceTokenQuery(event);
    // Page through tokens (was capped at the newest 500 devices).
    const tokens = [];
    for (let offset = 0; offset < 5000; offset += 500) {
      const rows = await env.DB.prepare(
        `SELECT token FROM device_tokens WHERE ${q.where}
         ORDER BY updated_at DESC LIMIT 500 OFFSET ?`
      ).bind(...q.binds, offset).all();
      const page = (rows.results || []).map((r) => String(r.token)).filter(Boolean);
      tokens.push(...page);
      if (page.length < 500) break;
    }
    return await sendFcmMessages(env, event, tokens);
  } catch { /* push is best-effort; polling fallback still delivers */ }
  return result;
}

async function emitPushNotification(db, opts) {
  const titleBn = String(opts.titleBn || "").trim();
  const bodyBn = String(opts.bodyBn || "").trim();
  if (!titleBn && !bodyBn) return null;
  const aud = normalizeAudience(opts);

  await ensurePushTable(db);
  const throttle = Number(opts.throttleSeconds || 0);
  if (throttle > 0 && opts.targetId) {
    const recent = await db
      .prepare(
        `SELECT id FROM push_events
         WHERE target_type = ? AND target_id = ?
           AND datetime(created_at) >= datetime('now', '-' || ? || ' seconds')
         ORDER BY rowid DESC LIMIT 1`
      )
      .bind(opts.targetType, opts.targetId, throttle)
      .first();
    if (recent?.id) {
      await db
        .prepare(
          `UPDATE push_events SET title_bn = ?, body_bn = ?, audience_type = ?,
             audience_course_id = ?, audience_department_id = ?, audience_year_number = ?,
             audience_subject_id = ?
           WHERE id = ?`
        )
        .bind(titleBn, bodyBn, aud.audienceType, aud.audienceCourseId,
          aud.audienceDepartmentId, aud.audienceYearNumber, aud.audienceSubjectId,
          String(recent.id))
        .run();
      return String(recent.id);
    }
  }

  const pushId = crypto.randomUUID();
  await db
      .prepare(
      `INSERT INTO push_events (id, title_bn, body_bn, event_type, target_type, target_id,
         audience_type, audience_course_id, audience_department_id, audience_year_number,
         audience_subject_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      pushId,
      titleBn || "NU Study Hub আপডেট",
      bodyBn || titleBn,
      opts.eventType || "update",
      opts.targetType || "notice",
      opts.targetId || null,
      aud.audienceType,
      aud.audienceCourseId,
      aud.audienceDepartmentId,
      aud.audienceYearNumber,
      aud.audienceSubjectId
    )
    .run();
  if (opts.env) {
    const fcm = await sendFcmToAudience(opts.env, {
      id: pushId,
      titleBn: titleBn || "NU Study Hub আপডেট",
      bodyBn: bodyBn || titleBn,
      eventType: opts.eventType || "update",
      targetType: opts.targetType || "notice",
      targetId: opts.targetId || "",
      ...aud,
    });
    if (opts.result && typeof opts.result === "object") opts.result.fcm = fcm;
  }
  return pushId;
}

// ---------- PHASE 2: taxonomy, common subjects, status/access/cover ----------
const DEPARTMENT_TAXONOMY = {
  honours: { years: [1, 2, 3, 4], departments: ["bangla", "english", "political_science", "economics", "sociology", "accounting", "management", "marketing", "math", "physics", "chemistry"] },
  honours_pro: { years: [1, 2, 3, 4], departments: ["cse", "accounting", "management", "marketing"] },
  degree: { years: [1, 2, 3], departments: ["bangla", "english", "history", "islamic_history", "philosophy", "islamic_studies", "political_science", "sociology", "social_work", "geography", "psychology", "economics", "accounting", "management", "marketing", "finance", "math", "physics", "chemistry", "botany", "zoology"] },
  ba: { years: [1, 2, 3], departments: ["bangla", "english", "history", "islamic_history", "philosophy", "islamic_studies", "political_science", "sociology", "social_work", "geography", "psychology"] },
  bss: { years: [1, 2, 3], departments: ["history", "islamic_history", "philosophy", "islamic_studies", "political_science", "sociology", "social_work", "geography", "psychology", "economics"] },
  bbs: { years: [1, 2, 3], departments: ["accounting", "management", "marketing", "finance", "economics"] },
  bsc: { years: [1, 2, 3], departments: ["math", "physics", "chemistry", "botany", "zoology", "economics"] },
  masters: { years: [1], departments: ["bangla", "english", "political_science", "economics", "sociology", "accounting", "management", "marketing", "math", "physics", "chemistry", "cse"] },
  prelim_masters: { years: [1], departments: ["bangla", "english", "political_science", "economics", "sociology", "accounting", "management", "marketing", "math", "physics", "chemistry", "cse"] },
  bed: { years: [1], departments: ["bangla", "english", "math"] },
  llb: { years: [1, 2], departments: ["political_science", "english"] },
};

function taxonomyMappingTuples() {
  const tuples = [];
  for (const [courseId, cfg] of Object.entries(DEPARTMENT_TAXONOMY)) {
    for (const deptId of cfg.departments) {
      for (const year of cfg.years) tuples.push([deptId, courseId, year]);
    }
  }
  return tuples;
}

function normalizeTitle(value) {
  return String(value || "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function materialStatusOf(row) {
  const s = String(row?.status || "").trim().toLowerCase();
  if (s === "draft" || s === "published" || s === "archived") return s;
  return Number(row?.is_published) ? "published" : "draft";
}

function coverUrlOf(row) {
  const key = String(row?.cover_r2_key || "").trim();
  if (key) return "/api/files/" + key.split("/").map(encodeURIComponent).join("/");
  const url = String(row?.cover_url || "").trim();
  return /^https:\/\//i.test(url) ? url : "";
}

let phase2Ensured = false;
async function ensurePhase2Schema(db) {
  if (phase2Ensured) return;
  try {
    const tables = await db.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('courses','departments','subjects','materials','department_mappings')"
    ).all();
    if ((tables.results || []).length < 5) return; // init-db has not run yet
  } catch { return; }

  const statements = [
    `CREATE TABLE IF NOT EXISTS subject_offerings (
       subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
       course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
       department_id TEXT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
       year_number INTEGER NOT NULL,
       PRIMARY KEY (subject_id, course_id, department_id, year_number)
     )`,
    "CREATE INDEX IF NOT EXISTS idx_subject_offerings_filter ON subject_offerings(course_id, department_id, year_number)",
    "CREATE INDEX IF NOT EXISTS idx_subject_offerings_subject ON subject_offerings(subject_id)",
    "ALTER TABLE materials ADD COLUMN status TEXT NOT NULL DEFAULT 'published'",
    "ALTER TABLE materials ADD COLUMN access_type TEXT NOT NULL DEFAULT 'ad_unlock'",
    "ALTER TABLE materials ADD COLUMN cover_r2_key TEXT",
    "ALTER TABLE materials ADD COLUMN cover_url TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE materials ADD COLUMN updated_at TEXT",
    "ALTER TABLE subjects ADD COLUMN normalized_title TEXT NOT NULL DEFAULT ''",
    // Legacy rows: status follows the old is_published flag. Access is
    // ad-unlock for ALL content (Md.'s rule); legacy free/premium values
    // are normalized to ad_unlock on read/save, never silently free.
    "UPDATE materials SET status = CASE WHEN is_published = 1 THEN 'published' ELSE 'draft' END WHERE status IS NULL OR TRIM(status) = '' OR (status = 'published' AND is_published = 0)",
    "UPDATE materials SET access_type = 'ad_unlock' WHERE access_type IS NULL OR TRIM(access_type) = ''",
    "CREATE INDEX IF NOT EXISTS idx_materials_status_category ON materials(status, category)",
    // Backfill one offering per existing subject from its legacy single fields.
    `INSERT OR IGNORE INTO subject_offerings (subject_id, course_id, department_id, year_number)
     SELECT id, course_id, department_id, year_number FROM subjects`,
    // Degree-family subjects are also offered under the umbrella Degree
    // course (branch students still only see their own branch offering).
    `INSERT OR IGNORE INTO subject_offerings (subject_id, course_id, department_id, year_number)
     SELECT s.id, 'degree', s.department_id, s.year_number FROM subjects s
     WHERE s.course_id IN ('ba','bss','bbs','bsc')
       AND EXISTS (SELECT 1 FROM courses c WHERE c.id = 'degree')`,
  ];
  for (const sql of statements) {
    try { await db.prepare(sql).run(); } catch { /* column/table already exists */ }
  }
  // Unique subject code (only when a code is present). Existing duplicate
  // codes would make this fail; that is reported in the Phase 2 notes and
  // the API-level duplicate check still applies.
  try {
    await db.prepare(
      "CREATE UNIQUE INDEX IF NOT EXISTS idx_subjects_code_unique ON subjects(code) WHERE code IS NOT NULL AND TRIM(code) <> ''"
    ).run();
  } catch { /* duplicate legacy codes; API check still guards new writes */ }
  // Real Degree departments (Md. bug 2027-01-01): general_* are branch
  // containers; these are the departments students actually pick.
  try {
    await db.prepare(
      `INSERT OR IGNORE INTO departments (id, name_bn, name_en, is_active) VALUES
       ('history','ইতিহাস','History',1),('islamic_history','ইসলামের ইতিহাস','Islamic History',1),
       ('philosophy','দর্শন','Philosophy',1),('islamic_studies','ইসলামিক স্টাডিজ','Islamic Studies',1),
       ('social_work','সমাজকর্ম','Social Work',1),('finance','ফিন্যান্স','Finance',1),
       ('botany','উদ্ভিদবিজ্ঞান','Botany',1),('zoology','প্রাণিবিজ্ঞান','Zoology',1),
       ('geography','ভূগোল','Geography',1),('psychology','মনোবিজ্ঞান','Psychology',1)`
    ).run();
  } catch { /* best-effort */ }
  // Taxonomy seed: INSERT OR IGNORE only, and only for courses/departments
  // that actually exist, so live data is never deleted or overwritten.
  try {
    const values = taxonomyMappingTuples()
      .map(([d, c, y]) => `('${d}','${c}',${y})`).join(",");
    await db.prepare(
      `INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number)
       SELECT v.column1, v.column2, v.column3 FROM (VALUES ${values}) v
       JOIN departments d ON d.id = v.column1
       JOIN courses c ON c.id = v.column2`
    ).run();
  } catch { /* mapping seed is best-effort; admin course-map can fix manually */ }
  phase2Ensured = true;
}

// Md. 2027-01-02: general_* (সাধারণ সমাজবিজ্ঞান etc.) are branch
// containers, never a real department. They must not appear in any
// picker — server-side too, so even Version 9 on Md.'s phone stops
// showing them. Degree subjects stored under general_* are presented
// under their real department (NU code middle digits = subject group,
// same mapping as the app's degreeDepartmentId).
const DEGREE_CODE_DEPARTMENTS = {
  "10": "bangla", "11": "english", "15": "history",
  "16": "islamic_history", "17": "philosophy", "18": "islamic_studies",
  "19": "political_science", "20": "sociology", "21": "social_work",
  "22": "economics", "23": "marketing", "24": "finance",
  "25": "accounting", "26": "management", "27": "physics",
  "28": "chemistry", "30": "botany", "31": "zoology",
  "32": "geography", "34": "psychology", "37": "math",
};
function realDepartmentId(departmentId, subjectCode) {
  const dept = String(departmentId || "");
  if (!dept.startsWith("general_")) return dept;
  const code = String(subjectCode || "").trim();
  return DEGREE_CODE_DEPARTMENTS[code.slice(2, 4)] || dept;
}
const DEGREE_CODE_SUBJECT_NAMES = {
  "10": "বাংলা", "11": "ইংরেজি", "15": "ইতিহাস",
  "16": "ইসলামের ইতিহাস", "17": "দর্শন", "18": "ইসলামিক স্টাডিজ",
  "19": "রাষ্ট্রবিজ্ঞান", "20": "সমাজবিজ্ঞান", "21": "সমাজকর্ম",
  "22": "অর্থনীতি", "23": "মার্কেটিং", "24": "ফিন্যান্স",
  "25": "হিসাববিজ্ঞান", "26": "ব্যবস্থাপনা", "27": "পদার্থবিজ্ঞান",
  "28": "রসায়ন", "30": "উদ্ভিদবিজ্ঞান", "31": "প্রাণিবিজ্ঞান",
  "32": "ভূগোল", "34": "মনোবিজ্ঞান", "37": "গণিত",
};
// Md. format rule 2027-01-02: Degree titles FIRST as
// "ইতিহাস ১ম পত্র — বাংলার ইতিহাস" (subject + পত্র number, dash, paper
// name) everywhere, never paper-name-only. Compulsory subjects have
// no পত্র. Unknown পত্র number (132205) stays untouched — a wrong
// number is worse than none.
function formatDegreeSubjectTitle(code, rawTitle) {
  const title = String(rawTitle || "").trim();
  const c = String(code || "").trim();
  if (!title || c.length !== 6 || c[0] !== "1") return title;
  if (["111501", "121101", "131001"].includes(c)) return title;
  const subject = DEGREE_CODE_SUBJECT_NAMES[c.slice(2, 4)];
  if (!subject) return title;
  const year = Number(c[1]);
  if (!(year >= 1 && year <= 3)) return title;
  // 111503/111505: history papers shift by one (111501 compulsory).
  const offset = c === "111503" ? 0 : c === "111505" ? 1
    : c[5] === "1" ? 0 : c[5] === "3" ? 1 : -1;
  if (offset < 0) return title;
  const n = (year - 1) * 2 + offset + 1;
  const label = ["১ম", "২য়", "৩য়", "৪র্থ", "৫ম", "৬ষ্ঠ"][n - 1];
  if (!label) return title;
  const head = subject + " " + label + " পত্র";
  if (title.startsWith(head + " —")) return title;
  let paper = title
    .replace(/^[^—:]+\((?:প্রথম|দ্বিতীয়|তৃতীয়|চতুর্থ|পঞ্চম|ষষ্ঠ|[১-৬](?:ম|য়|র্থ|ষ্ঠ))\s*পত্র\)\s*—\s*/, "")
    .replace(/^\S+(?:\s+\S+)?\s+[১-৬](?:ম|য়|র্থ|ষ্ঠ)\s*পত্র\s*[:—-]\s*/, "")
    .trim();
  if (paper === title &&
      new RegExp("^" + subject + "\\s+[১-৬](?:ম|য়|র্থ|ষ্ঠ)\\s*পত্র$").test(title)) {
    paper = "";
  }
  return paper && paper !== head ? head + " — " + paper : head;
}
function withoutGeneralDepartments(rows) {
  return (rows || []).filter(
    (r) => !String(r?.id ?? r?.department_id ?? "").startsWith("general_"));
}

async function attachSubjectOfferings(db, subjects) {
  const list = subjects || [];
  if (!list.length) return list;
  let rows = [];
  try {
    rows = (await db.prepare("SELECT subject_id, course_id, department_id, year_number FROM subject_offerings").all()).results || [];
  } catch { rows = []; }
  const bySubject = new Map();
  for (const r of rows) {
    const key = String(r.subject_id);
    if (!bySubject.has(key)) bySubject.set(key, []);
    bySubject.get(key).push({ course_id: r.course_id, department_id: r.department_id, year_number: Number(r.year_number) });
  }
  for (const s of list) {
    let offerings = bySubject.get(String(s.id)) || [];
    if (!offerings.length && s.course_id && s.department_id) {
      offerings.push({ course_id: s.course_id, department_id: s.department_id, year_number: Number(s.year_number || 1) });
    }
    // Present Degree subjects under their real department only.
    const seen = new Set();
    offerings = offerings
      .map((o) => ({
        ...o,
        department_id: realDepartmentId(o.department_id, s.code),
      }))
      .filter((o) => {
        const key = o.course_id + "|" + o.department_id + "|" + o.year_number;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    s.offerings = offerings;
    if (String(s.department_id || "").startsWith("general_")) {
      s.department_id = realDepartmentId(s.department_id, s.code);
    }
  }
  return list;
}

// Degree branch select values (admin UI) -> branch course ids.
// "BA / BSS (উভয় শাখার জন্য)" is a COMMON subject: both branches + Degree.
// A single branch stays single (plus the umbrella Degree offering).
function degreeBranchCourses(value) {
  const v = String(value || "").trim().toLowerCase();
  if (!v) return [];
  const hasBa = /(^|[^a-z])ba([^a-z]|$)|বিএ(?!স)/.test(v);
  const hasBss = /bss|বিএসএস/.test(v);
  const hasBbs = /bbs|বিবিএস/.test(v);
  const hasBsc = /bsc|বিএসসি/.test(v);
  const out = [];
  if (hasBa) out.push("ba");
  if (hasBss) out.push("bss");
  if (hasBbs) out.push("bbs");
  if (hasBsc) out.push("bsc");
  return out;
}

function parseOfferings(body, primary) {
  const out = [];
  const seen = new Set();
  const add = (courseId, departmentId, yearNumber) => {
    const c = String(courseId || "").trim();
    const d = String(departmentId || "").trim();
    const y = Math.max(1, Number(yearNumber || 1) || 1);
    if (!c || !d) return;
    const key = `${c}|${d}|${y}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ courseId: c, departmentId: d, yearNumber: y });
  };
  if (primary) add(primary.courseId, primary.departmentId, primary.yearNumber);
  if (Array.isArray(body?.offerings)) {
    for (const o of body.offerings.slice(0, 40)) {
      if (o) add(o.courseId || o.course_id, o.departmentId || o.department_id, o.yearNumber || o.year_number);
    }
  }
  if (Array.isArray(body?.additionalCourseIds)) {
    for (const c of body.additionalCourseIds.slice(0, 20)) {
      add(c, primary?.departmentId, primary?.yearNumber);
    }
  }
  // Degree branch (explicit field, or parsed from the description the
  // admin UI already saves as "শাখা: BA / BSS (উভয় শাখার জন্য)").
  let branchValue = body?.degreeBranch || body?.degree_branch || "";
  if (!branchValue && typeof body?.descriptionBn === "string") {
    const m = body.descriptionBn.match(/শাখা:\s*([^·]+)/);
    if (m) branchValue = m[1];
  }
  for (const c of degreeBranchCourses(branchValue)) {
    add(c, primary?.departmentId, primary?.yearNumber);
  }
  // Any Degree-family offering also gets the umbrella Degree offering so
  // generic-Degree students see it; branch-only subjects do NOT leak into
  // the other branch.
  const family = out.filter((o) => DEGREE_FAMILY.includes(o.courseId));
  for (const o of family) add("degree", o.departmentId, o.yearNumber);
  return out;
}

async function upsertSubjectOfferings(db, subjectId, offerings) {
  for (const o of offerings || []) {
    try {
      await db.prepare(
        `INSERT OR IGNORE INTO subject_offerings (subject_id, course_id, department_id, year_number)
         SELECT ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM courses WHERE id = ?)
           AND EXISTS (SELECT 1 FROM departments WHERE id = ?)`
      ).bind(subjectId, o.courseId, o.departmentId, o.yearNumber, o.courseId, o.departmentId).run();
      await db.prepare(
        "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
      ).bind(o.departmentId, o.courseId, o.yearNumber).run();
    } catch { /* offering for a missing course/department is skipped */ }
  }
}

async function subjectOfferingsList(db, subjectRow) {
  let rows = [];
  try {
    rows = (await db.prepare(
      "SELECT course_id, department_id, year_number FROM subject_offerings WHERE subject_id = ?"
    ).bind(String(subjectRow.id)).all()).results || [];
  } catch { rows = []; }
  if (!rows.length && subjectRow.course_id && subjectRow.department_id) {
    rows = [{
      course_id: subjectRow.course_id,
      department_id: subjectRow.department_id,
      year_number: Number(subjectRow.year_number || 1),
    }];
  }
  return rows;
}

// Push audiences for a subject, grouped by year: a BA+BSS common subject
// reaches both branches in ONE event; a single-branch subject only its own.
async function subjectPushAudiences(db, subjectRow) {
  const offerings = await subjectOfferingsList(db, subjectRow);
  const byYear = new Map();
  for (const o of offerings) {
    const y = Number(o.year_number || 1);
    if (!byYear.has(y)) byYear.set(y, { courses: new Set(), depts: new Set() });
    byYear.get(y).courses.add(String(o.course_id));
    byYear.get(y).depts.add(String(o.department_id));
  }
  if (!byYear.size) {
    return [{
      audienceType: "course_department",
      audienceCourseIds: subjectRow.course_id ? [String(subjectRow.course_id)] : [],
      audienceDepartmentIds: subjectRow.department_id ? [String(subjectRow.department_id)] : [],
      audienceYearNumber: Number(subjectRow.year_number || 0) || null,
      audienceSubjectId: String(subjectRow.id),
    }];
  }
  return [...byYear.entries()].map(([year, g]) => ({
    audienceType: "course_department",
    audienceCourseIds: [...g.courses],
    audienceDepartmentIds: [...g.depts],
    audienceYearNumber: year,
    audienceSubjectId: String(subjectRow.id),
  }));
}

async function emitSubjectPush(db, opts, subjectRow) {
  const audiences = await subjectPushAudiences(db, subjectRow);
  let lastId = null;
  for (const aud of audiences) {
    lastId = await emitPushNotification(db, { ...opts, ...aud });
  }
  return lastId;
}

// Real course/department/year check (register, profile, admin content).
// Returns a Bengali error string, or null when valid.
async function validateCourseDeptYear(db, courseId, departmentId, yearNumber, opts = {}) {
  const course = await db.prepare(
    "SELECT id, duration_years, is_active FROM courses WHERE id = ?"
  ).bind(String(courseId || "")).first().catch(() => null);
  if (!course) return "সঠিক কোর্স বেছে নিন";
  if (!opts.allowInactive && !Number(course.is_active)) return "এই কোর্সটি এখন বন্ধ আছে, অন্য কোর্স বেছে নিন";
  const dept = await db.prepare(
    "SELECT id, is_active FROM departments WHERE id = ?"
  ).bind(String(departmentId || "")).first().catch(() => null);
  if (!dept) return "সঠিক বিভাগ বেছে নিন";
  if (!opts.allowInactive && !Number(dept.is_active)) return "এই বিভাগটি এখন বন্ধ আছে, অন্য বিভাগ বেছে নিন";
  const year = Number(yearNumber);
  const duration = Math.max(1, Number(course.duration_years || 1));
  if (!Number.isInteger(year) || year < 1 || year > duration) {
    return "সঠিক বর্ষ বেছে নিন";
  }
  const mapping = await db.prepare(
    "SELECT 1 AS ok FROM department_mappings WHERE department_id = ? AND course_id = ? AND year_number = ?"
  ).bind(String(departmentId), String(courseId), year).first().catch(() => null);
  const taxonomyOk = (DEPARTMENT_TAXONOMY[courseId]?.departments || []).includes(departmentId) &&
    (DEPARTMENT_TAXONOMY[courseId]?.years || []).includes(year);
  if (!mapping && !taxonomyOk) return "এই কোর্সে এই বিভাগ/বর্ষ নেই, সঠিকভাবে বেছে নিন";
  return null;
}

async function initAndSeedDatabase(db) {
  const schemaStatements = [
    `CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, duration_years INTEGER NOT NULL DEFAULT 3,
      is_active INTEGER NOT NULL DEFAULT 1, sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS departments (
      id TEXT PRIMARY KEY, name_bn TEXT NOT NULL, name_en TEXT NOT NULL, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS department_mappings (
      department_id TEXT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      year_number INTEGER NOT NULL,
      PRIMARY KEY (department_id, course_id, year_number)
    )`,
    `CREATE TABLE IF NOT EXISTS subjects (
      id TEXT PRIMARY KEY, code TEXT NOT NULL, title_bn TEXT NOT NULL, title_en TEXT NOT NULL,
      course_id TEXT NOT NULL REFERENCES courses(id), department_id TEXT NOT NULL REFERENCES departments(id),
      year_number INTEGER NOT NULL, credits INTEGER NOT NULL DEFAULT 4, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE INDEX IF NOT EXISTS idx_subjects_filter ON subjects(course_id, department_id, year_number)`,
    `CREATE TABLE IF NOT EXISTS materials (
      id TEXT PRIMARY KEY, subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      category TEXT NOT NULL CHECK (category IN ('book', 'suggestion', 'past_question', 'super_suggestion', 'incourse', 'model_test')),
      title_bn TEXT NOT NULL, description_bn TEXT NOT NULL DEFAULT '', body_text_bn TEXT NOT NULL DEFAULT '',
      page_count INTEGER NOT NULL DEFAULT 10, download_count INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')),
      status TEXT NOT NULL DEFAULT 'published', access_type TEXT NOT NULL DEFAULT 'ad_unlock',
      cover_r2_key TEXT, cover_url TEXT NOT NULL DEFAULT '', updated_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS material_chapters (
      id TEXT PRIMARY KEY, material_id TEXT NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
      chapter_number INTEGER NOT NULL, title_bn TEXT NOT NULL, intro_bn TEXT NOT NULL DEFAULT ''
    )`,
    `CREATE TABLE IF NOT EXISTS material_qa_pages (
      id TEXT PRIMARY KEY, chapter_id TEXT NOT NULL REFERENCES material_chapters(id) ON DELETE CASCADE,
      section_part TEXT NOT NULL CHECK (section_part IN ('partA', 'partB', 'partC')),
      page_number INTEGER NOT NULL DEFAULT 1, qa_json TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS quiz_questions (
      id TEXT PRIMARY KEY, subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      question_bn TEXT NOT NULL, options_json TEXT NOT NULL, correct_index INTEGER NOT NULL,
      explanation_bn TEXT NOT NULL DEFAULT ''
    )`,
    `CREATE TABLE IF NOT EXISTS notices (
      id TEXT PRIMARY KEY, title_bn TEXT NOT NULL, body_bn TEXT NOT NULL, image_r2_key TEXT,
      published_at TEXT NOT NULL DEFAULT (datetime('now')), is_published INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
      course_id TEXT, department_id TEXT, year_number INTEGER NOT NULL DEFAULT 1, avatar_r2_key TEXT,
      auth_provider TEXT NOT NULL DEFAULT 'email', profile_completed INTEGER NOT NULL DEFAULT 1,
      role TEXT NOT NULL DEFAULT 'student', google_sub TEXT, token_version INTEGER NOT NULL DEFAULT 0, rating_clicked_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY, email TEXT NOT NULL, otp_code TEXT NOT NULL, expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS user_exam_results (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      score INTEGER NOT NULL, total_questions INTEGER NOT NULL, taken_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS ad_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1), ads_enabled INTEGER NOT NULL DEFAULT 1,
      admob_app_id TEXT NOT NULL DEFAULT '', rewarded_unit_id TEXT NOT NULL DEFAULT '',
      banner_unit_id TEXT NOT NULL DEFAULT '', ad_duration_seconds INTEGER NOT NULL DEFAULT 30,
      unlock_duration_minutes INTEGER NOT NULL DEFAULT 240, web_ads_enabled INTEGER NOT NULL DEFAULT 1,
      adsterra_smartlink TEXT NOT NULL DEFAULT '', adsterra_banner_html TEXT NOT NULL DEFAULT '',
      app_logo_r2_key TEXT NOT NULL DEFAULT '', google_web_client_id TEXT NOT NULL DEFAULT '',
      demo_cleared INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS content_unlocks (
      user_id TEXT NOT NULL, material_id TEXT NOT NULL,
      unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
      expires_at TEXT NOT NULL,
      PRIMARY KEY (user_id, material_id)
    )`,
  ];

  await db.batch(schemaStatements.map((s) => db.prepare(s)));

  // Safe column upgrades if an older schema existed
  const safeAlters = [
    "ALTER TABLE notices ADD COLUMN image_r2_key TEXT",
    "ALTER TABLE users ADD COLUMN auth_provider TEXT NOT NULL DEFAULT 'email'",
    "ALTER TABLE users ADD COLUMN profile_completed INTEGER NOT NULL DEFAULT 1",
    "ALTER TABLE ad_settings ADD COLUMN web_ads_enabled INTEGER NOT NULL DEFAULT 1",
    "ALTER TABLE ad_settings ADD COLUMN adsterra_smartlink TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE ad_settings ADD COLUMN adsterra_banner_html TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE ad_settings ADD COLUMN app_logo_r2_key TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE ad_settings ADD COLUMN google_web_client_id TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE ad_settings ADD COLUMN demo_cleared INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE users ADD COLUMN google_sub TEXT",
    "ALTER TABLE users ADD COLUMN token_version INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE password_resets ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE users ADD COLUMN rating_clicked_at TEXT",
    "ALTER TABLE notices ADD COLUMN course_id TEXT",
    "ALTER TABLE notices ADD COLUMN department_id TEXT",
    "ALTER TABLE notices ADD COLUMN year_number INTEGER",
    "ALTER TABLE notices ADD COLUMN expires_at TEXT",
  ];
  for (const sql of safeAlters) {
    try { await db.prepare(sql).run(); } catch { /* column already exists */ }
  }

  const seedStatements = [
    `INSERT OR IGNORE INTO courses (id, name, duration_years, is_active, sort_order) VALUES
      ('honours','Honours',4,1,1),('degree','Degree',3,1,2),('honours_pro','Honours Professional',4,1,3),('ba','BA',3,1,4),
      ('bss','BSS',3,1,5),('bbs','BBS',3,1,6),('bsc','BSC',3,1,7),('masters','Masters',1,1,8),
      ('prelim_masters','Preliminary Masters',1,1,9),('bed','B.Ed',1,1,10),('llb','LLB',2,1,11)`,
    `INSERT OR IGNORE INTO departments (id, name_bn, name_en, is_active) VALUES
      ('political_science','রাষ্ট্রবিজ্ঞান','Political Science',1),('bangla','বাংলা','Bangla',1),
      ('english','ইংরেজি','English',1),('economics','অর্থনীতি','Economics',1),
      ('sociology','সমাজবিজ্ঞান','Sociology',1),('accounting','হিসাববিজ্ঞান','Accounting',1),
      ('management','ব্যবস্থাপনা','Management',1),('marketing','মার্কেটিং','Marketing',1),
      ('math','গণিত','Mathematics',1),('physics','পদার্থবিজ্ঞান','Physics',1),
      ('chemistry','রসায়ন','Chemistry',1),('cse','কম্পিউটার সায়েন্স (CSE)','Computer Science & Engineering',1),
      ('general_arts','সাধারণ কলা (BA)','General Arts',1),('general_social','সাধারণ সমাজবিজ্ঞান (BSS)','General Social Science',1),
      ('general_business','সাধারণ ব্যবসায় শিক্ষা (BBS)','General Business Studies',1),('general_science','সাধারণ বিজ্ঞান (BSC)','General Science',1)`,
    `INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES
      ('political_science','honours',1),('political_science','honours',2),('political_science','honours',3),('political_science','honours',4),
      ('political_science','degree',1),('political_science','degree',2),('political_science','degree',3),
      ('bangla','degree',1),('bangla','degree',2),('bangla','degree',3),
      ('english','degree',1),('english','degree',2),('english','degree',3),
      ('economics','degree',1),('economics','degree',2),('economics','degree',3),
      ('general_arts','degree',1),('general_arts','degree',2),('general_arts','degree',3),
      ('political_science','bss',1),('political_science','bss',2),('political_science','bss',3),('political_science','masters',1),
      ('accounting','honours',1),('accounting','honours',2),('accounting','honours',3),('accounting','honours',4),
      ('accounting','bbs',1),('accounting','bbs',2),('accounting','bbs',3),('accounting','masters',1),
      ('english','honours',1),('english','honours',2),('english','honours',3),('english','honours',4),
      ('bangla','honours',1),('bangla','honours',2),('bangla','honours',3),('bangla','honours',4),
      ('cse','honours_pro',1),('cse','honours_pro',2),('cse','honours_pro',3),('cse','honours_pro',4),
      ('general_arts','ba',1),('general_arts','ba',2),('general_arts','ba',3),
      ('general_social','bss',1),('general_social','bss',2),('general_social','bss',3),
      ('general_business','bbs',1),('general_business','bbs',2),('general_business','bbs',3),
      ('general_science','bsc',1),('general_science','bsc',2),('general_science','bsc',3)`,
    `INSERT OR IGNORE INTO ad_settings (id, ads_enabled, admob_app_id, rewarded_unit_id, banner_unit_id, ad_duration_seconds, unlock_duration_minutes, demo_cleared) VALUES
      (1,1,'ca-app-pub-3940256099942544~3347511713','ca-app-pub-3940256099942544/5224354917','ca-app-pub-3940256099942544/6300978111',30,240,1)`,
  ];
  await db.batch(seedStatements.map((s) => db.prepare(s)));
  phase2Ensured = false;
  await ensurePhase2Schema(db);
  v3SchemaEnsured = false;
  await ensureV3Schema({ DB: db });
}

// ---------- VERSION 3: settings, NU notices, jobs, events, error reports ----------
// Everything in this section is additive: new tables only, plus one nullable
// column on users (rating_clicked_at). Existing tables/flows are untouched
// except (a) push-feed now always hides audience_type='admin' rows so admin
// alerts can never leak to students/guests, and (b) material detail may add
// examYears to QA items for book/suggestion categories (see attachExamYears).
// List endpoints are capped and bodies truncated so payloads stay light.

const V3_SETTING_DEFAULTS = {
  notice_review_required: "1",
  unlock_hours: "4",
  error_report_enabled: "1",
  year_badge_book: "1",
  year_badge_suggestion: "1",
  latest_version_code: "18",
  latest_version_name: "1.1.7",
  update_message: "",
  admin_alert_email: "nustudyhub360@gmail.com",
  nu_notice_source_url: "https://www.nu.ac.bd/",
  play_store_url: "",
  rewarded_ad_count: "1",
  // Correction 42/43: Md.'s own homepage banner (house ad), set from admin.
  home_banner_image: "",
  home_banner_link: "",
  home_banner_enabled: "1",
  // Md. 2027-01-01: admin homepage type-card order (JSON category ids).
  home_card_order: "[]",
  // Md. 2027-01-01: support chatbot tab on/off from admin.
  support_chat_enabled: "1",
  // Internal bookkeeping (not exposed in admin settings UI):
  nu_notice_last_fetch_at: "",
  nu_notice_fetch_fail_alert_at: "",
  form_reminder_last_run_at: "",
  job_last_fetch_at: "",
  job_collect_enabled: "1",
  // Extra official job source URLs (JSON array, *.gov.bd / Teletalk only).
  job_sources: "[]",
  bootstrap_version: "0",
};

let v3SchemaEnsured = false;
async function ensureV3Schema(env) {
  if (v3SchemaEnsured) return;
  const db = env.DB;
  const statements = [
    `CREATE TABLE IF NOT EXISTS app_settings (
       key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT ''
     )`,
    `CREATE TABLE IF NOT EXISTS nu_notices (
       id TEXT PRIMARY KEY, source_url TEXT, title TEXT NOT NULL,
       body TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT 'general',
       course_id TEXT, department_id TEXT, year_number INTEGER,
       status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','rejected')),
       source TEXT NOT NULL DEFAULT 'auto' CHECK (source IN ('auto','manual')),
       dedupe_key TEXT UNIQUE, published_at TEXT,
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    "CREATE INDEX IF NOT EXISTS idx_nu_notices_status_pub ON nu_notices(status, published_at)",
    `CREATE TABLE IF NOT EXISTS job_circulars (
       id TEXT PRIMARY KEY, title TEXT NOT NULL, organization TEXT NOT NULL DEFAULT '',
       deadline TEXT, apply_url TEXT NOT NULL DEFAULT '', body TEXT NOT NULL DEFAULT '',
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    `CREATE TABLE IF NOT EXISTS error_reports (
       id TEXT PRIMARY KEY, material_id TEXT, chapter_id TEXT,
       question TEXT NOT NULL DEFAULT '', reason TEXT NOT NULL DEFAULT '',
       details TEXT NOT NULL DEFAULT '', user_id TEXT,
       status TEXT NOT NULL DEFAULT 'open',
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    "CREATE INDEX IF NOT EXISTS idx_error_reports_status ON error_reports(status, created_at)",
    `CREATE TABLE IF NOT EXISTS exam_events (
       id TEXT PRIMARY KEY, type TEXT NOT NULL DEFAULT 'exam' CHECK (type IN ('exam','form')),
       title TEXT NOT NULL, course_id TEXT, department_id TEXT, year_number INTEGER,
       event_date TEXT NOT NULL, body TEXT NOT NULL DEFAULT '',
       created_at TEXT NOT NULL DEFAULT (datetime('now')),
       reminded_7 INTEGER NOT NULL DEFAULT 0,
       reminded_3 INTEGER NOT NULL DEFAULT 0,
       reminded_1 INTEGER NOT NULL DEFAULT 0
     )`,
    "CREATE INDEX IF NOT EXISTS idx_exam_events_date ON exam_events(event_date)",
    // Declined auto notices/jobs: row is deleted, dedupe_key stays here so
    // the hourly collector never re-adds the same item.
    `CREATE TABLE IF NOT EXISTS support_waitlist (
       id TEXT PRIMARY KEY, email TEXT NOT NULL, topic TEXT NOT NULL DEFAULT '',
       query TEXT NOT NULL DEFAULT '', notified INTEGER NOT NULL DEFAULT 0,
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    "CREATE INDEX IF NOT EXISTS idx_support_waitlist_topic ON support_waitlist(topic, notified)",
    `CREATE TABLE IF NOT EXISTS declined_items (
       dedupe_key TEXT PRIMARY KEY, kind TEXT NOT NULL DEFAULT '',
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
  ];
  for (const sql of statements) {
    try { await db.prepare(sql).run(); } catch { /* table/index already exists */ }
  }
  // rating_clicked_at on users (only when the users table exists yet).
  let usersReady = false;
  try {
    const t = await db.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'users'"
    ).first();
    usersReady = !!t;
    if (usersReady) {
      try { await db.prepare("ALTER TABLE users ADD COLUMN rating_clicked_at TEXT").run(); }
      catch { /* column already exists */ }
    }
  } catch { /* retry on a later request */ }
  // Job circulars: draft/approve flow. Legacy rows default to 'published'
  // so already-live manual jobs never disappear; new rows start as draft.
  for (const sql of [
    "ALTER TABLE job_circulars ADD COLUMN status TEXT NOT NULL DEFAULT 'published'",
    "ALTER TABLE job_circulars ADD COLUMN source TEXT NOT NULL DEFAULT 'manual'",
    "ALTER TABLE job_circulars ADD COLUMN source_url TEXT",
    "ALTER TABLE job_circulars ADD COLUMN dedupe_key TEXT",
    "ALTER TABLE job_circulars ADD COLUMN published_at TEXT",
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_job_circulars_dedupe ON job_circulars(dedupe_key) WHERE dedupe_key IS NOT NULL",
    "CREATE INDEX IF NOT EXISTS idx_job_circulars_status ON job_circulars(status, deadline)",
  ]) {
    try { await db.prepare(sql).run(); } catch { /* column/index already exists */ }
  }
  // Correction 41: notice audience label ('student' | 'teacher'). Nullable
  // on purpose: legacy rows stay NULL and are labelled by the keyword
  // classifier at read time; an explicit admin choice is never overridden.
  try {
    await db.prepare("ALTER TABLE nu_notices ADD COLUMN audience_label TEXT").run();
  } catch { /* column already exists */ }
  // Md. 2027-01-02: every notice carries an expiry date. After that date
  // it auto-hides from app+web (row kept for admin). Backfill old rows
  // once from publish/create date + a per-type default lifetime.
  try {
    await db.prepare("ALTER TABLE nu_notices ADD COLUMN expires_at TEXT").run();
  } catch { /* column already exists */ }
  try {
    await db.prepare(
      `UPDATE nu_notices SET expires_at = date(
         COALESCE(published_at, created_at),
         CASE category
           WHEN 'routine' THEN '+90 days' WHEN 'centre' THEN '+90 days'
           WHEN 'registration' THEN '+180 days'
           WHEN 'certificate' THEN '+180 days'
           WHEN 'incourse' THEN '+45 days'
           ELSE '+60 days' END)
       WHERE expires_at IS NULL`
    ).run();
  } catch { /* retry on a later request */ }
  try { await ensureUserSubjectsTable(db); } catch { /* retry later */ }
  // Seed defaults without overwriting admin choices.
  try {
    for (const [key, value] of Object.entries(V3_SETTING_DEFAULTS)) {
      await db.prepare("INSERT OR IGNORE INTO app_settings (key, value) VALUES (?, ?)")
        .bind(key, value).run();
    }
    // Version 1 (restarted) app-config floor: raise older seeded
    // defaults so old installs see the update popup; a deliberately
    // newer admin value is never lowered.
    await db.prepare(
      "UPDATE app_settings SET value = '1.1.7' WHERE key = 'latest_version_name' AND value IN ('1.0.9', '1.1.3', '1.1.4', '1.1.5', '1.1.6', '')"
    ).run();
    await db.prepare(
      "UPDATE app_settings SET value = '18' WHERE key = 'latest_version_code' AND CAST(value AS INTEGER) < 18"
    ).run();
  } catch { /* settings table race; getSettings falls back to defaults */ }
  if (usersReady) v3SchemaEnsured = true;
}

async function getSettings(env) {
  await ensureV3Schema(env);
  const out = { ...V3_SETTING_DEFAULTS };
  try {
    const rows = await env.DB.prepare("SELECT key, value FROM app_settings").all();
    for (const r of rows.results || []) {
      if (Object.prototype.hasOwnProperty.call(out, r.key)) out[r.key] = String(r.value ?? "");
    }
  } catch { /* defaults */ }
  return out;
}

async function setSettings(env, values) {
  await ensureV3Schema(env);
  for (const [key, value] of Object.entries(values || {})) {
    if (!Object.prototype.hasOwnProperty.call(V3_SETTING_DEFAULTS, key)) continue;
    await env.DB.prepare(
      `INSERT INTO app_settings (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`
    ).bind(key, String(value ?? "")).run();
  }
}

function settingBool(settings, key) {
  return parseBoolValue(
    settings?.[key] ?? V3_SETTING_DEFAULTS[key],
    parseBoolValue(V3_SETTING_DEFAULTS[key], false),
  );
}

// Rewarded ads a student must watch to unlock one material (admin: 1/2/3).
function rewardedAdCount(settings) {
  const n = Number(settings?.rewarded_ad_count);
  return n === 2 || n === 3 ? n : 1;
}

// ---------- Bootstrap cache (correction 33) ----------
// In-memory per-isolate cache keyed by audience scope, valid only for the
// current bootstrap_version (persisted in app_settings) and a 60s TTL.
// Every successful non-GET admin request bumps the version (see the admin
// block wrapper in handleApi), as do the NU-notice / gov-job collectors
// when they insert something, so the next bootstrap is always fresh.
const BOOTSTRAP_CACHE_TTL_MS = 60_000;
const bootstrapCache = new Map();
let bootstrapVersionMem = null;
async function getBootstrapVersion(env) {
  // Always read the persisted row (one small settings query): another
  // isolate may have bumped it, and a stale in-memory copy would serve
  // an old bootstrap / old version number.
  try {
    const settings = await getSettings(env);
    const version = Math.max(0, Number(settings.bootstrap_version) || 0);
    if (bootstrapVersionMem !== null && version !== bootstrapVersionMem) {
      bootstrapCache.clear();
    }
    bootstrapVersionMem = version;
  } catch {
    if (bootstrapVersionMem === null) bootstrapVersionMem = 0;
  }
  return bootstrapVersionMem;
}
async function bumpBootstrapVersion(env) {
  bootstrapCache.clear();
  try {
    await ensureV3Schema(env);
    const row = await env.DB.prepare(
      `INSERT INTO app_settings (key, value) VALUES ('bootstrap_version', '1')
       ON CONFLICT(key) DO UPDATE SET value = CAST(app_settings.value AS INTEGER) + 1
       RETURNING value`
    ).first();
    const persisted = Number(row?.value);
    bootstrapVersionMem = Number.isFinite(persisted) && persisted > 0
      ? persisted : (bootstrapVersionMem || 0) + 1;
  } catch {
    bootstrapVersionMem = (bootstrapVersionMem || 0) + 1;
  }
  bootstrapCache.clear();
  return bootstrapVersionMem;
}

// Public app config. Unlock duration: ad_settings.unlock_duration_minutes is
// the long-standing source of truth and wins when set; the unlock_hours
// setting is kept in sync with it from both admin screens.
// Correction 42/43 homepage banner. Image: an https URL or our own public
// R2 file URL (/api/files/brand/... from the admin upload). Link: https or a
// site-relative path. Anything else (javascript:, data:, //host) is refused
// so a bad value can never reach the app/web as a clickable banner.
function validBannerImageUrl(value) {
  const u = String(value || "").trim();
  if (!u) return "";
  if (/^\/api\/files\/brand\/[A-Za-z0-9._-]+$/.test(u)) return u;
  try {
    const parsed = new URL(u);
    return parsed.protocol === "https:" ? u : "";
  } catch { return ""; }
}
function validBannerLinkUrl(value) {
  const u = String(value || "").trim();
  if (!u) return "";
  if (/^\/(?!\/)[^\s]*$/.test(u)) return u;
  try {
    const parsed = new URL(u);
    return parsed.protocol === "https:" ? u : "";
  } catch { return ""; }
}
const HOME_CARD_IDS = ["book", "past_question", "suggestion",
  "super_suggestion", "incourse", "model_test"];
function homeCardOrderView(settings) {
  let raw = [];
  try { raw = JSON.parse(settings?.home_card_order || "[]"); } catch { raw = []; }
  const order = (Array.isArray(raw) ? raw : [])
    .map((v) => String(v || "").trim())
    .filter((v, i, arr) => HOME_CARD_IDS.includes(v) && arr.indexOf(v) === i);
  for (const id of HOME_CARD_IDS) if (!order.includes(id)) order.push(id);
  return order;
}
function homeBannerView(settings) {
  return {
    imageUrl: validBannerImageUrl(settings?.home_banner_image),
    linkUrl: validBannerLinkUrl(settings?.home_banner_link),
    // Default ON with an empty image: the app shows its own default banner
    // until Md. uploads one from the admin panel.
    enabled: settingBool(settings, "home_banner_enabled"),
  };
}

// Support chatbot waitlist (Md. 2027-01-01): student leaves an email
// for something not yet in the app; when it arrives we auto-email.
async function notifySupportWaitlist(env, topics, title) {
  try {
    await ensureV3Schema(env);
    const rows = await env.DB.prepare(
      "SELECT id, email, topic, query FROM support_waitlist WHERE notified = 0 LIMIT 200"
    ).all();
    const titleLc = String(title || "").toLowerCase();
    for (const row of rows.results || []) {
      const topicMatch = topics.includes(String(row.topic || ""));
      const queryWords = String(row.query || "").toLowerCase()
        .split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
      const queryMatch = queryWords.some((w) => titleLc.includes(w));
      if (!topicMatch && !queryMatch) continue;
      const sent = (await sendBrevoEmail(
        env, row.email,
        "NU Study Hub — আপনি যা খুঁজছিলেন তা এসেছে",
        `<div style="font-family:sans-serif;padding:16px">` +
          `<h2>আসসালামু আলাইকুম!</h2>` +
          `<p>আপনি NU Study Hub-এ যা খুঁজছিলেন তা এখন এসেছে:</p>` +
          `<p><b>${String(title || "").replace(/[<>&"]/g, "")}</b></p>` +
          `<p>অ্যাপ খুললেই পেয়ে যাবেন। ধন্যবাদ!</p></div>`,
      )).sent;
      if (sent) {
        await env.DB.prepare(
          "UPDATE support_waitlist SET notified = 1 WHERE id = ?"
        ).bind(row.id).run();
      }
    }
  } catch { /* waitlist email must never break publishing */ }
}

async function publicAppConfig(env) {

  const settings = await getSettings(env);
  let unlockMinutes = Number(settings.unlock_hours) > 0
    ? Math.round(Number(settings.unlock_hours) * 60) : 240;
  try {
    const ad = await env.DB.prepare(
      "SELECT unlock_duration_minutes FROM ad_settings WHERE id = 1"
    ).first();
    if (ad && Number(ad.unlock_duration_minutes) > 0) {
      unlockMinutes = Math.round(Number(ad.unlock_duration_minutes));
    }
  } catch { /* ad_settings may not exist before init-db */ }
  return {
    // Exact minutes are the source of truth everywhere (app/web/server);
    // unlockHours stays only for older app versions.
    unlockMinutes,
    unlockHours: Math.round((unlockMinutes / 60) * 100) / 100,
    errorReportEnabled: settingBool(settings, "error_report_enabled"),
    yearBadgeBook: settingBool(settings, "year_badge_book"),
    yearBadgeSuggestion: settingBool(settings, "year_badge_suggestion"),
    latestVersionCode: Number(settings.latest_version_code) || 18,
    latestVersionName: String(settings.latest_version_name || "1.1.7"),
    updateMessage: String(settings.update_message || ""),
    playStoreUrl: validPlayStoreUrl(settings.play_store_url),
    rewardedAdCount: rewardedAdCount(settings),
    homeBanner: homeBannerView(settings),
    homeCardOrder: homeCardOrderView(settings),
    supportChatEnabled: settingBool(settings, "support_chat_enabled"),
  };
}

function validPlayStoreUrl(value) {
  const u = String(value || "").trim();
  return /^https:\/\/play\.google\.com\/[A-Za-z0-9\-._~:/?#@!$&'()*+,;=%]+$/.test(u) ? u : "";
}

function adminSettingsView(settings) {
  return {
    noticeReviewRequired: settingBool(settings, "notice_review_required"),
    unlockHours: Number(settings.unlock_hours) > 0 ? Number(settings.unlock_hours) : 4,
    unlockMinutes: Number(settings.unlock_hours) > 0
      ? Math.round(Number(settings.unlock_hours) * 60) : 240,
    errorReportEnabled: settingBool(settings, "error_report_enabled"),
    yearBadgeBook: settingBool(settings, "year_badge_book"),
    yearBadgeSuggestion: settingBool(settings, "year_badge_suggestion"),
    latestVersionCode: Number(settings.latest_version_code) || 18,
    latestVersionName: String(settings.latest_version_name || "1.1.7"),
    updateMessage: String(settings.update_message || ""),
    adminAlertEmail: String(settings.admin_alert_email || ""),
    nuNoticeSourceUrl: String(settings.nu_notice_source_url || ""),
    playStoreUrl: validPlayStoreUrl(settings.play_store_url),
    jobCollectEnabled: settingBool(settings, "job_collect_enabled"),
    jobSources: parseJobSources(settings.job_sources),
    rewardedAdCount: rewardedAdCount(settings),
    homeBanner: homeBannerView(settings),
    homeBannerImage: homeBannerView(settings).imageUrl,
    homeBannerLink: homeBannerView(settings).linkUrl,
    homeBannerEnabled: homeBannerView(settings).enabled,
    homeCardOrder: homeCardOrderView(settings),
    supportChatEnabled: settingBool(settings, "support_chat_enabled"),
  };
}

// Official government job sources only: *.gov.bd or Teletalk. Anything
// else (private/third-party job sites) is refused everywhere.
function isOfficialGovUrl(value) {
  try {
    const u = new URL(String(value || "").trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    const host = u.hostname.toLowerCase();
    return host === "gov.bd" || host.endsWith(".gov.bd") ||
      host === "teletalk.com.bd" || host.endsWith(".teletalk.com.bd");
  } catch { return false; }
}

function parseJobSources(raw) {
  try {
    const arr = JSON.parse(String(raw || "[]"));
    if (!Array.isArray(arr)) return [];
    return arr.map((v) => String(v || "").trim()).filter((v) => isOfficialGovUrl(v)).slice(0, 20);
  } catch { return []; }
}

function escapeHtmlText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function truncateText(value, max) {
  const s = String(value ?? "");
  return s.length > max ? s.slice(0, max) + "…" : s;
}

// Brevo email, same sender pattern as the OTP flow. Best-effort: never throws.
async function sendBrevoEmail(env, toEmail, subject, htmlContent) {
  try {
    if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL || !toEmail) {
      return { sent: false, reason: "brevo_not_configured" };
    }
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: env.BREVO_SENDER_NAME || "NU Study Hub", email: env.BREVO_SENDER_EMAIL },
        to: [{ email: toEmail, name: "NU Study Hub Admin" }],
        subject,
        htmlContent,
      }),
    });
    return { sent: res.ok, status: res.status };
  } catch (err) {
    return { sent: false, reason: String(err?.message || err) };
  }
}

// Admin-only alert: stored in push_events with audience_type='admin'.
// Student push-feed/FCM never include 'admin' rows. Md. gets email plus an
// FCM push to devices signed in with the admin alert email, and the feed
// includes admin rows only for that signed-in admin account.
async function recordAdminAlert(env, titleBn, bodyBn, targetId, targetType = "nu_notice") {
  const id = crypto.randomUUID();
  try {
    await ensurePushTable(env.DB);
    await env.DB.prepare(
      `INSERT INTO push_events (id, title_bn, body_bn, event_type, target_type, target_id,
         audience_type, audience_course_id, audience_department_id, audience_year_number)
       VALUES (?, ?, ?, 'admin_alert', ?, ?, 'admin', NULL, NULL, NULL)`
    ).bind(id, titleBn, bodyBn, targetType, targetId || null).run();
  } catch { /* alert row is best-effort; email already sent */ }
  try {
    if (!fcmServiceAccount(env)) return;
    const settings = await getSettings(env);
    const email = String(settings.admin_alert_email || "").trim().toLowerCase();
    if (!email) return;
    const rows = await env.DB.prepare(
      `SELECT dt.token FROM device_tokens dt JOIN users u ON u.id = dt.user_id
       WHERE LOWER(u.email) = ? ORDER BY dt.updated_at DESC LIMIT 20`
    ).bind(email).all();
    const tokens = (rows.results || []).map((r) => String(r.token)).filter(Boolean);
    if (tokens.length) {
      await sendFcmMessages(env, {
        id, titleBn, bodyBn, eventType: "admin_alert",
        targetType, targetId: targetId || "", audienceType: "admin",
      }, tokens);
    }
  } catch { /* admin push is best-effort; email is the primary channel */ }
}

const NOTICE_CATEGORY_PUSH_TITLES = {
  result: "🎉 রেজাল্ট প্রকাশিত হয়েছে!",
  routine: "🗓️ পরীক্ষার রুটিন প্রকাশিত হয়েছে",
  form: "📝 ফরম পূরণের নোটিশ",
  admission: "🎓 ভর্তি সংক্রান্ত নোটিশ",
  incourse: "📚 ইনকোর্স পরীক্ষার নোটিশ",
  admit: "🎫 প্রবেশপত্রের নোটিশ",
  centre: "🏫 পরীক্ষার কেন্দ্র তালিকা",
  recheck: "🔍 খাতা পুনঃনিরীক্ষণের নোটিশ",
  improvement: "📝 মানোন্নয়ন ফরম পূরণের নোটিশ",
  registration: "🪪 রেজিস্ট্রেশন কার্ড সংশোধনের নোটিশ",
  certificate: "🎓 সনদ/ট্রান্সক্রিপ্টের নোটিশ",
  general: "🔔 নতুন NU নোটিশ",
};
// Md. 2027-01-02: the only student notice types. Filter + expiry use these.
const NOTICE_CATEGORIES = [
  "admission", "incourse", "form", "improvement", "routine", "admit",
  "centre", "result", "recheck", "registration", "certificate", "general",
];
// Default lifetime (days) when no end date is found in the notice text
// and Md. does not set one at Approve: form/admission hide after the
// window closes, routine/centre stay through the exam, etc.
const NOTICE_CATEGORY_DEFAULT_DAYS = {
  admission: 60, incourse: 45, form: 60, improvement: 60, routine: 90,
  admit: 60, centre: 90, result: 60, recheck: 60, registration: 180,
  certificate: 180, general: 90,
};
// Extra days after a date found in the text (a routine's first date is
// usually the exam START, so it must stay visible through the exam).
const NOTICE_CATEGORY_DATE_BUFFER_DAYS = {
  routine: 45, centre: 45, admit: 30, incourse: 15, result: 60,
  certificate: 90, registration: 90,
};
const NOTICE_MONTHS = {
  "জানুয়ারি": 1, "জানুয়ারি": 1, "ফেব্রুয়ারি": 2, "ফেব্রুয়ারি": 2,
  "মার্চ": 3, "এপ্রিল": 4, "মে": 5, "জুন": 6, "জুলাই": 7, "আগস্ট": 8,
  "সেপ্টেম্বর": 9, "অক্টোবর": 10, "নভেম্বর": 11, "ডিসেম্বর": 12,
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11,
  december: 12,
};
function addDaysToDateStr(dateStr, days) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ""));
  const base = m
    ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
    : Date.now();
  return new Date(base + days * 24 * 60 * 60_000).toISOString().slice(0, 10);
}
// Latest plausible future date mentioned in title/body, else null.
function noticeDateFromText(rawTitle, rawBody, fromDateStr) {
  const text = bnToEnDigits(
    String(rawTitle || "") + " " + String(rawBody || ""))
    .replace(/\u09df/g, "\u09af\u09bc")
    .replace(/\u09dc/g, "\u09a1\u09bc")
    .replace(/\u09dd/g, "\u09a2\u09bc")
    .toLowerCase();
  const found = [];
  const pushDate = (y, mo, d) => {
    const s = y + "-" + String(mo).padStart(2, "0") + "-" +
      String(d).padStart(2, "0");
    if (isValidDateStr(s) && s >= fromDateStr &&
        s <= addDaysToDateStr(fromDateStr, 400)) found.push(s);
  };
  for (const m of text.matchAll(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/g)) {
    pushDate(Number(m[3]), Number(m[2]), Number(m[1]));
  }
  const monthAlt = Object.keys(NOTICE_MONTHS).join("|");
  const re1 = new RegExp("(\\d{1,2})\\s*(?:ই|শে|লা)?\\s*(" + monthAlt +
    ")\\s*,?\\s*(\\d{4})", "g");
  for (const m of text.matchAll(re1)) {
    pushDate(Number(m[3]), NOTICE_MONTHS[m[2]], Number(m[1]));
  }
  const re2 = new RegExp("(" + monthAlt + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?" +
    "\\s*,?\\s*(\\d{4})", "g");
  for (const m of text.matchAll(re2)) {
    pushDate(Number(m[3]), NOTICE_MONTHS[m[1]], Number(m[2]));
  }
  found.sort();
  return found.length ? found[found.length - 1] : null;
}
// Expiry for a notice: date found in its text (+buffer) wins, otherwise
// the per-type default lifetime from today/approve day.
function noticeExpiryDate(category, rawTitle, rawBody, fromDateStr) {
  const from = isValidDateStr(fromDateStr) ? fromDateStr : bdTodayStr();
  const inText = noticeDateFromText(rawTitle, rawBody, from);
  if (inText) {
    return addDaysToDateStr(
      inText, NOTICE_CATEGORY_DATE_BUFFER_DAYS[category] || 0);
  }
  return addDaysToDateStr(
    from, NOTICE_CATEGORY_DEFAULT_DAYS[category] || 90);
}

// Audience for a notice/event row: null fields mean "for everyone".
function audienceFromRow(row) {
  const courseId = row?.course_id || null;
  const departmentId = row?.department_id || null;
  const yearNumber = Number(row?.year_number) > 0 ? Number(row.year_number) : null;
  if (courseId && departmentId) {
    return { audienceType: "course_department", audienceCourseId: courseId, audienceDepartmentId: departmentId, audienceYearNumber: yearNumber };
  }
  if (courseId) return { audienceType: "course", audienceCourseId: courseId, audienceDepartmentId: null, audienceYearNumber: yearNumber };
  if (departmentId) return { audienceType: "department", audienceCourseId: null, audienceDepartmentId: departmentId, audienceYearNumber: yearNumber };
  if (yearNumber) {
    return { audienceType: "course_department", audienceCourseId: null, audienceDepartmentId: null, audienceYearNumber: yearNumber };
  }
  return { audienceType: "all", audienceCourseId: null, audienceDepartmentId: null, audienceYearNumber: null };
}

// Correction 41: who is this notice for? "teacher" notices (exam-centre
// lists, college authorities, principals...) still appear in the admin
// panel and, if Md. approves them, in the published list — but they never
// send a push to students. Anything unsure stays "student".
function classifyNoticeAudience(rawTitle, rawBody) {
  const text = bnToEnDigits(String(rawTitle || "") + " " + String(rawBody || ""))
    .replace(/\u09df/g, "\u09af\u09bc")
    .replace(/\u09dc/g, "\u09a1\u09bc")
    .replace(/\u09dd/g, "\u09a2\u09bc")
    .toLowerCase();
  const strongTeacher =
    /কেন্দ্র\s*সচিব|কলেজ\s*কর্তৃপক্ষ|অধ্যক্ষ|principal/.test(text);
  const teacher =
    /শিক্ষক|teacher|কর্তৃপক্ষ|পরীক্ষক|উত্তরপত্র\s*(মূল্যায়ন|মূল্যায়ন|নিরীক্ষণ)|ইনভিজিলেটর|invigilator|পরীক্ষা\s*কমিটি|কেন্দ্র\s*সচিব/.test(text);
  const strongStudent =
    /রেজাল্ট|ফলাফল|\bresult\b|ফরম\s*(ফিলাপ|পূরণ)|ফর্ম\s*(ফিলাপ|পূরণ)|form\s*fill|ভর্তি|\badmission\b/.test(text);
  const student =
    /রুটিন|\broutine\b|সময়সূচি|সময়সূচি|প্রবেশপত্র|কেন্দ্র\s*তালিকা|আসন\s*বিন্যাস|মেধা\s*তালিকা|ইনকোর্স|পুনঃ?মূল্যায়ন|পুনঃ?মূল্যায়ন|মানোন্নয়ন|মানোন্নয়ন|সনদ|ট্রান্সক্রিপ্ট|রেজিস্ট্রেশন\s*কার্ড\s*সংশোধন/.test(text);
  if (strongTeacher && !strongStudent) return "teacher";
  if (teacher && !strongStudent && !student) return "teacher";
  return "student";
}
// Stored label wins; legacy rows (NULL) are labelled by the classifier.
function noticeAudienceLabel(row) {
  const stored = String(row?.audience_label || row?.audienceLabel || "").trim();
  if (stored === "teacher" || stored === "student") return stored;
  return classifyNoticeAudience(row?.title, row?.body);
}

async function pushForNotice(env, notice) {
  // Teacher notices never push to students, even after Approve.
  if (noticeAudienceLabel(notice) === "teacher") return false;
  const title = NOTICE_CATEGORY_PUSH_TITLES[notice.category] || NOTICE_CATEGORY_PUSH_TITLES.general;
  await emitPushNotification(env.DB, {
    titleBn: title,
    bodyBn: truncateText(notice.title, 180),
    eventType: "nu_notice",
    targetType: "nu_notice",
    targetId: notice.id,
    ...audienceFromRow(notice),
    env,
    throttleSeconds: 0,
  });
  return true;
}

// Correction 40: a past-paper header must show ONLY the one-line দ্রষ্টব্য.
// Stored examNote values sometimes repeat the subject/paper/code and the
// ক/খ/গ marks lines that already appear above; strip everything except the
// দ্রষ্টব্য sentence itself (rendering only — stored data is untouched).
const DEFAULT_EXAM_NOTE = "দ্রষ্টব্য: একই বিভাগের বিভিন্ন প্রশ্নের উত্তর ধারাবাহিকভাবে লিখতে হবে।";
function cleanExamNote(raw) {
  let text = String(raw || "").replace(/\s+/g, " ").trim()
    .replace(/^\[+/, "").replace(/\]+$/, "").trim();
  if (!text) return DEFAULT_EXAM_NOTE;
  const idx = text.indexOf("দ্রষ্টব্য");
  if (idx >= 0) {
    text = text.slice(idx);
    // Cut any repeated header/marks material trailing after the note.
    const cut = text.search(/ক\s*[-–—]?\s*বিভাগ|খ\s*[-–—]?\s*বিভাগ|গ\s*[-–—]?\s*বিভাগ|বিষয়\s*কোড|বিষয়\s*কোড|পূর্ণমান|সময়\s*[:：]|সময়\s*[:：]|যেকোনো\s+\S+\s+প্রশ্নের\s+উত্তর\s+দাও/);
    if (cut > 0) text = text.slice(0, cut).trim();
    // Keep only the first sentence of the note, on one line.
    const end = text.search(/[।.]/);
    if (end >= 0) text = text.slice(0, end + 1);
    text = text.replace(/^দ্রষ্টব্য\s*[:：]?\s*/, "দ্রষ্টব্য: ").trim();
    if (!/[।.]$/.test(text)) text += "।";
    return text.length > 12 ? text : DEFAULT_EXAM_NOTE;
  }
  // English-paper note (N.B. / Note:) is kept as its single line.
  if (/^(n\.?\s?b\.?|note)\s*[:：]/i.test(text)) {
    const end = text.search(/\.(\s|$)/);
    return (end >= 0 ? text.slice(0, end + 1) : text).trim();
  }
  // Repeat-only junk (subject/code/marks) with no দ্রষ্টব্য: standard line.
  return DEFAULT_EXAM_NOTE;
}

// ---------- NU notice classification ----------
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function bnToEnDigits(value) {
  return String(value ?? "").replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

const DEPARTMENT_NAME_PATTERNS = [
  ["political_science", /রাষ্ট্রবিজ্ঞান|political\s*science/i],
  ["economics", /অর্থনীতি|economics/i],
  ["sociology", /সমাজবিজ্ঞান|sociology/i],
  ["accounting", /হিসাব\s*বিজ্ঞান|accounting/i],
  ["management", /ব্যবস্থাপনা|management/i],
  ["marketing", /মার্কেটিং|marketing/i],
  ["physics", /পদার্থ\s*বিজ্ঞান|physics/i],
  ["chemistry", /রসায়ন|chemistry/i],
  ["cse", /কম্পিউটার\s*সায়েন্স|computer\s*science|\bcse\b/i],
  ["bangla", /বাংলা\s*বিভাগ|\bbangla\b/i],
  ["english", /ইংরেজি\s*বিভাগ|\benglish\b/i],
  ["math", /গণিত\s*বিভাগ|mathematics|\bmath\b/i],
];

// Best-effort machine classification of a notice title. Anything unsure stays
// null (= for everyone) and the admin can fix it during review.
function classifyNotice(rawTitle) {
  // য়/ড়/ঢ় composed (U+09DF etc.) ও decomposed দুই রূপেই আসতে পারে;
  // classification pattern-এর সঙ্গে মেলাতে decomposed রূপে normalize করা হয়।
  const title = bnToEnDigits(String(rawTitle || ""))
    .replace(/\u09df/g, "\u09af\u09bc")
    .replace(/\u09dc/g, "\u09a1\u09bc")
    .replace(/\u09dd/g, "\u09a2\u09bc");
  const lower = title.toLowerCase();
  let courseId = null;
  if (/প্রিলিমিনার[িী]|preliminary/.test(lower)) courseId = "prelim_masters";
  else if (/মাস্টার্স|master'?s|\bmasters\b/.test(lower)) courseId = "masters";
  // "অনার্স প্রফেশনাল" must be recognised BEFORE plain honours.
  else if (/অনার্স\s*\(?প্রফেশনাল|honours\s*professional|professional\s*honours|honors\s*professional/.test(lower)) courseId = "honours_pro";
  else if (/অনার্স|honours|honors/.test(lower)) courseId = "honours";
  else if (/বিবিএস|\bbbs\b/.test(lower)) courseId = "bbs";
  else if (/বিএসসি|\bbsc\b/.test(lower)) courseId = "bsc";
  // BA + BSS together = common Degree notice for both branches.
  else if (/(বিএ(?!স)|\bba\b)/.test(lower) && /(বিএসএস|\bbss\b)/.test(lower)) courseId = "ba,bss";
  else if (/বিএসএস|\bbss\b/.test(lower)) courseId = "bss";
  else if (/বি\.?\s*এড|b\.?\s*ed\b/.test(lower)) courseId = "bed";
  else if (/এলএলবি|\bllb\b/.test(lower)) courseId = "llb";
  else if (/স্নাতক\s*\(?সম্মান|সম্মান\s*শ্রেণি|আন্ডারগ্র/.test(lower)) courseId = "honours";
  else if (/ডিগ্রি|ডিগ্রী|degree|পাস\s*কোর্স|pass\s*course|স্নাতক\s*\(?পাস/.test(lower)) courseId = "degree";
  else if (/বিএ(?![\u0980-\u09FF])|\bba\b/.test(lower)) courseId = "ba";

  let yearNumber = null;
  // Note: JS \b is ASCII-only, so Bengali suffixes (১ম/২য়/৩য়/৪র্থ) are
  // matched literally after bnToEnDigits turned them into 1ম/2য়/3য়/4র্থ.
  // Year only when the ordinal belongs to বর্ষ (২য় রিলিজ স্লিপ is not 2nd year).
  if (/1ম\s*বর্ষ|প্রথম\s*বর্ষ|\b1st\s+year\b|first\s*year/.test(lower)) yearNumber = 1;
  else if (/2য়\s*বর্ষ|দ্বিতীয়\s*বর্ষ|\b2nd\s+year\b|second\s*year/.test(lower)) yearNumber = 2;
  else if (/3য়\s*বর্ষ|তৃতীয়\s*বর্ষ|\b3rd\s+year\b|third\s*year/.test(lower)) yearNumber = 3;
  else if (/4র্থ\s*বর্ষ|চতুর্থ\s*বর্ষ|\b4th\s+year\b|fourth\s*year/.test(lower)) yearNumber = 4;
  else if (/শেষ\s*পর্ব|শেষ\s*বর্ষ|final\s*year/.test(lower)) {
    if (courseId === "masters" || courseId === "prelim_masters") yearNumber = 1;
    else if (courseId === "honours" || courseId === "honours_pro") yearNumber = 4;
    else if (courseId && DEGREE_FAMILY.includes(String(courseId).split(",")[0])) yearNumber = 3;
  }

  let category = "general";
  // Finer student types (Md. 2027-01-02), most specific first so e.g.
  // মানোন্নয়ন ফরম is improvement, not plain form.
  if (/মানোন্নয়ন|মানোন্নয়ন|ইমপ্রুভমেন্ট|\bimprovement\b/.test(lower)) category = "improvement";
  else if (/ইনকোর্স/.test(lower)) category = "incourse";
  else if (/প্রবেশপত্র|admit\s*card/.test(lower)) category = "admit";
  else if (/কেন্দ্র\s*তালিকা|আসন\s*বিন্যাস/.test(lower)) category = "centre";
  else if (/পুনঃমূল্যায়ন|পুনর্মূল্যায়ন|পুনঃমূল্যায়ন|পুনর্মূল্যায়ন|পুনঃনিরীক্ষণ|পুনর্নিরীক্ষণ|re-?scrutiny|\brecheck\b/.test(lower)) category = "recheck";
  else if (/রেজিস্ট্রেশন\s*(কার্ড\s*)?সংশোধন/.test(lower)) category = "registration";
  else if (/সনদ|ট্রান্সক্রিপ্ট|\bcertificate\b|\btranscript\b/.test(lower)) category = "certificate";
  else if (/ভর্তি|মেধা\s*তালিকা|রিলিজ\s*স্লিপ|\badmission\b/.test(lower)) category = "admission";
  else if (/ফলাফল|ফল\s*প্রকাশ|রেজাল্ট|\bresult\b/.test(lower)) category = "result";
  else if (/রুটিন|সময়সূচি|সময়সূচি|স্থগিত|পরীক্ষার\s*তারিখ/.test(lower)) category = "routine";
  else if (/ফরম\s*(পূরণ|পূরন|ফিলাপ)|ফর্ম\s*(পূরণ|পূরন|ফিলাপ)|form\s*fill/.test(lower)) category = "form";
  let departmentId = null;
  for (const [id, pattern] of DEPARTMENT_NAME_PATTERNS) {
    if (pattern.test(title)) { departmentId = id; break; }
  }
  return {
    courseId, departmentId, yearNumber, category,
    audienceLabel: classifyNoticeAudience(rawTitle),
  };
}

// www.nu.ac.bd homepage-এর সব notice table (সাধারণ/পরীক্ষা/ভর্তি) থেকে
// ছাত্র-সংশ্লিষ্ট সব ধরনের নোটিশ ধরার জন্য keyword তালিকা প্রশস্ত রাখা হয়েছে:
// ফলাফল, রুটিন/সময়সূচি, ফরম পূরণ, কেন্দ্র তালিকা, আসন বিন্যাস, মেধা তালিকা,
// প্রবেশপত্র, ইনকোর্স, মৌখিক, পুনঃমূল্যায়ন, সংশোধিত/স্থগিত, রেজিস্ট্রেশন ইত্যাদি।
const NOTICE_KEYWORDS = [
  "নোটিশ", "বিজ্ঞপ্তি", "প্রজ্ঞাপন", "রুটিন", "সময়সূচি", "সময়সূচি", "ফলাফল",
  "রেজাল্ট", "ফরম", "ফর্ম", "পরীক্ষা", "ভর্তি", "কেন্দ্র", "আসন", "মেধা",
  "তালিকা", "স্থগিত", "সংশোধিত", "প্রবেশপত্র", "ইনকোর্স", "মৌখিক",
  "পুনঃমূল্যায়ন", "পুনর্মূল্যায়ন", "রেজিস্ট্রেশন", "সনদ", "সার্কুলার", "ব্যবহারিক", "উপবৃত্তি",
  "notice", "routine", "result", "form", "exam", "admission", "schedule",
  "circular", "postponed", "merit", "seat", "admit", "viva", "certificate",
];
// ছাত্রদের কাজে লাগে না এমন অফিসিয়াল ঘোষণা draft-এ জমা হয় না।
const NOTICE_EXCLUDE_KEYWORDS = [
  "tender", "টেন্ডার", "দরপত্র", "শোকবার্তা", "শোক বার্তা",
  "নিয়োগ বিজ্ঞপ্তি", "নিয়োগ বিজ্ঞপ্তি", "job circular",
  // Press releases / condolence visits are not student notices.
  "সংবাদ বিজ্ঞপ্তি", "শ্রদ্ধা নিবেদন",
];
// Navigation / non-student links that must never become notice drafts.
const NOTICE_NAV_TITLES = [
  "home", "about", "contact", "login", "gallery", "sitemap", "privacy",
  "terms", "হোম", "যোগাযোগ", "আমাদের সম্পর্কে", "লগইন", "ছবি গ্যালারি",
  "ওয়েবমেইল", "webmail", "অফিসার", "কর্মকর্তা", "শিক্ষক তালিকা",
];

function decodeHtmlEntities(text) {
  return String(text || "")
    .replace(/&#(\d+);/g, (_, n) => {
      const code = Number(n);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : " ";
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      const code = parseInt(h, 16);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : " ";
    })
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function cleanNoticeTitle(raw) {
  return decodeHtmlEntities(String(raw || "").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[-–—•·|:]+\s*/, "")
    .trim();
}


// Md. 2027-01-02: ONLY student-needed notices become drafts, for
// Degree/Honours/Master's/Preliminary: admission start/end (incl. merit
// list / release slip), incourse exam notice, form fill-up start/end,
// exam routine/date, result, admit card, exam centre list,
// recheck/re-scrutiny, improvement form, registration-card correction,
// certificate/transcript. Teacher notices, menu/page titles
// (Recent News / Notice, Examination Notice, Admission Service,
// Controller of Examination Office), press releases, centre lists,
// office orders and old archive notices never become drafts.
const STUDENT_NOTICE_EXCLUDE = [
  "শিক্ষক", "টিচার", "teacher", "কর্মকর্তা", "অফিস আদেশ", "শোক",
  "টেন্ডার", "tender", "দরপত্র", "নিয়োগ", "নিয়োগ", "সাংস্কৃতিক",
  "প্রতিযোগিতা", "সাদা উত্তরপত্র", "বিল এন্ট্রি",
  "পদোন্নতি", "প্রফেশনাল", "professional", "এমফিল", "পিএইচডি",
  "পিজিডি", "বি.এড", "বিএড", "এলএলবি", "llb", "সেমিস্টার", "semester",
  "অসদুপায়", "অসদুপায়", "শাস্তি", "সমাবর্তন", "convocation",
  "পরিদর্শন", "inspection", "noc", "passport", "career", "training",
  "প্রশিক্ষণ", "ছুটি", "পরিষ্কার", "ডেঙ্গু", "বহিষ্কার", "শ্রদ্ধা",
  "সমাধি", "ভিসি", "উপাচার্য", "data entry", "blank", "তথ্য প্রেরণ",
  "পত্রকোড এন্ট্রি", "স্পেশাল এডুকেশন", "ফিজিক্যাল এডুকেশন",
  "ক্রিমিনোলজি", "গণমাধ্যম", "থিয়েটার", "থিয়েটার", "cse", "ece",
  "amt", "kmt", "fdt", "thm", "aviation", "সমন্বিত", "স্কিল-বেইজড",
  "অন-ক্যাম্পাস", "সোনালী সেবা", "দ্বৈত ভর্তি", "সিলেবাস",
  "কলেজ কর্তৃপক্ষ", "অধ্যক্ষ", "principal", "invigilator", "ইনভিজিলেটর",
  "রেজিস্ট্রেশন কার্ড ইস্যু",
];
const STUDENT_NOTICE_COURSES = [
  "অনার্স", "স্নাতক (সম্মান", "স্নাতক(সম্মান", "সম্মান) শ্রেণি",
  "সম্মান শ্রেণি", "ডিগ্রি", "ডিগ্রী", "স্নাতক (পাস", "স্নাতক(পাস",
  "পাস) প্রোগ্রাম", "পাস প্রোগ্রাম", "মাস্টার্স", "প্রিলিমিনারি",
  "প্রিলিমিনারী", "আন্ডারগ্র্যাজুয়েট", "আন্ডারগ্রাজুয়েট",
];
const STUDENT_NOTICE_TOPICS = [
  "ভর্তি", "মেধা তালিকা", "রিলিজ স্লিপ",
  "ইনকোর্স পরীক্ষা",
  "ফরম পূরণ", "ফরম পূরন", "ফর্ম পূরণ", "ফর্ম পূরন", "ফরম ফিলাপ",
  "রুটিন", "সময়সূচি", "সময়সূচি", "পরীক্ষার তারিখ", "পরীক্ষা স্থগিত",
  "ফলাফল", "ফল প্রকাশ",
  // Md. approved extra student types 2027-01-02:
  "প্রবেশপত্র", "কেন্দ্র তালিকা",
  "পুনঃমূল্যায়ন", "পুনর্মূল্যায়ন", "পুনঃমূল্যায়ন", "পুনর্মূল্যায়ন",
  "পুনঃনিরীক্ষণ", "পুনর্নিরীক্ষণ", "re-scrutiny", "recheck",
  "মানোন্নয়ন", "মানোন্নয়ন", "ইমপ্রুভমেন্ট", "improvement",
  "রেজিস্ট্রেশন কার্ড সংশোধন", "রেজিস্ট্রেশন সংশোধন",
  "মূল সনদ", "সাময়িক সনদ", "সাময়িক সনদ", "সনদপত্র", "সনদ উত্তোলন",
  "ট্রান্সক্রিপ্ট", "transcript",
];
function noticePubDateMs(url) {
  const s = String(url || "");
  let m = s.match(/pub_date_(\d{2})(\d{2})(\d{4})/i);
  let d, mo, y;
  if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else {
    m = s.match(/(\d{2})[-_.](\d{2})[-_.](\d{4}|\d{2})(?:[^\d]|$)/);
    if (!m) return null;
    d = +m[1]; mo = +m[2]; y = +m[3]; if (y < 100) y += 2000;
  }
  const ms = Date.UTC(y, mo - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return ms;
}
function isStudentNotice(rawTitle, rawUrl, nowMs) {
  const title = String(rawTitle || "").trim();
  if (title.length < 25) return false;
  let bn = 0;
  for (const ch of title) if (ch >= "\u0980" && ch <= "\u09ff") bn++;
  if (bn < 15) return false;
  let pathname = "";
  try { pathname = new URL(String(rawUrl || "")).pathname.toLowerCase(); } catch { return false; }
  // Real NU notices are uploaded PDFs; menu/page links (.php) never qualify.
  if (!pathname.includes("/uploads/")) return false;
  // Recent only: homepage also links years-old archive notices.
  const pub = noticePubDateMs(rawUrl);
  if (pub === null) return false;
  const now = Number(nowMs) || Date.now();
  if (pub < now - 120 * 24 * 60 * 60_000 || pub > now + 7 * 24 * 60 * 60_000) return false;
  const lower = bnToEnDigits(title)
    .replace(/\u09df/g, "\u09af\u09bc")
    .replace(/\u09dc/g, "\u09a1\u09bc")
    .replace(/\u09dd/g, "\u09a2\u09bc")
    .toLowerCase();
  // Marks-entry is college/teacher work unless it is also form fill-up.
  if (/নম্বর/.test(lower) && /এন্ট্রি/.test(lower) && !/ফরম|ফর্ম/.test(lower)) return false;
  const isAdmissionResult = /ভর্তি/.test(lower) && /ফল|মেধা/.test(lower);
  if (/সংবাদ\s*বিজ্ঞপ্তি/.test(lower) && !isAdmissionResult) return false;
  if (STUDENT_NOTICE_EXCLUDE.some((k) => lower.includes(k))) return false;
  if (!STUDENT_NOTICE_TOPICS.some((k) => lower.includes(k)) &&
      !/পরীক্ষা[^।]*বিজ্ঞপ্তি/.test(lower)) return false;
  const strongTopic = /ফরম\s*(পূরণ|পূরন|ফিলাপ)|ফর্ম\s*(পূরণ|পূরন|ফিলাপ)|ফলাফল\s*প্রকাশ|ফল\s*প্রকাশ|রুটিন|ভর্তি\s*বিজ্ঞপ্তি|মেধা\s*তালিকা|ইনকোর্স\s*পরীক্ষা|প্রবেশপত্র|কেন্দ্র\s*তালিকা|পুনঃ?মূল্যায়ন|পুনঃ?মূল্যায়ন|মানোন্নয়ন|মানোন্নয়ন|ট্রান্সক্রিপ্ট/.test(lower);
  if (!STUDENT_NOTICE_COURSES.some((k) => lower.includes(k)) && !strongTopic) return false;
  return true;
}
// Delete auto drafts that are not student notices (junk cleanup), and
// refresh classification of the genuine ones kept. Manual drafts untouched.
async function cleanupJunkNoticeDrafts(env) {
  await ensureV3Schema(env);
  const rows = await env.DB.prepare(
    "SELECT id, title, source_url, dedupe_key, source FROM nu_notices WHERE status = 'draft' LIMIT 1000"
  ).all();
  const keptRows = [], junkIds = [];
  for (const row of rows.results || []) {
    if (row.source !== 'auto' || isStudentNotice(row.title, row.source_url)) keptRows.push(row);
    else junkIds.push(row.id);
  }
  for (const row of keptRows) {
    const cls = classifyNotice(row.title);
    await env.DB.prepare(
      `UPDATE nu_notices SET category = ?, course_id = ?, department_id = ?,
         year_number = ?, audience_label = 'student',
         expires_at = COALESCE(expires_at, ?) WHERE id = ?`
    ).bind(cls.category, cls.courseId, cls.departmentId, cls.yearNumber,
      noticeExpiryDate(cls.category, row.title, ""), row.id)
      .run().catch(() => {});
  }
  let deleted = 0;
  for (let i = 0; i < junkIds.length; i += 50) {
    const chunk = junkIds.slice(i, i + 50);
    const marks = chunk.map(() => "?").join(",");
    await env.DB.prepare(
      `INSERT OR IGNORE INTO declined_items (dedupe_key, kind)
       SELECT dedupe_key, 'nu_notice' FROM nu_notices
       WHERE id IN (${marks}) AND dedupe_key IS NOT NULL AND dedupe_key NOT LIKE 'manual:%'`
    ).bind(...chunk).run().catch(() => {});
    const res = await env.DB.prepare(
      `DELETE FROM nu_notices WHERE id IN (${marks})`
    ).bind(...chunk).run();
    deleted += res.meta?.changes || 0;
  }
  return { ok: true, kept: keptRows.length, deleted, keptTitles: keptRows.map((r) => r.title) };
}

// Extract notice-like anchors from an HTML page. Pure function (testable).
// Tightened (V7): the keyword must be in the TITLE (a URL containing
// "notice" no longer drags in navigation links), the link must stay on
// nu.ac.bd, nav/tender/job links are dropped, and duplicate titles on the
// same page collapse to one candidate.
function parseNoticeAnchors(html, baseUrl) {
  const out = [];
  const seenKeys = new Set();
  const seenTitles = new Set();
  const anchorRe = /<a\s[^>]*?href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = anchorRe.exec(String(html || ""))) !== null && out.length < 200) {
    const href = decodeHtmlEntities(m[1] || m[2] || m[3] || "").trim();
    const title = cleanNoticeTitle(m[4]);
    if (!href || /^(javascript:|mailto:|tel:|#)/i.test(href)) continue;
    if (title.length < 10) continue;
    let absolute;
    try { absolute = new URL(href, baseUrl); } catch { continue; }
    if (!/^https?:$/i.test(absolute.protocol)) continue;
    const host = absolute.hostname.toLowerCase();
    if (host !== "nu.ac.bd" && !host.endsWith(".nu.ac.bd")) continue;
    if (absolute.pathname === "/" || absolute.pathname === "") continue;
    const titleLower = title.toLowerCase();
    if (NOTICE_EXCLUDE_KEYWORDS.some((k) => titleLower.includes(k))) continue;
    if (NOTICE_NAV_TITLES.some((k) => titleLower === k || titleLower.startsWith(k + " "))) continue;
    if (!isStudentNotice(title, absolute.toString())) continue;
    const url = absolute.toString();
    const key = url + "\n" + title;
    const normTitle = normalizeTitle(bnToEnDigits(title));
    if (seenKeys.has(key) || (normTitle && seenTitles.has(normTitle))) continue;
    seenKeys.add(key);
    if (normTitle) seenTitles.add(normTitle);
    out.push({ title: truncateText(title, 300), url });
  }
  return out;
}

// Readable official text from a notice detail page (scripts/nav stripped).
function extractOfficialText(html, maxLen = 4000) {
  let s = String(html || "");
  s = s.replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  const main = s.match(/<main[\s\S]*?<\/main>/i) || s.match(/<article[\s\S]*?<\/article>/i);
  if (main) s = main[0];
  s = s.replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n")
    .replace(/<[^>]*>/g, " ");
  const lines = decodeHtmlEntities(s).split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length >= 3);
  const text = lines.join("\n").trim();
  return text.length > maxLen ? text.slice(0, maxLen) + "…" : text;
}

async function fetchOfficialDetailText(url) {
  try {
    const u = new URL(String(url || ""));
    const host = u.hostname.toLowerCase();
    if (host !== "nu.ac.bd" && !host.endsWith(".nu.ac.bd")) return "";
    if (/\.pdf(\?|$)/i.test(u.pathname + u.search)) return "";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(u.toString(), {
        headers: {
          "User-Agent": "NU Study Hub notice checker (+https://nustudyhub.pages.dev)",
          Accept: "text/html,application/xhtml+xml",
        },
        signal: controller.signal,
      });
      if (!res.ok) return "";
      const type = String(res.headers.get("content-type") || "");
      if (type && !/text\/html|application\/xhtml/i.test(type)) return "";
      const text = extractOfficialText((await res.text()).slice(0, 1_000_000));
      return text.length >= 80 ? text : "";
    } finally {
      clearTimeout(timer);
    }
  } catch { return ""; }
}

let nuFetchInFlight = null;

// Collect notices from the configured NU source page. New notices become
// drafts when review is required, otherwise they publish immediately with a
// targeted push (capped per run so a first big import cannot flood students).
// The admin always gets one summary email + an admin-only alert row.
async function fetchNuNotices(env) {
  if (nuFetchInFlight) return nuFetchInFlight;
  nuFetchInFlight = (async () => {
    const settings = await getSettings(env);
    const sourceUrl = String(settings.nu_notice_source_url || V3_SETTING_DEFAULTS.nu_notice_source_url);
    const reviewRequired = settingBool(settings, "notice_review_required");
    const summary = {
      ok: true, sourceUrl, candidates: 0, inserted: 0,
      drafts: 0, published: 0, pushesSent: 0, emailSent: false,
    };
    // Stamp the attempt first so opportunistic checks do not stampede.
    await setSettings(env, { nu_notice_last_fetch_at: new Date().toISOString() });
    let html = "";
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        const res = await fetch(sourceUrl, {
          headers: {
            "User-Agent": "NU Study Hub notice checker (+https://nustudyhub.pages.dev)",
            Accept: "text/html,application/xhtml+xml",
          },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("source HTTP " + res.status);
        html = (await res.text()).slice(0, 2_000_000);
      } finally {
        clearTimeout(timer);
      }
    } catch (err) {
      // Retry sooner than the normal hourly cadence after a failure.
      await setSettings(env, {
        nu_notice_last_fetch_at: new Date(Date.now() - 50 * 60_000).toISOString(),
      }).catch(() => {});
      // Alert Md. (email + admin alert row), throttled to once per 6 hours
      // so a down NU site cannot spam him.
      try {
        const lastAlert = Date.parse(String(settings.nu_notice_fetch_fail_alert_at || ""));
        if (!Number.isFinite(lastAlert) || Date.now() - lastAlert > 6 * 60 * 60_000) {
          await setSettings(env, {
            nu_notice_fetch_fail_alert_at: new Date().toISOString(),
          });
          await sendBrevoEmail(
            env,
            String(settings.admin_alert_email || ""),
            "NU Study Hub — NU নোটিশ সংগ্রহ ব্যর্থ হচ্ছে",
            `<div style="font-family:sans-serif;padding:16px">` +
            `<h2>NU নোটিশ সংগ্রহ ব্যর্থ</h2>` +
            `<p>উৎস: ${escapeHtmlText(sourceUrl)}</p>` +
            `<p>ত্রুটি: ${escapeHtmlText(String(err?.message || err))}</p>` +
            `<p>সিস্টেম নিজে আবার চেষ্টা করবে। বারবার হলে অ্যাডমিন প্যানেলে ` +
            `নোটিশের উৎস URL যাচাই করুন।</p></div>`
          );
          await recordAdminAlert(
            env, "⚠️ NU নোটিশ সংগ্রহ ব্যর্থ",
            String(err?.message || err), null
          );
        }
      } catch { /* alert is best-effort */ }
      return { ...summary, ok: false, error: String(err?.message || err) };
    }

    const candidates = parseNoticeAnchors(html, sourceUrl);
    summary.candidates = candidates.length;
    // Duplicate guard beyond URL+title: same normalized title already in
    // the DB (any status, incl. rejected) is never re-inserted.
    const existingTitles = new Set();
    try {
      const rows = await env.DB.prepare(
        "SELECT title FROM nu_notices ORDER BY created_at DESC LIMIT 1000"
      ).all();
      for (const r of rows.results || []) {
        existingTitles.add(normalizeTitle(bnToEnDigits(r.title)));
      }
    } catch { /* dedupe_key unique index still guards */ }
    const declinedKeys = new Set();
    try {
      const dRows = await env.DB.prepare(
        "SELECT dedupe_key FROM declined_items WHERE kind = 'nu_notice'"
      ).all();
      for (const r of dRows.results || []) declinedKeys.add(String(r.dedupe_key));
    } catch { /* table may not exist on very first run */ }
    const newNotices = [];
    let detailFetches = 0;
    for (const candidate of candidates) {
      const normTitle = normalizeTitle(bnToEnDigits(candidate.title));
      if (normTitle && existingTitles.has(normTitle)) continue;
      const cls = classifyNotice(candidate.title);
      const dedupeKey = await sha256Hex(candidate.url + "\n" + candidate.title);
      if (declinedKeys.has(dedupeKey)) continue;
      const dupe = await env.DB.prepare(
        "SELECT id FROM nu_notices WHERE dedupe_key = ? LIMIT 1"
      ).bind(dedupeKey).first().catch(() => null);
      if (dupe) { if (normTitle) existingTitles.add(normTitle); continue; }
      // Draft carries the official text as far as it can be fetched.
      let body = "";
      if (detailFetches < 6) {
        detailFetches++;
        body = await fetchOfficialDetailText(candidate.url);
      }
      const id = crypto.randomUUID();
      const status = reviewRequired ? "draft" : "published";
      const res = await env.DB.prepare(
        `INSERT OR IGNORE INTO nu_notices
           (id, source_url, title, body, category, course_id, department_id, year_number,
            status, source, dedupe_key, published_at, audience_label, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'auto', ?, ?, ?, ?)`
      ).bind(
        id, candidate.url, candidate.title, body, cls.category, cls.courseId,
        cls.departmentId, cls.yearNumber, status, dedupeKey,
        status === "published" ? new Date().toISOString() : null,
        cls.audienceLabel,
        noticeExpiryDate(cls.category, candidate.title, body)
      ).run();
      if (res.meta?.changes) {
        summary.inserted++;
        if (status === "draft") summary.drafts++; else summary.published++;
        if (normTitle) existingTitles.add(normTitle);
        newNotices.push({
          id, title: candidate.title, source_url: candidate.url,
          category: cls.category, course_id: cls.courseId,
          department_id: cls.departmentId, year_number: cls.yearNumber, status,
          audience_label: cls.audienceLabel,
        });
      }
    }

    if (newNotices.length) {
      await bumpBootstrapVersion(env).catch(() => {});
      // Targeted push for auto-published notices. First 5 go individually;
      // the rest are grouped into one summary push per audience so a big
      // batch never silently loses its push (and never floods either).
      // Teacher notices publish silently: no individual or grouped push.
      const publishedNew = newNotices.filter(
        (n) => n.status === "published" && noticeAudienceLabel(n) !== "teacher");
      for (const notice of publishedNew.slice(0, 5)) {
        if (await pushForNotice(env, notice)) summary.pushesSent++;
      }
      const rest = publishedNew.slice(5);
      if (rest.length) {
        const groups = new Map();
        for (const notice of rest) {
          const key = [notice.course_id || "", notice.department_id || "",
            notice.year_number || ""].join("|");
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(notice);
        }
        for (const group of groups.values()) {
          await emitPushNotification(env.DB, {
            titleBn: `🔔 আরও ${group.length}টি নতুন NU নোটিশ প্রকাশিত হয়েছে`,
            bodyBn: truncateText(group.map((n) => n.title).join(" • "), 300),
            eventType: "nu_notice",
            targetType: "nu_notice",
            targetId: group[0].id,
            ...audienceFromRow(group[0]),
            env,
            throttleSeconds: 0,
          });
          summary.pushesSent++;
        }
      }
      const listHtml = newNotices.slice(0, 20).map((n) =>
        `<li>[${n.status === "draft" ? "খসড়া — অনুমোদন দরকার" : "প্রকাশিত"} · ${noticeAudienceLabel(n) === "teacher" ? "শিক্ষকের জন্য" : "ছাত্রের জন্য"}] ` +
        `<a href="${escapeHtmlText(n.source_url)}">${escapeHtmlText(n.title)}</a></li>`
      ).join("");
      const email = await sendBrevoEmail(
        env,
        String(settings.admin_alert_email || ""),
        `NU Study Hub — ${newNotices.length}টি নতুন NU নোটিশ পাওয়া গেছে`,
        `<div style="font-family:sans-serif;padding:16px">` +
        `<h2>নতুন NU নোটিশ (${newNotices.length}টি)</h2><ul>${listHtml}</ul>` +
        `<p>অ্যাডমিন প্যানেলের “NU নোটিশ” অংশ থেকে যাচাই করে অনুমোদন করুন: ` +
        `<a href="https://nustudyhub.pages.dev/admin">nustudyhub.pages.dev/admin</a></p></div>`
      );
      summary.emailSent = email.sent;
      await recordAdminAlert(
        env,
        `🛎️ ${newNotices.length}টি নতুন NU নোটিশ`,
        newNotices[0].title,
        newNotices[0].id
      );
    }
    return summary;
  })();
  try {
    return await nuFetchInFlight;
  } finally {
    nuFetchInFlight = null;
  }
}

// Opportunistic hourly check from the public notices endpoint (Pages has no
// cron). Uses waitUntil when available so the response is never blocked.
async function maybeFetchNuNoticesOpportunistic(env, ctx) {
  try {
    const settings = await getSettings(env);
    const last = Date.parse(String(settings.nu_notice_last_fetch_at || ""));
    if (Number.isFinite(last) && Date.now() - last < 60 * 60_000) return false;
    const job = (async () => {
      await fetchNuNotices(env).catch(() => null);
      await fetchGovJobs(env).catch(() => null);
      // Form reminders also run opportunistically (no cron on Pages),
      // at most once every 6 hours; each threshold still sends only once.
      try {
        const lastRun = Date.parse(String(settings.form_reminder_last_run_at || ""));
        if (!Number.isFinite(lastRun) || Date.now() - lastRun > 6 * 60 * 60_000) {
          await setSettings(env, { form_reminder_last_run_at: new Date().toISOString() });
          await runFormReminders(env);
        }
      } catch { /* reminders are best-effort */ }
    })();
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(job);
    // Without waitUntil the promise still runs best-effort; it is not awaited
    // so the student response stays fast.
    return true;
  } catch {
    return false;
  }
}

// Form-fill reminders 7/3/1 days before the event date (with catch-up if an
// event was created inside a window), each threshold sent only once.
async function runFormReminders(env) {
  await ensureV3Schema(env);
  const todayBd = bdTodayStr();
  const rows = await env.DB.prepare(
    `SELECT * FROM exam_events
     WHERE type = 'form' AND date(event_date) >= date(?)
       AND date(event_date) <= date(?, '+7 days')
     ORDER BY event_date ASC LIMIT 100`
  ).bind(todayBd, todayBd).all();
  let sent = 0;
  const todayMs = Date.parse(todayBd + "T00:00:00Z");
  for (const ev of rows.results || []) {
    const eventDay = Date.parse(String(ev.event_date).slice(0, 10) + "T00:00:00Z");
    if (!Number.isFinite(eventDay)) continue;
    const diffDays = Math.round((eventDay - todayMs) / 86_400_000);
    let threshold = 0;
    if (diffDays <= 1 && !Number(ev.reminded_1)) threshold = 1;
    else if (diffDays <= 3 && !Number(ev.reminded_3)) threshold = 3;
    else if (diffDays <= 7 && !Number(ev.reminded_7)) threshold = 7;
    if (!threshold) continue;
    const whenText = diffDays <= 0 ? "আজই" : diffDays === 1 ? "আগামীকাল" : `আর ${diffDays} দিন পর`;
    await emitPushNotification(env.DB, {
      titleBn: `📝 ফরম পূরণের সময় মনে করিয়ে দিচ্ছি — ${whenText}`,
      bodyBn: truncateText(ev.title, 180),
      eventType: "form_reminder",
      targetType: "exam_event",
      targetId: ev.id,
      ...audienceFromRow(ev),
      env,
      throttleSeconds: 0,
    });
    const flags = threshold === 1
      ? "reminded_7 = 1, reminded_3 = 1, reminded_1 = 1"
      : threshold === 3
        ? "reminded_7 = 1, reminded_3 = 1"
        : "reminded_7 = 1";
    await env.DB.prepare(`UPDATE exam_events SET ${flags} WHERE id = ?`).bind(ev.id).run();
    sent++;
  }
  return { remindersSent: sent };
}

async function runScheduledJobs(env) {
  const notices = await fetchNuNotices(env).catch((err) => ({
    ok: false, error: String(err?.message || err),
  }));
  const jobs = await fetchGovJobs(env).catch((err) => ({
    ok: false, error: String(err?.message || err),
  }));
  const reminders = await runFormReminders(env).catch((err) => ({
    remindersSent: 0, error: String(err?.message || err),
  }));
  return { ok: true, notices, jobs, ...reminders };
}


// ---------- Government job collection (official sources only) ----------
// Sources: BPSC (bpsc.gov.bd), Teletalk Alljobs government list
// (alljobs.teletalk.com.bd — the official application portal used by
// ministries/directorates), plus admin-added *.gov.bd pages. Private or
// third-party job sites are never fetched. Collected jobs arrive as
// DRAFTS; Md. approves before students see them. New drafts trigger an
// admin email + admin push alert.
const GOV_JOB_DEFAULT_SOURCES = [
  { name: "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)", url: "https://www.bpsc.gov.bd/", type: "bpsc" },
  { name: "Teletalk Alljobs (সরকারি)", url: "https://alljobs.teletalk.com.bd/jobs/government", type: "alljobs" },
];

function extractDeadlineNear(text) {
  const s = bnToEnDigits(String(text || ""));
  const iso = s.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/);
  if (iso) {
    const d = `${iso[1]}-${iso[2].padStart(2, "0")}-${iso[3].padStart(2, "0")}`;
    if (isValidDateStr(d)) return d;
  }
  const dmy = s.match(/\b(\d{1,2})[/.](\d{1,2})[/.](20\d{2})\b/);
  if (dmy) {
    const d = `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    if (isValidDateStr(d)) return d;
  }
  return null;
}

// Teletalk Alljobs government list: organization cards with
// "Openings: N" and a "View job" link to /jobs/government/<id>.
// Defensive parsing: org name from the anchor text when meaningful,
// otherwise from the nearest heading before the link.
function parseAlljobsAnchors(html, baseUrl) {
  const out = [];
  const seen = new Set();
  const src = String(html || "");
  const anchorRe = /<a\s[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = anchorRe.exec(src)) !== null && out.length < 80) {
    const href = decodeHtmlEntities(m[1] || m[2] || "").trim();
    let absolute;
    try { absolute = new URL(href, baseUrl); } catch { continue; }
    const idMatch = absolute.pathname.match(/\/jobs\/government\/(\d+)\/?$/);
    if (!idMatch) continue;
    if (seen.has(idMatch[1])) continue;
    seen.add(idMatch[1]);
    let org = cleanNoticeTitle(m[3]);
    if (!org || /^view job$/i.test(org) || org.length < 3) {
      const before = src.slice(Math.max(0, m.index - 2500), m.index);
      const headings = [...before.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)];
      org = headings.length ? cleanNoticeTitle(headings[headings.length - 1][1]) : "";
    }
    const near = src.slice(Math.max(0, m.index - 800), m.index + 800);
    const openings = near.match(/Openings?:\s*(\d+)/i) || near.match(/শূন্যপদ[:\s]*([০-৯\d]+)/);
    const bodyParts = [];
    if (openings) bodyParts.push(`শূন্যপদ: ${bnToEnDigits(openings[1])}টি (Teletalk Alljobs তালিকা অনুযায়ী)`);
    bodyParts.push("আবেদন ও বিস্তারিত অফিসিয়াল Teletalk Alljobs পেজে দেখুন।");
    out.push({
      title: org ? `${org} — সরকারি চাকরির বিজ্ঞপ্তি` : "সরকারি চাকরির বিজ্ঞপ্তি (Teletalk Alljobs)",
      organization: org || "Teletalk Alljobs",
      deadline: extractDeadlineNear(cleanNoticeTitle(near)),
      applyUrl: absolute.toString(),
      sourceUrl: absolute.toString(),
      body: bodyParts.join("\n"),
    });
  }
  return out;
}

// Generic official-page parser (BPSC homepage, ministry/directorate
// pages): recruitment-looking anchors that stay on official hosts.
function parseGovJobAnchors(html, baseUrl, orgName) {
  const out = [];
  const seen = new Set();
  const anchorRe = /<a\s[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = anchorRe.exec(String(html || ""))) !== null && out.length < 60) {
    const href = decodeHtmlEntities(m[1] || m[2] || "").trim();
    const title = cleanNoticeTitle(m[3]);
    if (!href || /^(javascript:|mailto:|tel:|#)/i.test(href)) continue;
    if (title.length < 12) continue;
    let absolute;
    try { absolute = new URL(href, baseUrl); } catch { continue; }
    if (!isOfficialGovUrl(absolute.toString())) continue;
    if (absolute.pathname === "/" || absolute.pathname === "") continue;
    const lower = title.toLowerCase();
    if (/tender|টেন্ডার|দরপত্র|শোক|ফলাফল|result|admit|প্রবেশপত্র|রুটিন|routine/.test(lower)) continue;
    const isJob = /নিয়োগ|নিয়োগ|recruitment|non-?cadre|নন-ক্যাডার|vacancy|শূন্য পদ/.test(lower) ||
      (/বিসিএস|\bbcs\b/.test(lower) && /বিজ্ঞপ্তি|circular/.test(lower)) ||
      (/বিজ্ঞপ্তি|circular/.test(lower) && /পদ|চাকরি|job/.test(lower));
    if (!isJob) continue;
    const url = absolute.toString();
    const key = url + "\n" + title;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      title: truncateText(title, 300),
      organization: orgName || absolute.hostname,
      deadline: extractDeadlineNear(title),
      applyUrl: url,
      sourceUrl: url,
      body: "মূল বিজ্ঞপ্তি অফিসিয়াল ওয়েবসাইটে দেখুন।",
    });
  }
  return out;
}

let govJobsFetchInFlight = null;

async function fetchGovJobs(env) {
  if (govJobsFetchInFlight) return govJobsFetchInFlight;
  govJobsFetchInFlight = (async () => {
    const settings = await getSettings(env);
    const summary = { ok: true, inserted: 0, drafts: 0, emailSent: false, sources: [] };
    if (!settingBool(settings, "job_collect_enabled")) {
      return { ...summary, ok: true, skipped: "disabled" };
    }
    await ensureV3Schema(env);
    // Stamp first so opportunistic checks do not stampede.
    await setSettings(env, { job_last_fetch_at: new Date().toISOString() });
    const sources = [...GOV_JOB_DEFAULT_SOURCES];
    for (const url of parseJobSources(settings.job_sources)) {
      let host = url;
      try { host = new URL(url).hostname; } catch { /* keep raw */ }
      sources.push({ name: host, url, type: "gov" });
    }
    const existingTitles = new Set();
    try {
      const rows = await env.DB.prepare(
        "SELECT title, organization FROM job_circulars ORDER BY created_at DESC LIMIT 1000"
      ).all();
      for (const r of rows.results || []) {
        existingTitles.add(normalizeTitle(bnToEnDigits(r.title)));
      }
    } catch { /* dedupe_key still guards */ }
    const declinedJobKeys = new Set();
    try {
      const dRows = await env.DB.prepare(
        "SELECT dedupe_key FROM declined_items WHERE kind = 'job'"
      ).all();
      for (const r of dRows.results || []) declinedJobKeys.add(String(r.dedupe_key));
    } catch { /* table may not exist on very first run */ }
    const newJobs = [];
    for (const source of sources) {
      const sourceSummary = { name: source.name, url: source.url, ok: false, candidates: 0, inserted: 0 };
      summary.sources.push(sourceSummary);
      let html = "";
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        try {
          const res = await fetch(source.url, {
            headers: {
              "User-Agent": "NU Study Hub job checker (+https://nustudyhub.pages.dev)",
              Accept: "text/html,application/xhtml+xml",
            },
            signal: controller.signal,
          });
          if (!res.ok) throw new Error("source HTTP " + res.status);
          html = (await res.text()).slice(0, 2_000_000);
        } finally {
          clearTimeout(timer);
        }
      } catch (err) {
        sourceSummary.error = String(err?.message || err);
        continue;
      }
      sourceSummary.ok = true;
      const candidates = source.type === "alljobs"
        ? parseAlljobsAnchors(html, source.url)
        : parseGovJobAnchors(html, source.url, source.name);
      sourceSummary.candidates = candidates.length;
      for (const candidate of candidates) {
        if (summary.inserted >= 80) break;
        const normTitle = normalizeTitle(bnToEnDigits(candidate.title));
        if (normTitle && existingTitles.has(normTitle)) continue;
        const dedupeKey = await sha256Hex(candidate.sourceUrl + "\n" + candidate.title);
        if (declinedJobKeys.has(dedupeKey)) continue;
        const id = crypto.randomUUID();
        const res = await env.DB.prepare(
          `INSERT OR IGNORE INTO job_circulars
             (id, title, organization, deadline, apply_url, body, status, source, source_url, dedupe_key)
           VALUES (?, ?, ?, ?, ?, ?, 'draft', 'auto', ?, ?)`
        ).bind(
          id, candidate.title, candidate.organization || "",
          candidate.deadline || null, candidate.applyUrl || "",
          candidate.body || "", candidate.sourceUrl || null, dedupeKey
        ).run();
        if (res.meta?.changes) {
          summary.inserted++;
          summary.drafts++;
          sourceSummary.inserted++;
          if (normTitle) existingTitles.add(normTitle);
          newJobs.push({ id, ...candidate, sourceName: source.name });
        }
      }
    }
    if (newJobs.length) {
      await bumpBootstrapVersion(env).catch(() => {});
      const listHtml = newJobs.slice(0, 20).map((j) =>
        `<li>[খসড়া — অনুমোদন দরকার] <a href="${escapeHtmlText(j.sourceUrl || j.applyUrl || "")}">${escapeHtmlText(j.title)}</a> (${escapeHtmlText(j.sourceName)})</li>`
      ).join("");
      const email = await sendBrevoEmail(
        env,
        String(settings.admin_alert_email || ""),
        `NU Study Hub — ${newJobs.length}টি নতুন সরকারি চাকরির খসড়া এসেছে`,
        `<div style="font-family:sans-serif;padding:16px">` +
        `<h2>নতুন সরকারি চাকরি (${newJobs.length}টি খসড়া)</h2><ul>${listHtml}</ul>` +
        `<p>অ্যাডমিন প্যানেলের “চাকরির বিজ্ঞপ্তি” অংশ থেকে যাচাই করে অনুমোদন করুন: ` +
        `<a href="https://nustudyhub.pages.dev/admin">nustudyhub.pages.dev/admin</a></p></div>`
      );
      summary.emailSent = email.sent;
      await recordAdminAlert(
        env,
        `💼 ${newJobs.length}টি নতুন সরকারি চাকরির খসড়া`,
        newJobs[0].title,
        newJobs[0].id,
        "job"
      );
    }
    return summary;
  })();
  try {
    return await govJobsFetchInFlight;
  } finally {
    govJobsFetchInFlight = null;
  }
}

// Opportunistic hourly job check (Pages has no cron), like notices.
async function maybeFetchGovJobsOpportunistic(env, ctx) {
  try {
    const settings = await getSettings(env);
    if (!settingBool(settings, "job_collect_enabled")) return false;
    const last = Date.parse(String(settings.job_last_fetch_at || ""));
    if (Number.isFinite(last) && Date.now() - last < 60 * 60_000) return false;
    const job = fetchGovJobs(env).catch(() => null);
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(job);
    return true;
  } catch {
    return false;
  }
}

async function pushForJob(env, job) {
  await emitPushNotification(env.DB, {
    titleBn: "💼 নতুন সরকারি চাকরির বিজ্ঞপ্তি",
    bodyBn: truncateText(
      `${job.title}${job.deadline ? " — আবেদনের শেষ তারিখ: " + String(job.deadline).slice(0, 10) : ""}`,
      220),
    eventType: "job",
    targetType: "job",
    targetId: job.id,
    audienceType: "all",
    env,
    throttleSeconds: 0,
  });
}

function publicJobView(r) {
  return {
    id: r.id, title: r.title, organization: r.organization || "",
    deadline: r.deadline || null, applyUrl: r.apply_url || "",
    sourceUrl: r.source_url || r.apply_url || "",
    body: truncateText(r.body || "", 2000), createdAt: r.created_at,
    publishedAt: r.published_at || null,
    // Govt job circulars are always for students (correction 41 badge).
    audienceLabel: "student",
  };
}

function adminJobView(r) {
  return {
    ...publicJobView(r),
    body: r.body || "",
    status: r.status || "published",
    source: r.source || "manual",
  };
}


// ---------- Exam-year badge (সাল badge) ----------
// For book/suggestion/super_suggestion materials, each QA item gains
// examYears when the same question appears in a past_question material of the
// same subject. Year sources, most specific first: the past-question chapter
// number (admin stores the exam year there, e.g. 2023), chapter title/intro,
// material title/description/body, and a year written inside the question.
// Never applied to past_question/model_test/incourse. Subject-scoped + capped.
function extractExamYears(text) {
  const years = new Set();
  const normalized = bnToEnDigits(String(text || ""));
  const re = /\b(20[1-3]\d)\b/g;
  let m;
  while ((m = re.exec(normalized)) !== null) {
    const year = Number(m[1]);
    if (year >= 2010 && year <= 2035) years.add(year);
  }
  return years;
}

function normalizeQuestionForMatch(text) {
  return normalizeTitle(bnToEnDigits(String(text || "")))
    .replace(/\b20[1-3]\d\b/g, " ")
    .replace(/^\d+\s+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function attachExamYears(env, material, qaPages) {
  try {
    const category = String(material?.category || "");
    const isBook = category === "book";
    const isSuggestion = category === "suggestion" || category === "super_suggestion";
    if (!isBook && !isSuggestion) return;
    if (!Array.isArray(qaPages) || !qaPages.length) return;
    const settings = await getSettings(env);
    if (isBook && !settingBool(settings, "year_badge_book")) return;
    if (isSuggestion && !settingBool(settings, "year_badge_suggestion")) return;

    const pqMaterials = await env.DB.prepare(
      `SELECT id, title_bn, description_bn, body_text_bn FROM materials
       WHERE subject_id = ? AND category = 'past_question'
         AND is_published = 1
         AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'
       LIMIT 20`
    ).bind(material.subject_id).all();
    const pqRows = pqMaterials.results || [];
    if (!pqRows.length) return;
    const materialYears = new Map();
    for (const row of pqRows) {
      materialYears.set(String(row.id), extractExamYears(
        [row.title_bn, row.description_bn, row.body_text_bn].join(" ")
      ));
    }
    const pqIds = pqRows.map((r) => String(r.id));
    const placeholders = pqIds.map(() => "?").join(",");
    const chapters = await env.DB.prepare(
      `SELECT id, material_id, chapter_number, title_bn, intro_bn
       FROM material_chapters WHERE material_id IN (${placeholders}) LIMIT 200`
    ).bind(...pqIds).all();
    const chapterYears = new Map();
    for (const ch of chapters.results || []) {
      let years = new Set();
      const chapterNumber = Number(ch.chapter_number);
      if (chapterNumber >= 2010 && chapterNumber <= 2035) years.add(chapterNumber);
      if (!years.size) years = extractExamYears([ch.title_bn, ch.intro_bn].join(" "));
      if (!years.size) years = materialYears.get(String(ch.material_id)) || new Set();
      chapterYears.set(String(ch.id), years);
    }
    if (!chapterYears.size) return;
    const chapterIds = [...chapterYears.keys()];
    const qaPlaceholders = chapterIds.map(() => "?").join(",");
    const pqPages = await env.DB.prepare(
      `SELECT chapter_id, qa_json FROM material_qa_pages
       WHERE chapter_id IN (${qaPlaceholders}) LIMIT 300`
    ).bind(...chapterIds).all();

    const yearsByQuestion = new Map();
    for (const page of pqPages.results || []) {
      const pageYears = chapterYears.get(String(page.chapter_id)) || new Set();
      let items = [];
      try { items = JSON.parse(page.qa_json || "[]"); } catch { items = []; }
      if (!Array.isArray(items)) continue;
      for (const item of items.slice(0, 200)) {
        const key = normalizeQuestionForMatch(item?.question);
        if (!key) continue;
        const years = new Set([...pageYears, ...extractExamYears(item?.question)]);
        if (!years.size) continue;
        if (!yearsByQuestion.has(key)) yearsByQuestion.set(key, new Set());
        for (const y of years) yearsByQuestion.get(key).add(y);
      }
    }
    if (!yearsByQuestion.size) return;

    for (const page of qaPages) {
      let items = [];
      try { items = JSON.parse(page.qa_json || "[]"); } catch { continue; }
      if (!Array.isArray(items)) continue;
      let changed = false;
      for (const item of items) {
        if (!item || typeof item !== "object") continue;
        const matched = yearsByQuestion.get(normalizeQuestionForMatch(item.question));
        const years = new Set([...(matched || []), ...extractExamYears(item.question)]);
        // A year printed inside the book question alone is also a badge,
        // but only when the question matched a past paper OR the year is
        // explicitly tagged; plain years in prose would be noise. The match
        // check above already covers tagged past questions; keep it strict:
        if (!matched || !years.size) continue;
        item.examYears = [...years].sort((a, b) => b - a);
        changed = true;
      }
      if (changed) page.qa_json = JSON.stringify(items);
    }
  } catch { /* badge is decorative; never break material detail */ }
}

// ---------- Version 3 public API ----------
let noticeAudienceEnsured = false;
async function ensureNoticeAudienceColumns(env) {
  if (noticeAudienceEnsured) return;
  for (const sql of [
    "ALTER TABLE notices ADD COLUMN course_id TEXT",
    "ALTER TABLE notices ADD COLUMN department_id TEXT",
    "ALTER TABLE notices ADD COLUMN year_number INTEGER",
    "ALTER TABLE notices ADD COLUMN expires_at TEXT",
  ]) {
    try { await env.DB.prepare(sql).run(); } catch { /* exists */ }
  }
  noticeAudienceEnsured = true;
}

function audienceWhereClause(url) {
  const courseId = String(url.searchParams.get("courseId") || "").trim();
  const departmentId = String(url.searchParams.get("departmentId") || "").trim();
  const yearNumber = Number(url.searchParams.get("yearNumber") || 0);
  const clauses = [];
  const binds = [];
  if (courseId) {
    const m = audienceCourseMatchSql("course_id", courseId);
    clauses.push(m.sql); binds.push(...m.binds);
  }
  if (departmentId) {
    const m = audienceDeptMatchSql("department_id", departmentId);
    clauses.push(m.sql); binds.push(...m.binds);
  }
  if (yearNumber > 0) { clauses.push("(year_number IS NULL OR year_number = ?)"); binds.push(yearNumber); }
  return { where: clauses.length ? " AND " + clauses.join(" AND ") : "", binds };
}

function publicNoticeView(row) {
  return {
    id: row.id,
    title: row.title,
    body: truncateText(row.body || "", 2000),
    sourceUrl: row.source_url || null,
    category: row.category || "general",
    courseId: row.course_id || null,
    departmentId: row.department_id || null,
    yearNumber: Number(row.year_number) > 0 ? Number(row.year_number) : null,
    publishedAt: row.published_at || null,
    expiresAt: row.expires_at || null,
    audienceLabel: noticeAudienceLabel(row),
  };
}

// Own-profile rank for notice sorting (Md. 2027-01-02): a student's own
// course+department+year notices come first, everyone else's below.
// Null audience fields mean "for everyone" and rank in the middle.
function noticeProfileScore(notice, profile) {
  if (!profile || !profile.courseId) return 0;
  let score = 0;
  const courses = String(notice.courseId || "").split(",").filter(Boolean);
  if (!courses.length) score += 10;
  else if (courses.includes(profile.courseId)) score += 30;
  else if (courses.includes("degree") &&
           DEGREE_FAMILY.includes(profile.courseId)) score += 30;
  else if (profile.courseId === "degree" &&
           courses.some((c) => DEGREE_FAMILY.includes(c))) score += 30;
  if (!notice.departmentId) score += 3;
  else if (profile.departmentId &&
           notice.departmentId === profile.departmentId) score += 9;
  if (!notice.yearNumber) score += 1;
  else if (profile.yearNumber &&
           notice.yearNumber === profile.yearNumber) score += 3;
  return score;
}

async function handleV3PublicRoutes(request, env, path, url, ctx) {
  // Cheap freshness check for the app's phone cache: settings row only,
  // never queries materials. Compare with bootstrap.version; refetch the
  // full bootstrap only when this number has changed.
  if (request.method === "GET" && path === "bootstrap-version") {
    return json({
      ok: true,
      version: await getBootstrapVersion(env),
      generatedAt: new Date().toISOString(),
    });
  }
  if (request.method === "GET" && path === "app-config") {
    return json({ ok: true, config: await publicAppConfig(env) }, 200, 60);
  }

  if (request.method === "GET" && path === "notices") {
    await ensureV3Schema(env);
    await ensureNoticeAudienceColumns(env);
    // Background hourly NU check; response is not blocked.
    await maybeFetchNuNoticesOpportunistic(env, ctx);
    // Legacy scope params (courseId/departmentId/yearNumber) FILTER to
    // that audience, as older app versions expect. Profile params
    // (pCourseId/...) do not filter: every notice returns, the
    // student's own course+department+year first (Md. 2027-01-02).
    // Filter params (fCourseId/fYearNumber/category) are the simple
    // বাছাই filter for guests.
    const aud = audienceWhereClause(url);
    const profile = {
      courseId: String(url.searchParams.get("pCourseId") || "").trim(),
      departmentId: String(url.searchParams.get("pDepartmentId") || "").trim(),
      yearNumber: Number(url.searchParams.get("pYearNumber") || 0) || null,
    };
    const fCourse = String(url.searchParams.get("fCourseId") || "").trim();
    const fYear = Number(url.searchParams.get("fYearNumber") || 0);
    const fCategory = String(url.searchParams.get("category") || "").trim();
    const today = bdTodayStr();
    const [nuRows, legacyRows] = await Promise.all([
      env.DB.prepare(
        `SELECT id, title, body, source_url, category, course_id, department_id,
                year_number, published_at, created_at, audience_label, expires_at
         FROM nu_notices WHERE status = 'published'${aud.where}
           AND (expires_at IS NULL OR date(expires_at) >= date(?))
         ORDER BY COALESCE(published_at, created_at) DESC LIMIT 100`
      ).bind(...aud.binds, today).all(),
      env.DB.prepare(
        `SELECT id, title_bn AS title, body_bn AS body, published_at,
                course_id, department_id, year_number, expires_at
         FROM notices WHERE is_published = 1${aud.where}
           AND (expires_at IS NULL OR date(expires_at) >= date(?))
         ORDER BY published_at DESC LIMIT 100`
      ).bind(...aud.binds, today).all().catch(() => ({ results: [] })),
    ]);
    let notices = [
      ...(nuRows.results || []).map(publicNoticeView),
      ...(legacyRows.results || []).map((row) => publicNoticeView({
        ...row, source_url: null, category: "general",
      })),
    ];
    if (fCourse) {
      notices = notices.filter((n) => {
        const cs = String(n.courseId || "").split(",").filter(Boolean);
        return !cs.length || cs.includes(fCourse) ||
          (cs.includes("degree") && DEGREE_FAMILY.includes(fCourse)) ||
          (fCourse === "degree" &&
            cs.some((c) => DEGREE_FAMILY.includes(c)));
      });
    }
    if (fYear > 0) {
      notices = notices.filter(
        (n) => !n.yearNumber || n.yearNumber === fYear);
    }
    if (NOTICE_CATEGORIES.includes(fCategory)) {
      notices = notices.filter((n) => n.category === fCategory);
    }
    notices.sort((a, b) =>
      noticeProfileScore(b, profile) - noticeProfileScore(a, profile) ||
      String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")));
    return json({ ok: true, notices: notices.slice(0, 100) }, 200, 60);
  }

  if (request.method === "GET" && path === "jobs") {
    await ensureV3Schema(env);
    await maybeFetchGovJobsOpportunistic(env, ctx).catch(() => {});
    const rows = await env.DB.prepare(
      `SELECT id, title, organization, deadline, apply_url, body, created_at,
              source_url, published_at
       FROM job_circulars
       WHERE COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'
         AND (deadline IS NULL OR TRIM(deadline) = '' OR date(deadline) >= date(?))
       ORDER BY (deadline IS NULL OR TRIM(deadline) = '') ASC, deadline ASC, created_at DESC
       LIMIT 50`
    ).bind(bdTodayStr()).all();
    return json({
      ok: true,
      jobs: (rows.results || []).map(publicJobView),
    }, 200, 120);
  }

  if (request.method === "GET" && path === "events") {
    await ensureV3Schema(env);
    const aud = audienceWhereClause(url);
    const rows = await env.DB.prepare(
      `SELECT id, type, title, course_id, department_id, year_number, event_date, body
       FROM exam_events
       WHERE date(event_date) >= date(?)${aud.where}
       ORDER BY event_date ASC LIMIT 50`
    ).bind(bdTodayStr(), ...aud.binds).all();
    return json({
      ok: true,
      events: (rows.results || []).map((r) => ({
        id: r.id, type: r.type, title: r.title,
        courseId: r.course_id || null, departmentId: r.department_id || null,
        yearNumber: Number(r.year_number) > 0 ? Number(r.year_number) : null,
        eventDate: r.event_date, body: truncateText(r.body || "", 1000),
      })),
    }, 200, 120);
  }

  if (request.method === "POST" && path === "support/waitlist") {
    await ensureV3Schema(env);
    const body = await readJson(request).catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "সঠিক ইমেইল দিন" }, 400);
    }
    const rlKey = "waitlist:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 20, 60 * 60_000)) {
      return json({ error: "অনেকবার চেষ্টা হয়েছে, পরে আবার চেষ্টা করুন" }, 429);
    }
    recordRateHit(rlKey, 60 * 60_000);
    await env.DB.prepare(
      "INSERT INTO support_waitlist (id, email, topic, query) VALUES (?, ?, ?, ?)"
    ).bind(
      crypto.randomUUID(), email,
      truncateText(String(body.topic || "").trim(), 60),
      truncateText(String(body.query || "").trim(), 300),
    ).run();
    return json({ ok: true });
  }
  if (request.method === "POST" && path === "error-reports") {
    const settings = await getSettings(env);
    if (!settingBool(settings, "error_report_enabled")) {
      return json({ error: "মতামত দেওয়ার সুবিধা এখন বন্ধ আছে" }, 403);
    }
    const rlKey = "error-report:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 10, 60 * 60_000)) {
      return json({ error: "অনেকবার পাঠানো হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    recordRateHit(rlKey, 60 * 60_000);
    const tooLarge = bodyTooLarge(request, 16384);
    if (tooLarge) return tooLarge;
    const body = await readJson(request).catch(() => ({}));
    const question = truncateText(String(body.question || "").trim(), 1000);
    const reason = truncateText(String(body.reason || "").trim(), 200);
    const details = truncateText(String(body.details || "").trim(), 2000);
    if (!question && !reason && !details) {
      return json({ error: "আপনার মতামত লিখুন" }, 400);
    }
    const authUser = await requireUser(request, env).catch(() => null);
    const id = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO error_reports (id, material_id, chapter_id, question, reason, details, user_id, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'open')`
    ).bind(
      id,
      String(body.materialId || "").trim().slice(0, 128) || null,
      String(body.chapterId || "").trim().slice(0, 128) || null,
      question, reason, details,
      authUser ? String(authUser.id) : null
    ).run();
    await recordAdminAlert(
      env, "💬 ছাত্রের নতুন মতামত এসেছে",
      truncateText(details || reason || question, 180), id, "error_report"
    );
    return json({ ok: true, id });
  }

  if (request.method === "POST" && path === "rating-clicked") {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    await ensureV3Schema(env);
    await env.DB.prepare(
      "UPDATE users SET rating_clicked_at = datetime('now') WHERE id = ?"
    ).bind(String(authUser.id)).run();
    return json({ ok: true });
  }

  // External cron entry point (Pages has no built-in cron). Admin key required.
  if (request.method === "POST" && path === "cron/run") {
    if (!isAdminAuthorized(request, env)) {
      return json({ error: "Unauthorized admin key" }, 401);
    }
    return json(await runScheduledJobs(env));
  }

  return null;
}

// ---------- Version 3 admin API (inside the existing admin-auth block) ----------
function adminNoticeView(row) {
  return {
    ...publicNoticeView(row),
    body: row.body || "",
    status: row.status,
    source: row.source,
    createdAt: row.created_at,
  };
}

async function handleV3AdminRoutes(request, env, path, url) {
  // Unreviewed counts for the admin popup/banner (polled by the panel).
  if (path === "admin/pending-counts" && request.method === "GET") {
    await ensureV3Schema(env);
    const [nuRow, jobRow] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS total FROM nu_notices WHERE status = 'draft'").first(),
      env.DB.prepare(
        "SELECT COUNT(*) AS total FROM job_circulars WHERE COALESCE(NULLIF(TRIM(status), ''), 'published') = 'draft'"
      ).first(),
    ]);
    const nuDrafts = Number(nuRow?.total || 0);
    const jobDrafts = Number(jobRow?.total || 0);
    return json({ ok: true, nuDrafts, jobDrafts, total: nuDrafts + jobDrafts });
  }
  // Legacy manual notices (notices table) for the combined published list.
  if (path === "admin/notices" && request.method === "GET") {
    await ensureNoticeAudienceColumns(env).catch(() => {});
    const rows = await env.DB.prepare(
      "SELECT * FROM notices ORDER BY published_at DESC LIMIT 100"
    ).all().catch(() => ({ results: [] }));
    return json({
      ok: true,
      notices: (rows.results || []).map((r) => ({
        id: r.id, title: r.title_bn || "", body: r.body_bn || "",
        isPublished: !!Number(r.is_published),
        publishedAt: r.published_at || null,
        courseId: r.course_id || null, departmentId: r.department_id || null,
        yearNumber: Number(r.year_number) > 0 ? Number(r.year_number) : null,
        audienceLabel: classifyNoticeAudience(r.title_bn || "", r.body_bn || ""),
      })),
    });
  }
  // Decline = delete the row. For auto-collected items the dedupe_key is
  // kept in declined_items so the collector never re-adds the same item.
  const declineNuMatch = path.match(/^admin\/nu-notices\/([^/]+)(?:\/decline)?$/);
  if (declineNuMatch && (request.method === "DELETE" ||
      (request.method === "POST" && path.endsWith("/decline")))) {
    await ensureV3Schema(env);
    const id = decodeId(declineNuMatch[1]);
    await env.DB.prepare(
      `INSERT OR IGNORE INTO declined_items (dedupe_key, kind)
       SELECT dedupe_key, 'nu_notice' FROM nu_notices
       WHERE id = ? AND dedupe_key IS NOT NULL AND dedupe_key NOT LIKE 'manual:%'`
    ).bind(id).run().catch(() => {});
    const res = await env.DB.prepare("DELETE FROM nu_notices WHERE id = ?")
      .bind(id).run();
    if (!res.meta?.changes) return json({ error: "নোটিশ পাওয়া যায়নি" }, 404);
    return json({ ok: true, id, deleted: true });
  }
  const declineJobMatch = path.match(/^admin\/jobs\/([^/]+)\/decline$/);
  if (declineJobMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(declineJobMatch[1]);
    await env.DB.prepare(
      `INSERT OR IGNORE INTO declined_items (dedupe_key, kind)
       SELECT dedupe_key, 'job' FROM job_circulars
       WHERE id = ? AND dedupe_key IS NOT NULL`
    ).bind(id).run().catch(() => {});
    const res = await env.DB.prepare("DELETE FROM job_circulars WHERE id = ?")
      .bind(id).run();
    if (!res.meta?.changes) return json({ error: "চাকরির বিজ্ঞপ্তি পাওয়া যায়নি" }, 404);
    return json({ ok: true, id, deleted: true });
  }
  const declineManualMatch = path.match(/^admin\/notices\/([^/]+)\/decline$/);
  if (declineManualMatch && request.method === "POST") {
    const res = await env.DB.prepare("DELETE FROM notices WHERE id = ?")
      .bind(decodeId(declineManualMatch[1])).run();
    if (!res.meta?.changes) return json({ error: "নোটিশ পাওয়া যায়নি" }, 404);
    return json({ ok: true, deleted: true });
  }
  if (path === "admin/settings" && request.method === "GET") {
    return json({ ok: true, settings: adminSettingsView(await getSettings(env)) });
  }
  if (path === "admin/settings" && request.method === "POST") {
    const body = await readJson(request).catch(() => ({}));
    const updates = {};
    const boolFields = [
      ["noticeReviewRequired", "notice_review_required"],
      ["errorReportEnabled", "error_report_enabled"],
      ["yearBadgeBook", "year_badge_book"],
      ["yearBadgeSuggestion", "year_badge_suggestion"],
      ["supportChatEnabled", "support_chat_enabled"],
    ];
    for (const [camel, snake] of boolFields) {
      if (camel in body) updates[snake] = parseBoolValue(body[camel]) ? "1" : "0";
      else if (snake in body) updates[snake] = parseBoolValue(body[snake]) ? "1" : "0";
    }
    let unlockHours = null;
    if ("unlockMinutes" in body || "unlock_minutes" in body) {
      const mins = Number(body.unlockMinutes ?? body.unlock_minutes);
      if (!(mins >= 1) || mins > 168 * 60) {
        return json({ error: "আনলক সময় ১ মিনিট থেকে ১৬৮ ঘণ্টার মধ্যে দিন" }, 400);
      }
      unlockHours = Math.round(mins) / 60;
      updates.unlock_hours = String(unlockHours);
    } else if ("unlockHours" in body || "unlock_hours" in body) {
      unlockHours = Number(body.unlockHours ?? body.unlock_hours);
      if (!(unlockHours > 0) || unlockHours > 168) {
        return json({ error: "আনলক সময় ১ থেকে ১৬৮ ঘণ্টার মধ্যে দিন" }, 400);
      }
      updates.unlock_hours = String(unlockHours);
    }
    if ("latestVersionCode" in body || "latest_version_code" in body) {
      const code = Number(body.latestVersionCode ?? body.latest_version_code);
      if (!Number.isInteger(code) || code < 0) {
        return json({ error: "সঠিক version code দিন" }, 400);
      }
      updates.latest_version_code = String(code);
    }
    if ("latestVersionName" in body || "latest_version_name" in body) {
      updates.latest_version_name = truncateText(String(body.latestVersionName ?? body.latest_version_name ?? "").trim(), 40);
    }
    if ("updateMessage" in body || "update_message" in body) {
      updates.update_message = truncateText(String(body.updateMessage ?? body.update_message ?? "").trim(), 500);
    }
    if ("adminAlertEmail" in body || "admin_alert_email" in body) {
      const email = String(body.adminAlertEmail ?? body.admin_alert_email ?? "").trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return json({ error: "সঠিক অ্যাডমিন ইমেইল দিন" }, 400);
      }
      updates.admin_alert_email = email;
    }
    if ("nuNoticeSourceUrl" in body || "nu_notice_source_url" in body) {
      const sourceUrl = String(body.nuNoticeSourceUrl ?? body.nu_notice_source_url ?? "").trim();
      let hostOk = false;
      try {
        const host = new URL(sourceUrl).hostname.toLowerCase();
        hostOk = host === "nu.ac.bd" || host.endsWith(".nu.ac.bd");
      } catch { hostOk = false; }
      if (!hostOk) {
        return json({ error: "নোটিশের উৎস শুধু জাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল সাইট (nu.ac.bd) হতে হবে" }, 400);
      }
      updates.nu_notice_source_url = sourceUrl;
    }
    if ("jobCollectEnabled" in body || "job_collect_enabled" in body) {
      updates.job_collect_enabled = parseBoolValue(body.jobCollectEnabled ?? body.job_collect_enabled) ? "1" : "0";
    }
    if ("jobSources" in body || "job_sources" in body) {
      const raw = body.jobSources ?? body.job_sources;
      const list = (Array.isArray(raw) ? raw : String(raw || "").split(/\s+/))
        .map((v) => String(v || "").trim()).filter(Boolean);
      const bad = list.find((v) => !isOfficialGovUrl(v));
      if (bad) {
        return json({ error: "চাকরির উৎস শুধু অফিসিয়াল সরকারি সাইট (.gov.bd / Teletalk) হতে হবে: " + bad }, 400);
      }
      updates.job_sources = JSON.stringify(list.slice(0, 20));
    }
    if ("playStoreUrl" in body || "play_store_url" in body) {
      const playUrl = String(body.playStoreUrl ?? body.play_store_url ?? "").trim();
      if (playUrl && !validPlayStoreUrl(playUrl)) {
        return json({ error: "সঠিক Play Store লিংক দিন (https://play.google.com/... দিয়ে শুরু হতে হবে), অথবা খালি রাখুন" }, 400);
      }
      updates.play_store_url = playUrl;
    }
    if ("rewardedAdCount" in body || "rewarded_ad_count" in body) {
      const count = Number(body.rewardedAdCount ?? body.rewarded_ad_count);
      if (![1, 2, 3].includes(count)) {
        return json({ error: "আনলক করতে বিজ্ঞাপনের সংখ্যা ১, ২ অথবা ৩ হতে হবে" }, 400);
      }
      updates.rewarded_ad_count = String(count);
    }
    // Correction 42/43 homepage banner: nested homeBanner or flat fields.
    const bannerBody = (body.homeBanner && typeof body.homeBanner === "object")
      ? body.homeBanner : {};
    const bannerImageRaw = bannerBody.imageUrl ?? body.homeBannerImage ??
      body.home_banner_image;
    if (bannerImageRaw !== undefined) {
      const imageUrl = String(bannerImageRaw || "").trim();
      if (imageUrl && !validBannerImageUrl(imageUrl)) {
        return json({ error: "ব্যানার ছবির সঠিক লিংক দিন (https://... অথবা অ্যাডমিন থেকে আপলোড করা ছবি), অথবা খালি রাখুন" }, 400);
      }
      updates.home_banner_image = imageUrl;
    }
    const bannerLinkRaw = bannerBody.linkUrl ?? body.homeBannerLink ??
      body.home_banner_link;
    if (bannerLinkRaw !== undefined) {
      const linkUrl = String(bannerLinkRaw || "").trim();
      if (linkUrl && !validBannerLinkUrl(linkUrl)) {
        return json({ error: "ব্যানারে ক্লিকের সঠিক লিংক দিন (https://... দিয়ে শুরু), অথবা খালি রাখুন" }, 400);
      }
      updates.home_banner_link = linkUrl;
    }
    const bannerEnabledRaw = bannerBody.enabled ?? body.homeBannerEnabled ??
      body.home_banner_enabled;
    if (bannerEnabledRaw !== undefined) {
      updates.home_banner_enabled = parseBoolValue(bannerEnabledRaw) ? "1" : "0";
    }
    // Md. 2027-01-01: admin reorders homepage type cards.
    if ("homeCardOrder" in body || "home_card_order" in body) {
      const rawOrder = body.homeCardOrder ?? body.home_card_order;
      const list = (Array.isArray(rawOrder) ? rawOrder
        : String(rawOrder || "").split(/[\s,]+/))
        .map((v) => String(v || "").trim())
        .filter((v, i, arr) => HOME_CARD_IDS.includes(v) && arr.indexOf(v) === i);
      for (const id of HOME_CARD_IDS) if (!list.includes(id)) list.push(id);
      updates.home_card_order = JSON.stringify(list);
    }
    await setSettings(env, updates);
    await bumpBootstrapVersion(env).catch(() => {});
    // Keep ad_settings (the unlock source of truth) in sync.
    if (unlockHours !== null) {
      try {
        await env.DB.prepare(
          "UPDATE ad_settings SET unlock_duration_minutes = ? WHERE id = 1"
        ).bind(Math.round(unlockHours * 60)).run();
      } catch { /* ad_settings row may not exist before init-db */ }
    }
    return json({ ok: true, settings: adminSettingsView(await getSettings(env)) });
  }

  if (path === "admin/nu-notices" && request.method === "GET") {
    await ensureV3Schema(env);
    const status = String(url.searchParams.get("status") || "").trim();
    const where = ["draft", "published", "rejected"].includes(status)
      ? "WHERE status = ?" : "";
    const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 100, 1), 500);
    const offset = Math.max(Number(url.searchParams.get("offset")) || 0, 0);
    const stmt = env.DB.prepare(
      `SELECT * FROM nu_notices ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`
    );
    const rows = where
      ? await stmt.bind(status, limit, offset).all()
      : await stmt.bind(limit, offset).all();
    return json({ ok: true, notices: (rows.results || []).map(adminNoticeView) });
  }

  if (path === "admin/nu-notices/cleanup-junk" && request.method === "POST") {
    return json(await cleanupJunkNoticeDrafts(env));
  }

  if (path === "admin/nu-notices/fetch" && request.method === "POST") {
    return json(await fetchNuNotices(env));
  }

  if (path === "admin/nu-notices" && request.method === "POST") {
    await ensureV3Schema(env);
    const body = await readJson(request).catch(() => ({}));
    const title = truncateText(String(body.title || "").trim(), 300);
    if (!title) return json({ error: "নোটিশের শিরোনাম লিখুন" }, 400);
    const sourceUrl = String(body.sourceUrl || "").trim() || null;
    if (sourceUrl) {
      let hostOk = false;
      try {
        const host = new URL(sourceUrl).hostname.toLowerCase();
        hostOk = host === "nu.ac.bd" || host.endsWith(".nu.ac.bd");
      } catch { hostOk = false; }
      if (!hostOk) {
        return json({ error: "মূল লিংক শুধু জাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল সাইটের (nu.ac.bd) হতে হবে" }, 400);
      }
    }
    if (String(body.courseId || "").trim() && String(body.departmentId || "").trim()) {
      const audErr = await validateCourseDeptYear(
        env.DB, String(body.courseId).trim(), String(body.departmentId).trim(),
        Number(body.yearNumber) > 0 ? Number(body.yearNumber) : 1, { allowInactive: true });
      if (audErr && Number(body.yearNumber) > 0) return json({ error: audErr }, 400);
    }
    const category = NOTICE_CATEGORIES.includes(body.category)
      ? body.category : classifyNotice(title).category;
    const publish = body.publish === true;
    const audienceLabel = ["student", "teacher"].includes(body.audienceLabel)
      ? body.audienceLabel
      : classifyNoticeAudience(title, String(body.body || ""));
    const id = crypto.randomUUID();
    const dedupeKey = sourceUrl
      ? await sha256Hex(sourceUrl + "\n" + title)
      : "manual:" + id;
    const notice = {
      id, title, body: truncateText(String(body.body || "").trim(), 5000),
      source_url: sourceUrl, category,
      course_id: String(body.courseId || "").trim() || null,
      department_id: String(body.departmentId || "").trim() || null,
      year_number: Number(body.yearNumber) > 0 ? Number(body.yearNumber) : null,
      status: publish ? "published" : "draft",
      audience_label: audienceLabel,
      expires_at: isValidDateStr(body.expiresAt)
        ? String(body.expiresAt).trim()
        : noticeExpiryDate(category, title, String(body.body || "")),
    };
    const res = await env.DB.prepare(
      `INSERT OR IGNORE INTO nu_notices
         (id, source_url, title, body, category, course_id, department_id, year_number,
          status, source, dedupe_key, published_at, audience_label, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'manual', ?, ?, ?, ?)`
    ).bind(
      notice.id, notice.source_url, notice.title, notice.body, notice.category,
      notice.course_id, notice.department_id, notice.year_number, notice.status,
      dedupeKey, publish ? new Date().toISOString() : null, audienceLabel,
      notice.expires_at
    ).run();
    if (!res.meta?.changes) {
      return json({ error: "এই নোটিশটি আগেই যোগ করা হয়েছে" }, 409);
    }
    const pushSent = publish ? await pushForNotice(env, notice) : false;
    return json({ ok: true, id, status: notice.status, audienceLabel, pushSent });
  }

  const approveMatch = path.match(/^admin\/nu-notices\/([^/]+)\/approve$/);
  if (approveMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(approveMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM nu_notices WHERE id = ?")
      .bind(id).first();
    if (!existing) return json({ error: "নোটিশ পাওয়া যায়নি" }, 404);
    // Status guard: re-approving a published notice must not push again.
    if (existing.status === "published") {
      return json({ ok: true, id, status: "published", alreadyPublished: true });
    }
    if (existing.status !== "draft") {
      return json({ error: "এই নোটিশটি খসড়া অবস্থায় নেই" }, 409);
    }
    const body = await readJson(request).catch(() => ({}));
    const notice = { ...existing };
    if ("title" in body && String(body.title || "").trim()) {
      notice.title = truncateText(String(body.title).trim(), 300);
    }
    if ("body" in body) notice.body = truncateText(String(body.body || "").trim(), 5000);
    if ("category" in body && NOTICE_CATEGORIES.includes(body.category)) {
      notice.category = body.category;
    }
    if ("courseId" in body) notice.course_id = String(body.courseId || "").trim() || null;
    if ("departmentId" in body) notice.department_id = String(body.departmentId || "").trim() || null;
    if ("yearNumber" in body) {
      notice.year_number = Number(body.yearNumber) > 0 ? Number(body.yearNumber) : null;
    }
    // Md. may correct the label; a retitled notice is re-classified.
    if (["student", "teacher"].includes(body.audienceLabel)) {
      notice.audience_label = body.audienceLabel;
    } else if ("title" in body && String(body.title || "").trim()) {
      notice.audience_label = classifyNoticeAudience(notice.title, notice.body);
    } else if (!["student", "teacher"].includes(String(notice.audience_label || ""))) {
      notice.audience_label = noticeAudienceLabel(notice);
    }
    if (notice.course_id && notice.department_id && notice.year_number) {
      const audErr = await validateCourseDeptYear(
        env.DB, notice.course_id, notice.department_id, notice.year_number,
        { allowInactive: true });
      if (audErr) return json({ error: audErr }, 400);
    }
    // Expiry (Md. 2027-01-02): admin-set date wins; a stale/past date
    // (draft waited too long) or none recomputes from the notice text
    // or the per-type default, counted from approve day.
    notice.expires_at = isValidDateStr(body.expiresAt) &&
        String(body.expiresAt).trim() >= bdTodayStr()
      ? String(body.expiresAt).trim()
      : noticeExpiryDate(notice.category, notice.title, notice.body || "");
    notice.status = "published";
    notice.published_at = new Date().toISOString();
    await env.DB.prepare(
      `UPDATE nu_notices SET title = ?, body = ?, category = ?, course_id = ?,
         department_id = ?, year_number = ?, status = 'published', published_at = ?,
         audience_label = ?, expires_at = ?
       WHERE id = ?`
    ).bind(
      notice.title, notice.body || "", notice.category, notice.course_id,
      notice.department_id, notice.year_number, notice.published_at,
      notice.audience_label, notice.expires_at, id
    ).run();
    // Student notice: push as before. Teacher notice: published silently.
    const pushSent = await pushForNotice(env, notice);
    await notifySupportWaitlist(
      env,
      ["notice", String(notice.category || "")],
      notice.title,
    );
    return json({
      ok: true, id, status: "published",
      audienceLabel: notice.audience_label, pushSent,
      expiresAt: notice.expires_at,
    });
  }

  const unpublishMatch = path.match(/^admin\/nu-notices\/([^/]+)\/unpublish$/);
  if (unpublishMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(unpublishMatch[1]);
    const res = await env.DB.prepare(
      "UPDATE nu_notices SET status = 'draft', published_at = NULL WHERE id = ? AND status = 'published'"
    ).bind(id).run();
    if (!res.meta?.changes) {
      return json({ error: "প্রকাশিত নোটিশ পাওয়া যায়নি" }, 404);
    }
    return json({ ok: true, id, status: "draft" });
  }

  const rejectMatch = path.match(/^admin\/nu-notices\/([^/]+)\/reject$/);
  if (rejectMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(rejectMatch[1]);
    const res = await env.DB.prepare(
      "UPDATE nu_notices SET status = 'rejected' WHERE id = ?"
    ).bind(id).run();
    if (!res.meta?.changes) return json({ error: "নোটিশ পাওয়া যায়নি" }, 404);
    return json({ ok: true, id, status: "rejected" });
  }

  if (path === "admin/error-reports" && request.method === "GET") {
    await ensureV3Schema(env);
    const status = String(url.searchParams.get("status") || "").trim();
    const where = ["open", "resolved"].includes(status) ? "WHERE status = ?" : "";
    const stmt = env.DB.prepare(
      `SELECT id, material_id, chapter_id, question, reason, details, user_id, status, created_at
       FROM error_reports ${where} ORDER BY created_at DESC LIMIT 100`
    );
    const rows = where ? await stmt.bind(status).all() : await stmt.all();
    return json({
      ok: true,
      reports: (rows.results || []).map((r) => ({
        id: r.id, materialId: r.material_id, chapterId: r.chapter_id,
        question: r.question, reason: r.reason, details: r.details,
        userId: r.user_id, status: r.status, createdAt: r.created_at,
      })),
    });
  }

  const resolveMatch = path.match(/^admin\/error-reports\/([^/]+)\/resolve$/);
  if (resolveMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(resolveMatch[1]);
    const res = await env.DB.prepare(
      "UPDATE error_reports SET status = 'resolved' WHERE id = ?"
    ).bind(id).run();
    if (!res.meta?.changes) return json({ error: "মতামতটি পাওয়া যায়নি" }, 404);
    return json({ ok: true, id, status: "resolved" });
  }

  if (path === "admin/jobs" && request.method === "GET") {
    await ensureV3Schema(env);
    const status = String(url.searchParams.get("status") || "").trim();
    const where = ["draft", "published", "rejected"].includes(status)
      ? "WHERE COALESCE(NULLIF(TRIM(status), ''), 'published') = ?" : "";
    const stmt = env.DB.prepare(
      `SELECT * FROM job_circulars ${where}
       ORDER BY CASE COALESCE(NULLIF(TRIM(status), ''), 'published')
                  WHEN 'draft' THEN 0 WHEN 'published' THEN 1 ELSE 2 END,
                created_at DESC LIMIT 200`
    );
    const rows = where ? await stmt.bind(status).all() : await stmt.all();
    return json({
      ok: true,
      jobs: (rows.results || []).map(adminJobView),
    });
  }
  if (path === "admin/jobs/fetch" && request.method === "POST") {
    return json(await fetchGovJobs(env));
  }
  if (path === "admin/jobs" && request.method === "POST") {
    await ensureV3Schema(env);
    const body = await readJson(request);
    const title = truncateText(String(body.title || "").trim(), 300);
    if (!title) return json({ error: "চাকরির শিরোনাম লিখুন" }, 400);
    const applyUrl = String(body.applyUrl || "").trim();
    const sourceUrl = String(body.sourceUrl || "").trim() || applyUrl || null;
    if (applyUrl && !isOfficialGovUrl(applyUrl)) {
      return json({ error: "আবেদনের লিংক শুধু অফিসিয়াল সরকারি সাইটের (.gov.bd / Teletalk) হতে হবে" }, 400);
    }
    if (sourceUrl && !isOfficialGovUrl(sourceUrl)) {
      return json({ error: "মূল বিজ্ঞপ্তির লিংক শুধু অফিসিয়াল সরকারি সাইটের (.gov.bd / Teletalk) হতে হবে" }, 400);
    }
    const deadline = String(body.deadline || "").trim() || null;
    if (deadline && !isValidDateStr(deadline)) {
      return json({ error: "আবেদনের শেষ তারিখ সঠিকভাবে দিন" }, 400);
    }
    const id = String(body.id || "").trim() || crypto.randomUUID();
    const existing = await env.DB.prepare("SELECT * FROM job_circulars WHERE id = ?")
      .bind(id).first().catch(() => null);
    if (!existing && !applyUrl && !sourceUrl) {
      return json({ error: "অফিসিয়াল আবেদন/বিজ্ঞপ্তির লিংক দিন (.gov.bd / Teletalk)" }, 400);
    }
    // Manual entry also goes through draft -> approve, unless Md.
    // explicitly publishes now or edits an already-published job.
    const publishNow = body.publish === true;
    const status = existing
      ? (publishNow ? "published" : (existing.status || "published"))
      : (publishNow ? "published" : "draft");
    await env.DB.prepare(
      `INSERT INTO job_circulars
         (id, title, organization, deadline, apply_url, body, status, source, source_url, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'manual', ?, ?)
       ON CONFLICT(id) DO UPDATE SET title = excluded.title,
         organization = excluded.organization, deadline = excluded.deadline,
         apply_url = excluded.apply_url, body = excluded.body,
         status = excluded.status, source_url = excluded.source_url,
         published_at = COALESCE(job_circulars.published_at, excluded.published_at)`
    ).bind(
      id, title, truncateText(String(body.organization || "").trim(), 200),
      deadline, applyUrl,
      truncateText(String(body.body || "").trim(), 5000),
      status, sourceUrl,
      status === "published" ? new Date().toISOString() : null
    ).run();
    const wasPublished = existing && (existing.status || "published") === "published";
    if (status === "published" && !wasPublished) {
      await pushForJob(env, { id, title, deadline });
    }
    return json({ ok: true, id, status });
  }
  const approveJobMatch = path.match(/^admin\/jobs\/([^/]+)\/approve$/);
  if (approveJobMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const id = decodeId(approveJobMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM job_circulars WHERE id = ?")
      .bind(id).first();
    if (!existing) return json({ error: "চাকরির বিজ্ঞপ্তি পাওয়া যায়নি" }, 404);
    if ((existing.status || "published") === "published") {
      return json({ ok: true, id, status: "published", alreadyPublished: true });
    }
    if (existing.status !== "draft") {
      return json({ error: "এই বিজ্ঞপ্তিটি খসড়া অবস্থায় নেই" }, 409);
    }
    const body = await readJson(request);
    const job = { ...existing };
    if ("title" in body && String(body.title || "").trim()) {
      job.title = truncateText(String(body.title).trim(), 300);
    }
    if ("organization" in body) job.organization = truncateText(String(body.organization || "").trim(), 200);
    if ("body" in body) job.body = truncateText(String(body.body || "").trim(), 5000);
    if ("deadline" in body) {
      const deadline = String(body.deadline || "").trim() || null;
      if (deadline && !isValidDateStr(deadline)) {
        return json({ error: "আবেদনের শেষ তারিখ সঠিকভাবে দিন" }, 400);
      }
      job.deadline = deadline;
    }
    if ("applyUrl" in body) {
      const applyUrl = String(body.applyUrl || "").trim();
      if (applyUrl && !isOfficialGovUrl(applyUrl)) {
        return json({ error: "আবেদনের লিংক শুধু অফিসিয়াল সরকারি সাইটের (.gov.bd / Teletalk) হতে হবে" }, 400);
      }
      job.apply_url = applyUrl;
    }
    await env.DB.prepare(
      `UPDATE job_circulars SET title = ?, organization = ?, deadline = ?,
         apply_url = ?, body = ?, status = 'published', published_at = ?
       WHERE id = ?`
    ).bind(
      job.title, job.organization || "", job.deadline || null,
      job.apply_url || "", job.body || "", new Date().toISOString(), id
    ).run();
    await pushForJob(env, job);
    return json({ ok: true, id, status: "published" });
  }
  const rejectJobMatch = path.match(/^admin\/jobs\/([^/]+)\/reject$/);
  if (rejectJobMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const res = await env.DB.prepare(
      "UPDATE job_circulars SET status = 'rejected' WHERE id = ? AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'draft'"
    ).bind(decodeId(rejectJobMatch[1])).run();
    if (!res.meta?.changes) return json({ error: "খসড়া বিজ্ঞপ্তি পাওয়া যায়নি" }, 404);
    return json({ ok: true, status: "rejected" });
  }
  const unpublishJobMatch = path.match(/^admin\/jobs\/([^/]+)\/unpublish$/);
  if (unpublishJobMatch && request.method === "POST") {
    await ensureV3Schema(env);
    const res = await env.DB.prepare(
      "UPDATE job_circulars SET status = 'draft', published_at = NULL WHERE id = ? AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'"
    ).bind(decodeId(unpublishJobMatch[1])).run();
    if (!res.meta?.changes) return json({ error: "প্রকাশিত বিজ্ঞপ্তি পাওয়া যায়নি" }, 404);
    return json({ ok: true, status: "draft" });
  }
  const delJobMatch = path.match(/^admin\/jobs\/([^/]+)$/);
  if (delJobMatch && request.method === "DELETE") {
    await ensureV3Schema(env);
    await env.DB.prepare(
      `INSERT OR IGNORE INTO declined_items (dedupe_key, kind)
       SELECT dedupe_key, 'job' FROM job_circulars
       WHERE id = ? AND dedupe_key IS NOT NULL`
    ).bind(decodeId(delJobMatch[1])).run().catch(() => {});
    const res = await env.DB.prepare("DELETE FROM job_circulars WHERE id = ?")
      .bind(decodeId(delJobMatch[1])).run();
    if (!res.meta?.changes) return json({ error: "চাকরির বিজ্ঞপ্তি পাওয়া যায়নি" }, 404);
    return json({ ok: true });
  }

  if (path === "admin/events" && request.method === "GET") {
    await ensureV3Schema(env);
    const rows = await env.DB.prepare(
      "SELECT * FROM exam_events ORDER BY event_date ASC LIMIT 100"
    ).all();
    return json({
      ok: true,
      events: (rows.results || []).map((r) => ({
        id: r.id, type: r.type, title: r.title,
        courseId: r.course_id || null, departmentId: r.department_id || null,
        yearNumber: Number(r.year_number) > 0 ? Number(r.year_number) : null,
        eventDate: r.event_date, body: r.body || "", createdAt: r.created_at,
        reminded7: !!Number(r.reminded_7), reminded3: !!Number(r.reminded_3),
        reminded1: !!Number(r.reminded_1),
      })),
    });
  }
  if (path === "admin/events" && request.method === "POST") {
    await ensureV3Schema(env);
    const body = await readJson(request);
    const title = truncateText(String(body.title || "").trim(), 300);
    const eventDate = String(body.eventDate || "").trim();
    if (!title) return json({ error: "শিরোনাম লিখুন" }, 400);
    if (!isValidDateStr(eventDate)) {
      return json({ error: "সঠিক তারিখ দিন (যেমন: 2027-01-31)" }, 400);
    }
    const type = body.type === "form" ? "form" : "exam";
    const courseId = String(body.courseId || "").trim() || null;
    const departmentId = String(body.departmentId || "").trim() || null;
    const yearNumber = Number(body.yearNumber) > 0 ? Number(body.yearNumber) : null;
    if (courseId && departmentId) {
      const audErr = await validateCourseDeptYear(
        env.DB, courseId, departmentId, yearNumber || 1, { allowInactive: true });
      if (audErr && yearNumber) return json({ error: audErr }, 400);
      if (!audErr || !yearNumber) {
        const course = await env.DB.prepare("SELECT id FROM courses WHERE id = ?")
          .bind(courseId).first().catch(() => null);
        const dept = await env.DB.prepare("SELECT id FROM departments WHERE id = ?")
          .bind(departmentId).first().catch(() => null);
        if (!course) return json({ error: "সঠিক কোর্স বেছে নিন" }, 400);
        if (!dept) return json({ error: "সঠিক বিভাগ বেছে নিন" }, 400);
      }
    } else if (courseId) {
      const course = await env.DB.prepare("SELECT id FROM courses WHERE id = ?")
        .bind(courseId).first().catch(() => null);
      if (!course) return json({ error: "সঠিক কোর্স বেছে নিন" }, 400);
    }
    if (yearNumber && (yearNumber < 1 || yearNumber > 6)) {
      return json({ error: "সঠিক বর্ষ বেছে নিন" }, 400);
    }
    const id = String(body.id || "").trim() || crypto.randomUUID();
    const existing = await env.DB.prepare("SELECT * FROM exam_events WHERE id = ?")
      .bind(id).first().catch(() => null);
    const dateChanged = existing && String(existing.event_date) !== eventDate;
    const typeChanged = existing && String(existing.type) !== type;
    await env.DB.prepare(
      `INSERT INTO exam_events (id, type, title, course_id, department_id, year_number, event_date, body)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET type = excluded.type, title = excluded.title,
         course_id = excluded.course_id, department_id = excluded.department_id,
         year_number = excluded.year_number, event_date = excluded.event_date,
         body = excluded.body`
    ).bind(
      id, type, title, courseId, departmentId, yearNumber,
      eventDate, truncateText(String(body.body || "").trim(), 5000)
    ).run();
    // Date/type edited: reminders for the new date must fire again.
    if (dateChanged || typeChanged) {
      await env.DB.prepare(
        "UPDATE exam_events SET reminded_7 = 0, reminded_3 = 0, reminded_1 = 0 WHERE id = ?"
      ).bind(id).run();
    }
    const isFuture = eventDate >= bdTodayStr();
    if (isFuture && (!existing || dateChanged)) {
      await emitPushNotification(env.DB, {
        titleBn: type === "form"
          ? "📝 ফরম পূরণের তারিখ জানানো হয়েছে"
          : "🗓️ পরীক্ষার তারিখ জানানো হয়েছে",
        bodyBn: truncateText(`${title} — তারিখ: ${eventDate}`, 220),
        eventType: type === "form" ? "form_date" : "exam_date",
        targetType: "exam_event",
        targetId: id,
        ...audienceFromRow({
          course_id: courseId, department_id: departmentId, year_number: yearNumber,
        }),
        env,
        throttleSeconds: 0,
      });
      if (type === "form") await runFormReminders(env).catch(() => null);
    }
    if (!existing) {
      await notifySupportWaitlist(env, ["routine", "notice"], title);
    }
    return json({ ok: true, id });
  }
  const delEventMatch = path.match(/^admin\/events\/([^/]+)$/);
  if (delEventMatch && request.method === "DELETE") {
    await ensureV3Schema(env);
    const res = await env.DB.prepare("DELETE FROM exam_events WHERE id = ?")
      .bind(decodeId(delEventMatch[1])).run();
    if (!res.meta?.changes) return json({ error: "তারিখটি পাওয়া যায়নি" }, 404);
    return json({ ok: true });
  }

  return null;
}

// Version 3 admin UI is injected as an extra script so the existing
// ADMIN_HTML string stays untouched. It adds drawer/dashboard entries and
// five tabs (NU notices, V3 settings, jobs, events, error reports) using
// the panel's existing classes and helpers (headers/esc/toBn/adminData).
const ADMIN_V3_SCRIPT = `(function () {
  if (window.__v3AdminInjected) return;
  window.__v3AdminInjected = true;

  var V3_TABS = ["v3notices", "v3settings", "v3jobs", "v3events", "v3errors"];
  var v3TaxonomyCache = null;
  var v3SettingsCache = null;

  var CATEGORY_LABELS = {
    admission: "🎓 ভর্তি", incourse: "📚 ইনকোর্স পরীক্ষা",
    form: "📝 ফরম পূরণ", improvement: "📝 মানোন্নয়ন ফরম পূরণ",
    routine: "🗓️ পরীক্ষার রুটিন", admit: "🎫 প্রবেশপত্র",
    centre: "🏫 পরীক্ষার কেন্দ্র তালিকা", result: "🎉 রেজাল্ট",
    recheck: "🔍 খাতা পুনঃনিরীক্ষণ",
    registration: "🪪 রেজিস্ট্রেশন কার্ড সংশোধন",
    certificate: "🎓 সনদ/ট্রান্সক্রিপ্ট", general: "🔔 সাধারণ নোটিশ"
  };
  var COURSE_LABELS = {
    honours: "অনার্স", honours_pro: "অনার্স প্রফেশনাল", degree: "ডিগ্রি",
    ba: "BA", bss: "BSS", bbs: "BBS", bsc: "BSC", masters: "মাস্টার্স",
    prelim_masters: "প্রিলিমিনারি টু মাস্টার্স", bed: "বি.এড", llb: "এলএলবি"
  };

  function v3El(id) { return document.getElementById(id); }
  function v3Status(id, msg, isError) {
    var el = v3El(id);
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = isError ? "#b91c1c" : "";
  }
  async function v3Api(path, opts) {
    opts = opts || {};
    var res = await fetch(path, {
      method: opts.method || "GET",
      headers: headers(),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) throw new Error(data.error || "সার্ভারে সমস্যা হয়েছে");
    return data;
  }
  async function v3Taxonomy() {
    if (v3TaxonomyCache) return v3TaxonomyCache;
    if (typeof adminData !== "undefined" && adminData && adminData.courses) {
      v3TaxonomyCache = { courses: adminData.courses, departments: adminData.departments || [] };
      return v3TaxonomyCache;
    }
    var res = await fetch("/api/bootstrap");
    var data = await res.json().catch(function () { return {}; });
    v3TaxonomyCache = { courses: data.courses || [], departments: data.departments || [] };
    return v3TaxonomyCache;
  }
  function v3CourseName(id) {
    if (!id) return "সব কোর্স";
    var list = (v3TaxonomyCache && v3TaxonomyCache.courses) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name;
    return COURSE_LABELS[id] || id;
  }
  function v3DeptName(id) {
    if (!id) return "সব বিভাগ";
    var list = (v3TaxonomyCache && v3TaxonomyCache.departments) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name_bn;
    return id;
  }
  function v3YearName(y) {
    if (!y) return "সব বর্ষ";
    var names = { 1: "১ম বর্ষ", 2: "২য় বর্ষ", 3: "৩য় বর্ষ", 4: "৪র্থ বর্ষ" };
    return names[y] || (toBn(y) + " বর্ষ");
  }
  function v3AudienceText(n) {
    return v3CourseName(n.courseId) + " · " + v3DeptName(n.departmentId) + " · " + v3YearName(n.yearNumber);
  }
  // Correction 41 badge: ছাত্রের জন্য / শিক্ষকের জন্য on every notice card.
  function v3AudienceBadge(n) {
    var teacher = n && n.audienceLabel === "teacher";
    return '<span class="badge-pill" style="background:' +
      (teacher ? "#fde8d7;color:#9a3412" : "#e3efff;color:#1d4ed8") + ';">' +
      (teacher ? "👩‍🏫 শিক্ষকের জন্য" : "🎓 ছাত্রের জন্য") + "</span>";
  }
  function v3Options(items, selected, allLabel, labelFn) {
    var html = '<option value="">' + esc(allLabel) + "</option>";
    items.forEach(function (item) {
      var value = typeof item === "string" ? item : item.id;
      var label = labelFn ? labelFn(item) : value;
      html += '<option value="' + esc(value) + '"' + (value === selected ? " selected" : "") + ">" + esc(label) + "</option>";
    });
    return html;
  }
  function v3CourseOptions(selected) {
    var courses = (v3TaxonomyCache && v3TaxonomyCache.courses) || [];
    if (!courses.length) {
      courses = Object.keys(COURSE_LABELS).map(function (id) { return { id: id, name: COURSE_LABELS[id] }; });
    }
    return v3Options(courses, selected || "", "সব কোর্স (সবার জন্য)", function (c) { return COURSE_LABELS[c.id] || c.name; });
  }
  function v3DeptOptions(selected) {
    var depts = (v3TaxonomyCache && v3TaxonomyCache.departments) || [];
    return v3Options(depts, selected || "", "সব বিভাগ (সবার জন্য)", function (d) { return d.name_bn; });
  }
  function v3YearOptions(selected) {
    var html = '<option value="">সব বর্ষ (সবার জন্য)</option>';
    [1, 2, 3, 4].forEach(function (y) {
      html += '<option value="' + y + '"' + (Number(selected) === y ? " selected" : "") + ">" + v3YearName(y) + "</option>";
    });
    return html;
  }
  function v3CategoryOptions(selected) {
    return Object.keys(CATEGORY_LABELS).map(function (key) {
      return '<option value="' + key + '"' + (key === selected ? " selected" : "") + ">" + CATEGORY_LABELS[key] + "</option>";
    }).join("");
  }
  function v3FillTaxonomySelects() {
    document.querySelectorAll("[data-v3-course]").forEach(function (sel) {
      var v = sel.value; sel.innerHTML = v3CourseOptions(v); sel.value = v;
    });
    document.querySelectorAll("[data-v3-dept]").forEach(function (sel) {
      var v = sel.value; sel.innerHTML = v3DeptOptions(v); sel.value = v;
    });
  }
  function v3Empty(text) {
    return '<div style="text-align:center;color:var(--muted);font-size:13px;padding:14px 8px;">' + esc(text) + "</div>";
  }
  function v3Head(title, sub) {
    return '<div class="upload-head"><button class="back-btn" onclick="openTab(\\'dashboard\\')">‹</button>' +
      '<div><div style="font-size:21px;font-weight:800;">' + title + "</div>" +
      (sub ? '<div style="font-size:12.5px;color:var(--muted);margin-top:2px;">' + sub + "</div>" : "") +
      "</div></div>";
  }
  function v3ToggleRow(id, title, sub, onchange) {
    return '<label style="display:flex;align-items:flex-start;gap:10px;padding:12px;border-radius:14px;border:1px solid var(--border);background:#fff;cursor:pointer;color:var(--ink);font-weight:700;margin:0;">' +
      '<input id="' + id + '" type="checkbox" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" onchange="' + onchange + '" />' +
      '<span><span style="display:block;font-size:14px;">' + title + "</span>" +
      '<span style="display:block;font-size:11.5px;color:var(--muted);font-weight:500;margin-top:2px;line-height:1.5;">' + sub + "</span></span></label>";
  }

  // ---------- Build sections ----------
  function v3BuildSections() {
    var main = document.querySelector("main.container");
    if (!main) return;

    var notices = document.createElement("section");
    notices.id = "tab-v3notices";
    notices.className = "hidden";
    notices.style.cssText = "display:grid;gap:14px;";
    notices.innerHTML =
      v3Head("📰 নোটিশ ও বিজ্ঞপ্তি", "১) প্রকাশিত সবকিছু ২) NU নোটিশ অপেক্ষায় ৩) সরকারি চাকরি অপেক্ষায় ৪) নিজে নোটিশ যোগ করুন") +
      '<div class="card" style="border-color:#f3cfa4;background:#fffbf5;">' +
        '<div style="font-weight:800;font-size:15.5px;color:#9a3412;">⚙️ নোটিশ প্রকাশের নিয়ম (review on/off)</div>' +
        v3ToggleRow("v3ReviewToggle", "প্রকাশের আগে আমার অনুমোদন লাগবে",
          "চালু (ON) থাকলে নতুন নোটিশ খসড়া হিসেবে নিচে আসবে; আপনি যাচাই করে অনুমোদন দিলে তবেই ছাত্রদের কাছে যাবে। বন্ধ (OFF) থাকলে নোটিশ সরাসরি প্রকাশ হয়ে সংশ্লিষ্ট ছাত্রদের পুশ যাবে।",
          "v3SaveReviewToggle()") +
        '<button class="btn-coral" id="v3FetchBtn" onclick="v3FetchNow()">🔄 এখনই NU ওয়েবসাইট থেকে নোটিশ সংগ্রহ করুন</button>' +
        '<div id="v3FetchStatus" class="status"></div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">নতুন নোটিশ পেলেই আপনার ইমেইলে খবর যাবে। ছাত্ররা অ্যাপ/ওয়েব খুললেও প্রতি ঘণ্টায় একবার নিজে নিজে যাচাই হয়।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-weight:800;font-size:15.5px;">✅ ১) প্রকাশিত (NU নোটিশ + সরকারি চাকরি + নিজের নোটিশ)</div>' +
          '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3LoadNotices()">↻ রিফ্রেশ</button>' +
        "</div>" +
        '<div id="v3AllPublishedList" style="display:grid;gap:8px;"></div>' +
      "</div>" +
      '<div class="card" style="border-color:#f3cfa4;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-weight:800;font-size:15.5px;">📥 ২) NU নোটিশ — অনুমোদনের অপেক্ষায় <span id="v3DraftCount" class="badge-pill">০</span></div>' +
          '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3LoadNotices()">↻ রিফ্রেশ</button>' +
        "</div>" +
        '<div style="font-size:12.5px;color:var(--muted);line-height:1.55;">প্রতিটি খসড়ায় মেশিনের সাজানো কোর্স/বিভাগ/বর্ষ ও অফিসিয়াল আসল শিরোনাম দেখে ✅ অনুমোদন বা 🗑️ বাদ দিন। অনুমোদন না দিলে ছাত্ররা কিছুই দেখতে পাবে না।</div>' +
        '<div id="v3DraftList" style="display:grid;gap:12px;"></div>' +
      "</div>" +
      '<div class="card" style="border-color:#f3cfa4;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-weight:800;font-size:15.5px;">💼 ৩) সরকারি চাকরি — অনুমোদনের অপেক্ষায় <span id="v3JobPendingCount" class="badge-pill">০</span></div>' +
          '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3LoadNotices()">↻ রিফ্রেশ</button>' +
        "</div>" +
        '<div style="font-size:12.5px;color:var(--muted);line-height:1.55;">প্রতিটিতে 👁️ Review দিয়ে মূল অফিসিয়াল বিজ্ঞপ্তি খুলে দেখুন, তারপর ✅ অনুমোদন (প্রকাশ + পুশ) অথবা 🗑️ Decline (মুছে ফেলুন) দিন।</div>' +
        '<button class="btn-coral" onclick="v3FetchJobsNow()">🔄 এখনই সরকারি চাকরি সংগ্রহ করুন</button>' +
        '<div id="v3JobPendingList" style="display:grid;gap:12px;"></div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">✍️ ৪) নিজে নোটিশ যোগ করুন (manual)</div>' +
        '<input id="v3mTitle" placeholder="নোটিশের শিরোনাম *" />' +
        '<textarea id="v3mBody" rows="3" placeholder="বিস্তারিত (ঐচ্ছিক)"></textarea>' +
        '<input id="v3mUrl" placeholder="মূল লিংক (ঐচ্ছিক, https://...)" />' +
        '<div class="grid-2"><div><label>ধরন</label><select id="v3mCategory">' + v3CategoryOptions("general") + "</select></div>" +
        '<div><label>বর্ষ</label><select id="v3mYear">' + v3YearOptions("") + "</select></div></div>" +
        '<div class="grid-2"><div><label>কোর্স</label><select id="v3mCourse" data-v3-course></select></div>' +
        '<div><label>বিভাগ</label><select id="v3mDept" data-v3-dept></select></div></div>' +
        '<div><label>কার জন্য এই নোটিশ?</label><select id="v3mAudience">' +
          '<option value="student">🎓 ছাত্রের জন্য (প্রকাশে পুশ যাবে)</option>' +
          '<option value="teacher">👩‍🏫 শিক্ষকের জন্য (প্রকাশ হলেও পুশ যাবে না)</option>' +
        "</select></div>" +
        '<div><label>মেয়াদ শেষের তারিখ (খালি রাখলে ধরন অনুযায়ী নিজে নিজে বসবে)</label><input id="v3mExpires" type="date" /></div>' +
        '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input id="v3mPublish" type="checkbox" style="width:auto;" checked /><span>সরাসরি প্রকাশ করুন ও পুশ পাঠান</span></label>' +
        '<button class="btn-sage" onclick="v3ManualNotice()">নোটিশ যোগ করুন</button>' +
        '<div id="v3ManualStatus" class="status"></div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">🔗 নোটিশ সংগ্রহের উৎস</div>' +
        '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end;">' +
          '<div><label>NU নোটিশের ওয়েব ঠিকানা (source URL)</label><input id="v3SourceUrl" placeholder="https://www.nu.ac.bd/" /></div>' +
          '<button class="btn-outline" onclick="v3SaveSourceUrl()">সেভ</button>' +
        "</div>" +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">অফিসিয়াল উৎস www.nu.ac.bd — সাধারণত এটি বদলানোর দরকার নেই।</div>' +
      "</div>";
    main.appendChild(notices);

    var settings = document.createElement("section");
    settings.id = "tab-v3settings";
    settings.className = "hidden";
    settings.style.cssText = "display:grid;gap:14px;";
    settings.innerHTML =
      v3Head("🛠️ অ্যাপ সেটিংস", "এই পরিবর্তনগুলো অ্যাপ আপডেট ছাড়াই ছাত্রদের কাছে পৌঁছে যাবে") +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">⏰ বিজ্ঞাপন দেখে আনলকের সময়</div>' +
        '<div><label>আনলক কত ঘণ্টা থাকবে</label><input id="v3UnlockHours" type="number" min="1" max="168" step="1" /></div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">বিজ্ঞাপন সেটিংসের “আনলক সময় (মিনিট)”-এর সঙ্গে এটি নিজে নিজে মিলে থাকে।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">🎬 আনলক করতে কয়টি বিজ্ঞাপন দেখতে হবে</div>' +
        '<div><label>বিজ্ঞাপনের সংখ্যা (rewarded ad count)</label>' +
        '<select id="v3RewardedAdCount">' +
          '<option value="1">১টি বিজ্ঞাপন</option>' +
          '<option value="2">২টি বিজ্ঞাপন</option>' +
          '<option value="3">৩টি বিজ্ঞাপন</option>' +
        "</select></div>" +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">ছাত্রকে একটি বই/সাজেশন/প্রশ্নব্যাংক আনলক করতে এতগুলো বিজ্ঞাপন দেখতে হবে। ওয়েবে আনলকের সময় সংখ্যাটি স্পষ্ট লেখা থাকবে।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">🎛️ সুবিধা চালু / বন্ধ</div>' +
        v3ToggleRow("v3ErrorReportToggle", "ছাত্ররা মতামত দিতে পারবে", "প্রশ্নের নিচে “মতামত দিন” সুবিধা চালু থাকবে।", "") +
        v3ToggleRow("v3BadgeBookToggle", "বইয়ে প্রশ্নের সাল (badge) দেখাবে", "বোর্ড পরীক্ষায় আসা প্রশ্নের পাশে সাল দেখাবে, যেমন [২০২৩]।", "") +
        v3ToggleRow("v3BadgeSugToggle", "সাজেশনে প্রশ্নের সাল (badge) দেখাবে", "সাজেশন ও সুপার সাজেশনের প্রশ্নের পাশে সাল দেখাবে।", "") +
        v3ToggleRow("v3SupportChatToggle", "💬 সাপোর্ট চ্যাটবট চালু থাকবে", "চালু থাকলে অ্যাপের নিচের মেনুতে Support থাকবে; বন্ধ করলে ছাত্ররা চ্যাট দেখতে পাবে না।", "") +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">📱 অ্যাপ আপডেটের খবর</div>' +
        '<div class="grid-2"><div><label>সর্বশেষ Version Code</label><input id="v3LatestCode" type="number" min="0" /></div>' +
        '<div><label>সর্বশেষ Version Name</label><input id="v3LatestName" placeholder="যেমন: 1.1.4" /></div></div>' +
        '<div><label>আপডেটের বার্তা (ঐচ্ছিক)</label><textarea id="v3UpdateMsg" rows="2" placeholder="যেমন: নতুন নোটিশ ও চাকরির খবর যোগ হয়েছে, অ্যাপ আপডেট করুন"></textarea></div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">Play Store-এ নতুন সংস্করণ ছাড়ার পর এখানে নম্বর বাড়িয়ে দিলে পুরনো অ্যাপের ছাত্ররা আপডেটের কথা জানতে পারবে।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">▶️ Play Store অ্যাপের লিংক</div>' +
        '<div><label>Play Store লিংক</label><input id="v3PlayStoreUrl" placeholder="https://play.google.com/store/apps/details?id=com.nustudyhub.app" /></div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">অ্যাপ Play Store-এ উঠলে এখানে আসল লিংক বসিয়ে সেভ করুন। ওয়েবের নিচের “Android অ্যাপ ব্যবহার করুন” ব্যানারে ক্লিক করলে ছাত্র সরাসরি Play Store-এ যাবে। লিংক খালি থাকলে ব্যানার দেখাবে, কিন্তু ক্লিকে কোথাও যাবে না।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">📧 অ্যাডমিন সতর্কবার্তার ইমেইল</div>' +
        '<input id="v3AlertEmail" placeholder="nustudyhub360@gmail.com" />' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">নতুন NU নোটিশ ও সরকারি চাকরির খসড়া পেলে এই ইমেইলে খবর যাবে।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">🖼️ হোমপেজ ব্যানার (নিজের বিজ্ঞাপন)</div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">অ্যাপ ও ওয়েবের হোমপেজে এই ছবি দেখাবে, উপরে “বিজ্ঞাপন” লেখা থাকবে। ছবি আপলোড করুন অথবা ছবির লিংক বসান। ছবি খালি থাকলে অ্যাপ নিজের ডিফল্ট ব্যানার দেখাবে।</div>' +
        v3ToggleRow("v3BannerEnabled", "হোমপেজ ব্যানার চালু থাকবে", "বন্ধ করলে অ্যাপ ও ওয়েবে ব্যানার দেখাবে না।", "") +
        '<div><label>ব্যানার ছবি আপলোড করুন (PNG/JPG/WebP)</label>' +
          '<input id="v3BannerFile" type="file" accept="image/png,image/jpeg,image/webp" /></div>' +
        '<button class="btn-outline" type="button" onclick="v3UploadBanner()">⬆️ ছবি আপলোড করুন</button>' +
        '<div><label>অথবা ব্যানার ছবির লিংক (URL)</label>' +
          '<input id="v3BannerImage" placeholder="https://... অথবা আপলোডের পর নিজে বসবে" oninput="v3BannerPreview()" /></div>' +
        '<div><label>ব্যানারে ক্লিক করলে যেখানে যাবে (লিংক URL, ঐচ্ছিক)</label>' +
          '<input id="v3BannerLink" placeholder="https://..." /></div>' +
        '<div><label>প্রিভিউ</label>' +
          '<div id="v3BannerPreviewBox" style="border:1px dashed var(--border);border-radius:14px;padding:8px;text-align:center;color:var(--muted);font-size:12.5px;">ছবি বসালে এখানে দেখা যাবে</div></div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">ছবি আপলোডের পর নিচের “সব সেটিংস সেভ করুন” চাপ দিলে ব্যানার চালু হবে।</div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">🔀 হোমপেজ কার্ডের ক্রম</div>' +
        '<div style="font-size:12px;color:var(--muted);line-height:1.55;">অ্যাপের হোমপেজে বই, প্রশ্নব্যাংক, সাজেশন ইত্যাদি কার্ড কোনটার পর কোনটা দেখাবে, ↑ ↓ চাপ দিয়ে সাজান। তারপর নিচের “সব সেটিংস সেভ করুন” চাপ দিন — অ্যাপে সাথে সাথে বদলে যাবে।</div>' +
        '<div id="v3CardOrderList" style="display:grid;gap:8px;"></div>' +
      "</div>" +
      '<button class="btn-coral" onclick="v3SaveSettings()">সব সেটিংস সেভ করুন</button>' +
      '<div id="v3SettingsStatus" class="status"></div>';
    main.appendChild(settings);

    var jobs = document.createElement("section");
    jobs.id = "tab-v3jobs";
    jobs.className = "hidden";
    jobs.style.cssText = "display:grid;gap:14px;";
    jobs.innerHTML =
      v3Head("💼 সরকারি চাকরির বিজ্ঞপ্তি", "শুধু অফিসিয়াল উৎস (BPSC, Teletalk Alljobs, মন্ত্রণালয়/অধিদপ্তর) থেকে আসে — খসড়া যাচাই করে অনুমোদন দিলে ছাত্ররা দেখবে") +
      '<div class="card" style="border-color:#f3cfa4;background:#fffbf5;">' +
        '<div style="font-weight:800;font-size:15.5px;color:#9a3412;">🤖 অটোমেটিক সংগ্রহ</div>' +
        v3ToggleRow("v3JobCollectToggle", "সরকারি চাকরি নিজে নিজে সংগ্রহ হবে",
          "চালু থাকলে প্রতি ঘণ্টায় অফিসিয়াল সাইট যাচাই করে নতুন বিজ্ঞপ্তি খসড়া হিসেবে আসবে; আপনার ইমেইল ও পুশে খবর যাবে। অনুমোদন না দিলে ছাত্ররা দেখবে না।",
          "v3SaveJobCollectToggle()") +
        '<button class="btn-coral" id="v3JobFetchBtn" onclick="v3FetchJobsNow()">🔄 এখনই সংগ্রহ করুন</button>' +
        '<div id="v3JobFetchStatus" class="status"></div>' +
        '<div><label>বাড়তি অফিসিয়াল উৎস (প্রতি লাইনে একটি, শুধু .gov.bd / Teletalk)</label>' +
        '<textarea id="v3JobSources" rows="2" placeholder="https://example.gov.bd/notice"></textarea></div>' +
        '<button class="btn-outline" onclick="v3SaveJobSources()">উৎস সেভ করুন</button>' +
      "</div>" +
      '<div class="card" style="border-color:#f3cfa4;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-weight:800;font-size:15.5px;">📥 অনুমোদনের অপেক্ষায় (খসড়া) <span id="v3JobDraftCount" class="badge-pill">০</span></div>' +
          '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3LoadJobs()">↻ রিফ্রেশ</button>' +
        "</div>" +
        '<div id="v3JobDraftList" style="display:grid;gap:12px;"></div>' +
      "</div>" +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">➕ নিজে চাকরি যোগ করুন (খসড়া হয়ে আসবে)</div>' +
        '<input id="v3jTitle" placeholder="পদের নাম / শিরোনাম *" />' +
        '<input id="v3jOrg" placeholder="প্রতিষ্ঠানের নাম" />' +
        '<div class="grid-2"><div><label>আবেদনের শেষ তারিখ</label><input id="v3jDeadline" type="date" /></div>' +
        '<div><label>অফিসিয়াল আবেদনের লিংক *</label><input id="v3jUrl" placeholder="https://...gov.bd / teletalk" /></div></div>' +
        '<textarea id="v3jBody" rows="3" placeholder="বিস্তারিত (যোগ্যতা, বেতন ইত্যাদি)"></textarea>' +
        '<button class="btn-coral" onclick="v3AddJob()">খসড়া হিসেবে যোগ করুন</button>' +
        '<div id="v3JobStatus" class="status"></div>' +
      "</div>" +
      '<div class="card"><div style="font-weight:800;font-size:15.5px;">✅ প্রকাশিত চাকরি</div>' +
      '<div id="v3JobList" style="display:grid;gap:8px;"></div></div>';
    main.appendChild(jobs);

    var events = document.createElement("section");
    events.id = "tab-v3events";
    events.className = "hidden";
    events.style.cssText = "display:grid;gap:14px;";
    events.innerHTML =
      v3Head("🗓️ পরীক্ষা / ফর্ম পূরণের তারিখ", "ফর্ম পূরণের তারিখের ৭, ৩ ও ১ দিন আগে সংশ্লিষ্ট ছাত্রদের নিজে নিজে মনে করিয়ে দেওয়া হবে") +
      '<div class="card">' +
        '<div style="font-weight:800;font-size:15.5px;">➕ নতুন তারিখ যোগ করুন</div>' +
        '<div class="grid-2"><div><label>ধরন</label><select id="v3eType"><option value="form">📝 ফর্ম পূরণ</option><option value="exam">✍️ পরীক্ষা</option></select></div>' +
        '<div><label>তারিখ *</label><input id="v3eDate" type="date" /></div></div>' +
        '<input id="v3eTitle" placeholder="শিরোনাম * (যেমন: অনার্স ৩য় বর্ষ ফর্ম পূরণের শেষ তারিখ)" />' +
        '<div class="grid-2"><div><label>কোর্স</label><select id="v3eCourse" data-v3-course></select></div>' +
        '<div><label>বিভাগ</label><select id="v3eDept" data-v3-dept></select></div></div>' +
        '<div><label>বর্ষ</label><select id="v3eYear">' + v3YearOptions("") + "</select></div>" +
        '<textarea id="v3eBody" rows="2" placeholder="বিস্তারিত (ঐচ্ছিক)"></textarea>' +
        '<input id="v3eId" type="hidden" value="" />' +
        '<button class="btn-coral" id="v3EventSaveBtn" onclick="v3AddEvent()">তারিখ যোগ করুন</button>' +
        '<div id="v3EventStatus" class="status"></div>' +
      "</div>" +
      '<div class="card"><div style="font-weight:800;font-size:15.5px;">📋 সব তারিখ</div>' +
      '<div id="v3EventList" style="display:grid;gap:8px;"></div></div>';
    main.appendChild(events);

    var errors = document.createElement("section");
    errors.id = "tab-v3errors";
    errors.className = "hidden";
    errors.style.cssText = "display:grid;gap:14px;";
    errors.innerHTML =
      v3Head("💬 ছাত্রদের মতামত", "ছাত্ররা মতামত/ভুল জানালে এখানে আসবে") +
      '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-weight:800;font-size:15.5px;">📥 নতুন মতামত <span id="v3ErrorCount" class="badge-pill">০</span></div>' +
          '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3LoadErrors()">↻ রিফ্রেশ</button>' +
        "</div>" +
        '<div id="v3ErrorList" style="display:grid;gap:10px;"></div>' +
      "</div>";
    main.appendChild(errors);
  }

  function v3AddNav() {
    // আগে review UI শুধু drawer-এর একদম নিচে আর dashboard তালিকার শেষে ছিল,
    // আর "পুশ নোটিফিকেশন ও নোটিশ" tab-এ ছিলই না — তাই খুঁজে পাওয়া যাচ্ছিল না।
    // এখন: dashboard-এর প্রথম card, drawer-এ logout-এর আগে, আর নোটিশ tab-এর
    // একদম উপরে খসড়া সংখ্যাসহ স্পষ্ট entry।
    var drawer = v3El("drawerPanel");
    if (drawer) {
      var logoutBtn = drawer.lastElementChild;
      [
        ["v3notices", "📰 NU নোটিশ অনুমোদন (খসড়া ", "v3DraftBadgeDrawer"],
        ["v3settings", "🛠️ অ্যাপ সেটিংস", null],
        ["v3jobs", "💼 চাকরির বিজ্ঞপ্তি", null],
        ["v3events", "🗓️ পরীক্ষা / ফর্মের তারিখ", null],
        ["v3errors", "💬 ছাত্রদের মতামত", null]
      ].forEach(function (item) {
        var btn = document.createElement("button");
        btn.className = "drawer-item";
        if (item[2]) {
          btn.innerHTML = esc(item[1]) + '<span id="' + item[2] + '">০</span>টি)';
        } else {
          btn.textContent = item[1];
        }
        btn.onclick = function () { openTab(item[0]); closeDrawer(); };
        if (logoutBtn) drawer.insertBefore(btn, logoutBtn);
        else drawer.appendChild(btn);
      });
    }
    var list = document.querySelector("#tab-dashboard .action-list");
    if (list) {
      var noticeCard = document.createElement("button");
      noticeCard.className = "action-card";
      noticeCard.style.borderColor = "#f3cfa4";
      noticeCard.style.background = "#fffbf5";
      noticeCard.innerHTML = '<span class="action-icon" style="background:#fdeeda;">📰</span>' +
        '<span><span class="action-title">NU নোটিশ অনুমোদন <span id="v3DraftBadgeDash" class="badge-pill" style="background:#fdeeda;color:#9a3412;">০</span></span>' +
        '<span class="action-sub" style="display:block;">খসড়া নোটিশ যাচাই করে অনুমোদন/বাদ দিন, review on/off করুন</span></span>' +
        '<span class="chev">›</span>';
      noticeCard.onclick = function () { openTab("v3notices"); };
      list.insertBefore(noticeCard, list.firstChild);
      [
        ["v3jobs", "💼", "#fdf3e3", "চাকরির বিজ্ঞপ্তি", "ছাত্রদের জন্য চাকরির খবর"],
        ["v3events", "🗓️", "#eef5ee", "পরীক্ষা / ফর্মের তারিখ", "৭/৩/১ দিন আগে মনে করিয়ে দেবে"],
        ["v3errors", "💬", "#fdecec", "ছাত্রদের মতামত", "ছাত্রদের পাঠানো মতামত দেখুন"],
        ["v3settings", "🛠️", "#f3eefb", "অ্যাপ সেটিংস", "আনলক সময়, সাল badge, আপডেট"]
      ].forEach(function (item) {
        var card = document.createElement("button");
        card.className = "action-card";
        card.innerHTML = '<span class="action-icon" style="background:' + item[2] + ';">' + item[1] + "</span>" +
          '<span><span class="action-title">' + item[3] + '</span><span class="action-sub" style="display:block;">' + item[4] + "</span></span>" +
          '<span class="chev">›</span>';
        card.onclick = function () { openTab(item[0]); };
        list.appendChild(card);
      });
    }
    var noticesTab = v3El("tab-notices");
    if (noticesTab && !v3El("v3NoticeEntry")) {
      var entry = document.createElement("div");
      entry.id = "v3NoticeEntry";
      entry.className = "card";
      entry.style.cssText = "border-color:#f3cfa4;background:#fffbf5;display:grid;gap:8px;";
      entry.innerHTML =
        '<div style="font-weight:800;font-size:16px;color:#9a3412;">📰 NU নোটিশ অনুমোদন (খসড়া <span id="v3DraftBadgeEntry">০</span>টি)</div>' +
        '<div id="v3ReviewStateEntry" style="font-size:13px;color:var(--muted);line-height:1.55;">NU ওয়েবসাইট থেকে আসা নোটিশ এখান থেকে যাচাই করে অনুমোদন দিতে হয়।</div>' +
        '<button class="btn-coral" onclick="openTab(\\'v3notices\\')">খসড়া নোটিশ দেখুন ও অনুমোদন দিন →</button>';
      var head = noticesTab.firstElementChild;
      if (head && head.nextSibling) noticesTab.insertBefore(entry, head.nextSibling);
      else noticesTab.appendChild(entry);
    }
  }

  // ---------- Tab routing ----------
  var originalOpenTab = window.openTab;
  window.openTab = function (name, navBtn) {
    if (V3_TABS.indexOf(name) !== -1) {
      document.querySelectorAll('[id^="tab-"]').forEach(function (sec) { sec.classList.add("hidden"); });
      var target = v3El("tab-" + name);
      if (target) target.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (name === "v3notices") v3LoadNotices();
      if (name === "v3settings") v3LoadSettings();
      if (name === "v3jobs") v3LoadJobs();
      if (name === "v3events") v3LoadEvents();
      if (name === "v3errors") v3LoadErrors();
      return;
    }
    V3_TABS.forEach(function (t) {
      var sec = v3El("tab-" + t);
      if (sec) sec.classList.add("hidden");
    });
    if (originalOpenTab) originalOpenTab(name, navBtn);
    if (name === "notices" || name === "dashboard") v3RefreshDraftBadge();
  };

  // ---------- NU notices ----------
  window.v3LoadNotices = async function () {
    var draftList = v3El("v3DraftList");
    var pubList = v3El("v3AllPublishedList");
    var jobList = v3El("v3JobPendingList");
    if (draftList) draftList.innerHTML = v3Empty("লোড হচ্ছে…");
    if (pubList) pubList.innerHTML = v3Empty("লোড হচ্ছে…");
    if (jobList) jobList.innerHTML = v3Empty("লোড হচ্ছে…");
    try {
      await v3Taxonomy();
      v3FillTaxonomySelects();
      var settingsData = await v3Api("/api/admin/settings");
      v3SettingsCache = settingsData.settings;
      v3El("v3ReviewToggle").checked = !!v3SettingsCache.noticeReviewRequired;
      v3El("v3SourceUrl").value = v3SettingsCache.nuNoticeSourceUrl || "";
      var draftData = await v3Api("/api/admin/nu-notices?status=draft&limit=500");
      var pubData = await v3Api("/api/admin/nu-notices?status=published&limit=100");
      var jobsData = await v3Api("/api/admin/jobs").catch(function () { return { jobs: [] }; });
      var manualData = await v3Api("/api/admin/notices").catch(function () { return { notices: [] }; });
      var drafts = draftData.notices || [];
      var published = pubData.notices || [];
      var jobs = jobsData.jobs || [];
      var jobDrafts = jobs.filter(function (j) { return j.status === "draft"; });
      var jobPublished = jobs.filter(function (j) { return j.status === "published"; });
      var manualPublished = (manualData.notices || []).filter(function (n) { return n.isPublished; });
      v3UpdateDraftBadges(drafts.length, v3SettingsCache.noticeReviewRequired);
      v3El("v3DraftCount").textContent = toBn(drafts.length);
      if (v3El("v3JobPendingCount")) v3El("v3JobPendingCount").textContent = toBn(jobDrafts.length);
      draftList.innerHTML = drafts.length ? drafts.map(v3DraftCard).join("")
        : v3Empty("অনুমোদনের অপেক্ষায় কোনো NU নোটিশ নেই। উপরের বাটনে এখনই সংগ্রহ করে দেখতে পারেন।");
      if (jobList) {
        jobList.innerHTML = jobDrafts.length ? jobDrafts.map(v3JobDraftCard).join("")
          : v3Empty("অনুমোদনের অপেক্ষায় কোনো সরকারি চাকরির বিজ্ঞপ্তি নেই।");
      }
      // Section 1: everything published, newest first, labelled by kind.
      var combined = []
        .concat(published.map(function (n) {
          return { date: String(n.publishedAt || n.createdAt || ""), html: v3PublishedRow(n) };
        }))
        .concat(jobPublished.map(function (j) {
          return { date: String(j.publishedAt || j.createdAt || ""), html: v3JobPublishedRow(j) };
        }))
        .concat(manualPublished.map(function (n) {
          return { date: String(n.publishedAt || ""), html: v3ManualPublishedRow(n) };
        }))
        .sort(function (a, b) { return b.date.localeCompare(a.date); });
      if (pubList) {
        pubList.innerHTML = combined.length
          ? combined.map(function (x) { return x.html; }).join("")
          : v3Empty("এখনো কিছু প্রকাশ হয়নি।");
      }
    } catch (err) {
      if (draftList) draftList.innerHTML = v3Empty("লোড করা যায়নি: " + err.message);
      if (pubList) pubList.innerHTML = v3Empty("লোড করা যায়নি: " + err.message);
      if (jobList) jobList.innerHTML = v3Empty("লোড করা যায়নি: " + err.message);
    }
  };
  function v3RefreshNoticeSections() {
    if (v3El("v3AllPublishedList")) v3LoadNotices();
  }

  // Dashboard / নোটিশ tab / drawer-এর খসড়া সংখ্যা ও review অবস্থা হালনাগাদ।
  function v3UpdateDraftBadges(count, reviewRequired) {
    ["v3DraftBadgeDash", "v3DraftBadgeEntry", "v3DraftBadgeDrawer"].forEach(function (id) {
      var el = v3El(id);
      if (el) el.textContent = toBn(count);
    });
    var st = v3El("v3ReviewStateEntry");
    if (st && reviewRequired !== undefined) {
      st.textContent = reviewRequired
        ? "Review ON — নতুন নোটিশ খসড়া হয়ে অনুমোদনের অপেক্ষায় থাকে।"
        : "Review OFF — নতুন নোটিশ সরাসরি প্রকাশ হয়ে যায়।";
    }
  }
  window.v3RefreshDraftBadge = async function () {
    try {
      var settingsData = await v3Api("/api/admin/settings");
      var draftData = await v3Api("/api/admin/nu-notices?status=draft&limit=500");
      v3UpdateDraftBadges((draftData.notices || []).length, settingsData.settings.noticeReviewRequired);
    } catch (err) { /* badge is best-effort; the review tab shows real errors */ }
  };

  function v3DraftCard(n) {
    var id = esc(n.id);
    return '<div style="border:1px solid #f3cfa4;background:#fffbf5;border-radius:16px;padding:13px;display:grid;gap:9px;">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<span class="badge-pill" style="background:#fdeeda;color:#9a3412;">' + esc(CATEGORY_LABELS[n.category] || n.category) + "</span>" +
        v3AudienceBadge(n) +
        '<span class="badge-pill">' + esc(n.source === "auto" ? "🤖 NU ওয়েবসাইট থেকে" : "✍️ নিজে যোগ করা") + "</span>" +
        '<span style="font-size:11.5px;color:var(--muted);">' + esc(String(n.createdAt || "").slice(0, 10)) + "</span>" +
      "</div>" +
      '<div><label>আসল শিরোনাম (NU ওয়েবসাইটে যেমন আছে)</label>' +
        '<div style="font-size:14px;font-weight:700;line-height:1.5;">' + esc(n.title) + "</div>" +
        (n.sourceUrl ? '<a href="' + esc(n.sourceUrl) + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:4px;padding:7px 12px;border:1px solid #2563eb;border-radius:10px;font-size:13px;font-weight:700;color:#2563eb;text-decoration:none;">👁️ Review — মূল নোটিশ খুলুন (নতুন ট্যাব)</a>' : "") +
        (n.body ? '<div style="margin-top:6px;font-size:13px;line-height:1.6;background:#fff;border:1px solid var(--border);border-radius:10px;padding:9px 11px;"><b>অফিসিয়াল লেখা:</b><br />' + esc(n.body).replace(/\\n/g, "<br />") + "</div>" : "") +
      "</div>" +
      '<div style="background:#eef4fb;border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.6;">' +
        "<b>🤖 মেশিন যা বুঝেছে:</b> " + esc(CATEGORY_LABELS[n.category] || n.category) + " · " + esc(v3AudienceText(n)) +
        '<br /><span style="color:var(--muted);">ভুল থাকলে নিচে ঠিক করে অনুমোদন দিন। যাদের জন্য নোটিশ, শুধু তারাই পুশ পাবে; “সব” রাখলে সবাই পাবে।' +
        (n.audienceLabel === "teacher" ? " শিক্ষকের নোটিশ Approve করলে প্রকাশিত তালিকায় থাকবে, কিন্তু ছাত্রদের পুশ যাবে না।" : "") +
        "</span>" +
      "</div>" +
      '<div><label>শিরোনাম (ছাত্ররা এটাই দেখবে)</label><input id="v3n-title-' + id + '" value="' + esc(n.title) + '" /></div>' +
      '<div><label>বিস্তারিত (ঐচ্ছিক)</label><textarea id="v3n-body-' + id + '" rows="2" placeholder="ছাত্রদের জন্য বাড়তি তথ্য লিখতে পারেন">' + esc(n.body || "") + "</textarea></div>" +
      '<div class="grid-2"><div><label>ধরন</label><select id="v3n-cat-' + id + '">' + v3CategoryOptions(n.category) + "</select></div>" +
      '<div><label>বর্ষ</label><select id="v3n-year-' + id + '">' + v3YearOptions(n.yearNumber) + "</select></div></div>" +
      '<div class="grid-2"><div><label>কোর্স</label><select id="v3n-course-' + id + '">' + v3CourseOptions(n.courseId) + "</select></div>" +
      '<div><label>বিভাগ</label><select id="v3n-dept-' + id + '">' + v3DeptOptions(n.departmentId) + "</select></div></div>" +
      '<div><label>মেয়াদ শেষের তারিখ (এই তারিখের পর নোটিশ নিজে নিজে সরে যাবে)</label>' +
      '<input id="v3n-expires-' + id + '" type="date" value="' + esc(String(n.expiresAt || "").slice(0, 10)) + '" />' +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:3px;">ফরম পূরণ/ভর্তি: শেষ তারিখ দিন। রুটিন: পরীক্ষা শেষের তারিখ। খালি বা পুরনো তারিখ রাখলে ধরন অনুযায়ী নিজে নিজে বসবে।</div></div>' +
      '<div><label>কার জন্য এই নোটিশ?</label><select id="v3n-audience-' + id + '">' +
        '<option value="student"' + (n.audienceLabel !== "teacher" ? " selected" : "") + '>🎓 ছাত্রের জন্য (Approve-এ পুশ যাবে)</option>' +
        '<option value="teacher"' + (n.audienceLabel === "teacher" ? " selected" : "") + '>👩‍🏫 শিক্ষকের জন্য (Approve হলেও পুশ যাবে না)</option>' +
      "</select></div>" +
      '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;">' +
        '<button class="btn-sage" onclick="v3ApproveNotice(\\'' + id + '\\')">✅ Approve — অনুমোদন ও প্রকাশ' + (n.audienceLabel === "teacher" ? " (পুশ যাবে না)" : " (পুশ যাবে)") + "</button>" +
        '<button class="btn-danger" onclick="v3DeclineNotice(\\'' + id + '\\')">🗑️ Decline — মুছে ফেলুন</button>' +
      "</div>" +
      '<div id="v3n-status-' + id + '" class="status"></div>' +
    "</div>";
  }

  function v3PublishedRow(n) {
    return '<div style="border:1px solid var(--border);border-radius:14px;padding:11px 13px;display:grid;gap:4px;">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<span class="badge-pill">' + esc(CATEGORY_LABELS[n.category] || n.category) + "</span>" +
        v3AudienceBadge(n) +
        '<span style="font-size:11.5px;color:var(--muted);">' + esc(v3AudienceText(n)) + " · " + esc(String(n.publishedAt || n.createdAt || "").slice(0, 10)) + "</span>" +
        (n.expiresAt ? '<span class="badge-pill" style="background:' +
          (String(n.expiresAt).slice(0, 10) < new Date().toISOString().slice(0, 10)
            ? "#fee2e2;color:#b91c1c" : "#e0f2fe;color:#0369a1") + ';">' +
          (String(n.expiresAt).slice(0, 10) < new Date().toISOString().slice(0, 10)
            ? "⌛ মেয়াদ শেষ — ছাত্ররা দেখছে না · " : "⏳ মেয়াদ: ") +
          esc(String(n.expiresAt).slice(0, 10)) + "</span>" : "") +
      "</div>" +
      '<div style="font-size:14px;font-weight:700;line-height:1.5;">' + esc(n.title) + "</div>" +
      (n.sourceUrl ? '<a href="' + esc(n.sourceUrl) + '" target="_blank" rel="noopener" style="font-size:12.5px;color:#2563eb;word-break:break-all;">🔗 মূল নোটিশ</a>' : "") +
      '<div><button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3UnpublishNotice(\\'' + esc(n.id) + '\\')">↩️ প্রকাশ বন্ধ করুন (খসড়ায় ফেরত)</button></div>' +
    "</div>";
  }

  function v3JobPublishedRow(j) {
    return '<div style="border:1px solid var(--border);border-radius:14px;padding:11px 13px;display:grid;gap:4px;">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<span class="badge-pill">💼 সরকারি চাকরি</span>' + v3AudienceBadge(j) +
        '<span style="font-size:11.5px;color:var(--muted);">' + esc(j.organization || "") +
          (j.deadline ? " · শেষ তারিখ: " + esc(String(j.deadline).slice(0, 10)) : "") + "</span>" +
      "</div>" +
      '<div style="font-size:14px;font-weight:700;line-height:1.5;">' + esc(j.title) + "</div>" +
      ((j.sourceUrl || j.applyUrl) ? '<a href="' + esc(j.sourceUrl || j.applyUrl) + '" target="_blank" rel="noopener" style="font-size:12.5px;color:#2563eb;word-break:break-all;">👁️ Review — মূল বিজ্ঞপ্তি খুলুন</a>' : "") +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3UnpublishJob(\\'' + esc(j.id) + '\\')">↩️ প্রকাশ বন্ধ করুন</button>' +
        '<button class="btn-danger" style="padding:5px 10px;font-size:12px;" onclick="v3DeleteJob(\\'' + esc(j.id) + '\\')">🗑️ মুছুন</button>' +
      "</div></div>";
  }
  function v3ManualPublishedRow(n) {
    return '<div style="border:1px solid var(--border);border-radius:14px;padding:11px 13px;display:grid;gap:4px;">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<span class="badge-pill">✍️ নিজের নোটিশ (manual)</span>' + v3AudienceBadge(n) +
        '<span style="font-size:11.5px;color:var(--muted);">' + esc(String(n.publishedAt || "").slice(0, 10)) + "</span>" +
      "</div>" +
      '<div style="font-size:14px;font-weight:700;line-height:1.5;">' + esc(n.title) + "</div>" +
      (n.body ? '<div style="font-size:13px;line-height:1.55;">' + esc(n.body) + "</div>" : "") +
      '<div><button class="btn-danger" style="padding:5px 10px;font-size:12px;" onclick="v3DeleteManualNotice(\\'' + esc(n.id) + '\\')">🗑️ মুছুন</button></div>' +
    "</div>";
  }
  window.v3DeleteManualNotice = async function (id) {
    if (!confirm("এই নোটিশটি মুছে ফেলবেন? ছাত্ররা আর এটি দেখতে পাবে না।")) return;
    try {
      await v3Api("/api/admin/notices/" + encodeURIComponent(id), { method: "DELETE" });
      await v3LoadNotices();
    } catch (err) { alert(err.message); }
  };
  window.v3DeclineNotice = async function (id) {
    if (!confirm("Decline করবেন? নোটিশটি মুছে যাবে, ছাত্ররা দেখতে পাবে না, আর সংগ্রহে আবার আসবে না।")) return;
    try {
      await v3Api("/api/admin/nu-notices/" + encodeURIComponent(id), { method: "DELETE" });
      await v3LoadNotices();
      v3PollPending();
    } catch (err) { v3Status("v3n-status-" + id, "⚠️ " + err.message, true); }
  };
  window.v3DeclineJob = async function (id) {
    if (!confirm("Decline করবেন? বিজ্ঞপ্তিটি মুছে যাবে, ছাত্ররা দেখতে পাবে না, আর সংগ্রহে আবার আসবে না।")) return;
    try {
      await v3Api("/api/admin/jobs/" + encodeURIComponent(id), { method: "DELETE" });
      await v3LoadJobs(); v3RefreshNoticeSections();
      v3PollPending();
    } catch (err) { v3Status("v3j-status-" + id, "⚠️ " + err.message, true); }
  };

  window.v3SaveReviewToggle = async function () {
    var checked = v3El("v3ReviewToggle").checked;
    try {
      await v3Api("/api/admin/settings", { method: "POST", body: { noticeReviewRequired: checked } });
      if (v3SettingsCache) v3SettingsCache.noticeReviewRequired = checked;
      v3UpdateDraftBadges(Number((v3El("v3DraftCount") || {}).textContent ? String(v3El("v3DraftCount").textContent).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }) : 0), checked);
      v3Status("v3FetchStatus", checked
        ? "✅ অনুমোদনের নিয়ম চালু — নতুন নোটিশ খসড়া হিসেবে আসবে।"
        : "✅ অনুমোদন ছাড়াই নোটিশ সরাসরি প্রকাশ হবে ও পুশ যাবে।");
    } catch (err) {
      v3El("v3ReviewToggle").checked = !checked;
      v3Status("v3FetchStatus", "⚠️ " + err.message, true);
    }
  };
  window.v3SaveSourceUrl = async function () {
    try {
      await v3Api("/api/admin/settings", { method: "POST", body: { nuNoticeSourceUrl: v3El("v3SourceUrl").value.trim() } });
      v3Status("v3FetchStatus", "✅ ওয়েব ঠিকানা সেভ হয়েছে।");
    } catch (err) { v3Status("v3FetchStatus", "⚠️ " + err.message, true); }
  };
  window.v3FetchNow = async function () {
    var btn = v3El("v3FetchBtn");
    btn.disabled = true;
    btn.textContent = "⏳ NU ওয়েবসাইট যাচাই হচ্ছে…";
    v3Status("v3FetchStatus", "");
    try {
      var data = await v3Api("/api/admin/nu-notices/fetch", { method: "POST", body: {} });
      if (!data.ok) throw new Error(data.error || "সংগ্রহ করা যায়নি");
      v3Status("v3FetchStatus", data.inserted
        ? "✅ " + toBn(data.inserted) + "টি নতুন নোটিশ পাওয়া গেছে (" + toBn(data.drafts) + "টি খসড়া, " + toBn(data.published) + "টি প্রকাশিত)।"
        : "✅ যাচাই শেষ — নতুন কোনো নোটিশ নেই।");
      await v3LoadNotices();
    } catch (err) {
      v3Status("v3FetchStatus", "⚠️ " + err.message + " — কিছুক্ষণ পর আবার চেষ্টা করুন।", true);
    } finally {
      btn.disabled = false;
      btn.textContent = "🔄 এখনই NU ওয়েবসাইট থেকে নোটিশ সংগ্রহ করুন";
    }
  };
  window.v3ApproveNotice = async function (id) {
    try {
      await v3Api("/api/admin/nu-notices/" + encodeURIComponent(id) + "/approve", {
        method: "POST",
        body: {
          title: v3El("v3n-title-" + id).value.trim(),
          body: v3El("v3n-body-" + id).value.trim(),
          category: v3El("v3n-cat-" + id).value,
          courseId: v3El("v3n-course-" + id).value || null,
          departmentId: v3El("v3n-dept-" + id).value || null,
          yearNumber: Number(v3El("v3n-year-" + id).value) || null,
          audienceLabel: v3El("v3n-audience-" + id) ? v3El("v3n-audience-" + id).value : undefined,
          expiresAt: v3El("v3n-expires-" + id) ? v3El("v3n-expires-" + id).value : undefined
        }
      }).then(function (data) {
        v3Status("v3FetchStatus", data && data.pushSent === false
          ? "✅ নোটিশ প্রকাশ হয়েছে (শিক্ষকের জন্য — ছাত্রদের পুশ যায়নি)।"
          : "✅ নোটিশ প্রকাশ হয়েছে ও সংশ্লিষ্ট ছাত্রদের পুশ গেছে।");
      });
      await v3LoadNotices();
    } catch (err) { v3Status("v3n-status-" + id, "⚠️ " + err.message, true); }
  };
  window.v3RejectNotice = async function (id) {
    if (!confirm("এই নোটিশটি বাদ দেবেন? ছাত্ররা এটি দেখতে পাবে না।")) return;
    try {
      await v3Api("/api/admin/nu-notices/" + encodeURIComponent(id) + "/reject", { method: "POST", body: {} });
      await v3LoadNotices();
    } catch (err) { v3Status("v3n-status-" + id, "⚠️ " + err.message, true); }
  };
  window.v3UnpublishNotice = async function (id) {
    if (!confirm("এই নোটিশের প্রকাশ বন্ধ করবেন? ছাত্ররা আর এটি দেখতে পাবে না, খসড়ায় ফিরে যাবে।")) return;
    try {
      await v3Api("/api/admin/nu-notices/" + encodeURIComponent(id) + "/unpublish", { method: "POST", body: {} });
      v3Status("v3FetchStatus", "✅ নোটিশের প্রকাশ বন্ধ হয়েছে।");
      await v3LoadNotices();
    } catch (err) { v3Status("v3FetchStatus", "⚠️ " + err.message, true); }
  };
  window.v3ManualNotice = async function () {
    var title = v3El("v3mTitle").value.trim();
    if (!title) { v3Status("v3ManualStatus", "⚠️ শিরোনাম লিখুন।", true); return; }
    try {
      var data = await v3Api("/api/admin/nu-notices", {
        method: "POST",
        body: {
          title: title,
          body: v3El("v3mBody").value.trim(),
          sourceUrl: v3El("v3mUrl").value.trim(),
          category: v3El("v3mCategory").value,
          courseId: v3El("v3mCourse").value || null,
          departmentId: v3El("v3mDept").value || null,
          yearNumber: Number(v3El("v3mYear").value) || null,
          audienceLabel: v3El("v3mAudience") ? v3El("v3mAudience").value : "student",
          expiresAt: v3El("v3mExpires") ? v3El("v3mExpires").value : "",
          publish: v3El("v3mPublish").checked
        }
      });
      v3Status("v3ManualStatus", data.status === "published"
        ? (data.pushSent ? "✅ নোটিশ প্রকাশ হয়েছে ও পুশ গেছে।"
            : "✅ নোটিশ প্রকাশ হয়েছে (শিক্ষকের জন্য — পুশ যায়নি)।")
        : "✅ খসড়া হিসেবে যোগ হয়েছে — উপরে অনুমোদন দিন।");
      v3El("v3mTitle").value = ""; v3El("v3mBody").value = ""; v3El("v3mUrl").value = "";
      await v3LoadNotices();
    } catch (err) { v3Status("v3ManualStatus", "⚠️ " + err.message, true); }
  };

  // ---------- Homepage banner (correction 42/43) ----------
  window.v3BannerPreview = function () {
    var box = v3El("v3BannerPreviewBox");
    if (!box) return;
    var url = v3El("v3BannerImage") ? v3El("v3BannerImage").value.trim() : "";
    var safe = /^https:\/\//i.test(url) || url.indexOf("/api/files/") === 0;
    box.innerHTML = (url && safe)
      ? '<div style="text-align:left;font-size:11px;font-weight:700;color:var(--muted);">বিজ্ঞাপন</div>' +
        '<img src="' + esc(url) + '" alt="হোমপেজ ব্যানার প্রিভিউ" style="max-width:100%;border-radius:12px;display:block;margin-top:4px;" />'
      : "ছবি বসালে এখানে দেখা যাবে";
  };
  window.v3UploadBanner = async function () {
    var fileEl = v3El("v3BannerFile");
    var file = fileEl && fileEl.files && fileEl.files[0];
    if (!file) { v3Status("v3SettingsStatus", "⚠️ আগে ব্যানারের ছবি বেছে নিন।", true); return; }
    try {
      v3Status("v3SettingsStatus", "⏳ ছবি আপলোড হচ্ছে…");
      var key;
      if (typeof uploadAdminFile === "function") {
        // Existing R2 upload route; brand/ files are public.
        key = await uploadAdminFile(file, "brand");
      } else {
        var fd = new FormData();
        fd.append("file", file); fd.append("folder", "brand");
        var res = await fetch("/api/admin/upload-file", {
          method: "POST",
          headers: typeof adminAuthHeaders === "function" ? adminAuthHeaders() : {},
          body: fd
        });
        var data = await res.json().catch(function () { return {}; });
        if (!res.ok || !data.key) throw new Error(data.error || "ছবি আপলোড করা যায়নি");
        key = data.key;
      }
      v3El("v3BannerImage").value = "/api/files/" + key;
      v3BannerPreview();
      v3Status("v3SettingsStatus", "✅ ছবি আপলোড হয়েছে। এখন “সব সেটিংস সেভ করুন” চাপ দিন।");
    } catch (err) { v3Status("v3SettingsStatus", "⚠️ " + err.message, true); }
  };

  // ---------- Settings ----------
  var v3CardOrder = ["book", "past_question", "suggestion", "super_suggestion", "incourse", "model_test"];
  var v3CardLabels = { book: "বই", past_question: "প্রশ্নব্যাংক", suggestion: "সাজেশন", super_suggestion: "সুপার সাজেশন", incourse: "ইনকোর্স", model_test: "মডেল টেস্ট" };
  window.v3RenderCardOrder = function () {
    var box = v3El("v3CardOrderList");
    if (!box) return;
    box.innerHTML = v3CardOrder.map(function (id, i) {
      return '<div style="display:flex;align-items:center;gap:8px;border:1px solid var(--border);border-radius:12px;padding:8px 12px;">' +
        '<span style="font-weight:800;color:var(--muted);">' + (i + 1) + '.</span>' +
        '<span style="flex:1;font-weight:700;">' + esc(v3CardLabels[id] || id) + '</span>' +
        '<button class="btn-outline" type="button" onclick="v3MoveCard(' + i + ',-1)" ' + (i === 0 ? "disabled" : "") + '>↑ উপরে</button>' +
        '<button class="btn-outline" type="button" onclick="v3MoveCard(' + i + ',1)" ' + (i === v3CardOrder.length - 1 ? "disabled" : "") + '>↓ নিচে</button>' +
      '</div>';
    }).join("");
  };
  window.v3MoveCard = function (i, dir) {
    var j = i + dir;
    if (j < 0 || j >= v3CardOrder.length) return;
    var t = v3CardOrder[i]; v3CardOrder[i] = v3CardOrder[j]; v3CardOrder[j] = t;
    v3RenderCardOrder();
  };
  window.v3LoadSettings = async function () {
    try {
      var data = await v3Api("/api/admin/settings");
      var s = data.settings;
      v3SettingsCache = s;
      v3El("v3UnlockHours").value = s.unlockHours;
      if (v3El("v3RewardedAdCount")) v3El("v3RewardedAdCount").value = String(s.rewardedAdCount || 1);
      v3El("v3ErrorReportToggle").checked = !!s.errorReportEnabled;
      v3El("v3BadgeBookToggle").checked = !!s.yearBadgeBook;
      v3El("v3BadgeSugToggle").checked = !!s.yearBadgeSuggestion;
      if (v3El("v3SupportChatToggle")) v3El("v3SupportChatToggle").checked = s.supportChatEnabled !== false;
      v3El("v3LatestCode").value = s.latestVersionCode;
      v3El("v3LatestName").value = s.latestVersionName || "";
      v3El("v3UpdateMsg").value = s.updateMessage || "";
      v3El("v3AlertEmail").value = s.adminAlertEmail || "";
      v3El("v3PlayStoreUrl").value = s.playStoreUrl || "";
      var hb = s.homeBanner || {};
      if (v3El("v3BannerEnabled")) v3El("v3BannerEnabled").checked = hb.enabled !== false;
      if (v3El("v3BannerImage")) v3El("v3BannerImage").value = hb.imageUrl || s.homeBannerImage || "";
      if (v3El("v3BannerLink")) v3El("v3BannerLink").value = hb.linkUrl || s.homeBannerLink || "";
      v3BannerPreview();
      if (Array.isArray(s.homeCardOrder) && s.homeCardOrder.length) v3CardOrder = s.homeCardOrder.slice();
      v3RenderCardOrder();
    } catch (err) { v3Status("v3SettingsStatus", "⚠️ " + err.message, true); }
  };
  window.v3SaveSettings = async function () {
    try {
      await v3Api("/api/admin/settings", {
        method: "POST",
        body: {
          unlockHours: Number(v3El("v3UnlockHours").value),
          rewardedAdCount: Number(v3El("v3RewardedAdCount") ? v3El("v3RewardedAdCount").value : 1),
          errorReportEnabled: v3El("v3ErrorReportToggle").checked,
          yearBadgeBook: v3El("v3BadgeBookToggle").checked,
          yearBadgeSuggestion: v3El("v3BadgeSugToggle").checked,
          supportChatEnabled: v3El("v3SupportChatToggle") ? v3El("v3SupportChatToggle").checked : true,
          latestVersionCode: Number(v3El("v3LatestCode").value),
          latestVersionName: v3El("v3LatestName").value.trim(),
          updateMessage: v3El("v3UpdateMsg").value.trim(),
          adminAlertEmail: v3El("v3AlertEmail").value.trim(),
          playStoreUrl: v3El("v3PlayStoreUrl").value.trim(),
          homeBanner: {
            imageUrl: v3El("v3BannerImage") ? v3El("v3BannerImage").value.trim() : "",
            linkUrl: v3El("v3BannerLink") ? v3El("v3BannerLink").value.trim() : "",
            enabled: v3El("v3BannerEnabled") ? v3El("v3BannerEnabled").checked : true
          },
          homeCardOrder: v3CardOrder.slice()
        }
      });
      v3Status("v3SettingsStatus", "✅ সব সেটিংস সেভ হয়েছে।");
    } catch (err) { v3Status("v3SettingsStatus", "⚠️ " + err.message, true); }
  };

  // ---------- Jobs ----------
  function v3JobDraftCard(j) {
    var id = esc(j.id);
    return '<div style="border:1px solid #f3cfa4;background:#fffbf5;border-radius:16px;padding:13px;display:grid;gap:9px;">' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<span class="badge-pill" style="background:#fdeeda;color:#9a3412;">📥 খসড়া</span>' +
        v3AudienceBadge(j) +
        '<span class="badge-pill">' + esc(j.source === "auto" ? "🤖 অফিসিয়াল সাইট থেকে" : "✍️ নিজে যোগ করা") + "</span>" +
        '<span style="font-size:11.5px;color:var(--muted);">' + esc(String(j.createdAt || "").slice(0, 10)) + "</span>" +
      "</div>" +
      ((j.sourceUrl || j.applyUrl) ? '<a href="' + esc(j.sourceUrl || j.applyUrl) + '" target="_blank" rel="noopener" style="display:inline-block;padding:7px 12px;border:1px solid #2563eb;border-radius:10px;font-size:13px;font-weight:700;color:#2563eb;text-decoration:none;">👁️ Review — মূল বিজ্ঞপ্তি খুলুন (নতুন ট্যাব)</a>' : "") +
      '<div><label>শিরোনাম</label><input id="v3j-title-' + id + '" value="' + esc(j.title) + '" /></div>' +
      '<div><label>প্রতিষ্ঠান</label><input id="v3j-org-' + id + '" value="' + esc(j.organization || "") + '" /></div>' +
      '<div class="grid-2"><div><label>আবেদনের শেষ তারিখ</label><input id="v3j-deadline-' + id + '" type="date" value="' + esc(String(j.deadline || "").slice(0, 10)) + '" /></div>' +
      '<div><label>আবেদনের লিংক</label><input id="v3j-url-' + id + '" value="' + esc(j.applyUrl || "") + '" /></div></div>' +
      '<div><label>বিস্তারিত</label><textarea id="v3j-body-' + id + '" rows="2">' + esc(j.body || "") + "</textarea></div>" +
      '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;">' +
        '<button class="btn-sage" onclick="v3ApproveJob(\\'' + id + '\\')">✅ Approve — অনুমোদন ও প্রকাশ (পুশ যাবে)</button>' +
        '<button class="btn-danger" onclick="v3DeclineJob(\\'' + id + '\\')">🗑️ Decline — মুছে ফেলুন</button>' +
      "</div>" +
      '<div id="v3j-status-' + id + '" class="status"></div>' +
    "</div>";
  }
  window.v3LoadJobs = async function () {
    var draftList = v3El("v3JobDraftList");
    var list = v3El("v3JobList");
    if (draftList) draftList.innerHTML = v3Empty("লোড হচ্ছে…");
    if (list) list.innerHTML = v3Empty("লোড হচ্ছে…");
    try {
      var settingsData = await v3Api("/api/admin/settings");
      v3SettingsCache = settingsData.settings;
      var toggle = v3El("v3JobCollectToggle");
      if (toggle) toggle.checked = !!v3SettingsCache.jobCollectEnabled;
      var sourcesEl = v3El("v3JobSources");
      if (sourcesEl) sourcesEl.value = (v3SettingsCache.jobSources || []).join("\\n");
      var data = await v3Api("/api/admin/jobs");
      var drafts = data.jobs.filter(function (j) { return j.status === "draft"; });
      var published = data.jobs.filter(function (j) { return j.status === "published"; });
      v3El("v3JobDraftCount").textContent = toBn(drafts.length);
      draftList.innerHTML = drafts.length ? drafts.map(v3JobDraftCard).join("")
        : v3Empty("অনুমোদনের অপেক্ষায় কোনো চাকরির খসড়া নেই। উপরের বাটনে এখনই সংগ্রহ করে দেখতে পারেন।");
      list.innerHTML = published.length ? published.map(function (j) {
        return '<div style="border:1px solid var(--border);border-radius:14px;padding:11px 13px;display:grid;gap:4px;">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
            '<div style="font-size:14.5px;font-weight:800;line-height:1.45;">' + esc(j.title) + "</div>" +
            '<button class="btn-danger" onclick="v3DeleteJob(\\'' + esc(j.id) + '\\')">🗑️</button></div>' +
          '<div style="font-size:12.5px;color:var(--muted);">' + esc(j.organization || "") +
            (j.deadline ? " · শেষ তারিখ: " + esc(j.deadline) : "") + "</div>" +
          (j.body ? '<div style="font-size:13px;line-height:1.55;">' + esc(j.body) + "</div>" : "") +
          (j.applyUrl ? '<a href="' + esc(j.applyUrl) + '" target="_blank" rel="noopener" style="font-size:12.5px;color:#2563eb;word-break:break-all;">🔗 আবেদনের লিংক</a>' : "") +
          '<div><button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3UnpublishJob(\\'' + esc(j.id) + '\\')">↩️ প্রকাশ বন্ধ করুন (খসড়ায় ফেরত)</button></div>' +
        "</div>";
      }).join("") : v3Empty("এখনো কোনো চাকরির বিজ্ঞপ্তি প্রকাশ হয়নি।");
    } catch (err) {
      if (draftList) draftList.innerHTML = v3Empty("লোড করা যায়নি: " + err.message);
      if (list) list.innerHTML = v3Empty("লোড করা যায়নি: " + err.message);
    }
  };
  window.v3SaveJobCollectToggle = async function () {
    var checked = v3El("v3JobCollectToggle").checked;
    try {
      await v3Api("/api/admin/settings", { method: "POST", body: { jobCollectEnabled: checked } });
      v3Status("v3JobFetchStatus", checked
        ? "✅ অটোমেটিক সংগ্রহ চালু — নতুন বিজ্ঞপ্তি খসড়া হিসেবে আসবে।"
        : "✅ অটোমেটিক সংগ্রহ বন্ধ করা হয়েছে।");
    } catch (err) {
      v3El("v3JobCollectToggle").checked = !checked;
      v3Status("v3JobFetchStatus", "⚠️ " + err.message, true);
    }
  };
  window.v3SaveJobSources = async function () {
    try {
      var list = v3El("v3JobSources").value.split(/\\s+/).map(function (v) { return v.trim(); }).filter(Boolean);
      await v3Api("/api/admin/settings", { method: "POST", body: { jobSources: list } });
      v3Status("v3JobFetchStatus", "✅ অফিসিয়াল উৎস সেভ হয়েছে।");
    } catch (err) { v3Status("v3JobFetchStatus", "⚠️ " + err.message, true); }
  };
  window.v3FetchJobsNow = async function () {
    var btn = v3El("v3JobFetchBtn");
    btn.disabled = true;
    btn.textContent = "⏳ অফিসিয়াল সাইট যাচাই হচ্ছে…";
    v3Status("v3JobFetchStatus", "");
    try {
      var data = await v3Api("/api/admin/jobs/fetch", { method: "POST", body: {} });
      if (!data.ok) throw new Error(data.error || "সংগ্রহ করা যায়নি");
      var failed = (data.sources || []).filter(function (s) { return !s.ok; });
      v3Status("v3JobFetchStatus", (data.inserted
        ? "✅ " + toBn(data.inserted) + "টি নতুন খসড়া এসেছে — নিচে যাচাই করে অনুমোদন দিন।"
        : "✅ যাচাই শেষ — নতুন কোনো বিজ্ঞপ্তি নেই।") +
        (failed.length ? " (কিছু উৎসে পৌঁছানো যায়নি: " + failed.map(function (s) { return s.name; }).join(", ") + ")" : ""),
        failed.length > 0 && !data.inserted);
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) {
      v3Status("v3JobFetchStatus", "⚠️ " + err.message + " — কিছুক্ষণ পর আবার চেষ্টা করুন।", true);
    } finally {
      btn.disabled = false;
      btn.textContent = "🔄 এখনই সংগ্রহ করুন";
    }
  };
  window.v3ApproveJob = async function (id) {
    try {
      await v3Api("/api/admin/jobs/" + encodeURIComponent(id) + "/approve", {
        method: "POST",
        body: {
          title: v3El("v3j-title-" + id).value.trim(),
          organization: v3El("v3j-org-" + id).value.trim(),
          deadline: v3El("v3j-deadline-" + id).value || null,
          applyUrl: v3El("v3j-url-" + id).value.trim(),
          body: v3El("v3j-body-" + id).value.trim()
        }
      });
      v3Status("v3JobFetchStatus", "✅ চাকরির বিজ্ঞপ্তি প্রকাশ হয়েছে ও ছাত্রদের পুশ গেছে।");
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) { v3Status("v3j-status-" + id, "⚠️ " + err.message, true); }
  };
  window.v3RejectJob = async function (id) {
    if (!confirm("এই বিজ্ঞপ্তিটি বাদ দেবেন? ছাত্ররা এটি দেখতে পাবে না।")) return;
    try {
      await v3Api("/api/admin/jobs/" + encodeURIComponent(id) + "/reject", { method: "POST", body: {} });
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) { v3Status("v3j-status-" + id, "⚠️ " + err.message, true); }
  };
  window.v3UnpublishJob = async function (id) {
    if (!confirm("এই বিজ্ঞপ্তির প্রকাশ বন্ধ করবেন? খসড়ায় ফিরে যাবে।")) return;
    try {
      await v3Api("/api/admin/jobs/" + encodeURIComponent(id) + "/unpublish", { method: "POST", body: {} });
      v3Status("v3JobFetchStatus", "✅ প্রকাশ বন্ধ হয়েছে।");
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) { v3Status("v3JobFetchStatus", "⚠️ " + err.message, true); }
  };
  window.v3AddJob = async function () {
    var title = v3El("v3jTitle").value.trim();
    if (!title) { v3Status("v3JobStatus", "⚠️ পদের নাম / শিরোনাম লিখুন।", true); return; }
    if (!v3El("v3jUrl").value.trim()) {
      v3Status("v3JobStatus", "⚠️ অফিসিয়াল আবেদনের লিংক দিন (.gov.bd / Teletalk)।", true);
      return;
    }
    try {
      await v3Api("/api/admin/jobs", {
        method: "POST",
        body: {
          title: title, organization: v3El("v3jOrg").value.trim(),
          deadline: v3El("v3jDeadline").value || null,
          applyUrl: v3El("v3jUrl").value.trim(), body: v3El("v3jBody").value.trim()
        }
      });
      v3Status("v3JobStatus", "✅ খসড়া হিসেবে যোগ হয়েছে — উপরে অনুমোদন দিলে প্রকাশ হবে।");
      ["v3jTitle", "v3jOrg", "v3jDeadline", "v3jUrl", "v3jBody"].forEach(function (id) { v3El(id).value = ""; });
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) { v3Status("v3JobStatus", "⚠️ " + err.message, true); }
  };
  window.v3DeleteJob = async function (id) {
    if (!confirm("এই চাকরির বিজ্ঞপ্তিটি মুছে ফেলবেন?")) return;
    try {
      await v3Api("/api/admin/jobs/" + encodeURIComponent(id), { method: "DELETE" });
      await v3LoadJobs(); v3RefreshNoticeSections();
    } catch (err) { v3Status("v3JobStatus", "⚠️ " + err.message, true); }
  };

  // ---------- Events ----------
  window.v3LoadEvents = async function () {
    var list = v3El("v3EventList");
    list.innerHTML = v3Empty("লোড হচ্ছে…");
    try {
      await v3Taxonomy();
      v3FillTaxonomySelects();
      var data = await v3Api("/api/admin/events");
      v3EventsCache = data.events || [];
      list.innerHTML = data.events.length ? data.events.map(function (e) {
        var reminded = e.type === "form"
          ? '<div style="font-size:11.5px;color:var(--muted);">মনে করানো: ৭ দিন ' + (e.reminded7 ? "✅" : "⏳") +
            " · ৩ দিন " + (e.reminded3 ? "✅" : "⏳") + " · ১ দিন " + (e.reminded1 ? "✅" : "⏳") + "</div>"
          : "";
        return '<div style="border:1px solid var(--border);border-radius:14px;padding:11px 13px;display:grid;gap:4px;">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
            '<div style="font-size:14.5px;font-weight:800;line-height:1.45;">' +
              (e.type === "form" ? "📝 " : "✍️ ") + esc(e.title) + "</div>" +
            '<span style="display:flex;gap:6px;"><button class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="v3EditEvent(\\'' + esc(e.id) + '\\')">✏️ এডিট</button>' +
            '<button class="btn-danger" onclick="v3DeleteEvent(\\'' + esc(e.id) + '\\')">🗑️</button></span></div>' +
          '<div style="font-size:12.5px;color:var(--muted);">📅 ' + esc(e.eventDate) + " · " + esc(v3AudienceText(e)) + "</div>" +
          (e.body ? '<div style="font-size:13px;line-height:1.55;">' + esc(e.body) + "</div>" : "") +
          reminded +
        "</div>";
      }).join("") : v3Empty("এখনো কোনো তারিখ যোগ হয়নি।");
    } catch (err) { list.innerHTML = v3Empty("লোড করা যায়নি: " + err.message); }
  };
  var v3EventsCache = [];
  window.v3EditEvent = function (id) {
    var e = v3EventsCache.filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    v3El("v3eId").value = e.id;
    v3El("v3eType").value = e.type;
    v3El("v3eDate").value = String(e.eventDate || "").slice(0, 10);
    v3El("v3eTitle").value = e.title || "";
    v3El("v3eCourse").value = e.courseId || "";
    v3El("v3eDept").value = e.departmentId || "";
    v3El("v3eYear").value = e.yearNumber ? String(e.yearNumber) : "";
    v3El("v3eBody").value = e.body || "";
    v3El("v3EventSaveBtn").textContent = "তারিখ আপডেট করুন";
    v3Status("v3EventStatus", "তারিখ বদলালে ৭/৩/১ দিনের মনে করানো আবার চালু হবে।");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.v3AddEvent = async function () {
    var title = v3El("v3eTitle").value.trim();
    var date = v3El("v3eDate").value;
    if (!title || !date) { v3Status("v3EventStatus", "⚠️ শিরোনাম ও তারিখ দিন।", true); return; }
    try {
      await v3Api("/api/admin/events", {
        method: "POST",
        body: {
          id: v3El("v3eId").value || undefined,
          type: v3El("v3eType").value, title: title, eventDate: date,
          courseId: v3El("v3eCourse").value || null,
          departmentId: v3El("v3eDept").value || null,
          yearNumber: Number(v3El("v3eYear").value) || null,
          body: v3El("v3eBody").value.trim()
        }
      });
      v3Status("v3EventStatus", "✅ তারিখ সেভ হয়েছে। ফর্ম পূরণ হলে ৭/৩/১ দিন আগে ছাত্রদের মনে করিয়ে দেওয়া হবে।");
      v3El("v3eId").value = "";
      v3El("v3EventSaveBtn").textContent = "তারিখ যোগ করুন";
      v3El("v3eTitle").value = ""; v3El("v3eDate").value = ""; v3El("v3eBody").value = "";
      await v3LoadEvents();
    } catch (err) { v3Status("v3EventStatus", "⚠️ " + err.message, true); }
  };
  window.v3DeleteEvent = async function (id) {
    if (!confirm("এই তারিখটি মুছে ফেলবেন?")) return;
    try {
      await v3Api("/api/admin/events/" + encodeURIComponent(id), { method: "DELETE" });
      await v3LoadEvents();
    } catch (err) { v3Status("v3EventStatus", "⚠️ " + err.message, true); }
  };

  // ---------- Error reports ----------
  window.v3LoadErrors = async function () {
    var list = v3El("v3ErrorList");
    list.innerHTML = v3Empty("লোড হচ্ছে…");
    try {
      var data = await v3Api("/api/admin/error-reports");
      var open = data.reports.filter(function (r) { return r.status === "open"; });
      var done = data.reports.filter(function (r) { return r.status !== "open"; });
      v3El("v3ErrorCount").textContent = toBn(open.length);
      var render = function (r) {
        var isOpen = r.status === "open";
        return '<div style="border:1px solid ' + (isOpen ? "#f3c4c4" : "var(--border)") + ";background:" + (isOpen ? "#fff7f7" : "#fff") + ';border-radius:14px;padding:12px 13px;display:grid;gap:6px;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
            '<span class="badge-pill" style="' + (isOpen ? "background:#fde2e2;color:#b91c1c;" : "") + '">' + (isOpen ? "💬 নতুন মতামত" : "✅ দেখা হয়েছে") + "</span>" +
            (r.reason ? '<span class="badge-pill">' + esc(r.reason) + "</span>" : "") +
            '<span style="font-size:11.5px;color:var(--muted);">' + esc(String(r.createdAt || "").slice(0, 16)) + "</span>" +
          "</div>" +
          (r.question ? '<div style="font-size:14px;font-weight:700;line-height:1.55;">' + esc(r.question) + "</div>" : "") +
          (r.details ? '<div style="font-size:13px;line-height:1.55;">' + esc(r.details) + "</div>" : "") +
          '<div style="font-size:11.5px;color:var(--muted);word-break:break-all;">' +
            (r.materialId ? "Material: " + esc(r.materialId) + " " : "") +
            (r.chapterId ? "· Chapter: " + esc(r.chapterId) : "") +
            (r.userId ? " · লগইন করা ছাত্র" : " · গেস্ট") + "</div>" +
          (isOpen ? '<button class="btn-sage" onclick="v3ResolveError(\\'' + esc(r.id) + '\\')">✅ দেখা হয়েছে বলে চিহ্নিত করুন</button>' : "") +
        "</div>";
      };
      list.innerHTML = (open.length || done.length)
        ? open.map(render).join("") + done.map(render).join("")
        : v3Empty("কোনো মতামত নেই। 🎉");
    } catch (err) { list.innerHTML = v3Empty("লোড করা যায়নি: " + err.message); }
  };
  window.v3ResolveError = async function (id) {
    try {
      await v3Api("/api/admin/error-reports/" + encodeURIComponent(id) + "/resolve", { method: "POST", body: {} });
      await v3LoadErrors();
    } catch (err) { alert(err.message); }
  };

  // ---------- Pending-review popup (polls every 60s) ----------
  var v3PendingPopupShownFor = -1;
  window.v3DismissPendingPopup = function () {
    var el = v3El("v3PendingPopup");
    if (el) el.style.display = "none";
  };
  function v3ShowPendingPopup(nuDrafts, jobDrafts) {
    var total = Number(nuDrafts || 0) + Number(jobDrafts || 0);
    var el = v3El("v3PendingPopup");
    if (!total) {
      v3PendingPopupShownFor = -1;
      if (el) el.style.display = "none";
      return;
    }
    if (v3PendingPopupShownFor === total && el && el.style.display !== "none") return;
    if (v3PendingPopupShownFor === total) return; // dismissed for this count
    v3PendingPopupShownFor = total;
    if (!el) {
      el = document.createElement("div");
      el.id = "v3PendingPopup";
      el.setAttribute("role", "alertdialog");
      el.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:520px;margin:0 auto;background:#fffbf5;border:2px solid #f3cfa4;border-radius:18px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.22);display:grid;gap:10px;";
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<div style="font-weight:800;font-size:16px;color:#9a3412;">🛎️ অনুমোদনের অপেক্ষায় ' + toBn(total) + 'টি আছে</div>' +
      '<div style="font-size:13.5px;line-height:1.6;">NU নোটিশ: <b>' + toBn(nuDrafts) + 'টি</b> · সরকারি চাকরি: <b>' + toBn(jobDrafts) + 'টি</b><br />Review করে Approve অথবা Decline করুন। অনুমোদন না দিলে ছাত্ররা দেখতে পাবে না।</div>' +
      '<div style="display:flex;gap:8px;">' +
        '<button class="btn-coral" style="flex:1;" onclick="v3DismissPendingPopup();openTab(\\'v3notices\\')">এখনই দেখুন →</button>' +
        '<button class="btn-outline" onclick="v3DismissPendingPopup()">পরে</button>' +
      "</div>";
    el.style.display = "grid";
  }
  window.v3PollPending = async function () {
    try {
      var d = await v3Api("/api/admin/pending-counts");
      v3UpdateDraftBadges(d.nuDrafts);
      v3ShowPendingPopup(d.nuDrafts, d.jobDrafts);
    } catch (err) { /* not logged in yet / offline: stay quiet */ }
  };

  v3BuildSections();
  v3AddNav();
  v3RefreshDraftBadge();
  v3PollPending();
  setInterval(v3PollPending, 60000);
})();
`;
const ADMIN_IMPORT_HTML = "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<meta name=\"robots\" content=\"noindex, nofollow\" />\n<title>বই Bulk Import — NU Study Hub Admin</title>\n<style>\nbody{font-family:'Hind Siliguri',system-ui,sans-serif;background:#F5F2EA;color:#1E242C;margin:0;padding:24px 16px;line-height:1.7}\nmain{max-width:760px;margin:0 auto;background:#fff;border:1px solid #E6E0D3;border-radius:18px;padding:28px 24px}\nh1{font-size:24px;margin:0 0 6px;color:#1A3A31}\n.muted{color:#5A6470;font-size:14px;word-break:break-all}\nbutton{background:#1A3A31;color:#fff;border:0;border-radius:12px;padding:16px 22px;font-size:18px;font-weight:700;cursor:pointer;width:100%}\nbutton:disabled{opacity:.45;cursor:not-allowed}\ninput{width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccc;border-radius:10px;font-size:16px;margin:8px 0}\n#log{background:#111827;color:#E5E7EB;border-radius:12px;padding:14px;font-size:13.5px;white-space:pre-wrap;word-break:break-word;max-height:55vh;overflow:auto}\n.ok{color:#15803d;font-weight:700}.err{color:#b3261e;font-weight:700}\n</style>\n</head>\n<body>\n<main>\n<h1>📚 বই Bulk Import</h1>\n<p class=\"muted\">Admin login করা থাকলে এই পেজ নিজে থেকেই upload করবে। Secret key কোথাও দেখানো হয় না।</p>\n<p class=\"muted\" id=\"srcInfo\">JSON source যাচাই হচ্ছে…</p>\n<p class=\"muted\">অথবা JSON file select করুন (CORS ছাড়াই upload হবে):</p>\n<input id=\"fileInput\" type=\"file\" accept=\".json,application/json\" />\n<div id=\"keyBox\" style=\"display:none\">\n<p class=\"err\">এই browser session-এ admin login পাওয়া যায়নি। আগে <a href=\"/admin\">Admin panel</a>-এ login করে এই পেজে ফিরুন, অথবা নিচে secret key দিন:</p>\n<input id=\"keyInput\" type=\"password\" placeholder=\"Admin Secret Key\" autocomplete=\"current-password\" />\n<button id=\"keyBtn\" type=\"button\">Key যাচাই করুন</button>\n<p></p>\n</div>\n<button id=\"startBtn\" type=\"button\" disabled>Upload শুরু করুন</button>\n<p id=\"status\" class=\"muted\">প্রস্তুত হচ্ছে…</p>\n<div id=\"log\"></div>\n</main>\n<script>\n(function () {\n  var KEY_NAME = \"nu_admin_key\";\n  var params = new URLSearchParams(location.search);\n  var src = params.get(\"src\") || \"\";\n  var logEl = document.getElementById(\"log\");\n  var statusEl = document.getElementById(\"status\");\n  var startBtn = document.getElementById(\"startBtn\");\n  var keyBox = document.getElementById(\"keyBox\");\n  var fileBooks = null;\n  var fileName = \"\";\n  function log(msg) {\n    logEl.textContent += msg + \"\\n\";\n    logEl.scrollTop = logEl.scrollHeight;\n  }\n  function getKey() {\n    try {\n      return sessionStorage.getItem(KEY_NAME) || localStorage.getItem(KEY_NAME) || \"\";\n    } catch (e) { return \"\"; }\n  }\n  function setKey(k) {\n    try { sessionStorage.setItem(KEY_NAME, k); } catch (e) {}\n  }\n  document.getElementById(\"srcInfo\").textContent = src\n    ? \"JSON source: \" + src\n    : \"URL-এ ?src= নেই — নিচে JSON file select করলেই upload চলবে।\";\n  function refresh() {\n    var hasKey = !!getKey();\n    var hasSource = !!(src || fileBooks);\n    keyBox.style.display = hasKey ? \"none\" : \"block\";\n    startBtn.disabled = !(hasKey && hasSource);\n    statusEl.textContent = !hasSource\n      ? \"JSON file select করুন অথবা ?src= URL দিন।\"\n      : hasKey\n        ? \"✅ Admin login পাওয়া গেছে। Upload শুরু করতে button চাপুন।\"\n        : \"Admin login দরকার।\";\n    statusEl.className = hasKey && hasSource ? \"ok\" : \"err\";\n  }\n  document.getElementById(\"fileInput\").addEventListener(\"change\", function (ev) {\n    var f = ev.target.files && ev.target.files[0];\n    fileBooks = null; fileName = \"\";\n    if (!f) { refresh(); return; }\n    var reader = new FileReader();\n    reader.onload = function () {\n      try {\n        var parsed = JSON.parse(String(reader.result || \"\"));\n        var books = Array.isArray(parsed) ? parsed : parsed.books;\n        if (!Array.isArray(books) || !books.length) throw new Error(\"JSON-এ বইয়ের array পাওয়া যায়নি।\");\n        fileBooks = books; fileName = f.name;\n        log(\"📁 File পড়া হয়েছে: \" + f.name + \" — \" + books.length + \"টি বই, \" +\n          books.reduce(function (t, b) { return t + (b.total || 0); }, 0) + \" প্রশ্নোত্তর।\");\n      } catch (err) {\n        log(\"❌ File পড়া যায়নি: \" + err.message);\n      }\n      refresh();\n    };\n    reader.onerror = function () { log(\"❌ File পড়তে সমস্যা হয়েছে।\"); refresh(); };\n    reader.readAsText(f);\n  });\n  document.getElementById(\"keyBtn\").addEventListener(\"click\", async function () {\n    var k = document.getElementById(\"keyInput\").value.trim();\n    if (!k) return;\n    var res = await fetch(\"/api/admin/verify\", { headers: { \"X-Admin-Key\": k } });\n    if (!res.ok) { log(\"❌ ভুল secret key।\"); return; }\n    setKey(k);\n    document.getElementById(\"keyInput\").value = \"\";\n    log(\"✅ Key যাচাই হয়েছে।\");\n    refresh();\n  });\n  async function api(method, path, body) {\n    var res = await fetch(\"/api\" + path, {\n      method: method,\n      headers: { \"Content-Type\": \"application/json\", \"X-Admin-Key\": getKey() },\n      body: body ? JSON.stringify(body) : undefined\n    });\n    var data = await res.json().catch(function () { return {}; });\n    if (!res.ok || data.ok === false) {\n      throw new Error(method + \" \" + path + \" → \" + res.status + \" \" + (data.error || JSON.stringify(data).slice(0, 200)));\n    }\n    return data;\n  }\n  function counts(ov) {\n    return {\n      materials: (ov.materials || []).length,\n      subjects: (ov.subjects || []).length,\n      pushEvents: (ov.pushEvents || []).length\n    };\n  }\n  startBtn.addEventListener(\"click\", async function () {\n    startBtn.disabled = true;\n    logEl.textContent = \"\";\n    try {\n      var books;\n      if (fileBooks) {\n        books = fileBooks;\n        log(\"📁 File থেকে upload হচ্ছে: \" + fileName);\n      } else {\n        log(\"JSON download হচ্ছে…\");\n        var res = await fetch(src);\n        if (!res.ok) throw new Error(\"JSON fetch ব্যর্থ: \" + res.status);\n        var parsed = await res.json();\n        books = Array.isArray(parsed) ? parsed : parsed.books;\n      }\n      if (!Array.isArray(books) || !books.length) throw new Error(\"JSON-এ বইয়ের array পাওয়া যায়নি।\");\n      log(\"মোট \" + books.length + \"টি বই, \" +\n        books.reduce(function (s, b) { return s + (b.total || 0); }, 0) + \" প্রশ্নোত্তর।\");\n      var ov = await api(\"GET\", \"/admin/overview\");\n      var before = counts(ov);\n      log(\"আগে: materials=\" + before.materials + \", subjects=\" + before.subjects +\n        \", pushEvents=\" + before.pushEvents);\n      var subsByCode = {};\n      (ov.subjects || []).forEach(function (s) {\n        if (String(s.code || \"\").trim()) subsByCode[String(s.code)] = s;\n      });\n      var matsById = {};\n      (ov.materials || []).forEach(function (m) { matsById[m.id] = m; });\n      var subjectIds = {};\n      for (var i = 0; i < books.length; i++) {\n        var b = books[i];\n        var courseId = b.courseId || \"honours\";\n        var departmentId = b.departmentId || \"political_science\";\n        var yearNumber = b.yearNumber || 1;\n        try {\n          if (!subjectIds[b.code]) {\n            if (subsByCode[String(b.code)]) {\n              subjectIds[b.code] = subsByCode[String(b.code)].id;\n              log(\"বিষয় আছে: \" + b.code + \" \" + b.subject_title);\n            } else {\n              var sid = \"subj_hon_\" + b.code;\n              await api(\"POST\", \"/admin/subjects\", {\n                id: sid, code: b.code, titleBn: b.subject_title,\n                titleEn: b.subject_title, courseId: courseId,\n                departmentId: departmentId, yearNumber: yearNumber, credits: 4\n              });\n              subjectIds[b.code] = sid;\n              log(\"বিষয় তৈরি: \" + b.code + \" \" + b.subject_title);\n            }\n          }\n          var mid = \"mat_hon_book_\" + b.slug;\n          var title = b.book_title + \" (\" + b.code + \") — প্রশ্ন ও উত্তর\";\n          var ex = matsById[mid];\n          if (ex && ex.status === \"published\") {\n            log(\"⏭️ Skip (আগেই published): \" + title);\n            continue;\n          }\n          var dup = (ov.materials || []).some(function (m) {\n            return m.category === \"book\" && m.title_bn === title && m.id !== mid;\n          });\n          if (dup) { log(\"⏭️ Skip (duplicate title): \" + title); continue; }\n          var payload = {\n            id: mid, category: \"book\", subjectId: subjectIds[b.code],\n            courseId: courseId, departmentId: departmentId, yearNumber: yearNumber,\n            titleBn: title,\n            descriptionBn: b.descriptionBn ||\n              (b.book_title + \" (\" + b.code + \") — ক, খ ও গ বিভাগের মোট \" +\n                (b.total || 0) + \"টি প্রশ্ন ও উত্তর।\"),\n            bodyTextBn: \"\", pageCount: 1, status: \"draft\", skipPush: true\n          };\n          await api(\"POST\", \"/admin/materials\", payload);\n          log(\"Draft তৈরি: \" + title);\n          var parts = [\"partA\", \"partB\", \"partC\"];\n          for (var p = 0; p < parts.length; p++) {\n            var items = (b[parts[p]] || []).map(function (it) {\n              return { question: it.q, answer: it.a };\n            });\n            await api(\"POST\", \"/admin/chapters\", {\n              id: mid + \"_ch1\", materialId: mid, chapterNumber: 1,\n              titleBn: b.book_title + \" — প্রশ্ন ও উত্তর\", introBn: \"\",\n              sectionPart: parts[p], pageNumber: 1, qaItems: items, skipPush: true\n            });\n            log(\"  \" + parts[p] + \": \" + items.length + \" প্রশ্নোত্তর save হয়েছে।\");\n          }\n          payload.status = \"published\";\n          delete payload.skipPush;\n          await api(\"POST\", \"/admin/materials\", payload);\n          log(\"✅ Published: \" + title + \" (\" + (b.total || 0) + \")\");\n        } catch (err) {\n          log(\"❌ ব্যর্থ: \" + b.book_title + \" (\" + b.code + \") — \" + err.message);\n        }\n      }\n      var ov2 = await api(\"GET\", \"/admin/overview\");\n      var after = counts(ov2);\n      log(\"পরে: materials=\" + after.materials + \", subjects=\" + after.subjects +\n        \", pushEvents=\" + after.pushEvents);\n      log(\"🎉 Upload শেষ। materials \" + before.materials + \" → \" + after.materials +\n        \", pushEvents \" + before.pushEvents + \" → \" + after.pushEvents);\n      statusEl.textContent = \"✅ Upload শেষ। উপরের log দেখুন।\";\n      statusEl.className = \"ok\";\n    } catch (err) {\n      log(\"❌ সমস্যা: \" + err.message);\n      statusEl.textContent = \"❌ Upload থেমেছে: \" + err.message;\n      statusEl.className = \"err\";\n    } finally {\n      refresh();\n    }\n  });\n  refresh();\n})();\n</script>\n</body>\n</html>\n";
function renderAdminHtml() {
  return ADMIN_HTML
    .replace("<head>", '<head><meta name="robots" content="noindex, nofollow" />')
    .replace("</body>", "<script>" + ADMIN_V3_SCRIPT + "</scr" + "ipt></body>");
}

// Validate + save a student's own subject list (Degree subject selection).
// Subjects must exist, be active, and be offered to the student's course
// (or Degree family) in their year. Returns Bengali error or null.
async function saveUserSubjects(env, userId, subjectIds, courseId, yearNumber, validateOnly = false) {
  const ids = [...new Set((Array.isArray(subjectIds) ? subjectIds : [])
    .map((v) => String(v || "").trim()).filter(Boolean))].slice(0, 30);
  await ensureUserSubjectsTable(env.DB);
  await ensurePhase2Schema(env.DB);
  const family = DEGREE_FAMILY.includes(courseId) ? DEGREE_FAMILY : [courseId];
  for (const subjectId of ids) {
    const subject = await env.DB.prepare(
      "SELECT id, course_id, year_number, is_active FROM subjects WHERE id = ?"
    ).bind(subjectId).first().catch(() => null);
    if (!subject || !Number(subject.is_active)) {
      return "বেছে নেওয়া একটি বিষয় পাওয়া যায়নি, আবার বেছে নিন";
    }
    let offered = family.includes(String(subject.course_id)) &&
      Number(subject.year_number) === Number(yearNumber);
    if (!offered) {
      try {
        const row = await env.DB.prepare(
          `SELECT 1 AS ok FROM subject_offerings
           WHERE subject_id = ? AND year_number = ?
             AND course_id IN (${family.map(() => "?").join(",")}) LIMIT 1`
        ).bind(subjectId, Number(yearNumber), ...family).first();
        offered = !!row;
      } catch { offered = false; }
    }
    if (!offered) return "বেছে নেওয়া বিষয় আপনার কোর্স/বর্ষের নয়, আবার বেছে নিন";
  }
  if (validateOnly) return null;
  await env.DB.prepare("DELETE FROM user_subjects WHERE user_id = ?")
    .bind(String(userId)).run();
  for (const subjectId of ids) {
    await env.DB.prepare(
      "INSERT OR IGNORE INTO user_subjects (user_id, subject_id) VALUES (?, ?)"
    ).bind(String(userId), subjectId).run();
  }
  // Keep device tokens in sync so FCM subject filtering is immediate.
  try {
    await ensurePushTable(env.DB);
    await env.DB.prepare(
      "UPDATE device_tokens SET subject_ids_json = ? WHERE user_id = ?"
    ).bind(JSON.stringify(ids), String(userId)).run();
  } catch { /* tokens refresh on next registration */ }
  return null;
}

async function handleApi(request, env, ctx) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }

  try {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api\/?/, "");

    if (request.method === "GET" && path === "admin/verify") {
      if (!String(env.ADMIN_SECRET || "").trim()) {
        return json({ error: "সার্ভারে ADMIN_SECRET সেট করা নেই" }, 503);
      }
      const rlKey = "admin:" + clientIp(request);
      if (rateLimitExceeded(rlKey, 10, 10 * 60_000)) {
        return json({ error: "অনেকবার ভুল চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
      }
      if (!isAdminAuthorized(request, env)) {
        recordRateHit(rlKey, 10 * 60_000);
        return json({ error: "অ্যাডমিন সিক্রেট কী সঠিক নয়" }, 401);
      }
      return json({ ok: true, dbBound: !!env.DB });
    }

    if (!env.DB) {
      return json(
        {
          error:
            "Cloudflare Pages-এ D1 Database ('DB') এখনো Bind করা হয়নি। Settings -> Bindings-এ গিয়ে DB যুক্ত করে Retry deployment দিন।",
        },
        503
      );
    }

  await ensurePhase2Schema(env.DB);

  const v3PublicResponse = await handleV3PublicRoutes(request, env, path, url, ctx);
  if (v3PublicResponse) return v3PublicResponse;

  // ---------- PUBLIC BOOTSTRAP & CATALOG ----------
  if (request.method === "GET" && path === "bootstrap") {
    // Web/app use also keeps NU notice + gov-job collection regular.
    await maybeFetchNuNoticesOpportunistic(env, ctx).catch(() => {});
    await maybeFetchGovJobsOpportunistic(env, ctx).catch(() => {});
    await ensureNoticeAudienceColumns(env).catch(() => {});
    // Server cache: same version + same audience scope + <60s old = serve
    // the stored body without touching D1 catalog tables.
    const bootstrapVersion = await getBootstrapVersion(env);
    const bootstrapScope = [
      url.searchParams.get("guest") || "", url.searchParams.get("courseId") || "",
      url.searchParams.get("departmentId") || "", url.searchParams.get("yearNumber") || "",
    ].join("|");
    const cachedBootstrap = bootstrapCache.get(bootstrapScope);
    if (cachedBootstrap && cachedBootstrap.version === bootstrapVersion &&
        Date.now() - cachedBootstrap.at < BOOTSTRAP_CACHE_TTL_MS) {
      if (request.headers.get("If-None-Match") === cachedBootstrap.etag) {
        return new Response(null, {
          status: 304,
          headers: {
            ETag: cachedBootstrap.etag,
            "Cache-Control": "public, max-age=60, s-maxage=60",
            ...CORS,
          },
        });
      }
      return new Response(cachedBootstrap.body, {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          ETag: cachedBootstrap.etag,
          "Cache-Control": "public, max-age=60, s-maxage=60",
          ...CORS,
        },
      });
    }
    let adPre = null;
    try {
      adPre = (await env.DB.prepare("SELECT demo_cleared FROM ad_settings WHERE id = 1").first());
    } catch {
      try { await env.DB.prepare("ALTER TABLE ad_settings ADD COLUMN demo_cleared INTEGER NOT NULL DEFAULT 0").run(); } catch {}
    }
    if (!adPre || !Number(adPre.demo_cleared || 0)) {
      const demoCleanStmts = [
        "DELETE FROM materials WHERE id IN ('mat_pol_book','mat_pol_sug','mat_pol_pq','mat_pol_super','mat_pol_inc','mat_pol_mt','mat_acc_book','mat_deg_book')",
        "DELETE FROM subjects WHERE id IN ('sub_pol_1','sub_pol_3','sub_acc_1','sub_eng_1','sub_cse_4','sub_deg_ba_1','sub_deg_bss_1','sub_mas_acc_1')",
        "DELETE FROM notices WHERE id IN ('not_1','not_2')",
        "DELETE FROM quiz_questions WHERE id IN ('qz_pol_1','qz_pol_2')",
        "UPDATE ad_settings SET demo_cleared = 1 WHERE id = 1",
      ];
      try { await env.DB.batch(demoCleanStmts.map((s) => env.DB.prepare(s))); } catch {}
    }

    const [courses, departments, mappings, subjects, materials, notices, adSettings] =
      await Promise.all([
        env.DB.prepare("SELECT * FROM courses WHERE is_active = 1 ORDER BY sort_order").all(),
        env.DB.prepare("SELECT * FROM departments WHERE is_active = 1 ORDER BY name_bn").all(),
        env.DB.prepare("SELECT * FROM department_mappings").all(),
        env.DB.prepare("SELECT * FROM subjects WHERE is_active = 1 ORDER BY code").all(),
        env.DB.prepare(
          `SELECT m.id, m.subject_id, m.category, m.title_bn, m.description_bn, m.page_count,
                  m.download_count, m.created_at, m.status, m.access_type, m.cover_r2_key, m.cover_url,
                  (SELECT COUNT(*) FROM material_chapters mc WHERE mc.material_id = m.id) AS chapter_count
           FROM materials m
           WHERE m.is_published = 1 AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           ORDER BY m.created_at DESC`
        ).all(),
        (async () => {
          // Targeted legacy notices only for their audience. Guests pass
          // guest=1 (receive all); signed-in app passes its scope; a bare
          // request (web/API) gets only all-audience notices.
          const isGuestReq = url.searchParams.get("guest") === "1";
          const aud = audienceWhereClause(url);
          const scoped = aud.binds.length > 0;
          const where = isGuestReq ? "" : (scoped ? aud.where : " AND course_id IS NULL AND department_id IS NULL AND year_number IS NULL");
          const stmt = env.DB.prepare(
            `SELECT * FROM notices WHERE is_published = 1${where}
               AND (expires_at IS NULL OR date(expires_at) >= date('${"${bdTodayStr()}"}'))
             ORDER BY published_at DESC LIMIT 50`
          );
          return scoped && !isGuestReq ? stmt.bind(...aud.binds).all() : stmt.all();
        })().catch(() => ({ results: [] })),
        env.DB.prepare("SELECT * FROM ad_settings WHERE id = 1").first(),
      ]);

    const rawAd = adSettings;
    const googleWebClientId = env.GOOGLE_WEB_CLIENT_ID || String(rawAd?.google_web_client_id || "");
    // Never send raw ad HTML to clients (stored-XSS risk); smartlink must be https.
    const safeAdSettings = rawAd
      ? {
          ...rawAd,
          adsterra_banner_html: "",
          adsterra_smartlink: /^https:\/\//i.test(String(rawAd.adsterra_smartlink || ""))
            ? String(rawAd.adsterra_smartlink)
            : "",
        }
      : adSettings;

    await attachSubjectOfferings(env.DB, subjects.results);
    // Degree title format everywhere (bootstrap = app + web + V9).
    const subjectTitleById = new Map();
    for (const subj of subjects.results || []) {
      const original = subj.title_bn;
      subj.title_bn = formatDegreeSubjectTitle(subj.code, original);
      subjectTitleById.set(String(subj.id), [original, subj.title_bn]);
    }
    for (const m of materials.results || []) {
      const pair = subjectTitleById.get(String(m.subject_id));
      if (pair && pair[0] && pair[1] !== pair[0] &&
          String(m.title_bn || "").startsWith(pair[0])) {
        m.title_bn = pair[1] + String(m.title_bn).slice(pair[0].length);
      }
    }
    let appConfig = null;
    try { appConfig = await publicAppConfig(env); } catch { appConfig = null; }
    for (const m of materials.results || []) {
      m.status = materialStatusOf(m);
      // Md.'s rule: every content opens after an ad (notices/results are
      // not materials). Legacy free/premium is reported as ad_unlock.
      m.access_type = "ad_unlock";
      m.cover_url = coverUrlOf(m);
      delete m.cover_r2_key;
    }

    if (safeAdSettings) {
      safeAdSettings.rewardedAdCount = appConfig?.rewardedAdCount || 1;
      safeAdSettings.rewarded_ad_count = safeAdSettings.rewardedAdCount;
    }
    const bootstrapPayload = {
      courses: courses.results,
      departments: withoutGeneralDepartments(departments.results),
      departmentMappings: withoutGeneralDepartments(mappings.results),
      subjects: subjects.results,
      materials: materials.results,
      notices: notices.results,
      adSettings: safeAdSettings,
      googleWebClientId,
      config: appConfig,
      homeBanner: appConfig?.homeBanner ||
        { imageUrl: "", linkUrl: "", enabled: true },
      homeCardOrder: appConfig?.homeCardOrder || HOME_CARD_IDS,
      version: bootstrapVersion,
      generatedAt: new Date().toISOString(),
    };
    const bootstrapBody = JSON.stringify(bootstrapPayload);
    const bootstrapEtag = '"bs-' + bootstrapVersion + "-" +
      bootstrapScope.replace(/[^A-Za-z0-9_-]/g, "_") + "-" + Date.now() + '"';
    bootstrapCache.set(bootstrapScope, {
      version: bootstrapVersion, at: Date.now(),
      body: bootstrapBody, etag: bootstrapEtag,
    });
    while (bootstrapCache.size > 50) {
      bootstrapCache.delete(bootstrapCache.keys().next().value);
    }
    return new Response(bootstrapBody, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ETag: bootstrapEtag,
        "Cache-Control": "public, max-age=60, s-maxage=60",
        ...CORS,
      },
    });
  }

  // ---------- CLAIM AD-UNLOCK (rewarded ad completed in app) ----------
  const unlockMatch = path.match(/^materials\/([^/]+)\/unlock$/);
  if (request.method === "POST" && unlockMatch) {
    const limited = rateLimited(request, "unlock", 60, 60 * 60_000);
    if (limited) return limited;
    const tooLarge = bodyTooLarge(request, 4096);
    if (tooLarge) return tooLarge;
    const authUser = await requireUser(request, env).catch(() => null);
    const body = await readJson(request).catch(() => ({}));
    // Guest claim preparation: a stable per-install device id lets guest
    // unlocks be recorded too (enforcement itself stays OFF until Md.
    // decides; see ENFORCE_CONTENT_ACCESS).
    const deviceId = String(body.deviceId || request.headers.get("X-Device-Id") || "")
      .trim().slice(0, 128);
    const unlockOwner = authUser ? String(authUser.id)
      : (deviceId ? "device:" + deviceId : null);
    if (!unlockOwner) return json({ error: "আনলক করতে লগইন প্রয়োজন" }, 401);
    const materialId = decodeId(unlockMatch[1]);
    const material = await env.DB.prepare(
      `SELECT id, access_type FROM materials WHERE id = ? AND is_published = 1
         AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'`
    ).bind(materialId).first();
    if (!material) return json({ error: "Material not found" }, 404);
    let unlockMinutes = 240;
    try {
      const settings = await env.DB.prepare(
        "SELECT unlock_duration_minutes FROM ad_settings WHERE id = 1"
      ).first();
      if (settings && Number(settings.unlock_duration_minutes) > 0) {
        unlockMinutes = Number(settings.unlock_duration_minutes);
      }
    } catch { /* default */ }
    await ensureContentUnlocksTable(env.DB);
    await env.DB.prepare(
      `INSERT INTO content_unlocks (user_id, material_id, unlocked_at, expires_at)
       VALUES (?, ?, datetime('now'), datetime('now', '+' || ? || ' minutes'))
       ON CONFLICT(user_id, material_id) DO UPDATE SET
         unlocked_at = excluded.unlocked_at, expires_at = excluded.expires_at`
    ).bind(unlockOwner, materialId, unlockMinutes).run();
    return json({ ok: true, unlockMinutes });
  }

  // ---------- MATERIAL DETAIL (CHAPTERS + ক/খ/গ Q&A) ----------
  const matMatch = path.match(/^materials\/([^/]+)$/);
  if (request.method === "GET" && matMatch) {
    const materialId = decodeId(matMatch[1]);
    const material = await env.DB.prepare("SELECT id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, download_count, is_published, created_at, status, access_type, cover_r2_key, cover_url, updated_at FROM materials WHERE id = ?")
      .bind(materialId)
      .first();
    const adminPreview = isAdminAuthorized(request, env);
    if (!material || ((materialStatusOf(material) !== "published" || !Number(material.is_published)) && !adminPreview)) {
      return json({ error: "Material not found" }, 404);
    }

    // Server-side ad-unlock enforcement (opt-in via env flag, see helpers).
    const enforceAccess = String(env.ENFORCE_CONTENT_ACCESS || "") === "1";
    // All materials are ad-unlock content (notices/results excluded).
    const isPremium = true;
    if (enforceAccess && isPremium && !adminPreview) {
      const authUser = await requireUser(request, env).catch(() => null);
      const deviceId = String(request.headers.get("X-Device-Id") || "").trim().slice(0, 128);
      const unlocked = authUser
        ? await hasValidContentUnlock(env, authUser.id, materialId)
        : (deviceId
          ? await hasValidContentUnlock(env, "device:" + deviceId, materialId)
          : false);
      if (!unlocked) {
        const lockedMaterial = { ...material };
        delete lockedMaterial.cover_r2_key;
        delete lockedMaterial.body_text_bn;
        lockedMaterial.status = materialStatusOf(material);
        lockedMaterial.access_type = "ad_unlock";
        lockedMaterial.cover_url = coverUrlOf(material);
        return json(
          { material: lockedMaterial, chapters: [], qaPages: [], quizQuestions: [], locked: true },
          200,
          0
        );
      }
    }

    const chaptersRes = await env.DB.prepare(
      "SELECT * FROM material_chapters WHERE material_id = ? ORDER BY chapter_number"
    )
      .bind(materialId)
      .all();

    const chapterIds = chaptersRes.results.map((c) => c.id);
    let qaPages = [];
    if (chapterIds.length > 0) {
      const placeholders = chapterIds.map(() => "?").join(",");
      const qaRes = await env.DB.prepare(
        `SELECT * FROM material_qa_pages WHERE chapter_id IN (${placeholders}) ORDER BY section_part, page_number`
      )
        .bind(...chapterIds)
        .all();
      qaPages = qaRes.results;
    }

    await attachExamYears(env, material, qaPages);

    const quizRes = await env.DB.prepare(
      "SELECT id, subject_id, question_bn, options_json FROM quiz_questions WHERE subject_id = ?"
    )
      .bind(material.subject_id)
      .all();

    const safeMaterial = { ...material };
    safeMaterial.status = materialStatusOf(material);
    safeMaterial.access_type = "ad_unlock";
    safeMaterial.cover_url = coverUrlOf(material);
    if (!adminPreview) delete safeMaterial.cover_r2_key;
    try {
      const offRes = await env.DB.prepare(
        "SELECT course_id, department_id, year_number FROM subject_offerings WHERE subject_id = ?"
      ).bind(material.subject_id).all();
      safeMaterial.offerings = offRes.results || [];
    } catch { safeMaterial.offerings = []; }
    // Answers are in this response: never public-cache it.
    const cacheSeconds = 0;

    return json(
      {
        material: safeMaterial,
        chapters: chaptersRes.results,
        qaPages,
        quizQuestions: quizRes.results,
      },
      200,
      cacheSeconds
    );
  }

  const dlMatch = path.match(/^materials\/([^/]+)\/download$/);
  if (request.method === "POST" && dlMatch) {
    const limited = rateLimited(request, "download", 120, 60 * 60_000);
    if (limited) return limited;
    const materialId = decodeId(dlMatch[1]);
    const dlRes = await env.DB.prepare(
      "UPDATE materials SET download_count = download_count + 1 WHERE id = ? AND is_published = 1 AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'"
    )
      .bind(materialId)
      .run();
    if (!dlRes.meta?.changes) return json({ error: "Material not found" }, 404);
    return json({ ok: true });
  }

  // ---------- FINAL PREPARATORY EXAM QUESTIONS BY SUBJECT ----------
  const quizSubMatch = path.match(/^quiz\/([^/]+)$/);
  if (request.method === "GET" && quizSubMatch) {
    const subjectId = decodeId(quizSubMatch[1]);
    const res = await env.DB.prepare(
      "SELECT id, subject_id, question_bn, options_json FROM quiz_questions WHERE subject_id = ?"
    )
      .bind(subjectId)
      .all();
    return json({ quizQuestions: res.results }, 200, 120);
  }

  // ---------- DEVICE TOKEN REGISTRATION (FCM targeted push) ----------
  // App sends its FCM token + saved course/department/year (or guest flag).
  // A signed-in user's profile on the server wins over client-sent values.
  if (request.method === "POST" && path === "device-token") {
    const limited = rateLimited(request, "device-token", 30, 60 * 60_000);
    if (limited) return limited;
    const tooLarge = bodyTooLarge(request, 4096);
    if (tooLarge) return tooLarge;
    const body = await readJson(request).catch(() => ({}));
    const token = String(body.token || "").trim();
    if (!token || token.length > 512) return json({ error: "Invalid token" }, 400);
    await ensurePushTable(env.DB);
    const authUser = await requireUser(request, env).catch(() => null);
    // A guest request must not steal a token row owned by a signed-in user.
    if (!authUser) {
      const existing = await env.DB.prepare(
        "SELECT user_id FROM device_tokens WHERE token = ?"
      ).bind(token).first().catch(() => null);
      if (existing?.user_id) return json({ ok: true, isGuest: false });
    }
    const isGuest = authUser ? 0 : 1;
    const courseId = authUser ? authUser.course_id : (String(body.courseId || "").trim() || null);
    const departmentId = authUser ? authUser.department_id : (String(body.departmentId || "").trim() || null);
    const yearNumber = authUser
      ? Number(authUser.year_number || 0) || null
      : (Number(body.yearNumber) > 0 ? Number(body.yearNumber) : null);
    // Saved subject list (Degree) filters content push for this device.
    // Signed-in: server profile wins; guest tokens never subject-filter.
    let subjectIds = [];
    if (authUser) {
      subjectIds = await getUserSubjectIds(env.DB, authUser.id);
      if (!subjectIds.length && Array.isArray(body.subjectIds)) {
        subjectIds = body.subjectIds.map(String).slice(0, 30);
      }
    }
    await env.DB.prepare(
      `INSERT INTO device_tokens (token, user_id, course_id, department_id, year_number, is_guest, platform, subject_ids_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(token) DO UPDATE SET
         user_id = excluded.user_id,
         course_id = excluded.course_id,
         department_id = excluded.department_id,
         year_number = excluded.year_number,
         is_guest = excluded.is_guest,
         platform = excluded.platform,
         subject_ids_json = excluded.subject_ids_json,
         updated_at = datetime('now')`
    ).bind(
      token,
      authUser ? String(authUser.id) : null,
      courseId,
      departmentId,
      yearNumber,
      isGuest,
      String(body.platform || "android").slice(0, 32),
      JSON.stringify(subjectIds)
    ).run();
    return json({ ok: true, isGuest: isGuest === 1 });
  }

  // ---------- LIVE DEVICE PUSH FEED (polling fallback, audience-filtered) ----------
  if (request.method === "GET" && path === "push-feed") {
    await ensurePushTable(env.DB);
    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 15), 1), 30);
    const courseId = String(url.searchParams.get("courseId") || "").trim();
    const departmentId = String(url.searchParams.get("departmentId") || "").trim();
    const yearNumber = Number(url.searchParams.get("yearNumber") || 0);
    const subjectIds = audienceIdList(url.searchParams.get("subjectIds") || "");
    // Explicit isGuest wins; a bare scoped request (course given, flag
    // missing) is treated as signed-in so targeting cannot leak to all.
    const guestParam = url.searchParams.get("isGuest");
    const isGuest = guestParam === "1" ? true
      : guestParam === "0" ? false
      : !courseId && !departmentId;
    // Admin alerts only for the signed-in admin account (alert email).
    let includeAdmin = false;
    const authUser = await requireUser(request, env).catch(() => null);
    if (authUser?.email) {
      try {
        const settings = await getSettings(env);
        includeAdmin = String(authUser.email).toLowerCase() ===
          String(settings.admin_alert_email || "").trim().toLowerCase() &&
          !!String(settings.admin_alert_email || "").trim();
      } catch { includeAdmin = false; }
    }
    // Guests receive everything. Signed-in students only receive their
    // own course/department/year (common-subject lists included) plus
    // "all" announcements; saved subject list filters content pushes.
    const binds = [];
    let where;
    if (isGuest) {
      where = includeAdmin ? "1 = 1" : "COALESCE(audience_type, 'all') <> 'admin'";
    } else {
      const courseMatch = audienceCourseMatchSql("audience_course_id", courseId);
      const deptMatch = audienceDeptMatchSql("audience_department_id", departmentId);
      where = `(${includeAdmin ? "1 = 1" : "COALESCE(audience_type, 'all') <> 'admin'"} AND (
        COALESCE(audience_type, 'all') IN ('all', 'admin')
        OR (audience_type = 'course' AND ${courseMatch.sql}
            AND (audience_year_number IS NULL OR audience_year_number = ?))
        OR (audience_type = 'department' AND ${deptMatch.sql}
            AND (audience_year_number IS NULL OR audience_year_number = ?))
        OR (audience_type = 'course_department'
            AND ${courseMatch.sql}
            AND ${deptMatch.sql}
            AND (audience_year_number IS NULL OR audience_year_number = ?))
      ))`;
      binds.push(...courseMatch.binds, yearNumber,
        ...deptMatch.binds, yearNumber,
        ...courseMatch.binds, ...deptMatch.binds, yearNumber);
      if (subjectIds.length) {
        where += ` AND (audience_subject_id IS NULL OR audience_subject_id IN (${subjectIds.map(() => "?").join(",")}))`;
        binds.push(...subjectIds);
      }
    }
    const rows = await env.DB.prepare(
      `SELECT id, title_bn, body_bn, event_type, target_type, target_id,
              audience_type, audience_course_id, audience_department_id,
              audience_year_number, audience_subject_id, created_at
       FROM push_events WHERE ${where} ORDER BY rowid DESC LIMIT ?`
    )
      .bind(...binds, limit)
      .all();
    return json(
      {
        ok: true,
        serverTime: new Date().toISOString(),
        events: (rows.results || []).map((e) => ({
          ...e,
          audience_course_ids: audienceIdList(e.audience_course_id),
          audience_department_ids: audienceIdList(e.audience_department_id),
        })),
      },
      200,
      0
    );
  }

  // ---------- R2 FILE STREAMING ----------
  // Public: brand/ and notices/ assets (logo, notice images), plus keys that
  // are the configured logo or a published notice image (legacy keys).
  // Private: everything else (avatars) needs a signed URL, the owner's
  // session token, or the admin key. Content is text-only: no book
  // attachment files are served to students.
  if (request.method === "GET" && path.startsWith("files/")) {
    if (!env.STORAGE_BUCKET) return json({ error: "Storage not configured" }, 503);
    let key = "";
    try { key = decodeId(path.slice("files/".length)); } catch { key = ""; }
    if (!key || key.length > 512 || key.includes("..") || key.includes("\\") || key.startsWith("/")) {
      return json({ error: "Invalid file key" }, 400);
    }

    let allowed = isPublicFileKey(key) || isAdminAuthorized(request, env);
    if (!allowed) {
      const exp = Number(url.searchParams.get("exp") || 0);
      const sig = String(url.searchParams.get("sig") || "");
      if (exp > Math.floor(Date.now() / 1000) && sig && sessionSecret(env)) {
        const expected = await hmacSign(sessionSecret(env), "file:" + key + ":" + exp);
        allowed = timingSafeEqual(expected, sig);
      }
    }
    if (!allowed && env.DB) {
      try {
        const pub = await env.DB.prepare(
          `SELECT 1 AS ok FROM ad_settings WHERE id = 1 AND app_logo_r2_key = ?
           UNION ALL SELECT 1 AS ok FROM notices WHERE image_r2_key = ? AND is_published = 1
           LIMIT 1`
        ).bind(key, key).first();
        allowed = !!pub;
      } catch { /* older schema */ }
    }
    if (!allowed) {
      const user = await requireUser(request, env);
      if (user) {
        allowed = key.startsWith(`avatars/${String(user.id)}/`) ||
          key.startsWith(`avatars/${String(user.id)}_`);
      }
    }
    if (!allowed) return json({ error: "Unauthorized" }, 401);

    const obj = await env.STORAGE_BUCKET.get(key);
    if (!obj) return json({ error: "File not found in R2" }, 404);

    const headers = new Headers(CORS);
    obj.writeHttpMetadata(headers);
    headers.set("etag", obj.httpEtag);
    const lowerKey = key.toLowerCase();
    const inlineSafe = /\.(png|jpe?g|webp|gif)$/.test(lowerKey);
    if (!inlineSafe) {
      headers.set("Content-Type", "application/octet-stream");
      headers.set("Content-Disposition", "attachment");
    } else {
      headers.set("Content-Disposition", "inline");
    }
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Content-Security-Policy", "default-src 'none'; sandbox");
    headers.set(
      "Cache-Control",
      isPublicFileKey(key) ? "public, max-age=86400" : "private, no-store"
    );
    return new Response(obj.body, { headers });
  }

  // ---------- AUTH, PROFILE & EXAM SUBMISSION ----------
  if (request.method === "POST" && path === "auth/register") {
    if (!sessionSecret(env)) {
      return json({ error: "সার্ভারে SESSION_SECRET/ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const rlKey = "register:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 10, 10 * 60_000)) {
      return json({ error: "অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    recordRateHit(rlKey, 10 * 60_000);
    const body = await readJson(request);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const fullName = String(body.fullName || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return json({ error: "সঠিক ইমেইল ঠিকানা দিন" }, 400);
    }
    if (!fullName || fullName.length > 100) {
      return json({ error: "আপনার পুরো নাম লিখুন" }, 400);
    }
    if (password.length < 6 || password.length > 200) {
      return json({ error: "কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন" }, 400);
    }
    await ensureAuthColumns(env.DB);
    const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?")
      .bind(email)
      .first();
    if (existing) return json({ error: "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে" }, 409);

    const courseId = String(body.courseId || "").trim();
    const departmentId = String(body.departmentId || "").trim();
    const yearNumber = Number(body.yearNumber || 0);
    if (!courseId || !departmentId || !yearNumber) {
      return json({ error: "কোর্স, বর্ষ ও বিভাগ বেছে নিন" }, 400);
    }
    const regErr = await validateCourseDeptYear(env.DB, courseId, departmentId, yearNumber);
    if (regErr) return json({ error: regErr }, 400);
    const id = crypto.randomUUID();
    // Validate chosen subjects BEFORE creating the account, so a bad
    // selection never leaves a half-registered user behind.
    if (Array.isArray(body.subjectIds) && body.subjectIds.length) {
      const validErr = await saveUserSubjects(env, id, body.subjectIds, courseId, yearNumber, true);
      if (validErr) return json({ error: validErr }, 400);
    }
    const passwordHash = await hashPassword(password);
    await env.DB.prepare(
      "INSERT INTO users (id, full_name, email, password_hash, course_id, department_id, year_number) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(id, fullName, email, passwordHash, courseId, departmentId, yearNumber)
      .run();

    const userRow = {
      id, full_name: fullName, email, course_id: courseId,
      department_id: departmentId, year_number: yearNumber,
      avatar_r2_key: null, profile_completed: 1, token_version: 0,
    };
    if (Array.isArray(body.subjectIds) && body.subjectIds.length) {
      const saveErr = await saveUserSubjects(env, id, body.subjectIds, courseId, yearNumber);
      if (saveErr) return json({ error: saveErr }, 400);
    }
    const token = await issueSessionToken(env, userRow);
    const user = await publicUser(env, userRow);
    return json({
      user: {
        ...user,
        fullName, courseId, departmentId, yearNumber,
      },
      token,
    });
  }

  if (request.method === "POST" && path === "auth/login") {
    if (!sessionSecret(env)) {
      return json({ error: "সার্ভারে SESSION_SECRET/ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const body = await readJson(request);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const rlKey = "login:" + clientIp(request) + ":" + email;
    if (rateLimitExceeded(rlKey, 10, 10 * 60_000)) {
      return json({ error: "অনেকবার ভুল চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    await ensureAuthColumns(env.DB);
    const user = await env.DB.prepare(
      "SELECT id, full_name, email, password_hash, course_id, department_id, year_number, avatar_r2_key, profile_completed, role, token_version, rating_clicked_at FROM users WHERE email = ?"
    )
      .bind(email)
      .first();
    const check = user
      ? await verifyPassword(password, String(user.password_hash || ""))
      : { ok: false, needsUpgrade: false };
    if (!user || !check.ok) {
      recordRateHit(rlKey, 10 * 60_000);
      return json({ error: "ইমেইল বা পাসওয়ার্ড সঠিক নয়" }, 401);
    }
    if (check.needsUpgrade) {
      const upgraded = await hashPassword(password);
      await env.DB.prepare("UPDATE users SET password_hash = ? WHERE id = ?")
        .bind(upgraded, user.id)
        .run();
    }
    const token = await issueSessionToken(env, user);
    return json({ user: await publicUser(env, user), token });
  }

  // ---------- CONTINUE WITH GOOGLE ----------
  if (request.method === "POST" && path === "auth/google") {
    if (!sessionSecret(env)) {
      return json({ error: "সার্ভারে SESSION_SECRET/ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const rlKey = "google:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 20, 10 * 60_000)) {
      return json({ error: "অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    const body = await readJson(request);
    const idToken = String(body.idToken || "").trim();
    if (!idToken) return json({ error: "Google ID token required" }, 400);

    let expectedClientId = String(env.GOOGLE_WEB_CLIENT_ID || "").trim();
    if (!expectedClientId) {
      try {
        const cfg = await env.DB.prepare("SELECT google_web_client_id FROM ad_settings WHERE id = 1").first();
        expectedClientId = String(cfg?.google_web_client_id || "").trim();
      } catch { /* older table without column */ }
    }
    if (!expectedClientId) {
      return json({ error: "সার্ভারে Google Web Client ID সেট করা নেই" }, 503);
    }

    const verifyRes = await fetch(
      "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken)
    );
    if (!verifyRes.ok) {
      recordRateHit(rlKey, 10 * 60_000);
      return json({ error: "Google টোকেন যাচাই করা যায়নি" }, 401);
    }
    const tokenInfo = await verifyRes.json();
    const email = String(tokenInfo.email || "").trim().toLowerCase();
    const googleSub = String(tokenInfo.sub || "").trim();
    const emailVerified = tokenInfo.email_verified === true || tokenInfo.email_verified === "true";
    const issuerOk = tokenInfo.iss === "accounts.google.com" ||
      tokenInfo.iss === "https://accounts.google.com";
    const expOk = Number(tokenInfo.exp || 0) > Math.floor(Date.now() / 1000);
    if (
      tokenInfo.aud !== expectedClientId || !issuerOk || !emailVerified ||
      !expOk || !googleSub || !email
    ) {
      recordRateHit(rlKey, 10 * 60_000);
      return json({ error: "Google টোকেন গ্রহণযোগ্য নয়" }, 401);
    }
    const googleName = String(tokenInfo.name || email.split("@")[0]).slice(0, 100);

    await ensureAuthColumns(env.DB);
    let user = await env.DB.prepare(
      "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed, role, token_version, rating_clicked_at, google_sub FROM users WHERE google_sub = ?"
    )
      .bind(googleSub)
      .first();
    if (!user) {
      user = await env.DB.prepare(
        "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed, role, token_version, rating_clicked_at, google_sub FROM users WHERE email = ?"
      )
        .bind(email)
        .first();
      if (user && user.google_sub && String(user.google_sub) !== googleSub) {
        return json({ error: "এই ইমেইল অন্য Google অ্যাকাউন্টের সঙ্গে যুক্ত" }, 409);
      }
      if (user && !user.google_sub) {
        await env.DB.prepare("UPDATE users SET google_sub = ? WHERE id = ?")
          .bind(googleSub, user.id)
          .run();
        user.google_sub = googleSub;
      }
    }

    if (!user) {
      const id = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO users (id, full_name, email, password_hash, course_id, department_id, year_number, auth_provider, profile_completed, google_sub) VALUES (?, ?, ?, '', '', '', 1, 'google', 0, ?)"
      )
        .bind(id, googleName, email, googleSub)
        .run();
      user = {
        id,
        full_name: googleName,
        email,
        course_id: "",
        department_id: "",
        year_number: 1,
        avatar_r2_key: null,
        profile_completed: 0,
        token_version: 0,
        google_sub: googleSub,
      };
    }

    const token = await issueSessionToken(env, user);
    const pub = await publicUser(env, user);
    delete pub.google_sub;
    return json({ user: pub, token });
  }

  // ---------- COMPLETE / UPDATE ACADEMIC PROFILE ----------
  if (request.method === "GET" && path === "auth/profile") {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    return json({ user: await publicUser(env, authUser) });
  }

  if (request.method === "PUT" && path === "auth/profile/subjects") {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    if (!authUser.course_id || !authUser.department_id) {
      return json({ error: "আগে কোর্স, বর্ষ ও বিভাগ বেছে প্রোফাইল সম্পূর্ণ করুন" }, 400);
    }
    const body = await readJson(request);
    const saveErr = await saveUserSubjects(
      env, authUser.id, body.subjectIds || [],
      String(authUser.course_id), Number(authUser.year_number || 1));
    if (saveErr) return json({ error: saveErr }, 400);
    return json({ ok: true, subjectIds: await getUserSubjectIds(env.DB, authUser.id) });
  }

  if (request.method === "PUT" && path === "auth/profile") {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    const body = await readJson(request);
    const fullName = String(body.fullName || "").trim();
    const courseId = String(body.courseId || "").trim();
    const departmentId = String(body.departmentId || "").trim();
    const yearNumber = Number(body.yearNumber || 0);
    if (!fullName || fullName.length > 100 || !courseId || !departmentId || !yearNumber) {
      return json({ error: "নাম, কোর্স, বর্ষ ও বিভাগ সঠিকভাবে পূরণ করুন" }, 400);
    }
    const profErr = await validateCourseDeptYear(env.DB, courseId, departmentId, yearNumber);
    if (profErr) return json({ error: profErr }, 400);
    if (Array.isArray(body.subjectIds)) {
      const saveErr = await saveUserSubjects(env, authUser.id, body.subjectIds, courseId, yearNumber);
      if (saveErr) return json({ error: saveErr }, 400);
    }

    await env.DB.prepare(
      "UPDATE users SET full_name = ?, course_id = ?, department_id = ?, year_number = ?, profile_completed = 1 WHERE id = ?"
    )
      .bind(fullName, courseId, departmentId, yearNumber, authUser.id)
      .run();

    const updated = await env.DB.prepare(
      "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed, role, token_version, rating_clicked_at FROM users WHERE id = ?"
    )
      .bind(authUser.id)
      .first();
    return json({ user: await publicUser(env, updated) });
  }

  // ---------- ACCOUNT DELETION (Phase 3, Play Store requirement) ----------
  // Logged-in user deletes their own account and associated data.
  // Identity comes only from the session token; body must confirm.
  if ((request.method === "DELETE" && path === "auth/account") ||
      (request.method === "POST" && path === "auth/delete-account")) {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    let body = {};
    try { body = await readJson(request); } catch { body = {}; }
    if (String(body.confirm || "") !== "DELETE") {
      return json({ error: "নিশ্চিত করতে confirm: DELETE পাঠান" }, 400);
    }
    const avatarKey = String(authUser.avatar_r2_key || "");
    // Delete dependent rows first (works even if FK cascade is off in D1).
    try {
      await env.DB.prepare("DELETE FROM user_exam_results WHERE user_id = ?").bind(authUser.id).run();
    } catch { /* table may not exist on very old DBs */ }
    try {
      await env.DB.prepare("DELETE FROM content_unlocks WHERE user_id = ?").bind(authUser.id).run();
    } catch { /* table may not exist on very old DBs */ }
    try {
      await env.DB.prepare("DELETE FROM password_resets WHERE email = ?").bind(authUser.email).run();
    } catch { /* ignore */ }
    // Push tokens + error reports belong to the account too.
    for (const tbl of ["device_tokens", "error_reports", "user_subjects"]) {
      try {
        await env.DB.prepare(`DELETE FROM ${tbl} WHERE user_id = ?`).bind(authUser.id).run();
      } catch { /* table may not exist on very old DBs */ }
    }
    await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(authUser.id).run();
    if (avatarKey && !avatarKey.startsWith("data:") && env.STORAGE_BUCKET) {
      try { await env.STORAGE_BUCKET.delete(avatarKey); } catch { /* best effort */ }
    }
    return json({ ok: true, message: "অ্যাকাউন্ট ও সংশ্লিষ্ট তথ্য মুছে ফেলা হয়েছে" });
  }

  // ---------- UPLOAD / SAVE USER PROFILE AVATAR ----------
  if (request.method === "POST" && path === "auth/avatar") {
    const authUser = await requireUser(request, env);
    if (!authUser) return json({ error: "লগইন প্রয়োজন" }, 401);
    const body = await readJson(request);
    const dataUrl = String(body.avatarDataUrl || "").trim();
    const m = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!m || dataUrl.length > 700_000) {
      return json({ error: "শুধু PNG/JPEG/WebP ছবি (সর্বোচ্চ প্রায় ৫০০KB) দেওয়া যাবে" }, 400);
    }
    let bytes;
    try {
      bytes = b64Decode(m[2]);
    } catch {
      return json({ error: "ছবির ডেটা সঠিক নয়" }, 400);
    }
    const rule = IMAGE_TYPES[m[1]];
    if (!rule || bytes.length > 512 * 1024 || !rule.magic(bytes)) {
      return json({ error: "ছবির ধরন বা আকার গ্রহণযোগ্য নয়" }, 400);
    }

    let storedKey = dataUrl;
    if (env.STORAGE_BUCKET) {
      const key = `avatars/${String(authUser.id)}/${crypto.randomUUID()}.${rule.ext}`;
      await env.STORAGE_BUCKET.put(key, bytes, { httpMetadata: { contentType: m[1] } });
      storedKey = key;
    }

    const prevAvatarKey = String(authUser.avatar_r2_key || "");
    await env.DB.prepare("UPDATE users SET avatar_r2_key = ? WHERE id = ?")
      .bind(storedKey, authUser.id)
      .run();
    if (prevAvatarKey && prevAvatarKey !== storedKey && !prevAvatarKey.startsWith("data:") && env.STORAGE_BUCKET) {
      try { await env.STORAGE_BUCKET.delete(prevAvatarKey); } catch { /* best effort */ }
    }

    const avatarUrl = storedKey.startsWith("data:")
      ? storedKey
      : await signedFileUrl(env, storedKey, SESSION_TTL_SECONDS);
    return json({ ok: true, avatarUrl, avatarR2Key: storedKey });
  }

  // ---------- BREVO EMAIL OTP PASSWORD RESET ----------
  if (request.method === "POST" && path === "auth/forgot-password") {
    const generic = { ok: true, message: "অ্যাকাউন্ট থাকলে আপনার ইমেইলে ৬-ডিজিটের OTP কোড পাঠানো হয়েছে" };
    if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL) {
      return json({ error: "সার্ভারে Brevo API Key সেট করা নেই" }, 500);
    }
    if (!sessionSecret(env)) {
      return json({ error: "সার্ভারে SESSION_SECRET/ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const rlKey = "forgot:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 5, 15 * 60_000)) {
      return json({ error: "অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    recordRateHit(rlKey, 15 * 60_000);
    const body = await readJson(request);
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "আপনার নিবন্ধিত ইমেইল লিখুন" }, 400);
    }

    await ensureAuthColumns(env.DB);
    const user = await env.DB.prepare("SELECT id, full_name FROM users WHERE email = ?")
      .bind(email)
      .first();
    if (!user) return json(generic);

    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS total FROM password_resets WHERE email = ? AND datetime(created_at) >= datetime('now', '-15 minutes')"
    ).bind(email).first();
    if (Number(recent?.total || 0) >= 3) return json(generic);

    const rand = new Uint32Array(1);
    crypto.getRandomValues(rand);
    const otp = String(100000 + (rand[0] % 900000));
    const resetId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 10 * 60_000).toISOString();

    await env.DB.prepare("UPDATE password_resets SET used = 1 WHERE email = ? AND used = 0")
      .bind(email)
      .run();
    await env.DB.prepare(
      "INSERT INTO password_resets (id, email, otp_code, expires_at, used, attempts) VALUES (?, ?, ?, ?, 0, 0)"
    )
      .bind(resetId, email, await otpHash(env, email, otp), expiresAt)
      .run();

    const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: env.BREVO_SENDER_NAME || "NU Study Hub",
          email: env.BREVO_SENDER_EMAIL,
        },
        to: [{ email, name: String(user.full_name || email) }],
        subject: "NU Study Hub — পাসওয়ার্ড রিসেট OTP কোড",
        htmlContent: `<div style="font-family:sans-serif;padding:16px"><h2>NU Study Hub পাসওয়ার্ড রিসেট</h2><p>আপনার ৬-ডিজিটের OTP কোড:</p><h1 style="letter-spacing:4px;color:#2563EB">${otp}</h1><p>এই কোডটি আগামী ১০ মিনিট পর্যন্ত কার্যকর থাকবে।</p></div>`,
      }),
    });

    if (!brevoRes.ok) {
      await env.DB.prepare("DELETE FROM password_resets WHERE id = ?").bind(resetId).run();
      return json({ error: "Brevo দিয়ে OTP ইমেইল পাঠানো যায়নি" }, 502);
    }
    return json(generic);
  }

  if (request.method === "POST" && path === "auth/reset-password") {
    if (!sessionSecret(env)) {
      return json({ error: "সার্ভারে SESSION_SECRET/ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const body = await readJson(request);
    const email = String(body.email || "").trim().toLowerCase();
    const otp = String(body.otp || "").trim();
    const newPassword = String(body.newPassword || "");
    if (!email || !/^\d{6}$/.test(otp) || newPassword.length < 6 || newPassword.length > 200) {
      return json({ error: "সঠিক ইমেইল, ৬-ডিজিটের OTP ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন" }, 400);
    }

    await ensureAuthColumns(env.DB);
    const row = await env.DB.prepare(
      "SELECT id, otp_code, expires_at, attempts FROM password_resets WHERE email = ? AND used = 0 ORDER BY created_at DESC LIMIT 1"
    )
      .bind(email)
      .first();

    if (!row || new Date(String(row.expires_at)).getTime() < Date.now()) {
      return json({ error: "OTP কোডটি সঠিক নয় বা মেয়াদ শেষ হয়ে গেছে" }, 400);
    }
    if (Number(row.attempts || 0) >= 5) {
      await env.DB.prepare("UPDATE password_resets SET used = 1 WHERE id = ?").bind(row.id).run();
      return json({ error: "অনেকবার ভুল OTP দেওয়া হয়েছে, নতুন কোড নিন" }, 429);
    }
    const expectedHash = await otpHash(env, email, otp);
    if (!timingSafeEqual(expectedHash, String(row.otp_code || ""))) {
      await env.DB.prepare("UPDATE password_resets SET attempts = attempts + 1 WHERE id = ?")
        .bind(row.id)
        .run();
      return json({ error: "OTP কোডটি সঠিক নয় বা মেয়াদ শেষ হয়ে গেছে" }, 400);
    }

    const nextHash = await hashPassword(newPassword);
    await env.DB.batch([
      env.DB.prepare(
        "UPDATE users SET password_hash = ?, auth_provider = 'email', token_version = token_version + 1 WHERE email = ?"
      ).bind(nextHash, email),
      env.DB.prepare("UPDATE password_resets SET used = 1 WHERE email = ?").bind(email),
    ]);

    return json({ ok: true, message: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে" });
  }

  // Server-side quiz scoring: the client sends answers, never a score.
  if (request.method === "POST" && (path === "exams/submit" || path === "quiz/submit")) {
    const authUser = await requireUser(request, env);
    if (!authUser) {
      return json({ error: "পরীক্ষা জমা দিতে লগইন প্রয়োজন" }, 401);
    }
    const body = await readJson(request);
    const subjectId = String(body.subjectId || "").trim();
    if (!subjectId) return json({ error: "বিষয় নির্বাচন করুন" }, 400);

    const answerMap = new Map();
    if (Array.isArray(body.answers)) {
      for (const a of body.answers.slice(0, 200)) {
        if (a && a.questionId) answerMap.set(String(a.questionId), Number(a.selectedIndex));
      }
    } else if (body.answers && typeof body.answers === "object") {
      for (const [qid, idx] of Object.entries(body.answers).slice(0, 200)) {
        answerMap.set(String(qid), Number(idx));
      }
    }
    if (!answerMap.size) {
      return json({ error: "উত্তর পাঠানো হয়নি" }, 400);
    }

    const qRes = await env.DB.prepare(
      "SELECT id, correct_index, explanation_bn FROM quiz_questions WHERE subject_id = ?"
    ).bind(subjectId).all();
    const questions = qRes.results || [];
    if (!questions.length) return json({ error: "এই বিষয়ে প্রশ্ন নেই" }, 404);

    let score = 0;
    const results = questions.map((q) => {
      const selected = answerMap.has(String(q.id)) ? answerMap.get(String(q.id)) : -1;
      const correct = selected === Number(q.correct_index);
      if (correct) score++;
      return {
        questionId: q.id,
        selectedIndex: selected,
        correctIndex: Number(q.correct_index),
        correct,
        explanationBn: q.explanation_bn || "",
      };
    });

    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO user_exam_results (id, user_id, subject_id, score, total_questions) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(id, String(authUser.id), subjectId, score, questions.length)
      .run();
    return json({ ok: true, id, score, totalQuestions: questions.length, results });
  }

  // ---------- ADMIN PANEL ROUTES (PROTECTED BY X-Admin-Key header) ----------
  if (path.startsWith("admin/")) {
    // Wrapped so every successful admin mutation bumps the bootstrap
    // version exactly once, whatever route handled it (materials,
    // chapters, notices, jobs, settings, ad-settings, subjects,
    // courses, departments, push, ...). Next bootstrap is then fresh.
    const adminResponse = await (async () => {
    if (!String(env.ADMIN_SECRET || "").trim()) {
      return json({ error: "সার্ভারে ADMIN_SECRET সেট করা নেই" }, 503);
    }
    const rlKey = "admin:" + clientIp(request);
    if (rateLimitExceeded(rlKey, 10, 10 * 60_000)) {
      return json({ error: "অনেকবার ভুল চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 429);
    }
    if (!isAdminAuthorized(request, env)) {
      recordRateHit(rlKey, 10 * 60_000);
      return json({ error: "Unauthorized admin key" }, 401);
    }

    if ((request.method === "GET" || request.method === "POST") && path === "admin/init-db") {
      await initAndSeedDatabase(env.DB);
      const msg = "সব ডেটাবেস টেবিল ও প্রাথমিক ডেটা স্বয়ংক্রিয়ভাবে তৈরি ও আপডেট সম্পন্ন হয়েছে!";
      if (request.method === "GET" && (request.headers.get("Accept") || "").includes("text/html")) {
        return new Response(
          `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NU Study Hub — DB Setup Complete</title></head><body style="font-family:system-ui,sans-serif;background:#f2f6fc;display:grid;place-items:center;min-height:100vh;margin:0;padding:16px;"><div style="background:#fff;border:1px solid #d9e2f1;border-radius:20px;padding:28px;max-width:440px;text-align:center;box-shadow:0 10px 25px rgba(15,23,42,.08);"><div style="font-size:44px;margin-bottom:8px;">✅</div><h2 style="margin:0 0 8px;color:#065f46;">ডেটাবেস সেটআপ সম্পন্ন!</h2><p style="color:#475569;line-height:1.5;">${msg}</p><div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap;"><a href="/" style="background:#2563eb;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:700;">মূল ওয়েবসাইট খুলুন</a><a href="/admin/" style="background:#059669;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:700;">অ্যাডমিন প্যানেল খুলুন</a></div></div></body></html>`,
          { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", ...CORS } }
        );
      }
      return json({ ok: true, message: msg });
    }

    if (request.method === "GET" && path === "admin/overview") {
      await ensurePushTable(env.DB);
      const [catCounts, statusCounts, quizCount, chapterCount, userCount, courses, departments, mappings, subjects, materials, notices, users, adSettings, pushEvents] =
        await Promise.all([
          env.DB.prepare("SELECT category, COUNT(*) as total FROM materials WHERE is_published = 1 AND COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published' GROUP BY category").all(),
          env.DB.prepare("SELECT COALESCE(NULLIF(TRIM(status), ''), CASE WHEN is_published = 1 THEN 'published' ELSE 'draft' END) as st, COUNT(*) as total FROM materials GROUP BY st").all(),
          env.DB.prepare("SELECT COUNT(*) as total FROM quiz_questions").first(),
          env.DB.prepare("SELECT COUNT(*) as total FROM material_chapters mc JOIN materials m ON m.id = mc.material_id WHERE m.is_published = 1 AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'").first(),
          env.DB.prepare("SELECT COUNT(*) as total FROM users").first(),
          env.DB.prepare("SELECT * FROM courses ORDER BY sort_order").all(),
          env.DB.prepare("SELECT * FROM departments ORDER BY name_bn").all(),
          env.DB.prepare("SELECT * FROM department_mappings").all(),
          env.DB.prepare("SELECT * FROM subjects ORDER BY code").all(),
          env.DB.prepare("SELECT id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, download_count, is_published, created_at, status, access_type, cover_r2_key, cover_url, updated_at FROM materials ORDER BY created_at DESC").all(),
          env.DB.prepare("SELECT * FROM notices ORDER BY published_at DESC").all(),
          env.DB.prepare("SELECT id, full_name, email, course_id, department_id, year_number, auth_provider, created_at FROM users ORDER BY created_at DESC LIMIT 1000").all(),
          env.DB.prepare("SELECT * FROM ad_settings WHERE id = 1").first(),
          env.DB.prepare("SELECT id, title_bn, body_bn, event_type, target_type, target_id, audience_type, audience_course_id, audience_department_id, audience_year_number, audience_subject_id, created_at FROM push_events ORDER BY rowid DESC LIMIT 25").all(),
        ]);

      const byCat = {};
      for (const r of catCounts.results || []) byCat[String(r.category)] = Number(r.total || 0);
      const byStatus = {};
      for (const r of statusCounts.results || []) byStatus[String(r.st)] = Number(r.total || 0);
      await attachSubjectOfferings(env.DB, subjects.results);
      for (const m of materials.results || []) {
        m.status = materialStatusOf(m);
        m.access_type = "ad_unlock";
        m.cover_url = coverUrlOf(m);
      }
      // Dashboard subject count: only subjects students can actually see
      // (active + at least one published material).
      const publishedSubjectIds = new Set(
        (materials.results || [])
          .filter((m) => m.status === "published" && Number(m.is_published))
          .map((m) => String(m.subject_id))
      );
      const visibleSubjects = (subjects.results || []).filter(
        (s) => Number(s.is_active) && publishedSubjectIds.has(String(s.id))
      ).length;
      return json({
        stats: {
          books: byCat.book || 0,
          users: userCount?.total || 0,
          suggestions: (byCat.suggestion || 0) + (byCat.super_suggestion || 0),
          subjects: visibleSubjects,
          pastQuestions: byCat.past_question || 0,
          superSuggestions: byCat.super_suggestion || 0,
          suggestionOnly: byCat.suggestion || 0,
          incourse: byCat.incourse || 0,
          modelTests: byCat.model_test || 0,
          quizQuestions: quizCount?.total || 0,
          chapters: chapterCount?.total || 0,
          materialsTotal: materials.results.length,
          published: byStatus.published || 0,
          drafts: byStatus.draft || 0,
          archived: byStatus.archived || 0,
        },
        courses: courses.results,
        departments: withoutGeneralDepartments(departments.results),
        departmentMappings: withoutGeneralDepartments(mappings.results),
        subjects: subjects.results,
        materials: materials.results,
        notices: notices.results,
        users: users.results,
        adSettings,
        pushEvents: pushEvents.results,
      });
    }

    if (request.method === "POST" && path === "admin/upload-file") {
      if (!env.STORAGE_BUCKET) return json({ error: "Storage not configured" }, 503);
      const formData = await request.formData();
      const file = formData.get("file");
      const folder = String(formData.get("folder") || "").trim().toLowerCase();
      if (!(file instanceof File)) return json({ error: "File required" }, 400);
      const rule = UPLOAD_RULES[folder];
      if (!rule) return json({ error: "অনুমোদিত ফোল্ডার নয়" }, 400);
      if (file.size <= 0 || file.size > rule.maxBytes) {
        return json({ error: "ফাইলের আকার অনুমোদিত সীমার বাইরে" }, 400);
      }
      const typeRule = rule.types[String(file.type || "").toLowerCase()];
      if (!typeRule) {
        return json({ error: "এই ধরনের ফাইল আপলোড করা যাবে না" }, 400);
      }
      const buffer = await file.arrayBuffer();
      const head = new Uint8Array(buffer.slice(0, 16));
      if (!typeRule.magic(head)) {
        return json({ error: "ফাইলের ভেতরের ধরন মিলছে না" }, 400);
      }
      // Server-generated key only; the client filename/folder is never trusted.
      const key = `${folder}/${crypto.randomUUID()}.${typeRule.ext}`;
      await env.STORAGE_BUCKET.put(key, buffer, {
        httpMetadata: { contentType: String(file.type).toLowerCase() },
      });
      const url = isPublicFileKey(key)
        ? `/api/files/${key}`
        : await signedFileUrl(env, key, 3600);
      return json({ key, url });
    }

    if (request.method === "POST" && path === "admin/materials") {
      const body = (await readJson(request));
      const id = String(body.id || crypto.randomUUID());
      const category = String(body.category || "book").trim();
      if (!["book", "suggestion", "past_question", "super_suggestion", "incourse", "model_test"].includes(category)) {
        return json({ error: "সঠিক ক্যাটাগরি বেছে নিন" }, 400);
      }
      let subjectId = String(body.subjectId || "").trim();
      let subjectWarning = "";

      // Auto find-or-create subject inline when user types subjectTitleBn (or falls back to titleBn) inside the Upload form.
      // Duplicate guard: same code, or same normalized title in the same
      // course/department/year, reuses the existing subject instead of
      // creating a second copy.
      const inlineSubjectTitle = String(body.subjectTitleBn || body.titleBn || "").trim();
      const inlineSubjectCode = String(body.subjectCode || "").trim();
      if (!subjectId && inlineSubjectTitle) {
        const courseId = String(body.courseId || "").trim();
        const departmentId = String(body.departmentId || "").trim();
        const yearNumber = Number(body.yearNumber || 0);
        const inlineErr = await validateCourseDeptYear(
          env.DB, courseId, departmentId, yearNumber, { allowInactive: true });
        if (inlineErr) return json({ error: inlineErr }, 400);
        let existingSub = null;
        if (inlineSubjectCode) {
          existingSub = await env.DB.prepare(
            "SELECT id, title_bn FROM subjects WHERE TRIM(code) = ? LIMIT 1"
          ).bind(inlineSubjectCode).first();
          if (existingSub?.id && normalizeTitle(existingSub.title_bn) !== normalizeTitle(inlineSubjectTitle)) {
            return json({ error: `এই subject code (${inlineSubjectCode}) ইতিমধ্যে অন্য বিষয়ে ব্যবহৃত হয়েছে: ${existingSub.title_bn}` }, 409);
          }
        }
        if (!existingSub?.id) {
          const candidates = await env.DB.prepare(
            "SELECT id, title_bn FROM subjects WHERE course_id = ? AND department_id = ? AND year_number = ?"
          ).bind(courseId, departmentId, yearNumber).all();
          existingSub = (candidates.results || []).find(
            (s) => normalizeTitle(s.title_bn) === normalizeTitle(inlineSubjectTitle)
          ) || null;
        }
        if (existingSub?.id) {
          subjectId = String(existingSub.id);
          subjectWarning = "একই বিষয় আগেই ছিল, সেটাই ব্যবহার করা হয়েছে (duplicate তৈরি হয়নি)।";
        } else {
          subjectId = crypto.randomUUID();
          await env.DB.prepare(
            "INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active, normalized_title) VALUES (?, ?, ?, ?, ?, ?, ?, 4, 1, ?)"
          )
            .bind(subjectId, inlineSubjectCode, inlineSubjectTitle, inlineSubjectTitle, courseId, departmentId, yearNumber, normalizeTitle(inlineSubjectTitle))
            .run();
        }
      }

      if (!subjectId) {
        return json({ error: "বিষয় নির্বাচন বা টাইপ করুন" }, 400);
      }
      const subjectRow = await env.DB.prepare(
        "SELECT id, title_bn, course_id, department_id, year_number FROM subjects WHERE id = ? LIMIT 1"
      ).bind(subjectId).first();
      if (!subjectRow?.id) {
        return json({ error: "নির্বাচিত বিষয়টি পাওয়া যায়নি" }, 400);
      }

      // Common-subject offerings: primary (subject's own or form selection)
      // plus any extra courses/offerings the admin ticked (e.g. BA + BSS).
      const primaryOffering = {
        courseId: String(body.courseId || subjectRow.course_id || "").trim(),
        departmentId: String(body.departmentId || subjectRow.department_id || "").trim(),
        yearNumber: Number(body.yearNumber || subjectRow.year_number || 0),
      };
      const primaryErr = await validateCourseDeptYear(
        env.DB, primaryOffering.courseId, primaryOffering.departmentId,
        primaryOffering.yearNumber, { allowInactive: true });
      if (primaryErr) return json({ error: primaryErr }, 400);
      await upsertSubjectOfferings(env.DB, subjectId, parseOfferings(body, primaryOffering));
      await upsertSubjectOfferings(env.DB, subjectId, [{
        courseId: String(subjectRow.course_id),
        departmentId: String(subjectRow.department_id),
        yearNumber: Number(subjectRow.year_number || 1),
      }]);

      const existingMat = await env.DB.prepare("SELECT id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, download_count, is_published, created_at, status, access_type, cover_r2_key, cover_url, updated_at FROM materials WHERE id = ? LIMIT 1")
        .bind(id)
        .first();
      const subRow = subjectRow;

      // Status/access/cover with edit-safe merging: fields the client
      // did not send keep their stored values instead of being wiped.
      const has = (k) => Object.prototype.hasOwnProperty.call(body, k) && body[k] !== undefined;
      const statusRaw = has("status") ? String(body.status || "").trim().toLowerCase()
        : (has("isPublished") ? (body.isPublished ? "published" : "draft") : "");
      const status = ["draft", "published", "archived"].includes(statusRaw)
        ? statusRaw
        : (existingMat ? materialStatusOf(existingMat) : "published");
      // Md.'s rule: all content is ad-unlock; free/premium choices are
      // removed so nothing can accidentally become free.
      const accessType = "ad_unlock";
      const coverR2Key = has("coverR2Key")
        ? (String(body.coverR2Key || "").trim() || null)
        : (existingMat?.cover_r2_key || null);
      const coverUrl = has("coverUrl")
        ? String(body.coverUrl || "").trim()
        : String(existingMat?.cover_url || "");
      if (coverUrl && !/^https:\/\//i.test(coverUrl)) {
        return json({ error: "Cover URL অবশ্যই https:// দিয়ে শুরু হতে হবে" }, 400);
      }
      // Text-only content (v4 decision): material attachments are not
      // accepted from the client at all; any such field in the body is
      // ignored. The legacy DB column is left untouched on update so
      // existing live data is preserved (see migration 0005).
      const titleBn = has("titleBn") && String(body.titleBn || "").trim()
        ? String(body.titleBn).trim()
        : String(existingMat?.title_bn || "").trim();
      if (!titleBn) {
        return json({ error: "কন্টেন্টের শিরোনাম লিখুন (খালি শিরোনাম সেভ হবে না)" }, 400);
      }
      const descriptionBn = has("descriptionBn")
        ? String(body.descriptionBn || "")
        : String(existingMat?.description_bn || "");
      const bodyTextBn = has("bodyTextBn")
        ? String(body.bodyTextBn || "")
        : String(existingMat?.body_text_bn || "");
      const pageCount = has("pageCount")
        ? Number(body.pageCount)
        : Number(existingMat?.page_count || 10);
      if (!Number.isInteger(pageCount) || pageCount < 0 || pageCount > 10000) {
        return json({ error: "পৃষ্ঠা সংখ্যা সঠিকভাবে দিন (০–১০০০০)" }, 400);
      }

      await env.DB.prepare(
        `INSERT INTO materials (id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, is_published, status, access_type, cover_r2_key, cover_url, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(id) DO UPDATE SET
           subject_id=excluded.subject_id,
           category=excluded.category,
           title_bn=excluded.title_bn,
           description_bn=excluded.description_bn,
           body_text_bn=excluded.body_text_bn,
           page_count=excluded.page_count,
           is_published=excluded.is_published,
           status=excluded.status,
           access_type=excluded.access_type,
           cover_r2_key=excluded.cover_r2_key,
           cover_url=excluded.cover_url,
           updated_at=datetime('now')`
      )
        .bind(
          id,
          subjectId,
          category,
          titleBn,
          descriptionBn,
          bodyTextBn,
          pageCount,
          status === "published" ? 1 : 0,
          status,
          accessType,
          coverR2Key,
          coverUrl
        )
        .run();

      const wasPublished = existingMat ? materialStatusOf(existingMat) === "published" : false;
      if (body.skipPush !== true && status === "published") {
        const catLabel = CATEGORY_PUSH_LABELS[category] || "কন্টেন্ট";
        const matTitle = titleBn.trim();
        const subTitle = String(subRow?.title_bn || "").trim();
        // Common subject (e.g. BA+BSS): push reaches every offering group.
        await emitSubjectPush(env.DB, {
          titleBn: `${existingMat && wasPublished ? "আপডেট" : "নতুন"} ${catLabel}: ${matTitle}`,
          bodyBn: `${subTitle ? subTitle + " — " : ""}${matTitle} এখন অ্যাপে যুক্ত হয়েছে।`,
          eventType: category,
          targetType: "material",
          targetId: id,
          env,
          // Edit of an already-published material: at most one push/hour.
          throttleSeconds: existingMat && wasPublished ? 3600 : 0,
        }, subjectRow);
      }
      if (!existingMat && status === "published") {
        const topicByCategory = {
          book: "book", suggestion: "suggestion",
          super_suggestion: "suggestion", past_question: "question",
        };
        await notifySupportWaitlist(
          env, [topicByCategory[category] || "content"],
          titleBn.trim(),
        );
      }
      return json({ ok: true, id, subjectId, status, accessType, warning: subjectWarning || undefined });
    }

    // Bulk update of EXISTING ক (partA) QA pages only, by exact page id
    // (…_partA). Update-only: never inserts, so no duplicate page can be
    // created; unknown ids are reported back in `missing`. খ/গ pages are
    // untouched (section_part guard). Idempotent: re-sending the same
    // payload writes the same qa_json again. Auth: X-Admin-Key (above).
    if (request.method === "POST" && path === "admin/qa-pages/bulk") {
      const body = await readJson(request);
      const pages = Array.isArray(body) ? body : body.pages;
      if (!Array.isArray(pages) || !pages.length || pages.length > 200) {
        return json({ error: "pages তালিকা দিন (একবারে সর্বোচ্চ ২০০টি page)" }, 400);
      }
      const stmts = [];
      const ids = [];
      let answerCount = 0;
      for (const page of pages) {
        const pageId = String(page?.page_id || page?.pageId || page?.id || "").trim();
        const qa = page?.qa || page?.qaItems;
        if (!pageId.endsWith("_partA") || !Array.isArray(qa) || !qa.length || qa.length > 500) {
          return json({ error: "প্রতিটি page-এ _partA page_id ও qa তালিকা লাগবে: " + pageId }, 400);
        }
        for (const item of qa) {
          if (!item || typeof item !== "object" || !String(item.question || "").trim()) {
            return json({ error: "প্রতিটি প্রশ্নোত্তরে প্রশ্ন লিখতে হবে: " + pageId }, 400);
          }
          if (String(item.question).length > 4000 || String(item.answer || "").length > 40000) {
            return json({ error: "প্রশ্ন/উত্তর অনেক বড় হয়ে গেছে: " + pageId }, 400);
          }
          if (String(item.answer || "").trim()) answerCount++;
        }
        ids.push(pageId);
        stmts.push(
          env.DB.prepare(
            "UPDATE material_qa_pages SET qa_json = ? WHERE id = ? AND section_part = 'partA'"
          ).bind(JSON.stringify(qa), pageId)
        );
      }
      const results = await env.DB.batch(stmts);
      const missing = [];
      let updated = 0;
      results.forEach((r, i) => {
        if (Number(r?.meta?.changes || 0) > 0) updated++;
        else missing.push(ids[i]);
      });
      return json({ ok: true, received: pages.length, updated, missing, answers: answerCount });
    }

    if (request.method === "POST" && path === "admin/chapters") {
      const body = (await readJson(request));
      const materialId = String(body.materialId || "").trim();
      const chapterNumber = Number(body.chapterNumber);
      const chapterTitle = String(body.titleBn || "").trim();
      if (!materialId) return json({ error: "আগে বই/কন্টেন্ট বেছে নিন" }, 400);
      if (!chapterTitle) return json({ error: "অধ্যায়ের শিরোনাম লিখুন (খালি শিরোনাম সেভ হবে না)" }, 400);
      if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 2100) {
        return json({ error: "অধ্যায় নম্বর সঠিকভাবে দিন" }, 400);
      }
      const matRow = await env.DB.prepare(
        "SELECT id, subject_id, category FROM materials WHERE id = ? LIMIT 1"
      ).bind(materialId).first();
      if (!matRow) return json({ error: "নির্বাচিত কন্টেন্টটি পাওয়া যায়নি" }, 400);
      if (matRow.category === "past_question" &&
          !(chapterNumber >= 2010 && chapterNumber <= 2035)) {
        return json({ error: "প্রশ্নব্যাংকে অধ্যায় নম্বর হবে পরীক্ষার সাল (যেমন: ২০২৩)" }, 400);
      }
      let qaItems = null;
      if (body.sectionPart !== undefined && body.sectionPart !== null && body.sectionPart !== "") {
        if (!["partA", "partB", "partC"].includes(String(body.sectionPart))) {
          return json({ error: "সঠিক বিভাগ বেছে নিন (ক/খ/গ)" }, 400);
        }
        const pageNumber = Number(body.pageNumber || 1);
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 100) {
          return json({ error: "পৃষ্ঠা নম্বর সঠিকভাবে দিন" }, 400);
        }
        if (!Array.isArray(body.qaItems)) {
          return json({ error: "প্রশ্নোত্তরের তালিকা সঠিকভাবে পাঠান" }, 400);
        }
        if (body.qaItems.length > 500) {
          return json({ error: "একবারে সর্বোচ্চ ৫০০টি প্রশ্নোত্তর দেওয়া যাবে" }, 400);
        }
        for (const item of body.qaItems) {
          if (!item || typeof item !== "object" ||
              !String(item.question || "").trim()) {
            return json({ error: "প্রতিটি প্রশ্নোত্তরে প্রশ্ন লিখতে হবে (খালি প্রশ্ন সেভ হবে না)" }, 400);
          }
          if (String(item.question).length > 4000 ||
              String(item.answer || "").length > 40000) {
            return json({ error: "প্রশ্ন/উত্তর অনেক বড় হয়ে গেছে, ছোট করে লিখুন" }, 400);
          }
        }
        qaItems = body.qaItems;
      }
      // Reuse existing chapter row for same (materialId, chapterNumber) so ক/খ/গ sections stay inside ONE chapter
      const existingCh = await env.DB.prepare(
        "SELECT id FROM material_chapters WHERE material_id = ? AND chapter_number = ? LIMIT 1"
      )
        .bind(materialId, chapterNumber)
        .first();
      const chapterId = String(body.id || existingCh?.id || crypto.randomUUID());
      const isNewChapter = !existingCh && !body.id;
      await env.DB.prepare(
        `INSERT INTO material_chapters (id, material_id, chapter_number, title_bn, intro_bn)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET chapter_number=excluded.chapter_number, title_bn=excluded.title_bn, intro_bn=excluded.intro_bn`
      )
        .bind(
          chapterId,
          materialId,
          chapterNumber,
          chapterTitle,
          String(body.introBn || "")
        )
        .run();

      if (qaItems) {
        const qaId = `${chapterId}_${body.sectionPart}_p${body.pageNumber || 1}`;
        await env.DB.prepare(
          `INSERT INTO material_qa_pages (id, chapter_id, section_part, page_number, qa_json)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET qa_json=excluded.qa_json`
        )
          .bind(
            qaId,
            chapterId,
            String(body.sectionPart),
            Number(body.pageNumber || 1),
            JSON.stringify(qaItems)
          )
          .run();
      }

      if (body.skipPush !== true) {
        const matInfo = await env.DB.prepare(
          `SELECT m.title_bn as mat_title, m.category, m.status as mat_status,
                  m.is_published as mat_published, s.id as sub_id,
                  s.title_bn as sub_title,
                  s.course_id as sub_course_id, s.department_id as sub_department_id,
                  s.year_number as sub_year_number
           FROM materials m LEFT JOIN subjects s ON s.id = m.subject_id
           WHERE m.id = ? LIMIT 1`
        )
          .bind(materialId)
          .first();
        const chTitle = chapterTitle;
        // Draft/archived material chapter saves never push.
        const matPublished = matInfo &&
          materialStatusOf({ status: matInfo.mat_status, is_published: matInfo.mat_published }) === "published";
        const isPastQ = String(matInfo?.category || "") === "past_question";
        const secLabel = body.sectionPart ? SECTION_PUSH_LABELS[String(body.sectionPart)] || "" : "";
        const titleBn = isPastQ
          ? `${isNewChapter ? "নতুন প্রশ্নপত্র যুক্ত হয়েছে" : "প্রশ্নপত্র আপডেট হয়েছে"}: ${chTitle}`
          : `${isNewChapter ? "নতুন অধ্যায় যুক্ত হয়েছে" : "নতুন প্রশ্নোত্তর আপডেট"}: ${chTitle}`;
        const bodyParts = [matInfo?.sub_title, matInfo?.mat_title, secLabel]
          .map((v) => String(v || "").trim())
          .filter(Boolean);
        if (matPublished && matInfo?.sub_id) await emitSubjectPush(env.DB, {
          titleBn,
          bodyBn: bodyParts.length ? bodyParts.join(" • ") : `${chTitle} এখন অ্যাপে যুক্ত হয়েছে।`,
          eventType: isPastQ ? "past_question" : "qa_update",
          targetType: "chapter",
          targetId: chapterId,
          env,
          throttleSeconds: isNewChapter ? 0 : 3600,
        }, {
          id: matInfo.sub_id,
          course_id: matInfo.sub_course_id,
          department_id: matInfo.sub_department_id,
          year_number: matInfo.sub_year_number,
        });
      }
      return json({ ok: true, chapterId });
    }

    const delChapterMatch = path.match(/^admin\/chapters\/([^/]+)$/);
    if (request.method === "DELETE" && delChapterMatch) {
      const chId = decodeId(delChapterMatch[1]);
      await env.DB.prepare("DELETE FROM material_qa_pages WHERE chapter_id = ?").bind(chId).run();
      const res = await env.DB.prepare("DELETE FROM material_chapters WHERE id = ?").bind(chId).run();
      if (!res.meta?.changes) return json({ error: "অধ্যায় পাওয়া যায়নি" }, 404);
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/chapters/reorder") {
      const body = (await readJson(request));
      const materialId = String(body.materialId || "");
      const orderedIds = Array.isArray(body.orderedIds) ? body.orderedIds.map(String).slice(0, 500) : [];
      if (!materialId || !orderedIds.length) {
        return json({ error: "materialId ও orderedIds দিন" }, 400);
      }
      const matRow = await env.DB.prepare(
        "SELECT id, category FROM materials WHERE id = ? LIMIT 1"
      ).bind(materialId).first();
      if (!matRow) return json({ error: "কন্টেন্টটি পাওয়া যায়নি" }, 404);
      // Past-question chapter numbers ARE exam years (সাল): renumbering
      // 1..n would destroy them, so reorder is refused for question banks.
      if (matRow.category === "past_question") {
        return json({
          error: "প্রশ্নব্যাংকে অধ্যায় নম্বরই পরীক্ষার সাল — ক্রম বদলালে সাল নষ্ট হয়ে যাবে, তাই এখানে reorder করা যাবে না। সাল বদলাতে অধ্যায় সম্পাদনা করুন।",
        }, 400);
      }
      const chapters = await env.DB.prepare(
        "SELECT id FROM material_chapters WHERE material_id = ?"
      ).bind(materialId).all();
      const allIds = new Set((chapters.results || []).map((c) => String(c.id)));
      if (orderedIds.length !== allIds.size ||
          orderedIds.some((id) => !allIds.has(id)) ||
          new Set(orderedIds).size !== orderedIds.length) {
        return json({ error: "সব অধ্যায়ের সঠিক ক্রম পাঠান (কোনো অধ্যায় বাদ/দুইবার নয়)" }, 400);
      }
      for (let i = 0; i < orderedIds.length; i++) {
        await env.DB.prepare(
          "UPDATE material_chapters SET chapter_number = ? WHERE id = ? AND material_id = ?"
        ).bind(10000 + i + 1, orderedIds[i], materialId).run();
      }
      for (let i = 0; i < orderedIds.length; i++) {
        await env.DB.prepare(
          "UPDATE material_chapters SET chapter_number = ? WHERE id = ? AND material_id = ?"
        ).bind(i + 1, orderedIds[i], materialId).run();
      }
      return json({ ok: true, count: orderedIds.length });
    }

    if (request.method === "POST" && path === "admin/notices") {
      const body = (await readJson(request));
      const id = crypto.randomUUID();
      const titleBn = String(body.titleBn || "").trim();
      const bodyBn = String(body.bodyBn || "").trim();
      if (!titleBn) return json({ error: "নোটিশের শিরোনাম লিখুন" }, 400);
      await env.DB.prepare(
        "INSERT INTO notices (id, title_bn, body_bn, image_r2_key, is_published) VALUES (?, ?, ?, ?, 1)"
      )
        .bind(
          id,
          titleBn,
          bodyBn,
          body.imageR2Key ? String(body.imageR2Key) : null
        )
        .run();
      await emitPushNotification(env.DB, {
        titleBn: `🔔 ${titleBn}`,
        bodyBn: bodyBn || "নতুন নোটিশ প্রকাশিত হয়েছে।",
        eventType: "notice",
        targetType: "notice",
        targetId: id,
        audienceType: "all",
        env,
        throttleSeconds: 0,
      });
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/push-notifications") {
      const body = (await readJson(request));
      const titleBn = String(body.titleBn || "").trim();
      const bodyBn = String(body.bodyBn || "").trim();
      if (!titleBn && !bodyBn) {
        return json({ error: "পুশ নোটিফিকেশনের শিরোনাম বা বার্তা লিখুন" }, 400);
      }
      const finalTitle = titleBn || "📢 NU Study Hub ঘোষণা";
      const finalBody = bodyBn || finalTitle;
      const alsoNotice = body.alsoSaveNotice !== false;
      const audienceType = ["all", "course", "department", "course_department"].includes(body.audienceType)
        ? body.audienceType : "all";
      if ((audienceType === "course" || audienceType === "course_department") && !String(body.audienceCourseId || "").trim()) {
        return json({ error: "কোর্স বেছে নিন" }, 400);
      }
      if ((audienceType === "department" || audienceType === "course_department") && !String(body.audienceDepartmentId || "").trim()) {
        return json({ error: "বিভাগ বেছে নিন" }, 400);
      }
      if (String(body.audienceCourseId || "").trim()) {
        const course = await env.DB.prepare("SELECT id FROM courses WHERE id = ?")
          .bind(String(body.audienceCourseId).trim()).first().catch(() => null);
        if (!course) return json({ error: "সঠিক কোর্স বেছে নিন" }, 400);
      }
      if (String(body.audienceDepartmentId || "").trim()) {
        const dept = await env.DB.prepare("SELECT id FROM departments WHERE id = ?")
          .bind(String(body.audienceDepartmentId).trim()).first().catch(() => null);
        if (!dept) return json({ error: "সঠিক বিভাগ বেছে নিন" }, 400);
      }
      const pushResult = {};
      const pushId = await emitPushNotification(env.DB, {
        titleBn: finalTitle,
        bodyBn: finalBody,
        eventType: "custom",
        targetType: "custom",
        targetId: null,
        audienceType,
        audienceCourseId: body.audienceCourseId || null,
        audienceDepartmentId: body.audienceDepartmentId || null,
        audienceYearNumber: body.audienceYearNumber || null,
        env,
        result: pushResult,
        throttleSeconds: 0,
      });
      if (alsoNotice && pushId) {
        // Targeted push saved as a notice stays visible ONLY to its
        // audience (course/department/year columns); "all" stays public.
        await ensureNoticeAudienceColumns(env);
        const aud = normalizeAudience({
          audienceType,
          audienceCourseId: body.audienceCourseId || null,
          audienceDepartmentId: body.audienceDepartmentId || null,
          audienceYearNumber: body.audienceYearNumber || null,
        });
        await env.DB.prepare(
          `INSERT INTO notices
             (id, title_bn, body_bn, image_r2_key, is_published,
              course_id, department_id, year_number)
           VALUES (?, ?, ?, NULL, 1, ?, ?, ?)`
        )
          .bind(
            pushId, finalTitle, finalBody,
            aud.audienceCourseId, aud.audienceDepartmentId, aud.audienceYearNumber
          )
          .run();
      }
      return json({ ok: true, id: pushId, alsoSavedNotice: alsoNotice, audienceType, fcm: pushResult.fcm || null });
    }

    const delPushMatch = path.match(/^admin\/push-notifications\/([^/]+)$/);
    if (request.method === "DELETE" && delPushMatch) {
      await ensurePushTable(env.DB);
      const pid = decodeId(delPushMatch[1]);
      await env.DB.prepare("DELETE FROM push_events WHERE id = ?").bind(pid).run();
      return json({ ok: true });
    }

    const delNoticeMatch = path.match(/^admin\/notices\/([^/]+)$/);
    if (request.method === "DELETE" && delNoticeMatch) {
      const nid = decodeId(delNoticeMatch[1]);
      await env.DB.prepare("DELETE FROM notices WHERE id = ?").bind(nid).run();
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/courses") {
      const body = (await readJson(request));
      const rawName = String(body.name || "").trim();
      if (!rawName) return json({ error: "কোর্সের নাম লিখুন" }, 400);
      const durationYears = Number(body.durationYears || 3);
      if (!Number.isInteger(durationYears) || durationYears < 1 || durationYears > 6) {
        return json({ error: "কোর্সের মেয়াদ ১–৬ বছরের মধ্যে দিন" }, 400);
      }
      const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      const id = String(body.id || slug || ("crs_" + crypto.randomUUID().slice(0, 8)));
      await env.DB.prepare(
        `INSERT INTO courses (id, name, duration_years, is_active, sort_order)
         VALUES (?, ?, ?, 1, 99)
         ON CONFLICT(id) DO UPDATE SET name=excluded.name, duration_years=excluded.duration_years`
      )
        .bind(id, rawName, durationYears)
        .run();
      return json({ ok: true, id });
    }

    const delCourseMatch = path.match(/^admin\/courses\/([^/]+)$/);
    if (request.method === "DELETE" && delCourseMatch) {
      const cid = decodeId(delCourseMatch[1]);
      await env.DB.prepare("DELETE FROM department_mappings WHERE course_id = ?").bind(cid).run();
      await env.DB.prepare("DELETE FROM subjects WHERE course_id = ?").bind(cid).run();
      await env.DB.prepare("DELETE FROM courses WHERE id = ?").bind(cid).run();
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/departments") {
      const body = (await readJson(request));
      const rawName = String(body.nameBn || "").trim();
      if (!rawName) return json({ error: "বিভাগের নাম লিখুন" }, 400);
      const existingDept = await env.DB.prepare(
        "SELECT id FROM departments WHERE LOWER(TRIM(name_bn)) = LOWER(TRIM(?)) LIMIT 1"
      )
        .bind(rawName)
        .first();
      const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      const id = String(body.id || existingDept?.id || slug || ("dept_" + crypto.randomUUID().slice(0, 8)));
      await env.DB.prepare(
        `INSERT INTO departments (id, name_bn, name_en, is_active)
         VALUES (?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET name_bn=excluded.name_bn, name_en=excluded.name_en, is_active=1`
      )
        .bind(id, rawName, String(body.nameEn || rawName))
        .run();
      if (body.courseId) {
        const courseRow = await env.DB.prepare("SELECT duration_years FROM courses WHERE id = ? LIMIT 1")
          .bind(String(body.courseId))
          .first();
        const years = Math.max(Number(courseRow?.duration_years || body.maxYears || 4), 1);
        for (let yr = 1; yr <= years; yr++) {
          await env.DB.prepare(
            "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
          )
            .bind(id, String(body.courseId), yr)
            .run();
        }
      }
      return json({ ok: true, id, reused: !!existingDept?.id });
    }

    if (request.method === "POST" && path === "admin/departments/course-map") {
      const body = (await readJson(request));
      const courseId = String(body.courseId || "").trim();
      const departmentId = String(body.departmentId || "").trim();
      if (!courseId || !departmentId) {
        return json({ error: "কোর্স ও বিভাগ নির্বাচন করুন" }, 400);
      }
      if (body.mapped) {
        const courseRow = await env.DB.prepare("SELECT duration_years FROM courses WHERE id = ? LIMIT 1")
          .bind(courseId)
          .first();
        const years = Math.max(Number(courseRow?.duration_years || 4), 1);
        await env.DB.prepare("UPDATE departments SET is_active = 1 WHERE id = ?").bind(departmentId).run();
        for (let yr = 1; yr <= years; yr++) {
          await env.DB.prepare(
            "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
          )
            .bind(departmentId, courseId, yr)
            .run();
        }
      } else {
        await env.DB.prepare("DELETE FROM department_mappings WHERE department_id = ? AND course_id = ?")
          .bind(departmentId, courseId)
          .run();
      }
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/departments/toggle") {
      const body = (await readJson(request));
      await env.DB.prepare("UPDATE departments SET is_active = ? WHERE id = ?")
        .bind(body.isActive ? 1 : 0, String(body.id))
        .run();
      return json({ ok: true });
    }

    const delDeptMatch = path.match(/^admin\/departments\/([^/]+)$/);
    if (request.method === "DELETE" && delDeptMatch) {
      const did = decodeId(delDeptMatch[1]);
      await env.DB.prepare("DELETE FROM department_mappings WHERE department_id = ?").bind(did).run();
      await env.DB.prepare("DELETE FROM subjects WHERE department_id = ?").bind(did).run();
      await env.DB.prepare("DELETE FROM departments WHERE id = ?").bind(did).run();
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/quiz-questions") {
      const body = (await readJson(request));
      let subjectId = String(body.subjectId || "").trim();
      const inlineSubjectTitle = String(body.subjectTitleBn || "").trim();
      if (!subjectId && inlineSubjectTitle) {
        const courseId = String(body.courseId || "").trim();
        const departmentId = String(body.departmentId || "").trim();
        const yearNumber = Number(body.yearNumber || 0);
        const inlineErr = await validateCourseDeptYear(
          env.DB, courseId, departmentId, yearNumber, { allowInactive: true });
        if (inlineErr) return json({ error: inlineErr }, 400);
        const existingSub = await env.DB.prepare(
          "SELECT id FROM subjects WHERE course_id = ? AND department_id = ? AND year_number = ? AND title_bn = ? LIMIT 1"
        )
          .bind(courseId, departmentId, yearNumber, inlineSubjectTitle)
          .first();
        if (existingSub?.id) {
          subjectId = String(existingSub.id);
        } else {
          subjectId = crypto.randomUUID();
          await env.DB.prepare(
            "INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active, normalized_title) VALUES (?, '', ?, ?, ?, ?, ?, 4, 1, ?)"
          )
            .bind(subjectId, inlineSubjectTitle, inlineSubjectTitle, courseId, departmentId, yearNumber, normalizeTitle(inlineSubjectTitle))
            .run();
        }
      }
      if (!subjectId) {
        return json({ error: "বিষয় বেছে নিন অথবা নতুন বিষয়ের নাম লিখুন" }, 400);
      }
      const quizSubject = await env.DB.prepare(
        "SELECT id, title_bn, course_id, department_id, year_number FROM subjects WHERE id = ? LIMIT 1"
      ).bind(subjectId).first();
      if (!quizSubject) return json({ error: "নির্বাচিত বিষয়টি পাওয়া যায়নি" }, 400);
      const questionBn = String(body.questionBn || "").trim();
      if (!questionBn) return json({ error: "MCQ প্রশ্নটি লিখুন (খালি প্রশ্ন সেভ হবে না)" }, 400);
      const optionsBn = Array.isArray(body.optionsBn)
        ? body.optionsBn.map((o) => String(o ?? "").trim()) : [];
      if (optionsBn.length !== 4 || optionsBn.some((o) => !o)) {
        return json({ error: "ঠিক ৪টি অপশন দিন, কোনো অপশন খালি রাখা যাবে না" }, 400);
      }
      if (new Set(optionsBn.map((o) => normalizeTitle(o))).size !== 4) {
        return json({ error: "৪টি অপশন আলাদা হতে হবে (একই অপশন দুইবার নয়)" }, 400);
      }
      const correctIndex = Number(body.correctIndex);
      if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
        return json({ error: "সঠিক উত্তর কোনটি (১–৪ নম্বর অপশন) বেছে নিন" }, 400);
      }
      await upsertSubjectOfferings(env.DB, subjectId, parseOfferings(body, {
        courseId: String(body.courseId || quizSubject.course_id || ""),
        departmentId: String(body.departmentId || quizSubject.department_id || ""),
        yearNumber: Number(body.yearNumber || quizSubject.year_number || 1),
      }));
      const id = String(body.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO quiz_questions (id, subject_id, question_bn, options_json, correct_index, explanation_bn)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET question_bn=excluded.question_bn, options_json=excluded.options_json, correct_index=excluded.correct_index, explanation_bn=excluded.explanation_bn`
      )
        .bind(
          id,
          subjectId,
          questionBn,
          JSON.stringify(optionsBn),
          correctIndex,
          String(body.explanationBn || "")
        )
        .run();
      const subTitle = String(quizSubject.title_bn || "").trim();
      if (body.skipPush !== true) await emitSubjectPush(env.DB, {
        titleBn: "🏆 ফাইনাল / প্রস্তুতিমূলক টেস্ট আপডেট",
        bodyBn: `${subTitle ? subTitle + " — " : ""}নতুন MCQ প্রশ্ন যুক্ত হয়েছে।`,
        eventType: "quiz",
        targetType: "subject_quiz",
        targetId: subjectId,
        env,
        throttleSeconds: 3600,
      }, quizSubject);
      return json({ ok: true, id, subjectId });
    }

    if (request.method === "POST" && path === "admin/courses/toggle") {
      const body = (await readJson(request));
      await env.DB.prepare("UPDATE courses SET is_active = ? WHERE id = ?")
        .bind(body.isActive ? 1 : 0, String(body.id))
        .run();
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/subjects") {
      const body = (await readJson(request));
      const id = String(body.id || crypto.randomUUID());
      const courseId = String(body.courseId || "").trim();
      const departmentId = String(body.departmentId || "").trim();
      const yearNumber = Number(body.yearNumber || 0);
      const code = String(body.code || "").trim();
      const titleBn = String(body.titleBn || "").trim();
      if (!titleBn) return json({ error: "বিষয়ের নাম লিখুন" }, 400);
      const subjectErr = await validateCourseDeptYear(
        env.DB, courseId, departmentId, yearNumber, { allowInactive: true });
      if (subjectErr) return json({ error: subjectErr }, 400);
      const credits = Number(body.credits ?? 4);
      if (!Number.isInteger(credits) || credits < 0 || credits > 10) {
        return json({ error: "ক্রেডিট ০–১০-এর মধ্যে দিন" }, 400);
      }

      // Duplicate guards: unique code, and no second subject with the same
      // normalized title in the same course/department/year.
      if (code) {
        const codeClash = await env.DB.prepare(
          "SELECT id, title_bn FROM subjects WHERE TRIM(code) = ? AND id <> ? LIMIT 1"
        ).bind(code, id).first();
        if (codeClash?.id) {
          return json({ error: `এই subject code (${code}) ইতিমধ্যে আছে: ${codeClash.title_bn}` }, 409);
        }
      }
      const siblings = await env.DB.prepare(
        "SELECT id, title_bn FROM subjects WHERE course_id = ? AND department_id = ? AND year_number = ? AND id <> ?"
      ).bind(courseId, departmentId, yearNumber, id).all();
      const titleClash = (siblings.results || []).find(
        (s) => normalizeTitle(s.title_bn) === normalizeTitle(titleBn)
      );
      if (titleClash && body.force !== true) {
        return json({
          error: `একই নামের বিষয় এই কোর্স/বিভাগ/বর্ষে আগেই আছে: ${titleClash.title_bn}। সেটাই ব্যবহার করুন, অথবা নিশ্চিত হলে আবার পাঠান।`,
          duplicateSubjectId: titleClash.id,
        }, 409);
      }

      await env.DB.prepare(
        `INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active, normalized_title)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
         ON CONFLICT(id) DO UPDATE SET
           code=excluded.code, title_bn=excluded.title_bn, title_en=excluded.title_en,
           course_id=excluded.course_id, department_id=excluded.department_id,
           year_number=excluded.year_number, credits=excluded.credits,
           normalized_title=excluded.normalized_title`
      )
        .bind(
          id,
          code,
          titleBn,
          String(body.titleEn || titleBn),
          courseId,
          departmentId,
          yearNumber,
          credits,
          normalizeTitle(titleBn)
        )
        .run();
      await upsertSubjectOfferings(
        env.DB, id,
        parseOfferings(body, { courseId, departmentId, yearNumber })
      );
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/subjects/toggle") {
      const body = (await readJson(request));
      await env.DB.prepare("UPDATE subjects SET is_active = ? WHERE id = ?")
        .bind(body.isActive ? 1 : 0, String(body.id))
        .run();
      return json({ ok: true });
    }

    const delSubjectMatch = path.match(/^admin\/subjects\/([^/]+)$/);
    if (request.method === "DELETE" && delSubjectMatch) {
      const sid = decodeId(delSubjectMatch[1]);
      await env.DB.prepare("DELETE FROM subjects WHERE id = ?").bind(sid).run();
      return json({ ok: true });
    }

    const delMatMatch = path.match(/^admin\/materials\/([^/]+)$/);
    if (request.method === "DELETE" && delMatMatch) {
      await env.DB.prepare("DELETE FROM materials WHERE id = ?")
        .bind(decodeId(delMatMatch[1]))
        .run();
      return json({ ok: true });
    }

    const delUserMatch = path.match(/^admin\/users\/([^/]+)$/);
    if (request.method === "DELETE" && delUserMatch) {
      const delUserId = decodeId(delUserMatch[1]);
      const delUserRow = await env.DB.prepare(
        "SELECT email, avatar_r2_key FROM users WHERE id = ?"
      ).bind(delUserId).first();
      for (const tbl of ["user_exam_results", "content_unlocks", "device_tokens", "error_reports", "user_subjects"]) {
        try {
          await env.DB.prepare(`DELETE FROM ${tbl} WHERE user_id = ?`).bind(delUserId).run();
        } catch { /* table may not exist on very old DBs */ }
      }
      if (delUserRow && delUserRow.email) {
        try {
          await env.DB.prepare("DELETE FROM password_resets WHERE email = ?").bind(delUserRow.email).run();
        } catch { /* ignore */ }
      }
      await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(delUserId).run();
      const delAvatarKey = String((delUserRow && delUserRow.avatar_r2_key) || "");
      if (delAvatarKey && !delAvatarKey.startsWith("data:") && env.STORAGE_BUCKET) {
        try { await env.STORAGE_BUCKET.delete(delAvatarKey); } catch { /* best effort */ }
      }
      return json({ ok: true });
    }

    const v3AdminResponse = await handleV3AdminRoutes(request, env, path, url);
    if (v3AdminResponse) return v3AdminResponse;

    if (request.method === "PUT" && path === "admin/ad-settings") {
      const body = (await readJson(request));
      // Validation: negative/zero durations are rejected, not stored.
      if ("unlockDurationMinutes" in body &&
          !(Number(body.unlockDurationMinutes) >= 1 && Number(body.unlockDurationMinutes) <= 168 * 60)) {
        return json({ error: "আনলক সময় ১ মিনিট থেকে ১৬৮ ঘণ্টার মধ্যে দিন" }, 400);
      }
      if ("adDurationSeconds" in body &&
          !(Number(body.adDurationSeconds) >= 0 && Number(body.adDurationSeconds) <= 600)) {
        return json({ error: "বিজ্ঞাপনের সময় সঠিকভাবে দিন" }, 400);
      }
      // AdMob ID format check (empty = not configured yet, allowed).
      const admobAppId = String(body.admobAppId ?? "").trim();
      if ("admobAppId" in body && admobAppId &&
          !/^ca-app-pub-\d{16}~\d{10}$/.test(admobAppId)) {
        return json({ error: "AdMob App ID সঠিক নয় — ফরম্যাট হবে ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY" }, 400);
      }
      for (const [field, label] of [["rewardedUnitId", "Rewarded"], ["bannerUnitId", "Banner"]]) {
        const unitId = String(body[field] ?? "").trim();
        if (field in body && unitId &&
            !/^ca-app-pub-\d{16}\/\d{10}$/.test(unitId)) {
          return json({ error: `${label} Ad Unit ID সঠিক নয় — ফরম্যাট হবে ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY` }, 400);
        }
      }
      if ("adsterraSmartlink" in body) {
        const smartlink = String(body.adsterraSmartlink || "").trim();
        if (smartlink && !/^https:\/\//i.test(smartlink)) {
          return json({ error: "ওয়েব বিজ্ঞাপনের Smartlink https:// দিয়ে শুরু হতে হবে, অথবা খালি রাখুন" }, 400);
        }
      }
      if ("googleWebClientId" in body) {
        const clientId = String(body.googleWebClientId || "").trim();
        if (clientId && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(clientId)) {
          return json({ error: "Google Web Client ID সঠিক নয় — শেষে .apps.googleusercontent.com থাকতে হবে" }, 400);
        }
      }
      // Partial update safety: fields not sent keep their stored values.
      const currentAd = await env.DB.prepare(
        "SELECT * FROM ad_settings WHERE id = 1"
      ).first().catch(() => null);
      const pick = (camel, snake, fallback) =>
        (camel in body ? body[camel] : (currentAd ? currentAd[snake] : fallback));
      try {
        await env.DB.prepare("ALTER TABLE ad_settings ADD COLUMN google_web_client_id TEXT NOT NULL DEFAULT ''").run();
      } catch { /* column already exists */ }
      try {
        await env.DB.prepare("ALTER TABLE ad_settings ADD COLUMN hide_part_a_answers INTEGER NOT NULL DEFAULT 1").run();
      } catch { /* column already exists */ }
      // Logo: explicit clear (clearAppLogo:true or appLogoR2Key:null)
      // removes it; an empty/absent field keeps the stored logo.
      const clearLogo = body.clearAppLogo === true || body.appLogoR2Key === null;
      const nextLogoKey = clearLogo
        ? ""
        : (String(pick("appLogoR2Key", "app_logo_r2_key", "") || "").trim() ||
           String(currentAd?.app_logo_r2_key || ""));
      await env.DB.prepare(
        `UPDATE ad_settings SET
          ads_enabled = ?,
          admob_app_id = ?,
          rewarded_unit_id = ?,
          banner_unit_id = ?,
          ad_duration_seconds = ?,
          unlock_duration_minutes = ?,
          web_ads_enabled = ?,
          adsterra_smartlink = ?,
          adsterra_banner_html = ?,
          app_logo_r2_key = ?,
          google_web_client_id = ?,
          hide_part_a_answers = ?
         WHERE id = 1`
      )
        .bind(
          parseBoolValue(pick("adsEnabled", "ads_enabled", 1)) ? 1 : 0,
          String(pick("admobAppId", "admob_app_id", "") || "").trim(),
          String(pick("rewardedUnitId", "rewarded_unit_id", "") || "").trim(),
          String(pick("bannerUnitId", "banner_unit_id", "") || "").trim(),
          Number(pick("adDurationSeconds", "ad_duration_seconds", 30) || 30),
          Number(pick("unlockDurationMinutes", "unlock_duration_minutes", 240) || 240),
          parseBoolValue(pick("webAdsEnabled", "web_ads_enabled", 1)) ? 1 : 0,
          /^https:\/\//i.test(String(pick("adsterraSmartlink", "adsterra_smartlink", "") || "").trim())
            ? String(pick("adsterraSmartlink", "adsterra_smartlink", "")).trim()
            : "",
          "", // raw ad HTML disabled for XSS safety (Phase 1)
          nextLogoKey,
          String(pick("googleWebClientId", "google_web_client_id", "") || "").trim(),
          parseBoolValue(pick("hidePartAAnswers", "hide_part_a_answers", 1), true) ? 1 : 0
        )
        .run();
      if (clearLogo && currentAd?.app_logo_r2_key && env.STORAGE_BUCKET) {
        try { await env.STORAGE_BUCKET.delete(String(currentAd.app_logo_r2_key)); }
        catch { /* DB already cleared; R2 cleanup is best-effort */ }
      }
      // Keep the V3 unlock_hours setting in sync with ad_settings.
      try {
        await setSettings(env, {
          unlock_hours: String(Math.round((Number(pick("unlockDurationMinutes", "unlock_duration_minutes", 240) || 240) / 60) * 100) / 100),
        });
      } catch { /* settings sync is best-effort */ }
      return json({ ok: true, appLogoR2Key: nextLogoKey });
    }
    return json({ error: "Not found" }, 404);
    })();
    if ((request.method !== "GET" || path === "admin/init-db") &&
        adminResponse.status < 400) {
      await bumpBootstrapVersion(env).catch(() => {});
    }
    return adminResponse;
  }

    return json({ error: "Not found" }, 404);
  } catch (err) {
    console.error("API error:", err instanceof Error ? err.message : String(err));
    return json({ error: "সার্ভারে সমস্যা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন" }, 500);
  }
};



// ---------- SITE / PLAY STORE CONFIG ----------
// Play Store link admin panel-এর "অ্যাপ সেটিংস" থেকে বসানো হয়
// (app_settings.play_store_url)। খালি থাকলে web-এর নিচের install
// banner দেখাবে, কিন্তু click-এ কোথাও যাবে না।
const SITE_URL = "https://nustudyhub.pages.dev";
const ROBOTS_TXT = "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: " + SITE_URL + "/sitemap.xml\n";
const SITEMAP_XML = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  "  <url><loc>" + SITE_URL + "/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>\n" +
  "  <url><loc>" + SITE_URL + "/privacy</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>\n" +
  "  <url><loc>" + SITE_URL + "/terms</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>\n" +
  "  <url><loc>" + SITE_URL + "/delete-account</loc><changefreq>monthly</changefreq><priority>0.3</priority></url>\n" +
  "</urlset>\n";
async function renderStudentHtml(env) {
  let playUrl = "";
  try { playUrl = validPlayStoreUrl((await getSettings(env)).play_store_url); } catch { /* banner stays inert */ }
  return STUDENT_HTML.replace("__PLAY_STORE_URL__", playUrl);
}

// ---------- LEGAL PAGES & app-ads.txt (Phase 3) ----------
// Public Play Store compliance pages. Support email set (nustudyhub360@gmail.com); re-check before
// replaced with the real support address before Play submission.
const LEGAL_PAGES = {
  "/privacy": "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n<title>গোপনীয়তা নীতি — NU Study Hub</title>\n<style>body{font-family:'Noto Sans Bengali','Inter','Hind Siliguri',system-ui,sans-serif;background:#F5F2EA;color:#1E242C;margin:0;padding:24px 16px;line-height:1.75}\nmain{max-width:760px;margin:0 auto;background:#fff;border:1px solid #E6E0D3;border-radius:18px;padding:28px 24px}\nh1{font-size:26px;margin:0 0 4px;color:#1A3A31}h2{font-size:18px;margin:22px 0 6px;color:#1A3A31}\np,li{font-size:15px}.muted{color:#5A6470;font-size:13px}.en{color:#3d4652}\na{color:#B34A26}button{background:#B3261E;color:#fff;border:0;border-radius:12px;padding:12px 18px;font-size:15px;font-weight:700;cursor:pointer}\nbutton:disabled{opacity:.45;cursor:not-allowed}label{display:flex;gap:8px;align-items:flex-start;margin:14px 0}\n.notice{background:#FBF2DB;border:1px solid #EAD9A8;border-radius:12px;padding:12px 14px}</style>\n</head>\n<body>\n<main>\n<p class=\"muted\"><a href=\"#bn\">বাংলা</a> | <a href=\"#en\">English</a></p>\n<section id=\"bn\" lang=\"bn\">\n<h1>গোপনীয়তা নীতি (Privacy Policy)</h1>\n<p class=\"muted\">সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ · Last updated: December 2026</p>\n<p>NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের শিক্ষার্থীদের পড়াশোনায় সাহায্যের জন্য তৈরি একটি স্বাধীন অ্যাপ। এই নীতিতে আমরা কী তথ্য সংগ্রহ করি, কেন করি এবং আপনার অধিকার কী, তা বলা হয়েছে।</p>\n<h2>আমরা যে তথ্য সংগ্রহ করি</h2>\n<ul>\n<li><b>অ্যাকাউন্ট তথ্য:</b> নাম, ইমেইল ঠিকানা, পাসওয়ার্ডের নিরাপদ হ্যাশ (আসল পাসওয়ার্ড আমরা দেখতে পাই না), Google দিয়ে লগইন করলে Google অ্যাকাউন্টের পরিচয় নম্বর।</li>\n<li><b>শিক্ষা তথ্য:</b> কোর্স, বিভাগ, বর্ষ, প্রোফাইল ছবি (আপনি আপলোড করলে), পরীক্ষা/মডেল টেস্টের ফলাফল।</li>\n<li><b>ডিভাইসে থাকা তথ্য:</b> পড়ার অগ্রগতি ও ক্যাশ আপনার ফোনে থাকে; বিজ্ঞাপন দেখে আনলক করার অবস্থা ও পরীক্ষার ফলাফল আমাদের সার্ভারে সংরক্ষিত হয়।</li>\n<li><b>বিজ্ঞাপন তথ্য:</b> Google AdMob বিজ্ঞাপন দেখানোর জন্য Advertising ID, IP থেকে আনুমানিক অবস্থান, অ্যাপ ব্যবহারের তথ্য ও ডিভাইস/ডায়াগনস্টিক তথ্য সংগ্রহ করতে পারে।</li>\n<li><b>নোটিফিকেশন তথ্য:</b> push notification পাঠানোর জন্য আপনার ডিভাইসের Firebase (FCM) টোকেন এবং আপনার কোর্স/বিভাগ/বর্ষ সংরক্ষিত হয়, যাতে শুধু আপনার কোর্সের নোটিশই পাঠানো যায়। গেস্ট অবস্থায় সব নোটিশ পাঠানো হতে পারে। অ্যাপ থেকে নোটিফিকেশন বন্ধ করা যায়।</li>\n<li><b>ভুল রিপোর্ট:</b> কোনো প্রশ্নে ভুল জানালে সেই প্রশ্ন, আপনার লেখা বিবরণ এবং (লগইন থাকলে) আপনার অ্যাকাউন্টের পরিচয় সংরক্ষিত হয়, যাতে ভুলটি যাচাই করে ঠিক করা যায়।</li>\n<li><b>ডিভাইস/ব্রাউজারে থাকা তথ্য:</b> অ্যাপে SharedPreferences এবং ওয়েবে localStorage-এ লগইন অবস্থা, পড়ার অগ্রগতি, বুকমার্ক ও ক্যাশ থাকে।</li>\n<li><b>কারিগরি তথ্য:</b> সার্ভার লগে IP ঠিকানা ও অনুরোধের সময় থাকতে পারে (Cloudflare)।</li>\n</ul>\n<p>সাপোর্ট চ্যাটে কোনো বই, সাজেশন, রুটিন বা নোটিশ এখনো না এলে, আপনি চাইলে আপনার ইমেইল দিতে পারেন — সেটি এলে আমরা সেই ইমেইলে খবর পাঠাই। এই ইমেইল শুধু ওই খবর পাঠানোর জন্যই ব্যবহার হয়, অন্য কারো কাছে দেওয়া হয় না।</p>\n<h2>তথ্য ব্যবহারের উদ্দেশ্য</h2>\n<p>অ্যাকাউন্ট চালানো, আপনার কোর্স অনুযায়ী কন্টেন্ট দেখানো, পরীক্ষার ফল সংরক্ষণ, পাসওয়ার্ড রিসেটের OTP পাঠানো, নোটিশ পাঠানো এবং বিজ্ঞাপনের মাধ্যমে ফ্রি সেবা চালিয়ে যাওয়া। আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না।</p>\n<h2>তৃতীয় পক্ষের সেবা</h2>\n<ul>\n<li><b>Google AdMob:</b> বিজ্ঞাপন ও সম্মতি (consent) ব্যবস্থাপনা।</li>\n<li><b>Google Sign-In:</b> Google দিয়ে লগইনের জন্য।</li>\n<li><b>Brevo:</b> OTP/পাসওয়ার্ড রিসেট ইমেইল পাঠানোর জন্য (আপনার নাম ও ইমেইল ঠিকানা)।</li>\n<li><b>Firebase Cloud Messaging (Google):</b> অ্যাপ বন্ধ থাকলেও push notification পৌঁছে দেওয়ার জন্য ডিভাইস টোকেন ব্যবহৃত হয়।</li>\n<li><b>Cloudflare:</b> হোস্টিং, ডাটাবেস (D1) ও ফাইল সংরক্ষণ (R2)।</li>\n</ul>\n<h2>তথ্য সংরক্ষণ ও মুছে ফেলা</h2>\n<p>অ্যাকাউন্ট থাকা পর্যন্ত তথ্য রাখা হয়। আপনি যেকোনো সময় অ্যাপের প্রোফাইল থেকে অথবা <a href=\"/delete-account\">অ্যাকাউন্ট মোছার পেজ</a> থেকে অ্যাকাউন্ট ও সংশ্লিষ্ট তথ্য স্থায়ীভাবে মুছে ফেলতে পারেন।</p>\n<h2>শিশুদের গোপনীয়তা</h2>\n<p>এই অ্যাপ বিশ্ববিদ্যালয় পর্যায়ের শিক্ষার্থীদের জন্য; ১৩ বছরের কম বয়সীদের জন্য নয়।</p>\n<h2>যোগাযোগ</h2>\n<p>গোপনীয়তা সংক্রান্ত প্রশ্নে যোগাযোগ: <b>nustudyhub360@gmail.com</b></p>\n</section>\n<hr />\n<section id=\"en\" lang=\"en\">\n<h1>Privacy Policy</h1>\n<p class=\"muted\">Last updated: December 2026</p>\n<p>NU Study Hub is an independent app made to help students of the National University of Bangladesh with their studies. This policy explains what information we collect, why we collect it, and what your rights are.</p>\n<h2>Information we collect</h2>\n<ul>\n<li><b>Account information:</b> your name, email address, a secure hash of your password (we cannot see your actual password), and, if you log in with Google, your Google account ID.</li>\n<li><b>Study information:</b> your course, department, year, profile photo (if you upload one), and exam/model test results.</li>\n<li><b>Information kept on your device:</b> your reading progress and cache stay on your phone; your ad-unlock status and exam results are stored on our server.</li>\n<li><b>Advertising information:</b> Google AdMob may collect your Advertising ID, approximate location derived from your IP address, app-usage information, and device/diagnostic information in order to show ads.</li>\n<li><b>Notification information:</b> your device Firebase (FCM) token and your course/department/year are stored so push notifications can be sent only for your course. In guest mode all notices may be sent. Notifications can be turned off in the app.</li>\n<li><b>Error reports:</b> if you report a mistake in a question, that question, your description and (when logged in) your account identity are stored so the error can be checked and fixed.</li>\n<li><b>On-device/browser storage:</b> login state, reading progress, bookmarks and cache are kept in SharedPreferences in the app and localStorage on the web.</li>\n<li><b>Technical information:</b> server logs may contain your IP address and the time of requests (Cloudflare).</li>\n</ul>\n<p>If a book, suggestion, routine or notice you ask about in the support chat is not available yet, you may leave your email address so we can notify you when it arrives. That email is used only for that notification and is never shared.</p>\n<h2>How we use information</h2>\n<p>To run your account, show content for your course, save your exam results, send password-reset OTPs, send notices, and keep the service free through advertising. We do not sell your personal information.</p>\n<h2>Third-party services</h2>\n<ul>\n<li><b>Google AdMob:</b> advertising and consent management.</li>\n<li><b>Google Sign-In:</b> for logging in with Google.</li>\n<li><b>Brevo:</b> for sending OTP/password-reset emails (your name and email address).</li>\n<li><b>Firebase Cloud Messaging (Google):</b> device tokens are used to deliver push notifications even when the app is closed.</li>\n<li><b>Cloudflare:</b> hosting, database (D1), and file storage (R2).</li>\n</ul>\n<h2>Data retention and deletion</h2>\n<p>Your information is kept for as long as your account exists. You can permanently delete your account and its associated information at any time from your profile in the app or from the <a href=\"/delete-account\">account deletion page</a>.</p>\n<h2>Children's privacy</h2>\n<p>This app is for university-level students; it is not intended for children under 13.</p>\n<h2>Contact</h2>\n<p>For privacy-related questions, contact: <b>nustudyhub360@gmail.com</b></p>\n</section>\n<hr />\n<p class=\"muted\"><a href=\"/\">NU Study Hub</a> · <a href=\"/privacy\">গোপনীয়তা নীতি (Privacy Policy)</a> · <a href=\"/terms\">শর্তাবলি (Terms)</a> · <a href=\"/delete-account\">অ্যাকাউন্ট মুছুন (Delete Account)</a></p>\n<p class=\"muted\">NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের (National University, Bangladesh) অফিসিয়াল অ্যাপ নয় এবং বিশ্ববিদ্যালয়ের সঙ্গে এর কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই। NU Study Hub is not an official app of the National University of Bangladesh and has no institutional affiliation with the university.</p>\n</main>\n</body>\n</html>\n",
  "/terms": "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n<title>শর্তাবলি — NU Study Hub</title>\n<style>body{font-family:'Noto Sans Bengali','Inter','Hind Siliguri',system-ui,sans-serif;background:#F5F2EA;color:#1E242C;margin:0;padding:24px 16px;line-height:1.75}\nmain{max-width:760px;margin:0 auto;background:#fff;border:1px solid #E6E0D3;border-radius:18px;padding:28px 24px}\nh1{font-size:26px;margin:0 0 4px;color:#1A3A31}h2{font-size:18px;margin:22px 0 6px;color:#1A3A31}\np,li{font-size:15px}.muted{color:#5A6470;font-size:13px}.en{color:#3d4652}\na{color:#B34A26}button{background:#B3261E;color:#fff;border:0;border-radius:12px;padding:12px 18px;font-size:15px;font-weight:700;cursor:pointer}\nbutton:disabled{opacity:.45;cursor:not-allowed}label{display:flex;gap:8px;align-items:flex-start;margin:14px 0}\n.notice{background:#FBF2DB;border:1px solid #EAD9A8;border-radius:12px;padding:12px 14px}</style>\n</head>\n<body>\n<main>\n<p class=\"muted\"><a href=\"#bn\">বাংলা</a> | <a href=\"#en\">English</a></p>\n<section id=\"bn\" lang=\"bn\">\n<h1>শর্তাবলি (Terms of Service)</h1>\n<p class=\"muted\">সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ · Last updated: December 2026</p>\n<h2>সেবা সম্পর্কে</h2>\n<p>NU Study Hub বই, সাজেশন, প্রশ্নব্যাংক, মডেল টেস্ট ও নোটিশসহ পড়াশোনার উপকরণ দেয়। সব পাঠ্য উপকরণ টেক্সট আকারে দেওয়া হয়; কোনো ফাইল ডাউনলোডের সুবিধা নেই। এটি জাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল অ্যাপ নয়; অফিসিয়াল তথ্যের জন্য বিশ্ববিদ্যালয়ের ওয়েবসাইট দেখুন।</p>\n<h2>অ্যাকাউন্ট</h2>\n<p>সঠিক তথ্য দিয়ে অ্যাকাউন্ট খুলুন এবং পাসওয়ার্ড গোপন রাখুন। আপনার অ্যাকাউন্টের কার্যকলাপের দায় আপনার।</p>\n<h2>কন্টেন্ট ও কপিরাইট</h2>\n<p>অ্যাপের কন্টেন্ট শুধু ব্যক্তিগত পড়াশোনার জন্য। অনুমতি ছাড়া কন্টেন্ট কপি, বিক্রি বা পুনঃপ্রকাশ করা যাবে না। কোনো কন্টেন্টে কপিরাইট আপত্তি থাকলে আমাদের জানান, যাচাই করে সরিয়ে দেওয়া হবে।</p>\n<h2>বিজ্ঞাপন ও আনলক</h2>\n<p>কিছু কন্টেন্ট বিজ্ঞাপন দেখে নির্দিষ্ট সময়ের জন্য আনলক করা যায়। বিজ্ঞাপন Google AdMob-এর মাধ্যমে আসে।</p>\n<h2>দায় সীমাবদ্ধতা</h2>\n<p>সাজেশন/প্রশ্ন কমন পড়া বা পরীক্ষার ফলাফলের কোনো নিশ্চয়তা দেওয়া হয় না। তথ্যের নির্ভুলতার জন্য আমরা চেষ্টা করি, তবে ভুল থাকতে পারে; অফিসিয়াল সিলেবাস/নোটিশের সঙ্গে মিলিয়ে নিন।</p>\n<h2>নিষিদ্ধ আচরণ</h2>\n<p>সিস্টেমে অননুমোদিত প্রবেশের চেষ্টা, অন্যের অ্যাকাউন্ট ব্যবহার, স্প্যাম বা সেবা ব্যাহত করা নিষেধ। এসব ক্ষেত্রে অ্যাকাউন্ট বন্ধ করা হতে পারে।</p>\n<h2>পরিবর্তন</h2>\n<p>শর্তাবলি বদলালে এই পেজে হালনাগাদ করা হবে। যোগাযোগ: <b>nustudyhub360@gmail.com</b></p>\n</section>\n<hr />\n<section id=\"en\" lang=\"en\">\n<h1>Terms of Service</h1>\n<p class=\"muted\">Last updated: December 2026</p>\n<h2>About the service</h2>\n<p>NU Study Hub provides study materials including books, suggestions, question banks, model tests, and notices. All reading material is provided as text; there is no file-download facility. This is not an official app of the National University; for official information, please see the university's website.</p>\n<h2>Account</h2>\n<p>Create your account with correct information and keep your password secret. You are responsible for activity on your account.</p>\n<h2>Content and copyright</h2>\n<p>The app's content is for personal study only. Content may not be copied, sold, or republished without permission. If you have a copyright complaint about any content, let us know and it will be removed after verification.</p>\n<h2>Ads and unlocking</h2>\n<p>Some content can be unlocked for a limited time by watching an ad. Ads are served through Google AdMob.</p>\n<h2>Limitation of liability</h2>\n<p>No guarantee is given that suggested questions will appear in exams or about exam results. We try to keep information accurate, but errors may exist; please check against the official syllabus and notices.</p>\n<h2>Prohibited behaviour</h2>\n<p>Attempting unauthorised access to the system, using someone else's account, spamming, or disrupting the service is prohibited. Accounts may be closed in such cases.</p>\n<h2>Changes</h2>\n<p>If the terms change, this page will be updated. Contact: <b>nustudyhub360@gmail.com</b></p>\n</section>\n<hr />\n<p class=\"muted\"><a href=\"/\">NU Study Hub</a> · <a href=\"/privacy\">গোপনীয়তা নীতি (Privacy Policy)</a> · <a href=\"/terms\">শর্তাবলি (Terms)</a> · <a href=\"/delete-account\">অ্যাকাউন্ট মুছুন (Delete Account)</a></p>\n<p class=\"muted\">NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের (National University, Bangladesh) অফিসিয়াল অ্যাপ নয় এবং বিশ্ববিদ্যালয়ের সঙ্গে এর কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই। NU Study Hub is not an official app of the National University of Bangladesh and has no institutional affiliation with the university.</p>\n</main>\n</body>\n</html>\n",
  "/delete-account": "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n<title>অ্যাকাউন্ট মুছুন — NU Study Hub</title>\n<style>body{font-family:'Noto Sans Bengali','Inter','Hind Siliguri',system-ui,sans-serif;background:#F5F2EA;color:#1E242C;margin:0;padding:24px 16px;line-height:1.75}\nmain{max-width:760px;margin:0 auto;background:#fff;border:1px solid #E6E0D3;border-radius:18px;padding:28px 24px}\nh1{font-size:26px;margin:0 0 4px;color:#1A3A31}h2{font-size:18px;margin:22px 0 6px;color:#1A3A31}\np,li{font-size:15px}.muted{color:#5A6470;font-size:13px}.en{color:#3d4652}\na{color:#B34A26}button{background:#B3261E;color:#fff;border:0;border-radius:12px;padding:12px 18px;font-size:15px;font-weight:700;cursor:pointer}\nbutton:disabled{opacity:.45;cursor:not-allowed}label{display:flex;gap:8px;align-items:flex-start;margin:14px 0}\n.notice{background:#FBF2DB;border:1px solid #EAD9A8;border-radius:12px;padding:12px 14px}</style>\n</head>\n<body>\n<main>\n<p class=\"muted\"><a href=\"#bn\">বাংলা</a> | <a href=\"#en\">English</a></p>\n<section id=\"bn\" lang=\"bn\">\n<h1>অ্যাকাউন্ট মুছে ফেলুন (Delete Account)</h1>\n<p>অ্যাকাউন্ট মুছলে আপনার প্রোফাইল, ইমেইল, প্রোফাইল ছবি ও পরীক্ষার ফলাফল সার্ভার থেকে <b>স্থায়ীভাবে</b> মুছে যাবে। এটি ফেরত আনা যাবে না।</p>\n<h2>কীভাবে মুছবেন</h2>\n<ol>\n<li><b>অ্যাপ থেকে:</b> প্রোফাইল ট্যাব → নিচে \"অ্যাকাউন্ট মুছে ফেলুন\"।</li>\n<li><b>ওয়েব থেকে:</b> আগে <a href=\"/\">মূল সাইটে</a> লগইন করুন, তারপর এই পেজে ফিরে এসে নিচের বোতাম চাপুন।</li>\n<li>লগইন করতে না পারলে সাপোর্ট ইমেইলে অনুরোধ পাঠান: <b>nustudyhub360@gmail.com</b></li>\n</ol>\n<div class=\"notice\" id=\"deleteBox\">\n<p id=\"deleteStatus\">লগইন অবস্থা যাচাই হচ্ছে…</p>\n<label><input type=\"checkbox\" id=\"deleteConfirm\" /> আমি বুঝেছি, আমার অ্যাকাউন্ট ও সব তথ্য স্থায়ীভাবে মুছে যাবে।</label>\n<button id=\"deleteBtn\" disabled>আমার অ্যাকাউন্ট স্থায়ীভাবে মুছুন</button>\n</div>\n<script>\n(function () {\n  var statusEl = document.getElementById(\"deleteStatus\");\n  var btn = document.getElementById(\"deleteBtn\");\n  var confirmBox = document.getElementById(\"deleteConfirm\");\n  var session = null;\n  try { session = JSON.parse(localStorage.getItem(\"nu_web_session\") || \"null\"); } catch (e) { session = null; }\n  if (!session || session.isGuest || !session.token) {\n    statusEl.textContent = \"আপনি এই ব্রাউজারে লগইন করা নেই। আগে মূল সাইটে লগইন করে এই পেজে ফিরে আসুন।\";\n    confirmBox.disabled = true;\n    return;\n  }\n  statusEl.textContent = \"লগইন করা অ্যাকাউন্ট: \" + (session.email || session.fullName || \"\");\n  confirmBox.addEventListener(\"change\", function () { btn.disabled = !confirmBox.checked; });\n  btn.addEventListener(\"click\", function () {\n    btn.disabled = true;\n    statusEl.textContent = \"মুছে ফেলা হচ্ছে…\";\n    fetch(\"/api/auth/account\", {\n      method: \"DELETE\",\n      headers: { \"Content-Type\": \"application/json\", \"Authorization\": \"Bearer \" + session.token },\n      body: JSON.stringify({ confirm: \"DELETE\" })\n    }).then(function (res) {\n      if (!res.ok) { throw new Error(\"delete failed\"); }\n      localStorage.removeItem(\"nu_web_session\");\n      statusEl.textContent = \"আপনার অ্যাকাউন্ট ও তথ্য মুছে ফেলা হয়েছে। ধন্যবাদ।\";\n      confirmBox.disabled = true;\n    }).catch(function () {\n      statusEl.textContent = \"মুছতে সমস্যা হয়েছে। আবার লগইন করে চেষ্টা করুন অথবা সাপোর্টে যোগাযোগ করুন।\";\n      btn.disabled = !confirmBox.checked;\n    });\n  });\n})();\n</script>\n</section>\n<hr />\n<section id=\"en\" lang=\"en\">\n<h1>Delete your account</h1>\n<p>Deleting your account permanently removes your profile, email, profile photo, and exam results from our server. This cannot be undone.</p>\n<h2>How to delete</h2>\n<ol>\n<li><b>From the app:</b> Profile tab → \"Delete account\" at the bottom.</li>\n<li><b>From the web:</b> first log in on the <a href=\"/\">main site</a>, then return to this page and use the form in the Bengali section above: tick the confirmation checkbox and press the red delete button.</li>\n<li>If you cannot log in, send a deletion request to our support email: <b>nustudyhub360@gmail.com</b></li>\n</ol>\n<p>Once deletion is complete you will be logged out on this browser, and your account and its associated information cannot be recovered.</p>\n</section>\n<hr />\n<p class=\"muted\"><a href=\"/\">NU Study Hub</a> · <a href=\"/privacy\">গোপনীয়তা নীতি (Privacy Policy)</a> · <a href=\"/terms\">শর্তাবলি (Terms)</a> · <a href=\"/delete-account\">অ্যাকাউন্ট মুছুন (Delete Account)</a></p>\n<p class=\"muted\">NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের (National University, Bangladesh) অফিসিয়াল অ্যাপ নয় এবং বিশ্ববিদ্যালয়ের সঙ্গে এর কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই। NU Study Hub is not an official app of the National University of Bangladesh and has no institutional affiliation with the university.</p>\n</main>\n</body>\n</html>\n",
};
const APP_ADS_TXT = "# NU Study Hub — app-ads.txt TEMPLATE (Phase 3)\n# প্রকাশের আগে: নিচের লাইন থেকে # সরিয়ে নিজের আসল AdMob publisher ID বসান।\n# Replace pub-0000000000000000 with your real AdMob publisher ID, remove the\n# leading '#', then verify the file is reachable at:\n#   https://nustudyhub.pages.dev/app-ads.txt\n# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n";

const HTML_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://accounts.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https:; frame-src https://accounts.google.com https://results.nu.ac.bd https://educationboardresults.gov.bd https://eduboardresults.gov.bd; connect-src 'self' https://accounts.google.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'",
};


// ---------- SEO PAGES (server-rendered, indexable) ----------
// Keyword research (2026-12-27): students search
// Course + Year + Department/Subject + Suggestion/Routine/Result + Year,
// in Bangla and English together. These pages expose titles and QUESTIONS
// only; answers stay behind the app unlock and are never rendered here.
const SEO_COURSE_NAMES = {
  honours: ["অনার্স", "Honours"], honours_pro: ["অনার্স (প্রফেশনাল)", "Honours Professional"],
  degree: ["ডিগ্রি", "Degree"], ba: ["ডিগ্রি BA", "Degree BA"], bss: ["ডিগ্রি BSS", "Degree BSS"],
  bbs: ["ডিগ্রি BBS", "Degree BBS"], bsc: ["ডিগ্রি BSc", "Degree BSc"],
  masters: ["মাস্টার্স ফাইনাল", "Masters Final"], prelim_masters: ["প্রিলিমিনারি টু মাস্টার্স", "Preliminary to Masters"],
  bed: ["বিএড", "BEd"], llb: ["এলএলবি", "LLB"],
};
const SEO_DEPT_NAMES = {
  bangla: ["বাংলা", "Bangla"], english: ["ইংরেজি", "English"],
  political_science: ["রাষ্ট্রবিজ্ঞান", "Political Science"], economics: ["অর্থনীতি", "Economics"],
  sociology: ["সমাজবিজ্ঞান", "Sociology"], accounting: ["হিসাববিজ্ঞান", "Accounting"],
  management: ["ব্যবস্থাপনা", "Management"], marketing: ["মার্কেটিং", "Marketing"],
  math: ["গণিত", "Mathematics"], physics: ["পদার্থবিজ্ঞান", "Physics"],
  chemistry: ["রসায়ন", "Chemistry"], cse: ["কম্পিউটার বিজ্ঞান", "Computer Science"],
  general_arts: ["সাধারণ (কলা)", "General Arts"], general_social: ["সাধারণ (সমাজবিজ্ঞান)", "General Social Science"],
  general_business: ["সাধারণ (ব্যবসায়)", "General Business"], general_science: ["সাধারণ (বিজ্ঞান)", "General Science"],
  social_work: ["সমাজকর্ম", "Social Work"], public_administration: ["লোক প্রশাসন", "Public Administration"],
  geography: ["ভূগোল ও পরিবেশ", "Geography and Environment"], psychology: ["মনোবিজ্ঞান", "Psychology"],
  history: ["ইতিহাস", "History"], philosophy: ["দর্শন", "Philosophy"],
  islamic_studies: ["ইসলামিক স্টাডিজ", "Islamic Studies"], finance: ["ফিন্যান্স অ্যান্ড ব্যাংকিং", "Finance and Banking"],
  botany: ["উদ্ভিদবিজ্ঞান", "Botany"], zoology: ["প্রাণিবিজ্ঞান", "Zoology"], statistics: ["পরিসংখ্যান", "Statistics"],
};
const SEO_CATEGORY_NAMES = {
  book: ["বই", "Book"], suggestion: ["সাজেশন", "Suggestion"],
  past_question: ["বিগত সালের প্রশ্ন", "Past Year Questions"],
  super_suggestion: ["সুপার সাজেশন", "Super Suggestion"],
  incourse: ["ইনকোর্স সাজেশন", "In-course Suggestion"], model_test: ["মডেল টেস্ট", "Model Test"],
};
const SEO_YEAR_BN = { 1: "১ম", 2: "২য়", 3: "৩য়", 4: "৪র্থ" };
const SEO_YEAR_EN = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th" };
function seoCourseName(id, dbName) {
  const n = SEO_COURSE_NAMES[id];
  return n ? { bn: n[0], en: n[1] } : { bn: dbName || id, en: dbName || id };
}
function seoDeptName(id, row) {
  const n = SEO_DEPT_NAMES[id];
  if (n) return { bn: n[0], en: n[1] };
  return { bn: (row && row.name_bn) || id, en: (row && row.name_en) || (row && row.name_bn) || id };
}
function seoEsc(v) { return escapeHtmlText(String(v == null ? "" : v)); }
// Markdown table (| a | b | + |---|---|) in question text -> real <table>.
// Every cell is escaped; non-table lines keep their line breaks.
function seoRichText(raw) {
  const lines = String(raw == null ? "" : raw).split(/\r?\n/);
  const cellsOf = (line) => {
    let t = String(line || "").trim();
    if (t.startsWith("|")) t = t.slice(1);
    if (t.endsWith("|")) t = t.slice(0, -1);
    return t.split("|").map((c) => c.trim());
  };
  const isSep = (line) => {
    if (!String(line || "").includes("-")) return false;
    const cells = cellsOf(line);
    return cells.length > 0 && cells.every((c) => /^:?-{1,}:?$/.test(c));
  };
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("|") && i + 1 < lines.length && isSep(lines[i + 1])) {
      const head = cellsOf(lines[i]);
      const aligns = cellsOf(lines[i + 1]).map((c) =>
        c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : "left");
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(cellsOf(lines[i]));
        i++;
      }
      i--;
      const cell = (tag, text, idx) =>
        "<" + tag + ' style="text-align:' + (aligns[idx] || "left") + '">' +
        seoEsc(text == null ? "" : text) + "</" + tag + ">";
      out.push(
        '<span class="tbl-wrap"><table class="tbl"><thead><tr>' +
        head.map((c, idx) => cell("th", c, idx)).join("") +
        "</tr></thead><tbody>" +
        rows.map((r) => "<tr>" + head.map((_, idx) => cell("td", r[idx], idx)).join("") + "</tr>").join("") +
        "</tbody></table></span>"
      );
    } else if (lines[i].trim()) {
      out.push(seoEsc(lines[i].trim()));
    }
  }
  return out.join("<br>");
}
function seoYearLabel(year) {
  const y = Number(year);
  return y > 0 ? { bn: (SEO_YEAR_BN[y] || y) + " বর্ষ", en: (SEO_YEAR_EN[y] || y) + " Year" } : { bn: "", en: "" };
}
function seoShell({ title, description, path, body, jsonLd, noindex }) {
  const url = SITE_URL + path;
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>` : "";
  return `<!DOCTYPE html>
<html lang="bn"><head>
<meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${seoEsc(title)}</title>
<meta name="description" content="${seoEsc(description)}" />
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}" />
<link rel="canonical" href="${seoEsc(url)}" />
<meta name="theme-color" content="#1d6fd1" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<meta property="og:type" content="website" /><meta property="og:site_name" content="NU Study Hub" />
<meta property="og:title" content="${seoEsc(title)}" />
<meta property="og:description" content="${seoEsc(description)}" />
<meta property="og:url" content="${seoEsc(url)}" /><meta property="og:locale" content="bn_BD" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="${seoEsc(title)}" />
<meta name="twitter:description" content="${seoEsc(description)}" />
${ld}
<style>
body{font-family:'Hind Siliguri','Noto Sans Bengali','Inter',system-ui,sans-serif;background:#EEF4FB;color:#16283C;margin:0;line-height:1.75}
header{background:linear-gradient(135deg,#1D6FD1,#0B4F9E);color:#fff;padding:14px 16px}header a{color:#fff;text-decoration:none;font-weight:700}
header nav{max-width:860px;margin:6px auto 0;font-size:14px}header nav a{margin-right:14px;font-weight:500;opacity:.92}
.wrap{max-width:860px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:26px;line-height:1.4;color:#0B4F9E;margin:10px 0}h2{font-size:20px;color:#0B4F9E;margin:26px 0 8px}
.card{background:#fff;border:1px solid #D7E5F5;border-radius:14px;padding:14px 16px;margin:10px 0}
.card a{color:#1D6FD1;font-weight:600;text-decoration:none}.muted{color:#5A6B7D;font-size:14px}
.cta{display:inline-block;background:#1D6FD1;color:#fff!important;padding:11px 18px;border-radius:12px;font-weight:700;text-decoration:none;margin:8px 0}
ol.q li{margin:8px 0}.tbl-wrap{display:block;overflow-x:auto;margin:8px 0}table.tbl{border-collapse:collapse;min-width:60%;background:#fff}table.tbl th,table.tbl td{border:1px solid #C9BFA8;padding:6px 10px;font-size:14.5px;line-height:1.55}table.tbl th{background:#EFE9DA;font-weight:700}.crumb{font-size:14px;color:#5A6470}.crumb a{color:#B34A26;text-decoration:none}
footer{max-width:860px;margin:0 auto;padding:18px 16px 36px;font-size:13px;color:#5A6470;line-height:1.9}
footer a{color:#B34A26}
</style></head><body>
<header><div style="max-width:860px;margin:0 auto"><a href="/">NU Study Hub</a>
<nav><a href="/suggestion">সাজেশন</a><a href="/notice">নোটিশ</a><a href="/routine">রুটিন</a><a href="/result">রেজাল্ট</a><a href="/ssc-result">SSC রেজাল্ট</a><a href="/hsc-result">HSC রেজাল্ট</a><a href="/jobs">চাকরির বিজ্ঞপ্তি</a></nav></div></header>
<main class="wrap">${body}</main>
<footer>NU Study Hub জাতীয় বিশ্ববিদ্যালয়ের (National University, Bangladesh) অফিসিয়াল অ্যাপ নয়; অফিসিয়াল তথ্যের জন্য বিশ্ববিদ্যালয়ের ওয়েবসাইট দেখুন।<br>
<a href="/">হোম</a> · <a href="/suggestion">NU সাজেশন</a> · <a href="/notice">জাতীয় বিশ্ববিদ্যালয় নোটিশ</a> · <a href="/result">NU রেজাল্ট</a> · <a href="/ssc-result">SSC রেজাল্ট</a> · <a href="/hsc-result">HSC রেজাল্ট</a> · <a href="/privacy">গোপনীয়তা নীতি</a> · <a href="/terms">শর্তাবলি</a></footer>
</body></html>`;
}
function seoBreadcrumb(items) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name, item: SITE_URL + it.path,
    })),
  };
}
function seoCrumbHtml(items) {
  return `<p class="crumb">${items.map((it) => `<a href="${seoEsc(it.path)}">${seoEsc(it.name)}</a>`).join(" › ")}</p>`;
}
// Published materials whose subject is visible under at least one ACTIVE
// course (offering or legacy primary). Inactive-course content never
// leaks into SEO lists.
const SEO_ACTIVE_SUBJECT_SQL = `(
  EXISTS (
    SELECT 1 FROM subject_offerings o
    JOIN courses oc ON oc.id = o.course_id AND oc.is_active = 1
    JOIN departments od ON od.id = o.department_id AND od.is_active = 1
    WHERE o.subject_id = s.id
  )
  OR (
    NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id)
    AND EXISTS (SELECT 1 FROM courses pc WHERE pc.id = s.course_id AND pc.is_active = 1)
    AND EXISTS (SELECT 1 FROM departments pd WHERE pd.id = s.department_id AND pd.is_active = 1)
  )
)`;

async function seoPublishedMaterials(db, where, binds, limit) {
  const rows = await db.prepare(
    `SELECT m.id, m.subject_id, m.category, m.title_bn, m.description_bn, m.created_at,
            s.title_bn AS subject_bn, s.title_en AS subject_en, s.code AS subject_code,
            s.course_id, s.department_id, s.year_number
     FROM materials m JOIN subjects s ON s.id = m.subject_id
     WHERE m.is_published = 1 AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
       AND s.is_active = 1 AND ${SEO_ACTIVE_SUBJECT_SQL} ${where}
     ORDER BY m.created_at DESC LIMIT ${Number(limit) || 100}`
  ).bind(...(binds || [])).all().catch(() => ({ results: [] }));
  return rows.results || [];
}
function seoMaterialCards(materials) {
  if (!materials.length) return `<p class="muted">এই অংশের উপকরণ শীঘ্রই যোগ হবে। অ্যাপে চোখ রাখুন।</p>`;
  return materials.map((m) => {
    const cat = SEO_CATEGORY_NAMES[m.category] || [m.category, m.category];
    const course = seoCourseName(m.course_id);
    const dept = seoDeptName(m.department_id);
    const year = seoYearLabel(m.year_number);
    return `<div class="card"><a href="/material/${encodeURIComponent(m.id)}">${seoEsc(m.title_bn)}</a>
<div class="muted">${seoEsc(course.bn)}${year.bn ? " " + seoEsc(year.bn) : ""} · ${seoEsc(dept.bn)} · ${seoEsc(m.subject_bn || "")}${m.subject_code ? " (বিষয় কোড: " + seoEsc(m.subject_code) + ")" : ""} · ${seoEsc(cat[0])}</div></div>`;
  }).join("\n");
}
async function seoCourseList(db) {
  const rows = await db.prepare(
    `SELECT c.id, c.name, COUNT(DISTINCT m.id) AS material_count
     FROM courses c
     LEFT JOIN subjects s ON s.is_active = 1 AND (
       EXISTS (SELECT 1 FROM subject_offerings o WHERE o.subject_id = s.id AND o.course_id = c.id)
       OR (s.course_id = c.id AND NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id))
     )
     LEFT JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
       AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
     WHERE c.is_active = 1 GROUP BY c.id, c.name ORDER BY c.sort_order`
  ).all().catch(() => ({ results: [] }));
  return rows.results || [];
}
function seoCourseCards(courses) {
  // খালি কোর্স (০টি উপকরণ) লুকানো থাকে, app/web-এর খালি বিষয় লুকানোর নিয়মের মতো।
  return courses.filter((c) => Number(c.material_count) > 0).map((c) => {
    const n = seoCourseName(c.id, c.name);
    return `<div class="card"><a href="/course/${encodeURIComponent(c.id)}">${seoEsc(n.bn)} সাজেশন, বই ও বিগত সালের প্রশ্ন</a>
<div class="muted">${seoEsc(n.en)} Suggestion, Books &amp; Past Year Questions${Number(c.material_count) > 0 ? " · " + seoEsc(c.material_count) + "টি উপকরণ" : ""}</div></div>`;
  }).join("\n");
}
async function handleSeoPages(request, env, url, ctx) {
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const db = env.DB;
  await ensurePhase2Schema(db).catch(() => {});
  const yearNow = new Date().getFullYear();
  const html = (body, status) => new Response(body, {
    status: status || 200,
    headers: { ...HTML_HEADERS, "Cache-Control": "public, max-age=300" },
  });

  if (path === "/favicon.svg") {
    return new Response(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1D6FD1"/><text x="32" y="42" font-family="sans-serif" font-size="26" font-weight="bold" fill="#fff" text-anchor="middle">NU</text></svg>`,
      { status: 200, headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } }
    );
  }

  if (path === "/suggestion") {
    const [courses, latest] = await Promise.all([
      seoCourseList(db),
      seoPublishedMaterials(db, "AND m.category IN ('suggestion','super_suggestion','incourse')", [], 30),
    ]);
    const title = `NU সাজেশন ${yearNow} — অনার্স, ডিগ্রি ও মাস্টার্স সাজেশন | NU Study Hub`;
    const description = `জাতীয় বিশ্ববিদ্যালয়ের অনার্স সাজেশন, ডিগ্রি সাজেশন, প্রিলিমিনারি টু মাস্টার্স ও মাস্টার্স সাজেশন উত্তরসহ ফ্রি। Honours, Degree & Masters Suggestion ${yearNow} — সকল বিভাগ ও সকল বিষয়।`;
    const body = `<h1>NU সাজেশন ${yearNow} — জাতীয় বিশ্ববিদ্যালয়ের সকল কোর্সের সাজেশন</h1>
<p>অনার্স, ডিগ্রি (BA, BSS, BBS, BSc), প্রিলিমিনারি টু মাস্টার্স ও মাস্টার্স ফাইনাল — প্রতিটি কোর্স, বর্ষ ও বিভাগ অনুযায়ী সাজেশন, বই ও বিগত সালের প্রশ্ন উত্তরসহ ফ্রি পড়ুন। Honours Suggestion, Degree Suggestion ও Masters Suggestion সকল বিষয়ের জন্য।</p>
<p><a class="cta" href="/">অ্যাপে ফ্রি পড়ুন</a></p>
<h2>কোর্স অনুযায়ী সাজেশন</h2>${seoCourseCards(courses)}
<h2>সর্বশেষ সাজেশন</h2>${seoMaterialCards(latest)}`;
    return html(seoShell({ title, description, path, body }));
  }

  if (path === "/notice" || path === "/routine" || path === "/result") {
    await ensureV3Schema(env).catch(() => {});
    // Web visits also keep NU notice collection regular.
    await maybeFetchNuNoticesOpportunistic(env, ctx).catch(() => {});
    const catFilter = path === "/routine"
      ? " AND category = 'routine'"
      : path === "/result" ? " AND category = 'result'" : "";
    const notices = await db.prepare(
      `SELECT id, title, body, source_url, category, course_id, department_id, year_number, published_at, created_at
       FROM nu_notices WHERE status = 'published'${catFilter}
       ORDER BY COALESCE(published_at, created_at) DESC LIMIT 50`
    ).all().catch(() => ({ results: [] }));
    const eventTypeFilter = path === "/routine"
      ? " AND type = 'exam'"
      : path === "/result" ? " AND 1 = 0" : "";
    const events = await db.prepare(
      `SELECT id, type, title, course_id, department_id, year_number, event_date, body
       FROM exam_events WHERE date(event_date) >= date(?)${eventTypeFilter} ORDER BY event_date ASC LIMIT 50`
    ).bind(bdTodayStr()).all().catch(() => ({ results: [] }));
    const noticeCards = (notices.results || []).map((n) =>
      `<div class="card"><a href="/notice/${encodeURIComponent(n.id)}">${seoEsc(n.title)}</a>
<div class="muted">${seoEsc(String(n.published_at || n.created_at || "").slice(0, 10))}</div></div>`).join("\n");
    const eventCards = (events.results || []).map((e) => {
      const course = seoCourseName(e.course_id || "");
      const year = seoYearLabel(e.year_number);
      return `<div class="card"><b>${seoEsc(e.title)}</b>
<div class="muted">${seoEsc(course.bn)}${year.bn ? " " + seoEsc(year.bn) : ""} · তারিখ: ${seoEsc(String(e.event_date || "").slice(0, 10))}</div>
${e.body ? `<p>${seoEsc(truncateText(e.body, 500))}</p>` : ""}</div>`;
    }).join("\n");
    if (path === "/notice") {
      const title = `জাতীয় বিশ্ববিদ্যালয় নোটিশ — NU Notice, ফর্ম ফিলাপ ও পরীক্ষার খবর | NU Study Hub`;
      const description = `জাতীয় বিশ্ববিদ্যালয়ের সর্বশেষ নোটিশ (NU latest notice): পরীক্ষার রুটিন, ফর্ম ফিলাপ (form fill up), রেজাল্ট ও ভর্তির খবর। অ্যাপে নিজের কোর্সের নোটিশের notification পান।`;
      const body = `<h1>জাতীয় বিশ্ববিদ্যালয় নোটিশ (NU Notice)</h1>
<p>অনার্স, ডিগ্রি, প্রিলিমিনারি টু মাস্টার্স ও মাস্টার্সের পরীক্ষার রুটিন, ফরম পূরণের শেষ তারিখ, রেজাল্ট প্রকাশ ও অন্যান্য অফিসিয়াল নোটিশ এখানে পাবেন। অ্যাপ ব্যবহার করলে শুধু নিজের কোর্স ও বিভাগের নোটিশের push notification পাবেন।</p>
<p><a class="cta" href="/">অ্যাপে নোটিশের alert চালু করুন</a></p>
${noticeCards ? `<h2>সর্বশেষ নোটিশ</h2>${noticeCards}` : ""}
${eventCards ? `<h2>আসন্ন পরীক্ষা ও ফর্ম ফিলাপের তারিখ</h2>${eventCards}` : ""}`;
      return html(seoShell({
        title, description, path, body,
        noindex: !noticeCards && !eventCards,
      }));
    }
    if (path === "/routine") {
      const title = `অনার্স ও ডিগ্রি পরীক্ষার রুটিন ${yearNow} — NU Exam Routine | NU Study Hub`;
      const description = `জাতীয় বিশ্ববিদ্যালয়ের অনার্স পরীক্ষার রুটিন, ডিগ্রি পরীক্ষার রুটিন ও মাস্টার্স পরীক্ষার সময়সূচি (Honours & Degree Exam Routine ${yearNow})। রুটিন প্রকাশ হলেই অ্যাপে notification পান।`;
      const body = `<h1>পরীক্ষার রুটিন ${yearNow} — অনার্স, ডিগ্রি ও মাস্টার্স</h1>
<p>জাতীয় বিশ্ববিদ্যালয়ের অনার্স ১ম, ২য়, ৩য় ও ৪র্থ বর্ষ, ডিগ্রি ১ম, ২য় ও ৩য় বর্ষ এবং মাস্টার্স পরীক্ষার রুটিন (exam schedule) প্রকাশ হলেই এখানে ও অ্যাপে জানতে পারবেন।</p>
<p><a class="cta" href="/">অ্যাপে রুটিনের alert পান</a></p>
${eventCards ? `<h2>আসন্ন পরীক্ষার তারিখ</h2>${eventCards}` : ""}
${noticeCards ? `<h2>রুটিন সংক্রান্ত সর্বশেষ নোটিশ</h2>${noticeCards}` : ""}`;
      return html(seoShell({
        title, description, path, body,
        noindex: !noticeCards && !eventCards,
      }));
    }
    const title = `NU Result, SSC Result ও HSC Result ${yearNow} — রেজাল্ট দেখার নিয়ম | NU Study Hub`;
    const description = `জাতীয় বিশ্ববিদ্যালয়ের অনার্স, ডিগ্রি ও মাস্টার্স রেজাল্ট (NU Result), SSC/দাখিল রেজাল্ট (SSC Result) ও HSC/Intermediate/আলিম রেজাল্ট (HSC Result) অফিসিয়াল সাইটে দেখার নিয়ম। রেজাল্ট প্রকাশ হলেই অ্যাপে notification পান।`;
    const body = `<h1>রেজাল্ট — NU Result, SSC Result ও HSC Result ${yearNow}</h1>
<h2>জাতীয় বিশ্ববিদ্যালয় রেজাল্ট (NU Result)</h2>
<p>অনার্স, ডিগ্রি ও মাস্টার্সের রেজাল্ট প্রকাশ হলে অফিসিয়াল ওয়েবসাইট <a href="https://results.nu.ac.bd/" rel="noopener">results.nu.ac.bd</a>-এ রোল ও রেজিস্ট্রেশন নম্বর দিয়ে মার্কশিটসহ রেজাল্ট দেখা যায়। NU Study Hub অ্যাপে রেজাল্ট প্রকাশের খবর push notification-এ পাবেন এবং অ্যাপের ভেতরেই অফিসিয়াল রেজাল্ট পেজ খুলতে পারবেন। CGPA হিসাবের calculator-ও অ্যাপে আছে।</p>
<h2>SSC রেজাল্ট (SSC / Dakhil Result)</h2>
<p>SSC ও দাখিল পরীক্ষার রেজাল্ট শিক্ষা বোর্ডের অফিসিয়াল ওয়েবসাইট <a href="https://educationboardresults.gov.bd/" rel="noopener">educationboardresults.gov.bd</a> ও <a href="https://eduboardresults.gov.bd/" rel="noopener">eduboardresults.gov.bd</a>-এ বোর্ড, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে দেখা যায়। বিস্তারিত নিয়ম: <a href="/ssc-result">SSC রেজাল্ট দেখার নিয়ম</a>।</p>
<h2>HSC রেজাল্ট (HSC / Intermediate / Alim Result)</h2>
<p>HSC (Intermediate) ও আলিম পরীক্ষার রেজাল্টও একই অফিসিয়াল বোর্ড ওয়েবসাইট <a href="https://educationboardresults.gov.bd/" rel="noopener">educationboardresults.gov.bd</a>-এ বোর্ড, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে মার্কশিটসহ দেখা যায়। বিস্তারিত নিয়ম: <a href="/hsc-result">HSC রেজাল্ট দেখার নিয়ম</a>।</p>
<p>সব রেজাল্ট অফিসিয়াল সাইট থেকে আসে; রেজাল্ট প্রকাশের দিন অফিসিয়াল সার্ভার slow হলে রেজাল্ট দেখতেও সময় লাগতে পারে।</p>
<p><a class="cta" href="/">অ্যাপে রেজাল্টের alert পান</a></p>
${noticeCards ? `<h2>রেজাল্ট সংক্রান্ত সর্বশেষ নোটিশ</h2>${noticeCards}` : ""}`;
    return html(seoShell({ title, description, path, body }));
  }

  if (path === "/ssc-result" || path === "/hsc-result") {
    const isSsc = path === "/ssc-result";
    const examBn = isSsc ? "SSC (এসএসসি) ও দাখিল" : "HSC (এইচএসসি / Intermediate) ও আলিম";
    const examEn = isSsc ? "SSC Result" : "HSC Result";
    const title = `${examEn} ${yearNow} — ${examBn} রেজাল্ট দেখার নিয়ম | NU Study Hub`;
    const description = isSsc
      ? `SSC রেজাল্ট ${yearNow} (SSC/Dakhil Result) অফিসিয়াল বোর্ড ওয়েবসাইট educationboardresults.gov.bd-এ বোর্ড, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে মার্কশিটসহ দেখার নিয়ম। সকল শিক্ষা বোর্ডের SSC result এক জায়গায়।`
      : `HSC রেজাল্ট ${yearNow} (HSC/Intermediate/Alim Result) অফিসিয়াল বোর্ড ওয়েবসাইট educationboardresults.gov.bd-এ বোর্ড, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে মার্কশিটসহ দেখার নিয়ম। সকল শিক্ষা বোর্ডের HSC result এক জায়গায়।`;
    const body = `<h1>${examEn} ${yearNow} — ${examBn} রেজাল্ট</h1>
<p>${examBn} পরীক্ষার রেজাল্ট প্রকাশ হলে শিক্ষা বোর্ডের অফিসিয়াল ওয়েবসাইট থেকে রোল ও রেজিস্ট্রেশন নম্বর দিয়ে বিষয়ভিত্তিক গ্রেডসহ রেজাল্ট (মার্কশিট) দেখা যায়। রেজাল্ট শুধু অফিসিয়াল সাইটেই পাওয়া যায়; অন্য কোনো সাইটে রোল/রেজিস্ট্রেশন নম্বর দেবেন না।</p>
<h2>অফিসিয়াল ওয়েবসাইটে রেজাল্ট দেখার নিয়ম</h2>
<ol>
<li>অফিসিয়াল সাইট খুলুন: <a href="https://educationboardresults.gov.bd/" rel="noopener">educationboardresults.gov.bd</a> অথবা <a href="https://eduboardresults.gov.bd/" rel="noopener">eduboardresults.gov.bd</a> (নিজের শিক্ষা বোর্ডের ওয়েবসাইটেও রেজাল্ট পাওয়া যায়)।</li>
<li>পরীক্ষা বেছে নিন: ${isSsc ? "SSC/Dakhil/Equivalent" : "HSC/Alim/Equivalent"}।</li>
<li>পরীক্ষার সাল ও নিজের শিক্ষা বোর্ড (ঢাকা, রাজশাহী, কুমিল্লা, যশোর, চট্টগ্রাম, বরিশাল, সিলেট, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা বা কারিগরি) বেছে নিন।</li>
<li>Result type-এ Individual/Detailed Result রেখে রোল নম্বর ও রেজিস্ট্রেশন নম্বর বসান, captcha পূরণ করে Submit করুন।</li>
</ol>
<p>রেজাল্ট প্রকাশের দিন অফিসিয়াল সার্ভারে ভিড় থাকে, সাইট slow হতে পারে — কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন। বোর্ড চ্যালেঞ্জ (খাতা পুনঃনিরীক্ষণ) করতে হলে রেজাল্ট প্রকাশের পর বোর্ডের নোটিশ অনুযায়ী অফিসিয়াল সাইটেই আবেদন করতে হয়।</p>
<h2>আরও রেজাল্ট</h2>
<p><a href="/result">NU Result — জাতীয় বিশ্ববিদ্যালয় রেজাল্ট</a> · <a href="${isSsc ? "/hsc-result" : "/ssc-result"}">${isSsc ? "HSC রেজাল্ট (Intermediate Result)" : "SSC রেজাল্ট"}</a></p>
<p>${isSsc ? "SSC পাসের পর HSC-তে ভর্তি ও পড়াশোনার জন্য" : "HSC পাসের পর জাতীয় বিশ্ববিদ্যালয়ে অনার্স/ডিগ্রি ভর্তি ও পড়াশোনার জন্য"} NU Study Hub অ্যাপে বই, সাজেশন ও বিগত সালের প্রশ্ন উত্তরসহ ফ্রি পাবেন।</p>
<p><a class="cta" href="/">অ্যাপে ফ্রি পড়ুন</a></p>`;
    return html(seoShell({
      title, description, path, body,
      jsonLd: seoBreadcrumb([{ name: "হোম", path: "/" }, { name: "রেজাল্ট", path: "/result" }, { name: examEn, path }]),
    }));
  }

  const noticeMatch = path.match(/^\/notice\/([^/]+)$/);
  if (noticeMatch) {
    await ensureV3Schema(env).catch(() => {});
    const n = await db.prepare(
      `SELECT id, title, body, source_url, category, course_id, department_id, year_number, published_at, created_at
       FROM nu_notices WHERE id = ? AND status = 'published'`
    ).bind(decodeId(noticeMatch[1])).first().catch(() => null);
    if (!n) return null;
    const course = n.course_id ? seoCourseName(n.course_id) : null;
    const year = seoYearLabel(n.year_number);
    const title = `${n.title} | জাতীয় বিশ্ববিদ্যালয় নোটিশ — NU Study Hub`;
    const description = truncateText(String(n.body || n.title).replace(/\s+/g, " "), 155);
    const body = `${seoCrumbHtml([{ name: "হোম", path: "/" }, { name: "নোটিশ", path: "/notice" }, { name: n.title, path }])}
<h1>${seoEsc(n.title)}</h1>
<p class="muted">${course ? seoEsc(course.bn) + (year.bn ? " " + seoEsc(year.bn) : "") + " · " : ""}${seoEsc(String(n.published_at || n.created_at || "").slice(0, 10))}</p>
${n.body ? `<p>${seoEsc(n.body).replace(/\n/g, "<br>")}</p>` : ""}
${n.source_url ? `<p>মূল নোটিশ: <a href="${seoEsc(n.source_url)}" rel="noopener">${seoEsc(n.source_url)}</a></p>` : ""}
<p><a class="cta" href="/">অ্যাপে নিজের কোর্সের নোটিশের alert পান</a></p>`;
    return html(seoShell({
      title, description, path, body,
      jsonLd: seoBreadcrumb([{ name: "হোম", path: "/" }, { name: "নোটিশ", path: "/notice" }, { name: n.title, path }]),
    }));
  }

  if (path === "/jobs") {
    await ensureV3Schema(env).catch(() => {});
    await maybeFetchGovJobsOpportunistic(env, ctx).catch(() => {});
    const jobs = await db.prepare(
      `SELECT id, title, organization, deadline, apply_url, body, created_at, source_url
       FROM job_circulars
       WHERE COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'
         AND (deadline IS NULL OR TRIM(deadline) = '' OR date(deadline) >= date(?))
       ORDER BY (deadline IS NULL OR TRIM(deadline) = '') ASC, deadline ASC LIMIT 50`
    ).bind(bdTodayStr()).all().catch(() => ({ results: [] }));
    const cards = (jobs.results || []).map((j) =>
      `<div class="card"><b>${seoEsc(j.title)}</b>
<div class="muted">${seoEsc(j.organization || "")}${j.deadline ? " · শেষ তারিখ: " + seoEsc(String(j.deadline).slice(0, 10)) : ""}</div>
${j.body ? `<p>${seoEsc(truncateText(j.body, 600))}</p>` : ""}
${j.apply_url ? `<p><a href="${seoEsc(j.apply_url)}" rel="noopener">আবেদনের link (অফিসিয়াল)</a></p>` : ""}</div>`).join("\n")
      || "";
    const title = `সরকারি চাকরির বিজ্ঞপ্তি — জাতীয় বিশ্ববিদ্যালয়ের শিক্ষার্থীদের জন্য সরকারি চাকরি | NU Study Hub`;
    const description = `মাস্টার্স ও ডিগ্রি পাস শিক্ষার্থীদের জন্য সর্বশেষ সরকারি চাকরির বিজ্ঞপ্তি, আবেদনের শেষ তারিখ ও অফিসিয়াল link।`;
    const body = `<h1>সরকারি চাকরির বিজ্ঞপ্তি</h1><p>জাতীয় বিশ্ববিদ্যালয়ের মাস্টার্স ও ডিগ্রি পাস শিক্ষার্থীদের উপযোগী সরকারি চাকরির বিজ্ঞপ্তি — শুধু অফিসিয়াল উৎস (BPSC, Teletalk Alljobs, মন্ত্রণালয়/অধিদপ্তর) থেকে যাচাই করে প্রকাশিত।</p>${cards}`;
    return html(seoShell({ title, description, path, body, noindex: !cards }));
  }

  const courseMatch = path.match(/^\/course\/([^/]+)(?:\/([^/]+))?$/);
  if (courseMatch) {
    const courseId = decodeId(courseMatch[1]);
    const deptId = courseMatch[2] ? decodeId(courseMatch[2]) : null;
    const courseRow = await db.prepare("SELECT id, name FROM courses WHERE id = ? AND is_active = 1")
      .bind(courseId).first().catch(() => null);
    if (!courseRow) return null;
    const course = seoCourseName(courseId, courseRow.name);
    let dept = null, deptRow = null;
    if (deptId) {
      deptRow = await db.prepare("SELECT id, name_bn, name_en FROM departments WHERE id = ? AND is_active = 1")
        .bind(deptId).first().catch(() => null);
      if (!deptRow) return null;
      dept = seoDeptName(deptId, deptRow);
    }
    const subjectSql = (fromSql, whereSql) => `
      SELECT s.id, s.code, s.title_bn, s.title_en,
             ${fromSql === "offering" ? "o.year_number, o.department_id" : "s.year_number, s.department_id"},
             COUNT(DISTINCT m.id) AS material_count
      FROM ${fromSql === "offering"
        ? "subject_offerings o JOIN subjects s ON s.id = o.subject_id AND s.is_active = 1"
        : "subjects s"}
      JOIN departments d ON d.id = ${fromSql === "offering" ? "o.department_id" : "s.department_id"} AND d.is_active = 1
      LEFT JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
        AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
      WHERE ${whereSql}
      GROUP BY s.id, ${fromSql === "offering" ? "o.year_number, o.department_id" : "s.year_number, s.department_id"}
      HAVING material_count > 0`;
    const [offeringSubjects, primarySubjects] = await Promise.all([
      db.prepare(subjectSql("offering",
        `o.course_id = ? ${deptId ? "AND o.department_id = ?" : ""}`))
        .bind(...(deptId ? [courseId, deptId] : [courseId])).all().catch(() => ({ results: [] })),
      db.prepare(subjectSql("primary",
        `s.is_active = 1 AND s.course_id = ? ${deptId ? "AND s.department_id = ?" : ""}
         AND NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id)`))
        .bind(...(deptId ? [courseId, deptId] : [courseId])).all().catch(() => ({ results: [] })),
    ]);
    const subjectSeen = new Set();
    const subjects = { results: [...(offeringSubjects.results || []), ...(primarySubjects.results || [])]
      .filter((s) => {
        const key = s.id + "|" + s.year_number + "|" + s.department_id;
        if (subjectSeen.has(key)) return false;
        subjectSeen.add(key);
        return true;
      })
      .sort((a, b) => (a.year_number - b.year_number) || String(a.code || "").localeCompare(String(b.code || ""))) };
    const materials = await seoPublishedMaterials(
      db,
      `AND (EXISTS (SELECT 1 FROM subject_offerings o
                   WHERE o.subject_id = s.id AND o.course_id = ?
                   ${deptId ? "AND o.department_id = ?" : ""})
            OR (s.course_id = ? ${deptId ? "AND s.department_id = ?" : ""}
                AND NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id)))`,
      deptId ? [courseId, deptId, courseId, deptId] : [courseId, courseId], 60);
    // Empty course/department page = real 404, never a thin indexable page.
    if (!(subjects.results || []).length && !materials.length) return null;
    const subjectCards = (subjects.results || []).map((s) => {
      const year = seoYearLabel(s.year_number);
      const d = seoDeptName(s.department_id);
      return `<div class="card"><a href="/subject/${encodeURIComponent(s.id)}">${seoEsc(s.title_bn)} সাজেশন ও প্রশ্ন</a>
<div class="muted">${year.bn ? seoEsc(year.bn) + " · " : ""}${seoEsc(d.bn)}${s.code ? " · বিষয় কোড: " + seoEsc(s.code) : ""} · ${seoEsc(s.material_count)}টি উপকরণ</div></div>`;
    }).join("\n");
    const headBn = dept ? `${course.bn} ${dept.bn} বিভাগের সাজেশন ${yearNow}` : `${course.bn} সাজেশন ${yearNow} — সকল বিভাগ ও সকল বিষয়`;
    const headEn = dept ? `${course.en} ${dept.en} Department All Subject Suggestion ${yearNow}` : `${course.en} Suggestion ${yearNow} All Subjects`;
    const title = `${headBn} | ${headEn} — NU Study Hub`;
    const description = `জাতীয় বিশ্ববিদ্যালয়ের ${course.bn}${dept ? " " + dept.bn + " বিভাগের" : ""} সাজেশন, বই ও বিগত সালের প্রশ্ন উত্তরসহ ফ্রি। ${headEn} with answers, free.`;
    const crumbs = [{ name: "হোম", path: "/" }, { name: "সাজেশন", path: "/suggestion" },
      { name: course.bn, path: "/course/" + courseId }];
    if (dept) crumbs.push({ name: dept.bn, path });
    const body = `${seoCrumbHtml(crumbs)}
<h1>${seoEsc(headBn)}</h1>
<p>${seoEsc(headEn)} — জাতীয় বিশ্ববিদ্যালয়ের ${seoEsc(course.bn)}${dept ? " " + seoEsc(dept.bn) + " বিভাগের" : ""} শিক্ষার্থীদের জন্য বই, চূড়ান্ত সাজেশন, বিগত সালের প্রশ্নব্যাংক ও মডেল টেস্ট উত্তরসহ ফ্রি।</p>
<p><a class="cta" href="/">অ্যাপে ফ্রি পড়ুন</a></p>
${subjectCards ? `<h2>বিষয় অনুযায়ী সাজেশন ও বই</h2>${subjectCards}` : ""}
<h2>সর্বশেষ উপকরণ</h2>${seoMaterialCards(materials)}`;
    return html(seoShell({ title, description, path, body, jsonLd: seoBreadcrumb(crumbs) }));
  }

  const subjectMatch = path.match(/^\/subject\/([^/]+)$/);
  if (subjectMatch) {
    const s = await db.prepare(
      `SELECT id, code, title_bn, title_en, course_id, department_id, year_number
       FROM subjects WHERE id = ? AND is_active = 1`
    ).bind(decodeId(subjectMatch[1])).first().catch(() => null);
    if (!s) return null;
    const materials = await seoPublishedMaterials(db, "AND m.subject_id = ?", [s.id], 60);
    if (!materials.length) return null;
    const offeringRows = await db.prepare(
      `SELECT o.course_id, o.department_id, o.year_number FROM subject_offerings o
       JOIN courses c ON c.id = o.course_id AND c.is_active = 1
       JOIN departments d ON d.id = o.department_id AND d.is_active = 1
       WHERE o.subject_id = ?`
    ).bind(s.id).all().catch(() => ({ results: [] }));
    const offeringCourses = [...new Set((offeringRows.results || []).map((o) => o.course_id))];
    const course = seoCourseName(s.course_id);
    const courseNamesBn = offeringCourses.length
      ? offeringCourses.map((id) => seoCourseName(id).bn).join(" ও ")
      : course.bn;
    const deptRow = await db.prepare("SELECT id, name_bn, name_en FROM departments WHERE id = ?")
      .bind(s.department_id).first().catch(() => null);
    const dept = seoDeptName(s.department_id, deptRow);
    const year = seoYearLabel(s.year_number);
    const title = `${s.title_bn} সাজেশন ${yearNow} | ${course.bn}${year.bn ? " " + year.bn : ""} ${dept.bn}${s.code ? " | বিষয় কোড: " + s.code : ""} — NU Study Hub`;
    const description = `${course.bn}${year.bn ? " " + year.bn : ""} ${dept.bn} বিভাগের ${s.title_bn} (${s.title_en || s.title_bn}) সাজেশন, বই ও বিগত সালের প্রশ্ন উত্তরসহ ফ্রি। ${course.en} ${year.en} ${dept.en} ${s.title_en || ""} Suggestion ${yearNow}${s.code ? ", Subject Code: " + s.code : ""}.`;
    const crumbs = [{ name: "হোম", path: "/" }, { name: "সাজেশন", path: "/suggestion" },
      { name: course.bn, path: "/course/" + s.course_id },
      { name: dept.bn, path: "/course/" + s.course_id + "/" + s.department_id },
      { name: s.title_bn, path }];
    const body = `${seoCrumbHtml(crumbs)}
<h1>${seoEsc(s.title_bn)} সাজেশন ${yearNow}</h1>
<p class="muted">${seoEsc(courseNamesBn)}${year.bn ? " " + seoEsc(year.bn) : ""} · ${seoEsc(dept.bn)} বিভাগ${s.code ? " · বিষয় কোড: " + seoEsc(s.code) : ""}${s.title_en ? " · " + seoEsc(s.title_en) : ""}</p>
<p>এই বিষয়ের বই, সাজেশন ও বিগত সালের প্রশ্ন নিচে দেওয়া হলো। প্রতিটি উপকরণের প্রশ্নগুলো এখানে দেখতে পারবেন, উত্তরসহ পুরোটা অ্যাপে ফ্রি পড়া যাবে।</p>
<p><a class="cta" href="/">অ্যাপে উত্তরসহ ফ্রি পড়ুন</a></p>
${seoMaterialCards(materials)}`;
    return html(seoShell({ title, description, path, body, jsonLd: seoBreadcrumb(crumbs) }));
  }

  const materialMatch = path.match(/^\/material\/([^/]+)$/);
  if (materialMatch) {
    const m = await db.prepare(
      `SELECT m.id, m.subject_id, m.category, m.title_bn, m.description_bn, m.created_at,
              s.title_bn AS subject_bn, s.title_en AS subject_en, s.code AS subject_code,
              s.course_id, s.department_id, s.year_number
       FROM materials m JOIN subjects s ON s.id = m.subject_id
       WHERE m.id = ? AND m.is_published = 1 AND s.is_active = 1
         AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
         AND ${SEO_ACTIVE_SUBJECT_SQL}`
    ).bind(decodeId(materialMatch[1])).first().catch(() => null);
    if (!m) return null;
    const chapters = await db.prepare(
      "SELECT id, chapter_number, title_bn, intro_bn FROM material_chapters WHERE material_id = ? ORDER BY chapter_number"
    ).bind(m.id).all().catch(() => ({ results: [] }));
    // Correction 40: past-paper page shows only the one-line দ্রষ্টব্য from
    // the chapter header (examNote), repeats stripped by cleanExamNote.
    let seoExamNote = "";
    if (m.category === "past_question") {
      for (const c of chapters.results || []) {
        try {
          const meta = JSON.parse(String(c.intro_bn || "").trim() || "{}");
          if (meta && typeof meta === "object" && meta.examNote) {
            seoExamNote = cleanExamNote(meta.examNote);
            break;
          }
        } catch { /* intro is plain text for non-paper chapters */ }
      }
      if (!seoExamNote) seoExamNote = cleanExamNote("");
    }
    const qaPages = await db.prepare(
      `SELECT p.chapter_id, p.section_part, p.page_number, p.qa_json
       FROM material_qa_pages p JOIN material_chapters c ON c.id = p.chapter_id
       WHERE c.material_id = ? ORDER BY c.chapter_number, p.section_part, p.page_number`
    ).bind(m.id).all().catch(() => ({ results: [] }));
    const partNames = { partA: "ক বিভাগ", partB: "খ বিভাগ", partC: "গ বিভাগ" };
    const chapterTitle = {};
    for (const c of chapters.results || []) chapterTitle[c.id] = c.title_bn;
    let questionCount = 0;
    const sections = [];
    for (const page of qaPages.results || []) {
      let items = [];
      try { items = JSON.parse(page.qa_json || "[]"); } catch { items = []; }
      if (!Array.isArray(items)) continue;
      // QUESTIONS ONLY. item.answer is never read into the page.
      const questions = items.map((it) => String((it && it.question) || "").trim()).filter(Boolean);
      if (!questions.length) continue;
      questionCount += questions.length;
      if (questionCount > 400) break;
      const head = [chapterTitle[page.chapter_id], partNames[page.section_part] || ""].filter(Boolean).join(" — ");
      sections.push(`${head ? `<h2>${seoEsc(head)}</h2>` : ""}<ol class="q">${questions.map((q) => `<li>${seoRichText(q)}</li>`).join("")}</ol>`);
    }
    const course = seoCourseName(m.course_id);
    const matOfferingRows = await db.prepare(
      `SELECT o.course_id FROM subject_offerings o
       JOIN courses c ON c.id = o.course_id AND c.is_active = 1
       WHERE o.subject_id = ?`
    ).bind(m.subject_id).all().catch(() => ({ results: [] }));
    const matCourseNamesBn = [...new Set((matOfferingRows.results || []).map((o) => o.course_id))]
      .map((id) => seoCourseName(id).bn).join(" ও ") || course.bn;
    const deptRow = await db.prepare("SELECT id, name_bn, name_en FROM departments WHERE id = ?")
      .bind(m.department_id).first().catch(() => null);
    const dept = seoDeptName(m.department_id, deptRow);
    const year = seoYearLabel(m.year_number);
    const cat = SEO_CATEGORY_NAMES[m.category] || [m.category, m.category];
    const title = `${m.title_bn} | ${course.bn}${year.bn ? " " + year.bn : ""} ${dept.bn} ${cat[0]} — NU Study Hub`;
    const description = truncateText(
      `${course.bn}${year.bn ? " " + year.bn : ""} ${dept.bn} বিভাগের ${m.subject_bn} ${cat[0]}: ${m.title_bn}। প্রশ্নগুলো এখানে, উত্তরসহ পুরোটা অ্যাপে ফ্রি। ${course.en} ${year.en} ${dept.en} ${m.subject_en || ""} ${cat[1]} with answers.`,
      300);
    const crumbs = [{ name: "হোম", path: "/" }, { name: "সাজেশন", path: "/suggestion" },
      { name: course.bn, path: "/course/" + m.course_id },
      { name: m.subject_bn || dept.bn, path: "/subject/" + m.subject_id },
      { name: m.title_bn, path }];
    const body = `${seoCrumbHtml(crumbs)}
<h1>${seoEsc(m.title_bn)}</h1>
<p class="muted">${seoEsc(matCourseNamesBn)}${year.bn ? " " + seoEsc(year.bn) : ""} · ${seoEsc(dept.bn)} বিভাগ · ${seoEsc(m.subject_bn || "")}${m.subject_code ? " (বিষয় কোড: " + seoEsc(m.subject_code) + ")" : ""} · ${seoEsc(cat[0])}</p>
${seoExamNote ? `<p class="muted">${seoEsc(seoExamNote)}</p>` : ""}
${m.description_bn ? `<p>${seoEsc(m.description_bn)}</p>` : ""}
<p>নিচে এই উপকরণের প্রশ্নগুলো দেওয়া হলো। উত্তরসহ পুরোটা NU Study Hub অ্যাপে ফ্রি পড়তে পারবেন।</p>
<p><a class="cta" href="/">অ্যাপে উত্তরসহ ফ্রি পড়ুন</a></p>
${sections.join("\n") || `<p class="muted">এই উপকরণটি অ্যাপে পড়ুন।</p>`}`;
    return html(seoShell({
      title, description, path, body,
      noindex: questionCount === 0 && !m.description_bn,
      jsonLd: {
        "@context": "https://schema.org", "@graph": [
          seoBreadcrumb(crumbs),
          { "@type": "LearningResource", name: m.title_bn, inLanguage: "bn",
            educationalLevel: `${course.en} ${year.en}`.trim(), about: m.subject_en || m.subject_bn || "",
            url: SITE_URL + path, isAccessibleForFree: true },
        ],
      },
    }));
  }

  return null;
}

async function renderSitemapXml(env) {
  const urls = [
    { path: "/", freq: "daily", pri: "1.0" },
    { path: "/suggestion", freq: "daily", pri: "0.9" },
    { path: "/result", freq: "daily", pri: "0.8" },
    { path: "/ssc-result", freq: "weekly", pri: "0.7" },
    { path: "/hsc-result", freq: "weekly", pri: "0.7" },
    { path: "/privacy", freq: "monthly", pri: "0.5" },
    { path: "/terms", freq: "monthly", pri: "0.5" },
    { path: "/delete-account", freq: "monthly", pri: "0.3" },
  ];
  try {
    const db = env.DB;
    await ensurePhase2Schema(db).catch(() => {});
    await ensureV3Schema(env).catch(() => {});
    const [courses, deptPairs, subjects, materials, notices, jobsCount, routineCount] = await Promise.all([
      db.prepare(
        `SELECT DISTINCT id FROM (
           SELECT o.course_id AS id FROM subject_offerings o
           JOIN courses c ON c.id = o.course_id AND c.is_active = 1
           JOIN departments d ON d.id = o.department_id AND d.is_active = 1
           JOIN subjects s ON s.id = o.subject_id AND s.is_active = 1
           JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
             AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           UNION
           SELECT s.course_id AS id FROM subjects s
           JOIN courses c ON c.id = s.course_id AND c.is_active = 1
           JOIN departments d ON d.id = s.department_id AND d.is_active = 1
           JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
             AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           WHERE s.is_active = 1
             AND NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id)
         )`).all(),
      db.prepare(
        `SELECT DISTINCT course_id, department_id FROM (
           SELECT o.course_id, o.department_id FROM subject_offerings o
           JOIN courses c ON c.id = o.course_id AND c.is_active = 1
           JOIN departments d ON d.id = o.department_id AND d.is_active = 1
           JOIN subjects s ON s.id = o.subject_id AND s.is_active = 1
           JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
             AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           UNION
           SELECT s.course_id, s.department_id FROM subjects s
           JOIN courses c ON c.id = s.course_id AND c.is_active = 1
           JOIN departments d ON d.id = s.department_id AND d.is_active = 1
           JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
             AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           WHERE s.is_active = 1
             AND NOT EXISTS (SELECT 1 FROM subject_offerings o2 WHERE o2.subject_id = s.id)
         )`).all(),
      db.prepare(
        `SELECT DISTINCT s.id FROM subjects s
         JOIN materials m ON m.subject_id = s.id AND m.is_published = 1
           AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
         WHERE s.is_active = 1 AND ${SEO_ACTIVE_SUBJECT_SQL}`).all(),
      db.prepare(
        `SELECT m.id, COALESCE(m.updated_at, m.created_at) AS created_at
         FROM materials m JOIN subjects s ON s.id = m.subject_id AND s.is_active = 1
         WHERE m.is_published = 1 AND COALESCE(NULLIF(TRIM(m.status), ''), 'published') = 'published'
           AND ${SEO_ACTIVE_SUBJECT_SQL}
         ORDER BY m.created_at DESC LIMIT 5000`).all(),
      db.prepare(
        `SELECT id, COALESCE(published_at, created_at) AS d FROM nu_notices
         WHERE status = 'published' ORDER BY d DESC LIMIT 1000`).all().catch(() => ({ results: [] })),
      db.prepare(
        `SELECT COUNT(*) AS total FROM job_circulars
         WHERE COALESCE(NULLIF(TRIM(status), ''), 'published') = 'published'
           AND (deadline IS NULL OR TRIM(deadline) = '' OR date(deadline) >= date(?))`
      ).bind(bdTodayStr()).first().catch(() => null),
      db.prepare(
        `SELECT COUNT(*) AS total FROM nu_notices
         WHERE status = 'published' AND category = 'routine'`
      ).first().catch(() => null),
    ]);
    if ((notices.results || []).length) {
      urls.push({ path: "/notice", freq: "daily", pri: "0.9" });
    }
    if (Number(routineCount?.total || 0) > 0) {
      urls.push({ path: "/routine", freq: "daily", pri: "0.8" });
    }
    if (Number(jobsCount?.total || 0) > 0) {
      urls.push({ path: "/jobs", freq: "weekly", pri: "0.6" });
    }
    for (const r of courses.results || []) urls.push({ path: "/course/" + encodeURIComponent(r.id), freq: "weekly", pri: "0.8" });
    for (const r of deptPairs.results || []) urls.push({ path: "/course/" + encodeURIComponent(r.course_id) + "/" + encodeURIComponent(r.department_id), freq: "weekly", pri: "0.7" });
    for (const r of subjects.results || []) urls.push({ path: "/subject/" + encodeURIComponent(r.id), freq: "weekly", pri: "0.7" });
    for (const r of materials.results || []) urls.push({ path: "/material/" + encodeURIComponent(r.id), freq: "weekly", pri: "0.6", lastmod: String(r.created_at || "").slice(0, 10) });
    for (const r of notices.results || []) urls.push({ path: "/notice/" + encodeURIComponent(r.id), freq: "weekly", pri: "0.6", lastmod: String(r.d || "").slice(0, 10) });
  } catch { /* static part still served */ }
  const body = urls.map((u) =>
    `  <url><loc>${seoEsc(SITE_URL + u.path)}</loc>${u.lastmod ? `<lastmod>${seoEsc(u.lastmod)}</lastmod>` : ""}<changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}


export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env, ctx);
    }
    const legalPath = url.pathname.replace(/\/+$/, '') || '/';
    if (LEGAL_PAGES[legalPath]) {
      return new Response(LEGAL_PAGES[legalPath], { status: 200, headers: HTML_HEADERS });
    }
    if (url.pathname === '/robots.txt') {
      return new Response(ROBOTS_TXT, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(await renderSitemapXml(env), {
        status: 200,
        headers: { 'Content-Type': 'application/xml; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    if (url.pathname === '/app-ads.txt') {
      return new Response(APP_ADS_TXT, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    const seoResponse = await handleSeoPages(request, env, url, ctx).catch(() => null);
    if (seoResponse) return seoResponse;
    if (url.pathname === '/admin/import' || url.pathname === '/admin/import/') {
      return new Response(ADMIN_IMPORT_HTML, {
        status: 200,
        headers: {
          ...HTML_HEADERS,
          'X-Robots-Tag': 'noindex, nofollow',
          // Import page fetches the book JSON from the ?src= URL (https only).
          'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'",
        },
      });
    }
    if (url.pathname === '/admin' || url.pathname === '/admin/' || url.pathname === '/admin/index.html') {
      return new Response(renderAdminHtml(), {
        status: 200,
        headers: { ...HTML_HEADERS, 'X-Robots-Tag': 'noindex, nofollow' },
      });
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      // Home visit also triggers the hourly NU notice + gov-job check.
      await maybeFetchNuNoticesOpportunistic(env, ctx).catch(() => {});
      await maybeFetchGovJobsOpportunistic(env, ctx).catch(() => {});
      return new Response(await renderStudentHtml(env), { status: 200, headers: HTML_HEADERS });
    }
    // Real 404 (no soft-404): unknown paths are not the home page.
    return new Response(
      '<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<meta name="robots" content="noindex, nofollow">' +
      '<title>পেজটি পাওয়া যায়নি — NU Study Hub</title></head>' +
      '<body style="font-family:sans-serif;padding:32px 18px;line-height:1.7">' +
      '<h1>পেজটি পাওয়া যায়নি</h1>' +
      '<p>আপনি যে পেজটি খুঁজছেন সেটি নেই বা সরিয়ে ফেলা হয়েছে।</p>' +
      '<p><a href="/">NU Study Hub হোমে যান</a> · <a href="/suggestion">সাজেশন</a> · ' +
      '<a href="/notice">নোটিশ</a></p></body></html>',
      {
        status: 404,
        headers: { ...HTML_HEADERS, 'X-Robots-Tag': 'noindex, nofollow' },
      }
    );
  },
  // Cloudflare Pages has no cron triggers today; this handler is ready for a
  // Workers deployment, and POST /api/cron/run covers external cron meanwhile.
  async scheduled(event, env, ctx) {
    const job = runScheduledJobs(env);
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(job);
    else await job;
  }
};
