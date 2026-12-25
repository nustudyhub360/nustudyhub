// NU Study Hub — ALL-IN-ONE Single-File Cloudflare Pages (_worker.js)
const STUDENT_HTML = "\u003c!DOCTYPE html\u003e\n\u003chtml lang=\"bn\"\u003e\n\u003chead\u003e\n  \u003cmeta charset=\"UTF-8\" /\u003e\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /\u003e\n  \u003ctitle\u003eNU STUDY HUB — জাতীয় বিশ্ববিদ্যালয়\u003c/title\u003e\n  \u003cstyle\u003e\n    :root {\n      --bg: #f5f2ea; --card: #ffffff; --ink: #1e242c; --muted: #5a6470;\n      --blue: #d96b48; --teal: #4d7751; --border: #e6e0d3;\n    }\n    * { box-sizing: border-box; font-family: system-ui, -apple-system, \u0027Noto Sans Bengali\u0027, sans-serif; }\n    body { margin: 0; background: var(--bg); color: var(--ink); padding-bottom: 84px; }\n    header {\n      background: #faf8f3; border-bottom: 1px solid var(--border);\n      padding: 12px 16px; position: sticky; top: 0; z-index: 20;\n    }\n    .header-inner { max-width: 760px; margin: 0 auto; display: flex; align-items: center; gap: 12px; }\n    .logo {\n      width: 44px; height: 44px; border-radius: 13px; color: #fff; font-weight: 800;\n      display: grid; place-items: center; background: linear-gradient(135deg, #e27551, #c95a36); flex-shrink: 0; overflow: hidden;\n    }\n    .container { max-width: 760px; margin: 14px auto; padding: 0 14px; display: grid; gap: 14px; }\n    .greeting {\n      background: linear-gradient(135deg, #264e43, #426e5d); color: #fff;\n      border-radius: 22px; padding: 18px; box-shadow: 0 6px 18px rgba(38, 78, 67, 0.16);\n    }\n    .clock-pill {\n      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px;\n      border-radius: 999px; background: rgba(255,255,255,.2); font-size: 12px; font-weight: 700;\n    }\n    .card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 16px; }\n    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n    select, input {\n      width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);\n      background: #fff; font-size: 14px;\n    }\n    label { display: block; font-size: 12px; color: var(--muted); font-weight: 600; margin-bottom: 4px; }\n    .cat-tile {\n      border-radius: 14px; padding: 11px; border: 1px solid var(--border); cursor: pointer;\n      display: flex; flex-direction: column; justify-content: space-between; min-height: 82px; text-align: left;\n    }\n    .cat-tile.disabled { opacity: .45; cursor: default; }\n    .sec-btn {\n      border-radius: 14px; padding: 10px 8px; border: 1px solid var(--border); background: #fff;\n      cursor: pointer; text-align: center;\n    }\n    .sec-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }\n    .tab-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #e8eef8; padding: 4px; border-radius: 14px; }\n    .tab-switch button { border: none; padding: 10px; border-radius: 10px; font-weight: 700; background: transparent; cursor: pointer; }\n    .tab-switch button.active { background: #fff; color: var(--blue); box-shadow: 0 2px 6px rgba(0,0,0,.06); }\n    .bottom-nav {\n      position: fixed; bottom: 0; left: 0; right: 0; background: #faf8f3; border-top: 1px solid var(--border);\n      display: flex; justify-content: space-around; padding: 8px 0; z-index: 20;\n    }\n    .nav-btn { background: none; border: none; font-weight: 700; color: var(--muted); cursor: pointer; padding: 6px 14px; border-radius: 10px; }\n    .nav-btn.active { background: #fdece6; color: #8c3b20; }\n    .modal-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); display: none;\n      place-items: center; padding: 16px; z-index: 50;\n    }\n    .modal-card { background: #fff; border-radius: 22px; max-width: 400px; width: 100%; overflow: hidden; }\n    .modal-top { background: linear-gradient(135deg, #1d4ed8, #0f766e); color: #fff; padding: 20px; text-align: center; }\n    .btn { padding: 10px 16px; border-radius: 12px; border: none; font-weight: 700; cursor: pointer; }\n    .btn-primary { background: var(--blue); color: #fff; }\n    .btn-outline { background: #fff; border: 1px solid var(--border); color: var(--ink); }\n    .hidden { display: none !important; }\n  \u003c/style\u003e\n\u003c/head\u003e\n\u003cbody\u003e\n  \u003cheader\u003e\n    \u003cdiv class=\"header-inner\"\u003e\n      \u003cdiv id=\"webLogoBox\" class=\"logo\"\u003e\n        \u003cimg id=\"webLogoImg\" src=\"\" alt=\"Logo\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" /\u003e\n        \u003cspan id=\"webLogoFallback\" style=\"font-weight:800;font-size:16px;letter-spacing:.5px;\"\u003eNU\u003c/span\u003e\n      \u003c/div\u003e\n      \u003cdiv style=\"flex:1;\"\u003e\n        \u003cdiv style=\"font-weight:800;font-size:17px;\"\u003eNU STUDY HUB\u003c/div\u003e\n        \u003cdiv style=\"font-size:12px;color:var(--blue);font-weight:600;\"\u003eজাতীয় বিশ্ববিদ্যালয় · National University\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cbutton class=\"btn btn-outline\" onclick=\"openNotices()\" style=\"padding:8px 12px;position:relative;\"\u003e\n        🔔\u003cspan id=\"webNoticeBadge\" class=\"hidden\" style=\"position:absolute;top:-5px;right:-5px;background:#ea580c;color:#fff;border-radius:999px;font-size:11px;padding:1px 6px;\"\u003e\u003c/span\u003e\n      \u003c/button\u003e\n      \u003cbutton id=\"headerAuthBtn\" class=\"btn btn-primary\" onclick=\"handleHeaderProfileClick()\" style=\"padding:8px 14px;\"\u003eলগইন\u003c/button\u003e\n    \u003c/div\u003e\n  \u003c/header\u003e\n\n  \u003cmain class=\"container\"\u003e\n    \u003c!-- Landing / Login \u0026 Register Screen (Shown first on arrival; NO automatic Guest skip) --\u003e\n    \u003csection id=\"view-auth\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"greeting\"\u003e\n        \u003cdiv style=\"font-size:22px;font-weight:800;\"\u003eশুরু করা যাক\u003c/div\u003e\n        \u003cdiv style=\"font-size:13px;opacity:.92;margin-top:4px;\"\u003eঅনার্স, ডিগ্রি ও মাস্টার্সের সব বই, সাজেশন ও পরীক্ষা এক জায়গায়\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"tab-switch\"\u003e\n        \u003cbutton id=\"authTabLogin\" class=\"active\" onclick=\"setAuthMode(\u0027login\u0027)\"\u003eলগইন\u003c/button\u003e\n        \u003cbutton id=\"authTabRegister\" onclick=\"setAuthMode(\u0027register\u0027)\"\u003eনতুন অ্যাকাউন্ট\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"card\" style=\"display:grid;gap:10px;\"\u003e\n        \u003cdiv id=\"regFields\" class=\"hidden\" style=\"display:grid;gap:10px;\"\u003e\n          \u003cdiv\u003e\u003clabel\u003eপুরো নাম\u003c/label\u003e\u003cinput id=\"regName\" placeholder=\"আপনার নাম লিখুন\" /\u003e\u003c/div\u003e\n          \u003cdiv class=\"grid-2\"\u003e\n            \u003cdiv\u003e\u003clabel\u003eকোর্স\u003c/label\u003e\u003cselect id=\"regCourse\" onchange=\"syncRegFilters()\"\u003e\u003c/select\u003e\u003c/div\u003e\n            \u003cdiv\u003e\u003clabel\u003eবর্ষ\u003c/label\u003e\u003cselect id=\"regYear\" onchange=\"syncRegFilters()\"\u003e\u003c/select\u003e\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cdiv\u003e\u003clabel\u003eবিভাগ\u003c/label\u003e\u003cselect id=\"regDept\"\u003e\u003c/select\u003e\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\u003clabel\u003eইমেইল\u003c/label\u003e\u003cinput id=\"authEmail\" type=\"email\" placeholder=\"example@gmail.com\" /\u003e\u003c/div\u003e\n        \u003cdiv\u003e\u003clabel\u003eপাসওয়ার্ড\u003c/label\u003e\u003cinput id=\"authPass\" type=\"password\" placeholder=\"******\" /\u003e\u003c/div\u003e\n        \u003cdiv id=\"forgotWrap\" style=\"text-align:right;\"\u003e\n          \u003cbutton type=\"button\" onclick=\"openOtpModal()\" style=\"background:none;border:none;color:var(--blue);font-weight:600;cursor:pointer;\"\u003eপাসওয়ার্ড ভুলে গিয়েছেন?\u003c/button\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"authError\" style=\"color:#dc2626;font-size:13px;\" class=\"hidden\"\u003e\u003c/div\u003e\n        \u003cbutton id=\"authSubmitBtn\" class=\"btn btn-primary\" onclick=\"submitWebAuth()\"\u003eলগইন করুন\u003c/button\u003e\n        \u003cdiv style=\"text-align:center;font-size:12px;color:var(--muted);\"\u003eঅথবা\u003c/div\u003e\n        \u003cdiv id=\"webGoogleBtnHost\" style=\"display:grid;place-items:center;\"\u003e\u003c/div\u003e\n        \u003cbutton id=\"webGoogleFallbackBtn\" class=\"btn btn-outline\" onclick=\"triggerWebGoogleSignIn()\"\u003eG  Continue with Google\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003c!-- Explicit Guest Mode Choice right below Login/Register --\u003e\n      \u003cdiv class=\"card\" style=\"display:grid;gap:8px;\"\u003e\n        \u003cbutton class=\"btn btn-outline\" onclick=\"enterGuestMode()\"\u003eগেস্ট হিসেবে ঘুরে দেখুন\u003c/button\u003e\n        \u003cdiv style=\"font-size:12px;color:var(--muted);\"\u003eগেস্ট হিসেবে সব বই, সাজেশন ও নোটিশ পড়তে পারবেন। তবে পরীক্ষার ফলাফল সংরক্ষণ ও মডেল টেস্ট দিতে লগইন প্রয়োজন।\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-home\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"greeting\"\u003e\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;\"\u003e\n          \u003cdiv id=\"greetingName\" style=\"font-size:20px;font-weight:800;\"\u003eশুভেচ্ছা, গেস্ট\u003c/div\u003e\n          \u003cdiv class=\"clock-pill\"\u003e● \u003cspan id=\"liveClock\"\u003e০০:০০:০০\u003c/span\u003e\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"todayDate\" style=\"font-size:14px;margin-top:6px;opacity:.94;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;color:var(--blue);margin-bottom:10px;\"\u003eআজ কী পড়বে?\u003c/div\u003e\n        \u003cdiv class=\"grid-2\" style=\"margin-bottom:10px;\"\u003e\n          \u003cdiv\u003e\u003clabel\u003eকোর্স\u003c/label\u003e\u003cselect id=\"fCourse\" onchange=\"onFilterChange(\u0027course\u0027)\"\u003e\u003c/select\u003e\u003c/div\u003e\n          \u003cdiv\u003e\u003clabel\u003eবর্ষ\u003c/label\u003e\u003cselect id=\"fYear\" onchange=\"onFilterChange(\u0027year\u0027)\"\u003e\u003c/select\u003e\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cdiv\u003e\u003clabel\u003eবিভাগ\u003c/label\u003e\u003cselect id=\"fDept\" onchange=\"onFilterChange(\u0027dept\u0027)\"\u003e\u003c/select\u003e\u003c/div\u003e\n          \u003cdiv\u003e\u003clabel\u003eবিষয়\u003c/label\u003e\u003cselect id=\"fSubject\" onchange=\"renderSubjects()\"\u003e\u003c/select\u003e\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv style=\"font-weight:800;\"\u003eবিষয়ভিত্তিক পাঠ্যসামগ্রী\u003c/div\u003e\n      \u003cdiv id=\"subjectList\" style=\"display:grid;gap:12px;\"\u003e\u003c/div\u003e\n      \u003cdiv id=\"webBannerSlot\" style=\"text-align:center;\"\u003e\u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-reader\" class=\"hidden\" style=\"display:grid;gap:12px;\"\u003e\n      \u003cbutton class=\"btn btn-outline\" onclick=\"switchView(\u0027home\u0027)\" style=\"justify-self:start;\"\u003e← ফিরে যান\u003c/button\u003e\n      \u003cdiv class=\"card\" style=\"background:#fffdf8;\"\u003e\n        \u003cdiv id=\"readerTitle\" style=\"font-size:20px;font-weight:800;\"\u003e\u003c/div\u003e\n        \u003cdiv id=\"readerMeta\" style=\"font-size:13px;color:var(--muted);margin-top:4px;\"\u003e\u003c/div\u003e\n        \u003clabel style=\"display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid var(--border);cursor:pointer;font-weight:700;color:var(--ink);\"\u003e\n          \u003cinput type=\"checkbox\" id=\"readerDoneCheck\" onchange=\"toggleWebMaterialDone()\" style=\"width:18px;height:18px;accent-color:#059669;\" /\u003e\n          \u003cspan\u003eএই বই / কনটেন্টটি পড়া সম্পূর্ণ হয়েছে (পড়া শেষ হলে টিক দিন)\u003c/span\u003e\n        \u003c/label\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"readerChaptersCard\" class=\"card hidden\" style=\"background:#fffdf8;\"\u003e\n        \u003clabel\u003eঅধ্যায় নির্বাচন করুন\u003c/label\u003e\n        \u003cselect id=\"readerChapterSelect\" onchange=\"renderReaderSection()\"\u003e\u003c/select\u003e\n        \u003cdiv class=\"grid-3\" style=\"margin-top:12px;\"\u003e\n          \u003cbutton class=\"sec-btn active\" onclick=\"selectQaSection(\u0027partA\u0027, this)\"\u003e\u003cb\u003eক বিভাগ\u003c/b\u003e\u003cdiv style=\"font-size:11px;\"\u003eজ্ঞানমূলক\u003c/div\u003e\u003c/button\u003e\n          \u003cbutton class=\"sec-btn\" onclick=\"selectQaSection(\u0027partB\u0027, this)\"\u003e\u003cb\u003eখ বিভাগ\u003c/b\u003e\u003cdiv style=\"font-size:11px;\"\u003eসংক্ষিপ্ত\u003c/div\u003e\u003c/button\u003e\n          \u003cbutton class=\"sec-btn\" onclick=\"selectQaSection(\u0027partC\u0027, this)\"\u003e\u003cb\u003eগ বিভাগ\u003c/b\u003e\u003cdiv style=\"font-size:11px;\"\u003eবিস্তারিত\u003c/div\u003e\u003c/button\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"readerBody\" style=\"display:grid;gap:10px;\"\u003e\u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-notices\" class=\"hidden\" style=\"display:grid;gap:12px;\"\u003e\n      \u003cdiv style=\"font-size:20px;font-weight:800;\"\u003eনোটিশ ও ঘোষণা\u003c/div\u003e\n      \u003cdiv id=\"noticesList\" style=\"display:grid;gap:10px;\"\u003e\u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-tools\" class=\"hidden\" style=\"display:grid;gap:12px;\"\u003e\n      \u003cdiv class=\"greeting\" style=\"text-align:center;\"\u003e\n        \u003cdiv style=\"font-size:13px;\"\u003eসম্ভাব্য সিজিপিএ (NU 4.00 Scale)\u003c/div\u003e\n        \u003cdiv id=\"cgpaScore\" style=\"font-size:34px;font-weight:800;margin-top:4px;\"\u003e3.58\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-size:14px;color:var(--muted);\"\u003eজাতীয় বিশ্ববিদ্যালয়ের অফিসিয়াল রেজাল্ট ও মার্কশিট দেখতে ভিজিট করুন: \u003ca href=\"https://results.nu.ac.bd/\" target=\"_blank\"\u003eresults.nu.ac.bd\u003c/a\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-profile\" class=\"hidden\" style=\"display:grid;gap:12px;\"\u003e\n      \u003cdiv class=\"greeting\"\u003e\n        \u003cdiv id=\"profHeaderName\" style=\"font-size:20px;font-weight:800;\"\u003eগেস্ট শিক্ষার্থী\u003c/div\u003e\n        \u003cdiv id=\"profHeaderStage\" style=\"font-size:13px;opacity:.9;margin-top:4px;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\" style=\"display:grid;gap:10px;\"\u003e\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;\"\u003e\n          \u003cdiv style=\"font-weight:800;\"\u003eআমার প্রস্তুতির অগ্রগতি\u003c/div\u003e\n          \u003cdiv id=\"profReadinessPct\" style=\"font-weight:800;color:var(--blue);\"\u003e০%\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cdiv style=\"background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:12px;\"\u003e\n            \u003cdiv id=\"profBooksDone\" style=\"font-size:18px;font-weight:800;color:#1d4ed8;\"\u003e০/০\u003c/div\u003e\n            \u003cdiv style=\"font-size:12px;color:var(--muted);\"\u003eবই সম্পন্ন (টিকমার্ক অনুযায়ী)\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cdiv style=\"background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:12px;\"\u003e\n            \u003cdiv id=\"profSuggestionsDone\" style=\"font-size:18px;font-weight:800;color:#d97706;\"\u003e০/০\u003c/div\u003e\n            \u003cdiv style=\"font-size:12px;color:var(--muted);\"\u003eসাজেশন সম্পন্ন\u003c/div\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n        \u003cbutton id=\"webFinalExamBtn\" class=\"btn btn-outline\" onclick=\"openWebFinalExam()\" disabled\u003e🔒 ১০০% প্রস্তুতি পূর্ণ হলে ফাইনাল পরীক্ষা খুলবে\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\" style=\"display:grid;gap:10px;\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eপ্রোফাইল ও শিক্ষাবর্ষ পরিবর্তন\u003c/div\u003e\n        \u003cdiv\u003e\u003clabel\u003eআপনার নাম\u003c/label\u003e\u003cinput id=\"profName\" /\u003e\u003c/div\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cdiv\u003e\u003clabel\u003eকোর্স\u003c/label\u003e\u003cselect id=\"profCourse\" onchange=\"syncProfFilters()\"\u003e\u003c/select\u003e\u003c/div\u003e\n          \u003cdiv\u003e\u003clabel\u003eবর্ষ\u003c/label\u003e\u003cselect id=\"profYear\" onchange=\"syncProfFilters()\"\u003e\u003c/select\u003e\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\u003clabel\u003eবিভাগ\u003c/label\u003e\u003cselect id=\"profDept\"\u003e\u003c/select\u003e\u003c/div\u003e\n        \u003cbutton class=\"btn btn-primary\" onclick=\"saveWebProfile()\"\u003eসংরক্ষণ করুন\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cbutton id=\"profAuthActionBtn\" class=\"btn btn-outline\" onclick=\"signOutWeb()\"\u003eসাইন আউট / লগইন পেজে যান\u003c/button\u003e\n    \u003c/section\u003e\n\n    \u003csection id=\"view-exam\" class=\"hidden\" style=\"display:grid;gap:12px;\"\u003e\n      \u003cbutton class=\"btn btn-outline\" onclick=\"switchView(\u0027profile\u0027)\" style=\"justify-self:start;\"\u003e← প্রোফাইলে ফিরে যান\u003c/button\u003e\n      \u003cdiv class=\"greeting\"\u003e\n        \u003cdiv style=\"font-size:20px;font-weight:800;\"\u003eফাইনাল / প্রস্তুতিমূলক পরীক্ষা\u003c/div\u003e\n        \u003cdiv id=\"webExamSubTitle\" style=\"font-size:13px;opacity:.9;margin-top:4px;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"webExamBody\" style=\"display:grid;gap:10px;\"\u003e\u003c/div\u003e\n    \u003c/section\u003e\n  \u003c/main\u003e\n\n  \u003cnav id=\"bottomNav\" class=\"bottom-nav hidden\"\u003e\n    \u003cbutton class=\"nav-btn active\" onclick=\"switchView(\u0027home\u0027, this)\"\u003eহোম\u003c/button\u003e\n    \u003cbutton class=\"nav-btn\" onclick=\"openNotices(this)\"\u003eনোটিশ\u003c/button\u003e\n    \u003cbutton class=\"nav-btn\" onclick=\"switchView(\u0027tools\u0027, this)\"\u003eটুলস\u003c/button\u003e\n    \u003cbutton class=\"nav-btn\" onclick=\"switchView(\u0027profile\u0027, this)\"\u003eপ্রোফাইল\u003c/button\u003e\n  \u003c/nav\u003e\n\n  \u003c!-- Web Adsterra Smartlink Unlock Modal (NEVER loaded in Android APK) --\u003e\n  \u003cdiv id=\"adModal\" class=\"modal-backdrop\"\u003e\n    \u003cdiv class=\"modal-card\"\u003e\n      \u003cdiv class=\"modal-top\"\u003e\n        \u003cdiv style=\"font-size:22px;font-weight:800;\"\u003eবিজ্ঞাপন দেখুন\u003c/div\u003e\n        \u003cdiv id=\"adModalTitle\" style=\"font-size:13px;margin-top:4px;opacity:.92;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv style=\"padding:18px;display:grid;gap:12px;\"\u003e\n        \u003cdiv id=\"adTimerText\" style=\"font-size:13px;color:var(--muted);\"\u003eএকবার বিজ্ঞাপন দেখলে নির্ধারিত সময় পর্যন্ত আনলক থাকবে।\u003c/div\u003e\n        \u003cdiv style=\"display:flex;gap:10px;\"\u003e\n          \u003cbutton class=\"btn btn-outline\" style=\"flex:1;\" onclick=\"closeAdModal()\"\u003eনা, ধন্যবাদ\u003c/button\u003e\n          \u003cbutton id=\"adWatchBtn\" class=\"btn btn-primary\" style=\"flex:1.2;\" onclick=\"startWebAdUnlock()\"\u003eবিজ্ঞাপন দেখুন ▶\u003c/button\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- Brevo Email OTP Reset Modal --\u003e\n  \u003cdiv id=\"otpModal\" class=\"modal-backdrop\"\u003e\n    \u003cdiv class=\"modal-card\" style=\"padding:18px;display:grid;gap:10px;\"\u003e\n      \u003ch3 style=\"margin:0;\"\u003eপাসওয়ার্ড রিসেট (ইমেইল OTP)\u003c/h3\u003e\n      \u003cinput id=\"otpEmail\" type=\"email\" placeholder=\"আপনার নিবন্ধিত ইমেইল\" /\u003e\n      \u003cdiv id=\"otpStep2\" class=\"hidden\" style=\"display:grid;gap:8px;\"\u003e\n        \u003cinput id=\"otpCode\" placeholder=\"৬-ডিজিটের OTP কোড\" /\u003e\n        \u003cinput id=\"otpNewPass\" type=\"password\" placeholder=\"নতুন পাসওয়ার্ড\" /\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"otpFeedback\" style=\"font-size:13px;color:var(--teal);\"\u003e\u003c/div\u003e\n      \u003cdiv style=\"display:flex;gap:8px;\"\u003e\n        \u003cbutton class=\"btn btn-outline\" style=\"flex:1;\" onclick=\"closeOtpModal()\"\u003eবন্ধ করুন\u003c/button\u003e\n        \u003cbutton id=\"otpActionBtn\" class=\"btn btn-primary\" style=\"flex:1;\" onclick=\"submitOtpReset()\"\u003eOTP পাঠান\u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003cscript src=\"https://accounts.google.com/gsi/client\" async defer\u003e\u003c/script\u003e\n  \u003cscript src=\"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js\"\u003e\u003c/script\u003e\n  \u003cscript\u003e\n    if (window.pdfjsLib) {\n      pdfjsLib.GlobalWorkerOptions.workerSrc = \"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js\";\n    }\n    const CATS = [\n      { id: \"book\", label: \"বই\", bg: \"#fdf0ea\", color: \"#d96b48\" },\n      { id: \"suggestion\", label: \"সাজেশন\", bg: \"#eef5ee\", color: \"#4d7751\" },\n      { id: \"past_question\", label: \"বিগত সালের প্রশ্নব্যাংক\", bg: \"#eef3f9\", color: \"#4a6fa5\" },\n      { id: \"super_suggestion\", label: \"আপডেট সুপার সাজেশন\", bg: \"#fbf3dc\", color: \"#c98b14\" },\n      { id: \"incourse\", label: \"ইনকোর্স\", bg: \"#ecf7f6\", color: \"#2c7a7b\" },\n      { id: \"model_test\", label: \"স্পেশাল মডেল টেস্ট\", bg: \"#fbeef1\", color: \"#b84c65\" },\n    ];\n    let state = { bootstrap: null, activeDetail: null, qaSection: \"partA\", pendingMat: null, pendingSub: null, authMode: \"login\", otpSent: false, guestSession: null };\n\n    const toBn = (s) =\u003e String(s).replace(/[0-9]/g, (d) =\u003e \"০১২৩৪৫৬৭৮৯\"[d]);\n    setInterval(() =\u003e {\n      const now = new Date();\n      const clock = document.getElementById(\"liveClock\");\n      const dateEl = document.getElementById(\"todayDate\");\n      if (clock) clock.textContent = toBn(now.toTimeString().slice(0, 8));\n      if (dateEl) dateEl.textContent = now.toLocaleDateString(\"bn-BD\", { weekday: \"long\", year: \"numeric\", month: \"long\", day: \"numeric\" });\n    }, 1000);\n\n    function getSession() {\n      if (state.guestSession) return state.guestSession;\n      try {\n        const s = JSON.parse(localStorage.getItem(\"nu_web_session\") || \"null\");\n        if (s \u0026\u0026 s.isGuest) {\n          localStorage.removeItem(\"nu_web_session\");\n          return null;\n        }\n        return s;\n      } catch { return null; }\n    }\n    function setSession(session) {\n      if (!session || session.isGuest) {\n        state.guestSession = session || null;\n        localStorage.removeItem(\"nu_web_session\");\n        return;\n      }\n      state.guestSession = null;\n      localStorage.setItem(\"nu_web_session\", JSON.stringify(session));\n    }\n\n    function isUnlockedWeb(matId) {\n      const ads = state.bootstrap?.adSettings;\n      if (!ads || !ads.web_ads_enabled) return true;\n      const exp = Number(localStorage.getItem(\"web_unlock_\" + matId) || 0);\n      return Date.now() \u003c exp;\n    }\n\n    function grantWebUnlock(matId) {\n      const mins = Number(state.bootstrap?.adSettings?.unlock_duration_minutes || 240);\n      localStorage.setItem(\"web_unlock_\" + matId, String(Date.now() + mins * 60000));\n    }\n\n    async function init() {\n      try {\n        const res = await fetch(\"/api/bootstrap?_t=\" + Date.now(), { cache: \"no-store\" });\n        if (!res.ok) throw new Error(\"HTTP \" + res.status);\n        state.bootstrap = await res.json();\n      } catch (err) {\n        console.warn(\"Bootstrap load failed:\", err);\n        state.bootstrap = { courses: [], departments: [], departmentMappings: [], subjects: [], materials: [], notices: [], adSettings: null };\n      }\n      const b = state.bootstrap;\n\n      const courseOpts = (b.courses || []).map((c) =\u003e `\u003coption value=\"${c.id}\"\u003e${c.name}\u003c/option\u003e`).join(\"\");\n      document.getElementById(\"fCourse\").innerHTML = courseOpts;\n      document.getElementById(\"regCourse\").innerHTML = courseOpts;\n      document.getElementById(\"profCourse\").innerHTML = courseOpts;\n\n      syncRegFilters();\n      document.getElementById(\"noticesList\").innerHTML = (b.notices || []).map((n) =\u003e `\u003cdiv class=\"card\"\u003e\u003cb\u003e${n.title_bn}\u003c/b\u003e\u003cp style=\"margin:6px 0 0;color:var(--muted);\"\u003e${n.body_bn}\u003c/p\u003e${n.image_r2_key ? `\u003cimg src=\"/api/files/${n.image_r2_key}\" style=\"margin-top:8px;max-width:100%;border-radius:10px;\" /\u003e` : \"\"}\u003c/div\u003e`).join(\"\");\n      if (b.adSettings?.web_ads_enabled \u0026\u0026 b.adSettings?.adsterra_banner_html) {\n        document.getElementById(\"webBannerSlot\").innerHTML = b.adSettings.adsterra_banner_html;\n      }\n      if (b.adSettings?.app_logo_r2_key) {\n        const img = document.getElementById(\"webLogoImg\");\n        img.src = \"/api/files/\" + b.adSettings.app_logo_r2_key;\n        img.style.display = \"block\";\n        document.getElementById(\"webLogoFallback\").style.display = \"none\";\n      }\n      updateWebNoticeBadge();\n      initWebGoogleSignIn();\n\n      const session = getSession();\n      if (session) {\n        applySessionToUi(session);\n        switchView(\"home\");\n      } else {\n        switchView(\"auth\");\n      }\n    }\n\n    function applySessionToUi(session) {\n      const name = session.isGuest ? \"গেস্ট\" : session.fullName;\n      document.getElementById(\"greetingName\").textContent = \"শুভেচ্ছা, \" + name;\n      document.getElementById(\"headerAuthBtn\").textContent = session.isGuest ? \"লগইন\" : name;\n      document.getElementById(\"profHeaderName\").textContent = session.isGuest ? \"গেস্ট শিক্ষার্থী\" : name;\n      document.getElementById(\"profName\").value = name;\n      if (session.courseId) {\n        document.getElementById(\"fCourse\").value = session.courseId;\n        document.getElementById(\"profCourse\").value = session.courseId;\n      }\n      onFilterChange(\"course\");\n      syncProfFilters();\n      if (session.yearNumber) {\n        document.getElementById(\"fYear\").value = String(session.yearNumber);\n        document.getElementById(\"profYear\").value = String(session.yearNumber);\n        onFilterChange(\"year\");\n      }\n      if (session.departmentId) {\n        document.getElementById(\"fDept\").value = session.departmentId;\n        document.getElementById(\"profDept\").value = session.departmentId;\n        onFilterChange(\"dept\");\n      }\n      document.getElementById(\"profHeaderStage\").textContent =\n        `${document.getElementById(\"profCourse\").selectedOptions[0]?.text || \"\"} · ${toBn(session.yearNumber || 1)}ম বর্ষ`;\n      document.getElementById(\"profAuthActionBtn\").textContent = session.isGuest ? \"লগইন / অ্যাকাউন্ট খুলুন\" : \"সাইন আউট করুন\";\n      updateWebProgressStats();\n    }\n\n    function getCompletedWebMaterials() {\n      return new Set(JSON.parse(localStorage.getItem(\"web_completed_materials\") || \"[]\"));\n    }\n\n    function toggleWebMaterialDone() {\n      if (!state.activeMatId) return;\n      const done = getCompletedWebMaterials();\n      if (document.getElementById(\"readerDoneCheck\").checked) done.add(state.activeMatId);\n      else done.delete(state.activeMatId);\n      localStorage.setItem(\"web_completed_materials\", JSON.stringify([...done]));\n      updateWebProgressStats();\n      renderSubjects();\n    }\n\n    function updateWebProgressStats() {\n      const b = state.bootstrap; if (!b) return;\n      const s = getSession();\n      const done = getCompletedWebMaterials();\n      const scopedSubjects = (b.subjects || []).filter((x) =\u003e !s || (x.course_id === s.courseId \u0026\u0026 x.department_id === s.departmentId \u0026\u0026 x.year_number === Number(s.yearNumber || 1)));\n      const mats = (b.materials || []).filter((m) =\u003e {\n        if (!s) return true;\n        const sub = (b.subjects || []).find((x) =\u003e x.id === m.subject_id);\n        return !sub || (sub.course_id === s.courseId \u0026\u0026 sub.department_id === s.departmentId \u0026\u0026 sub.year_number === Number(s.yearNumber || 1));\n      });\n      const books = mats.filter((m) =\u003e m.category === \"book\");\n      const sugs = mats.filter((m) =\u003e m.category === \"suggestion\" || m.category === \"super_suggestion\");\n      const bDone = books.filter((m) =\u003e done.has(m.id)).length;\n      const sDone = sugs.filter((m) =\u003e done.has(m.id)).length;\n      document.getElementById(\"profBooksDone\").textContent = `${toBn(bDone)}/${toBn(books.length)}`;\n      document.getElementById(\"profSuggestionsDone\").textContent = `${toBn(sDone)}/${toBn(sugs.length)}`;\n      const totalRequired = books.length + sugs.length;\n      const pct = totalRequired === 0 ? 0 : Math.round(((bDone + sDone) * 100) / totalRequired);\n      document.getElementById(\"profReadinessPct\").textContent = toBn(pct) + \"%\";\n      const examBtn = document.getElementById(\"webFinalExamBtn\");\n      const targetSub = scopedSubjects[0] || (b.subjects || [])[0];\n      if (pct \u003e= 100 \u0026\u0026 targetSub) {\n        examBtn.disabled = false;\n        examBtn.className = \"btn btn-primary\";\n        examBtn.textContent = \"🏆 ফাইনাল / প্রস্তুতিমূলক পরীক্ষা দিন\";\n        state.examSubject = targetSub;\n      } else {\n        examBtn.disabled = true;\n        examBtn.className = \"btn btn-outline\";\n        examBtn.textContent = `🔒 ১০০% প্রস্তুতি হলে ফাইনাল পরীক্ষা খুলবে (এখন ${toBn(pct)}%)`;\n      }\n    }\n\n    async function openWebFinalExam() {\n      if (!state.examSubject) return;\n      switchView(\"exam\");\n      document.getElementById(\"webExamSubTitle\").textContent = state.examSubject.title_bn;\n      const res = await fetch(\"/api/quiz/\" + encodeURIComponent(state.examSubject.id));\n      const d = await res.json();\n      const qs = d.quizQuestions || [];\n      if (!qs.length) {\n        document.getElementById(\"webExamBody\").innerHTML = `\u003cdiv class=\"card\"\u003eএই বিষয়ের জন্য এখনো ফাইনাল পরীক্ষার প্রশ্ন যোগ করা হয়নি।\u003c/div\u003e`;\n        return;\n      }\n      state.activeQuiz = qs;\n      document.getElementById(\"webExamBody\").innerHTML = qs.map((q, qi) =\u003e {\n        const opts = JSON.parse(q.options_json || \"[]\");\n        return `\u003cdiv class=\"card\"\u003e\u003cb\u003e${toBn(qi+1)}. ${q.question_bn}\u003c/b\u003e\u003cdiv style=\"display:grid;gap:6px;margin-top:8px;\"\u003e` +\n          opts.map((o, oi) =\u003e `\u003clabel style=\"display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;\"\u003e\u003cinput type=\"radio\" name=\"wq_${qi}\" value=\"${oi}\" style=\"width:auto;\" /\u003e\u003cspan\u003e${o}\u003c/span\u003e\u003c/label\u003e`).join(\"\") +\n          `\u003c/div\u003e\u003c/div\u003e`;\n      }).join(\"\") + `\u003cbutton class=\"btn btn-primary\" onclick=\"submitWebExam()\"\u003eউত্তরপত্র জমা দিন\u003c/button\u003e\u003cdiv id=\"webExamResult\" class=\"card hidden\"\u003e\u003c/div\u003e`;\n    }\n\n    async function submitWebExam() {\n      const qs = state.activeQuiz || [];\n      let score = 0;\n      qs.forEach((q, qi) =\u003e {\n        const sel = document.querySelector(`input[name=\"wq_${qi}\"]:checked`);\n        if (sel \u0026\u0026 Number(sel.value) === Number(q.correct_index)) score++;\n      });\n      const resEl = document.getElementById(\"webExamResult\");\n      resEl.classList.remove(\"hidden\");\n      resEl.innerHTML = `\u003cb style=\"color:var(--teal);font-size:17px;\"\u003eআপনার স্কোর: ${toBn(score)}/${toBn(qs.length)}\u003c/b\u003e`;\n      const s = getSession();\n      if (s \u0026\u0026 !s.isGuest \u0026\u0026 state.examSubject) {\n        fetch(\"/api/quiz/submit\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ userId: s.id, subjectId: state.examSubject.id, score, totalQuestions: qs.length }) });\n      }\n    }\n\n    function setAuthMode(mode) {\n      state.authMode = mode;\n      document.getElementById(\"authTabLogin\").classList.toggle(\"active\", mode === \"login\");\n      document.getElementById(\"authTabRegister\").classList.toggle(\"active\", mode === \"register\");\n      document.getElementById(\"regFields\").classList.toggle(\"hidden\", mode !== \"register\");\n      document.getElementById(\"forgotWrap\").classList.toggle(\"hidden\", mode !== \"login\");\n      document.getElementById(\"authSubmitBtn\").textContent = mode === \"login\" ? \"লগইন করুন\" : \"অ্যাকাউন্ট খুলুন\";\n      document.getElementById(\"authError\").classList.add(\"hidden\");\n    }\n\n    function syncRegFilters() {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const cId = document.getElementById(\"regCourse\").value;\n      const course = b.courses.find((c) =\u003e c.id === cId) || b.courses[0];\n      document.getElementById(\"regYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =\u003e `\u003coption value=\"${i+1}\"\u003e${toBn(i+1)}ম বর্ষ\u003c/option\u003e`).join(\"\");\n      const yr = Number(document.getElementById(\"regYear\").value || 1);\n      const ids = new Set(b.departmentMappings.filter((m) =\u003e m.course_id === cId \u0026\u0026 m.year_number === yr).map((m) =\u003e m.department_id));\n      const depts = b.departments.filter((d) =\u003e ids.has(d.id));\n      document.getElementById(\"regDept\").innerHTML = (depts.length ? depts : b.departments).map((d) =\u003e `\u003coption value=\"${d.id}\"\u003e${d.name_bn}\u003c/option\u003e`).join(\"\");\n    }\n\n    function syncProfFilters() {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const cId = document.getElementById(\"profCourse\").value;\n      const course = b.courses.find((c) =\u003e c.id === cId) || b.courses[0];\n      document.getElementById(\"profYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =\u003e `\u003coption value=\"${i+1}\"\u003e${toBn(i+1)}ম বর্ষ\u003c/option\u003e`).join(\"\");\n      const yr = Number(document.getElementById(\"profYear\").value || 1);\n      const ids = new Set(b.departmentMappings.filter((m) =\u003e m.course_id === cId \u0026\u0026 m.year_number === yr).map((m) =\u003e m.department_id));\n      const depts = b.departments.filter((d) =\u003e ids.has(d.id));\n      document.getElementById(\"profDept\").innerHTML = (depts.length ? depts : b.departments).map((d) =\u003e `\u003coption value=\"${d.id}\"\u003e${d.name_bn}\u003c/option\u003e`).join(\"\");\n    }\n\n    async function submitWebAuth() {\n      const errEl = document.getElementById(\"authError\");\n      errEl.classList.add(\"hidden\");\n      const email = document.getElementById(\"authEmail\").value.trim();\n      const password = document.getElementById(\"authPass\").value;\n      const endpoint = state.authMode === \"login\" ? \"/api/auth/login\" : \"/api/auth/register\";\n      const payload = state.authMode === \"login\"\n        ? { email, password }\n        : {\n            fullName: document.getElementById(\"regName\").value.trim(),\n            email, password,\n            courseId: document.getElementById(\"regCourse\").value,\n            departmentId: document.getElementById(\"regDept\").value,\n            yearNumber: Number(document.getElementById(\"regYear\").value || 1),\n          };\n      const res = await fetch(endpoint, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify(payload) });\n      const data = await res.json();\n      if (!res.ok || !data.user) {\n        errEl.textContent = data.error || \"তথ্য সঠিক নয়\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      const u = data.user;\n      const session = {\n        id: u.id,\n        fullName: u.fullName || u.full_name,\n        email: u.email,\n        courseId: u.courseId || u.course_id || \"honours\",\n        departmentId: u.departmentId || u.department_id || \"political_science\",\n        yearNumber: u.yearNumber || u.year_number || 1,\n        isGuest: false,\n      };\n      setSession(session);\n      applySessionToUi(session);\n      switchView(\"home\");\n    }\n\n    function initWebGoogleSignIn() {\n      const clientId = (state.bootstrap?.googleWebClientId || \"\").trim();\n      const host = document.getElementById(\"webGoogleBtnHost\");\n      const fbBtn = document.getElementById(\"webGoogleFallbackBtn\");\n      if (!clientId || !window.google?.accounts?.id) return;\n      try {\n        window.google.accounts.id.initialize({\n          client_id: clientId,\n          callback: handleWebGoogleCredential,\n        });\n        host.innerHTML = \"\";\n        window.google.accounts.id.renderButton(host, {\n          theme: \"outline\", size: \"large\", width: 280, text: \"continue_with\",\n        });\n        fbBtn.classList.add(\"hidden\");\n      } catch (e) { console.warn(\"GSI init:\", e); }\n    }\n\n    function triggerWebGoogleSignIn() {\n      const clientId = (state.bootstrap?.googleWebClientId || \"\").trim();\n      if (!clientId) {\n        alert(\"Continue with Google চালু করতে অ্যাডমিন প্যানেলের সেটিংসে আপনার Google Web Client ID বসিয়ে সেভ করুন।\");\n        return;\n      }\n      if (window.google?.accounts?.id) {\n        initWebGoogleSignIn();\n        window.google.accounts.id.prompt();\n      } else {\n        alert(\"Google সাইন-ইন স্ক্রিপ্ট লোড হচ্ছে, কয়েক সেকেন্ড পর আবার চেষ্টা করুন।\");\n      }\n    }\n\n    async function handleWebGoogleCredential(response) {\n      const errEl = document.getElementById(\"authError\");\n      errEl.classList.add(\"hidden\");\n      try {\n        const res = await fetch(\"/api/auth/google\", {\n          method: \"POST\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ idToken: response.credential }),\n        });\n        const data = await res.json();\n        if (!res.ok || !data.user) {\n          errEl.textContent = data.error || \"Google সাইন-ইন ব্যর্থ হয়েছে\";\n          errEl.classList.remove(\"hidden\");\n          return;\n        }\n        const u = data.user;\n        const session = {\n          id: u.id,\n          fullName: u.fullName || u.full_name,\n          email: u.email,\n          courseId: u.courseId || u.course_id || \"honours\",\n          departmentId: u.departmentId || u.department_id || \"political_science\",\n          yearNumber: u.yearNumber || u.year_number || 1,\n          isGuest: false,\n        };\n        setSession(session);\n        applySessionToUi(session);\n        switchView(\"home\");\n      } catch {\n        errEl.textContent = \"Google লগইন সংযোগ ত্রুটি।\";\n        errEl.classList.remove(\"hidden\");\n      }\n    }\n\n    function enterGuestMode() {\n      const session = { id: \"guest\", fullName: \"গেস্ট\", email: \"\", courseId: \"honours\", departmentId: \"political_science\", yearNumber: 1, isGuest: true };\n      setSession(session);\n      applySessionToUi(session);\n      switchView(\"home\", null, true);\n    }\n\n    function signOutWeb() {\n      state.guestSession = null;\n      localStorage.removeItem(\"nu_web_session\");\n      document.getElementById(\"headerAuthBtn\").textContent = \"লগইন\";\n      switchView(\"auth\");\n    }\n\n    function handleHeaderProfileClick() {\n      const session = getSession();\n      if (!session || session.isGuest) switchView(\"auth\");\n      else switchView(\"profile\");\n    }\n\n    async function saveWebProfile() {\n      const s = getSession() || { id: \"guest\", isGuest: true };\n      const updated = {\n        ...s,\n        fullName: document.getElementById(\"profName\").value.trim() || \"গেস্ট\",\n        courseId: document.getElementById(\"profCourse\").value,\n        yearNumber: Number(document.getElementById(\"profYear\").value || 1),\n        departmentId: document.getElementById(\"profDept\").value,\n      };\n      if (!updated.isGuest) {\n        await fetch(\"/api/auth/profile\", {\n          method: \"PUT\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ userId: updated.id, fullName: updated.fullName, courseId: updated.courseId, departmentId: updated.departmentId, yearNumber: updated.yearNumber }),\n        });\n      }\n      setSession(updated);\n      applySessionToUi(updated);\n      alert(\"প্রোফাইল সংরক্ষিত হয়েছে!\");\n    }\n\n    function updateWebNoticeBadge() {\n      const notices = state.bootstrap?.notices || [];\n      const seen = new Set(JSON.parse(localStorage.getItem(\"web_seen_notices\") || \"[]\"));\n      const unread = notices.filter((n) =\u003e !seen.has(n.id)).length;\n      const badge = document.getElementById(\"webNoticeBadge\");\n      if (unread \u003e 0) { badge.textContent = toBn(unread); badge.classList.remove(\"hidden\"); }\n      else { badge.classList.add(\"hidden\"); }\n    }\n\n    function openNotices(btn) {\n      if (!getSession()) { enterGuestMode(); }\n      const ids = (state.bootstrap?.notices || []).map((n) =\u003e n.id);\n      localStorage.setItem(\"web_seen_notices\", JSON.stringify(ids));\n      updateWebNoticeBadge();\n      switchView(\"notices\", btn);\n    }\n\n    function onFilterChange(level) {\n      const b = state.bootstrap; if (!b || !b.courses || !b.courses.length) return;\n      const courseId = document.getElementById(\"fCourse\").value;\n      const course = b.courses.find((c) =\u003e c.id === courseId) || b.courses[0];\n      if (level === \"course\") {\n        document.getElementById(\"fYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =\u003e `\u003coption value=\"${i+1}\"\u003e${toBn(i+1)}ম বর্ষ\u003c/option\u003e`).join(\"\");\n      }\n      const year = Number(document.getElementById(\"fYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const deptIds = new Set(b.departmentMappings.filter((m) =\u003e m.course_id === courseId \u0026\u0026 m.year_number === year).map((m) =\u003e m.department_id));\n        const depts = b.departments.filter((d) =\u003e deptIds.has(d.id));\n        const list = depts.length ? depts : b.departments;\n        document.getElementById(\"fDept\").innerHTML = list.map((d) =\u003e `\u003coption value=\"${d.id}\"\u003e${d.name_bn}\u003c/option\u003e`).join(\"\");\n      }\n      const deptId = document.getElementById(\"fDept\").value;\n      const subs = b.subjects.filter((s) =\u003e s.course_id === courseId \u0026\u0026 s.department_id === deptId \u0026\u0026 s.year_number === year);\n      document.getElementById(\"fSubject\").innerHTML = `\u003coption value=\"\"\u003eসব বিষয়\u003c/option\u003e` + subs.map((s) =\u003e `\u003coption value=\"${s.id}\"\u003e${s.title_bn}\u003c/option\u003e`).join(\"\");\n      renderSubjects();\n    }\n\n    function renderSubjects() {\n      const b = state.bootstrap;\n      const courseId = document.getElementById(\"fCourse\").value;\n      const year = Number(document.getElementById(\"fYear\").value || 1);\n      const deptId = document.getElementById(\"fDept\").value;\n      const subId = document.getElementById(\"fSubject\").value;\n      let subs = b.subjects.filter((s) =\u003e s.course_id === courseId \u0026\u0026 s.department_id === deptId \u0026\u0026 s.year_number === year);\n      if (subId) subs = subs.filter((s) =\u003e s.id === subId);\n      if (!subs.length) subs = b.subjects;\n\n      document.getElementById(\"subjectList\").innerHTML = subs.map((s) =\u003e {\n        const mats = b.materials.filter((m) =\u003e m.subject_id === s.id);\n        const tiles = CATS.map((cat) =\u003e {\n          const items = mats.filter((m) =\u003e m.category === cat.id);\n          const first = items[0];\n          const unlocked = first \u0026\u0026 isUnlockedWeb(first.id);\n          return `\u003cbutton class=\"cat-tile ${first ? \"\" : \"disabled\"}\" style=\"background:${first ? cat.bg : \"#f1f5f9\"};border-color:${first ? cat.color + \"44\" : \"#d9e2f1\"};\" onclick=\"${first ? `tapMaterial(\u0027${first.id}\u0027,\u0027${s.id}\u0027)` : \"\"}\"\u003e\n            \u003cdiv style=\"font-weight:700;font-size:13px;color:${cat.color};\"\u003e${cat.label}\u003c/div\u003e\n            \u003cdiv style=\"font-size:11px;color:${unlocked ? \"#059669\" : \"#4b5563\"};\"\u003e${!first ? \"শীঘ্রই আসছে\" : unlocked ? \"আনলক করা\" : toBn(first.page_count) + \" পৃষ্ঠা\"}\u003c/div\u003e\n          \u003c/button\u003e`;\n        }).join(\"\");\n        return `\u003cdiv class=\"card\"\u003e\u003cdiv style=\"font-weight:800;font-size:16px;\"\u003e${s.title_bn}\u003c/div\u003e\u003cdiv style=\"font-size:12px;color:var(--blue);font-weight:600;margin-bottom:10px;\"\u003e${toBn(s.year_number)}ম বর্ষ\u003c/div\u003e\u003cdiv class=\"grid-2\"\u003e${tiles}\u003c/div\u003e\u003c/div\u003e`;\n      }).join(\"\");\n    }\n\n    function tapMaterial(matId, subId) {\n      const mat = state.bootstrap.materials.find((m) =\u003e m.id === matId);\n      const sub = state.bootstrap.subjects.find((s) =\u003e s.id === subId);\n      if (isUnlockedWeb(matId)) { openReader(mat, sub); return; }\n      state.pendingMat = mat; state.pendingSub = sub;\n      document.getElementById(\"adModalTitle\").textContent = mat.title_bn;\n      document.getElementById(\"adModal\").style.display = \"grid\";\n    }\n\n    function startWebAdUnlock() {\n      const smartlink = state.bootstrap?.adSettings?.adsterra_smartlink;\n      if (smartlink) window.open(smartlink, \"_blank\");\n      let secs = Math.min(Number(state.bootstrap?.adSettings?.ad_duration_seconds || 10), 15);\n      const btn = document.getElementById(\"adWatchBtn\");\n      btn.disabled = true;\n      const timer = setInterval(() =\u003e {\n        document.getElementById(\"adTimerText\").textContent = `আনলক হতে বাকি: ${toBn(secs)} সেকেন্ড...`;\n        if (secs-- \u003c= 0) {\n          clearInterval(timer);\n          btn.disabled = false;\n          grantWebUnlock(state.pendingMat.id);\n          closeAdModal();\n          renderSubjects();\n          openReader(state.pendingMat, state.pendingSub);\n        }\n      }, 1000);\n    }\n\n    function closeAdModal() { document.getElementById(\"adModal\").style.display = \"none\"; }\n\n    async function openReader(mat, sub) {\n      state.activeMatId = mat.id;\n      document.getElementById(\"readerDoneCheck\").checked = getCompletedWebMaterials().has(mat.id);\n      switchView(\"reader\");\n      document.getElementById(\"readerTitle\").textContent = mat.title_bn;\n      document.getElementById(\"readerMeta\").textContent = `${sub ? sub.title_bn + \" · \" : \"\"}${toBn(mat.page_count)} পৃষ্ঠা · ${toBn(mat.download_count)} বার পড়া হয়েছে`;\n      const res = await fetch(\"/api/materials/\" + mat.id);\n      state.activeDetail = await res.json();\n      const ch = state.activeDetail.chapters || [];\n      const card = document.getElementById(\"readerChaptersCard\");\n      if (ch.length) {\n        card.classList.remove(\"hidden\");\n        document.getElementById(\"readerChapterSelect\").innerHTML = ch.map((c) =\u003e `\u003coption value=\"${c.id}\"\u003e${c.title_bn}\u003c/option\u003e`).join(\"\");\n      } else { card.classList.add(\"hidden\"); }\n      renderReaderSection();\n    }\n\n    function selectQaSection(sec, btn) {\n      state.qaSection = sec;\n      document.querySelectorAll(\".sec-btn\").forEach((b) =\u003e b.classList.remove(\"active\"));\n      btn.classList.add(\"active\");\n      renderReaderSection();\n    }\n\n    function renderReaderSection() {\n      const d = state.activeDetail; if (!d) return;\n      const chId = document.getElementById(\"readerChapterSelect\").value;\n      const pages = (d.qaPages || []).filter((p) =\u003e p.chapter_id === chId \u0026\u0026 p.section_part === state.qaSection);\n      let html = \"\";\n      pages.forEach((p) =\u003e {\n        const items = JSON.parse(p.qa_json || \"[]\");\n        items.forEach((qa, idx) =\u003e {\n          html += `\u003cdiv class=\"card\" style=\"background:#fffdf8;\"\u003e\u003cb\u003e${toBn(idx+1)}. ${qa.question}\u003c/b\u003e\u003chr style=\"border:none;border-top:1px solid var(--border);margin:8px 0;\"\u003e\u003cdiv\u003eউত্তর: ${qa.answer}\u003c/div\u003e\u003c/div\u003e`;\n        });\n      });\n      if (d.material?.body_text_bn) {\n        html += `\u003cdiv class=\"card\" style=\"background:#fffdf8;white-space:pre-line;\"\u003e${d.material.body_text_bn}\u003c/div\u003e`;\n      }\n      const isBookPdf = d.material?.category === \"book\" \u0026\u0026 d.material?.r2_pdf_key;\n      if (isBookPdf) {\n        html += `\u003cdiv class=\"card\" style=\"background:#fffdf8;\" oncontextmenu=\"return false\"\u003e\n          \u003cdiv style=\"font-size:13px;font-weight:700;color:#065f46;background:#ecfdf5;padding:8px 10px;border-radius:8px;margin-bottom:10px;\"\u003eসুরক্ষিত বই রিডার (ডাউনলোড বন্ধ — শুধুমাত্র পড়ার জন্য)\u003c/div\u003e\n          \u003cdiv id=\"webPdfCanvasBox\" style=\"display:grid;gap:12px;\"\u003eবই লোড হচ্ছে...\u003c/div\u003e\n        \u003c/div\u003e`;\n      }\n      document.getElementById(\"readerBody\").innerHTML = html || `\u003cdiv class=\"card\"\u003eকোনো প্রশ্নোত্তর পাওয়া যায়নি।\u003c/div\u003e`;\n      if (isBookPdf) renderSecureWebBookPdf(d.material.r2_pdf_key);\n    }\n\n    async function renderSecureWebBookPdf(ref) {\n      const box = document.getElementById(\"webPdfCanvasBox\");\n      if (!box) return;\n      if (ref.startsWith(\"http\")) {\n        const m = ref.match(/\\/d\\/([^/]+)/);\n        const embedUrl = m ? `https://drive.google.com/file/d/${m[1]}/preview` : ref;\n        box.innerHTML = `\u003cdiv style=\"position:relative;width:100%;height:72vh;\"\u003e\n          \u003ciframe src=\"${embedUrl}\" style=\"width:100%;height:100%;border:none;border-radius:10px;\" sandbox=\"allow-scripts allow-same-origin\"\u003e\u003c/iframe\u003e\n          \u003cdiv style=\"position:absolute;top:0;right:0;width:58px;height:58px;\" title=\"ডাউনলোড বন্ধ\"\u003e\u003c/div\u003e\n        \u003c/div\u003e`;\n        return;\n      }\n      if (!window.pdfjsLib) { box.textContent = \"PDF ভিউয়ার লোড করা যায়নি।\"; return; }\n      try {\n        const pdf = await pdfjsLib.getDocument(\"/api/files/\" + encodeURIComponent(ref)).promise;\n        box.innerHTML = \"\";\n        for (let p = 1; p \u003c= pdf.numPages; p++) {\n          const page = await pdf.getPage(p);\n          const vp = page.getViewport({ scale: 1.4 });\n          const canvas = document.createElement(\"canvas\");\n          canvas.width = vp.width;\n          canvas.height = vp.height;\n          canvas.style.width = \"100%\";\n          canvas.style.borderRadius = \"8px\";\n          canvas.style.border = \"1px solid #d9e2f1\";\n          canvas.oncontextmenu = () =\u003e false;\n          box.appendChild(canvas);\n          await page.render({ canvasContext: canvas.getContext(\"2d\"), viewport: vp }).promise;\n        }\n      } catch (e) {\n        box.textContent = \"PDF পড়া যায়নি বা নেটওয়ার্ক সমস্যা হয়েছে।\";\n      }\n    }\n\n    function switchView(name, btn, allowGuestHome = false) {\n      if (name === \"home\" \u0026\u0026 !allowGuestHome) {\n        const s = getSession();\n        if (!s || s.isGuest) {\n          state.guestSession = null;\n          name = \"auth\";\n        }\n      }\n      [\"auth\",\"home\",\"reader\",\"notices\",\"tools\",\"profile\",\"exam\"].forEach((v) =\u003e document.getElementById(\"view-\" + v).classList.add(\"hidden\"));\n      document.getElementById(\"view-\" + name).classList.remove(\"hidden\");\n      document.getElementById(\"bottomNav\").classList.toggle(\"hidden\", name === \"auth\");\n      if (btn) {\n        document.querySelectorAll(\".nav-btn\").forEach((b) =\u003e b.classList.remove(\"active\"));\n        btn.classList.add(\"active\");\n      }\n    }\n\n    function openOtpModal() {\n      state.otpSent = false;\n      document.getElementById(\"otpStep2\").classList.add(\"hidden\");\n      document.getElementById(\"otpActionBtn\").textContent = \"OTP পাঠান\";\n      document.getElementById(\"otpFeedback\").textContent = \"\";\n      document.getElementById(\"otpEmail\").value = document.getElementById(\"authEmail\").value;\n      document.getElementById(\"otpModal\").style.display = \"grid\";\n    }\n    function closeOtpModal() { document.getElementById(\"otpModal\").style.display = \"none\"; }\n    async function submitOtpReset() {\n      const fb = document.getElementById(\"otpFeedback\");\n      const email = document.getElementById(\"otpEmail\").value.trim();\n      if (!state.otpSent) {\n        const res = await fetch(\"/api/auth/forgot-password\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ email }) });\n        const d = await res.json();\n        fb.textContent = d.message || d.error;\n        if (res.ok) {\n          state.otpSent = true;\n          document.getElementById(\"otpStep2\").classList.remove(\"hidden\");\n          document.getElementById(\"otpActionBtn\").textContent = \"পাসওয়ার্ড সেট করুন\";\n        }\n      } else {\n        const res = await fetch(\"/api/auth/reset-password\", {\n          method: \"POST\", headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify({ email, otp: document.getElementById(\"otpCode\").value, newPassword: document.getElementById(\"otpNewPass\").value }),\n        });\n        const d = await res.json();\n        fb.textContent = d.message || d.error;\n      }\n    }\n\n    init();\n  \u003c/script\u003e\n\u003c/body\u003e\n\u003c/html\u003e\n";
const ADMIN_HTML = "\u003c!DOCTYPE html\u003e\n\u003chtml lang=\"bn\"\u003e\n\u003chead\u003e\n  \u003cmeta charset=\"UTF-8\" /\u003e\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /\u003e\n  \u003ctitle\u003eNU STUDY HUB — অ্যাডমিন ড্যাশবোর্ড\u003c/title\u003e\n  \u003cstyle\u003e\n    :root {\n      --bg: #f5f2ea;\n      --header-bg: #faf8f3;\n      --card: #ffffff;\n      --ink: #1e242c;\n      --muted: #6b7280;\n      --coral: #d96b48;\n      --sage: #5c7f5e;\n      --amber: #dda520;\n      --border: #e8e2d5;\n      --soft-input: #f7f4ec;\n    }\n    * { box-sizing: border-box; font-family: system-ui, -apple-system, \u0027Noto Sans Bengali\u0027, sans-serif; }\n    body { margin: 0; background: var(--bg); color: var(--ink); padding-bottom: 84px; }\n\n    /* Header matching Lovable screenshots */\n    header {\n      background: var(--header-bg);\n      border-bottom: 1px solid var(--border);\n      padding: 10px 14px;\n      position: sticky;\n      top: 0;\n      z-index: 30;\n    }\n    .header-inner {\n      max-width: 780px;\n      margin: 0 auto;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n    }\n    .header-left { display: flex; align-items: center; gap: 10px; }\n    .menu-btn {\n      background: none; border: none; font-size: 22px; color: var(--ink);\n      cursor: pointer; padding: 4px 6px; line-height: 1;\n    }\n    .logo-badge {\n      width: 40px; height: 40px; border-radius: 12px;\n      background: var(--coral); color: #fff; font-weight: 800;\n      display: grid; place-items: center; font-size: 15px; flex-shrink: 0; overflow: hidden;\n    }\n    .header-right { display: flex; align-items: center; gap: 8px; }\n    .icon-circle {\n      width: 36px; height: 36px; border-radius: 999px; border: 1px solid var(--border);\n      background: #fff; display: grid; place-items: center; cursor: pointer; font-size: 15px;\n    }\n    .avatar-circle {\n      width: 36px; height: 36px; border-radius: 999px; border: 1px solid #d5ddd3;\n      background: #e2e8df; color: #364538; font-weight: 700; font-size: 14px;\n      display: grid; place-items: center; cursor: pointer;\n    }\n\n    /* Drawer Menu */\n    .drawer-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);\n      z-index: 60; display: none;\n    }\n    .drawer-panel {\n      position: fixed; top: 0; left: 0; bottom: 0; width: 290px; max-width: 84vw;\n      background: var(--header-bg); border-right: 1px solid var(--border);\n      padding: 18px 14px; z-index: 61; display: grid; align-content: start; gap: 8px;\n      overflow-y: auto;\n    }\n    .drawer-item {\n      background: #fff; border: 1px solid var(--border); border-radius: 14px;\n      padding: 12px 14px; text-align: left; font-weight: 700; font-size: 14px;\n      color: var(--ink); cursor: pointer; display: flex; align-items: center; gap: 10px;\n    }\n\n    .container { max-width: 780px; margin: 14px auto; padding: 0 16px; display: grid; gap: 14px; }\n\n    /* 3 Stat Cards matching screenshot with subtle depth */\n    .stats-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n    .stat-card {\n      border-radius: 18px; padding: 17px 14px; color: #fff;\n      box-shadow: 0 6px 16px rgba(0,0,0,.08);\n      transition: transform .15s ease;\n    }\n    .stat-card:hover { transform: translateY(-2px); }\n    .stat-card .num { font-size: 28px; font-weight: 800; line-height: 1.1; }\n    .stat-card .lbl { font-size: 13px; margin-top: 8px; opacity: .95; font-weight: 600; }\n\n    /* Action List Cards: 1-col on mobile (exact screenshot), 2-col on laptop */\n    .action-list { display: grid; gap: 10px; }\n    @media (min-width: 640px) {\n      .action-list { grid-template-columns: 1fr 1fr; }\n    }\n    .action-card {\n      background: var(--card); border: 1px solid var(--border); border-radius: 18px;\n      padding: 14px 16px; display: flex; align-items: center; gap: 14px; cursor: pointer;\n      width: 100%; text-align: left; box-shadow: 0 2px 8px rgba(30,36,44,.035);\n      transition: transform .14s ease, box-shadow .14s ease, border-color .14s ease;\n    }\n    .action-card:hover {\n      transform: translateY(-1px);\n      border-color: rgba(217, 107, 72, 0.45);\n      box-shadow: 0 6px 16px rgba(217, 107, 72, 0.08);\n    }\n    .action-icon {\n      width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center;\n      font-size: 20px; flex-shrink: 0;\n    }\n    .action-title { font-size: 15px; font-weight: 800; color: var(--ink); }\n    .action-sub { font-size: 12px; color: var(--muted); margin-top: 3px; }\n    .chev { color: #94a3b8; font-size: 19px; font-weight: 600; margin-left: auto; }\n\n    /* Upload Stepper matching screenshot 3 \u0026 4 */\n    .upload-head { display: flex; align-items: center; gap: 12px; }\n    .back-btn {\n      width: 38px; height: 38px; border-radius: 999px; border: 1px solid var(--border);\n      background: #fff; cursor: pointer; font-size: 18px; display: grid; place-items: center;\n    }\n    .stepper {\n      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;\n      background: #fff; border: 1px solid var(--border); border-radius: 999px; padding: 5px;\n    }\n    .step-pill {\n      border: none; border-radius: 999px; padding: 8px 6px; font-size: 12px; font-weight: 700;\n      cursor: pointer; background: #ede9df; color: var(--muted);\n    }\n    .step-pill.active { background: var(--coral); color: #fff; }\n\n    .card {\n      background: var(--card); border: 1px solid var(--border); border-radius: 22px;\n      padding: 16px; display: grid; gap: 11px; box-shadow: 0 2px 10px rgba(30,36,44,.04);\n    }\n    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n    input, select, textarea {\n      width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--border);\n      background: var(--soft-input); font-size: 14px; color: var(--ink); outline: none;\n    }\n    input:focus, select:focus, textarea:focus { border-color: var(--coral); background: #fff; }\n    label { display: block; font-size: 12px; font-weight: 700; color: var(--muted); margin-bottom: 4px; }\n\n    .btn-coral {\n      background: var(--coral); color: #fff; border: none; border-radius: 999px;\n      padding: 13px 18px; font-size: 15px; font-weight: 800; cursor: pointer; width: 100%;\n    }\n    .btn-sage {\n      background: var(--sage); color: #fff; border: none; border-radius: 12px;\n      padding: 10px 14px; font-size: 13px; font-weight: 700; cursor: pointer;\n    }\n    .btn-outline {\n      background: #fff; color: var(--ink); border: 1px solid var(--border);\n      border-radius: 12px; padding: 9px 12px; font-size: 13px; font-weight: 700; cursor: pointer;\n    }\n    .btn-danger {\n      background: #fee2e2; color: #b91c1c; border: none; border-radius: 10px;\n      padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer;\n    }\n    .info-banner {\n      background: #fbf2db; color: #5c4b23; border-radius: 14px;\n      padding: 11px 14px; font-size: 12.5px; line-height: 1.45;\n    }\n    .status { font-size: 13px; font-weight: 700; color: var(--sage); }\n    .hidden { display: none !important; }\n\n    /* Admin Secret Modal (only shown when unlocked key isn\u0027t connected yet) */\n    .modal-backdrop {\n      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); display: none;\n      place-items: center; padding: 16px; z-index: 80;\n    }\n    .modal-card {\n      background: #fff; border-radius: 22px; max-width: 420px; width: 100%; padding: 20px;\n      display: grid; gap: 10px; border: 1px solid var(--border);\n    }\n\n    /* Bottom nav EXACT match to screenshots */\n    .bottom-nav {\n      position: fixed; bottom: 0; left: 0; right: 0; background: var(--header-bg);\n      border-top: 1px solid var(--border); display: flex; justify-content: space-around;\n      padding: 8px 6px; z-index: 30;\n    }\n    .nav-btn {\n      background: none; border: none; color: var(--muted); font-size: 11.5px; font-weight: 700;\n      cursor: pointer; display: grid; place-items: center; gap: 2px; padding: 4px 12px;\n      text-decoration: none;\n    }\n    .nav-btn.active { color: var(--coral); }\n  \u003c/style\u003e\n\u003c/head\u003e\n\u003cbody\u003e\n  \u003c!-- STRICT ADMIN LOGIN LOCK SCREEN (Dashboard stays completely hidden until valid ADMIN_SECRET is verified!) --\u003e\n  \u003csection id=\"adminLoginGate\" style=\"min-height:100vh;display:grid;place-items:center;padding:18px;background:radial-gradient(circle at top,#fdfaf2,var(--bg));\"\u003e\n    \u003cdiv class=\"card\" style=\"max-width:420px;width:100%;padding:26px;text-align:center;box-shadow:0 12px 32px rgba(30,36,44,.07);\"\u003e\n      \u003cdiv class=\"logo-badge\" style=\"width:60px;height:60px;font-size:21px;margin:0 auto 6px;box-shadow:0 6px 16px rgba(217,107,72,.3);\"\u003eNU\u003c/div\u003e\n      \u003cdiv style=\"font-size:22px;font-weight:800;\"\u003eঅ্যাডমিন প্যানেল লগইন\u003c/div\u003e\n      \u003cdiv style=\"font-size:13px;color:var(--muted);\"\u003eপ্রবেশ করতে আপনার নির্ধারিত Admin Secret Key দিন।\u003c/div\u003e\n      \u003cdiv style=\"position:relative;\"\u003e\n        \u003cinput id=\"adminKey\" type=\"password\" placeholder=\"Admin Secret Key লিখুন\" style=\"padding-right:44px;\" onkeydown=\"if(event.key===\u0027Enter\u0027)loginAdmin()\" /\u003e\n        \u003cbutton type=\"button\" onclick=\"toggleAdminPassVis()\" style=\"position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:17px;cursor:pointer;\" title=\"দেখুন\"\u003e👁️\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"loginError\" style=\"color:#dc2626;font-size:13px;font-weight:700;\" class=\"hidden\"\u003e\u003c/div\u003e\n      \u003cbutton id=\"adminLoginBtn\" class=\"btn-coral\" onclick=\"loginAdmin()\"\u003eলগইন করুন\u003c/button\u003e\n      \u003ca href=\"/\" style=\"font-size:13px;color:var(--muted);text-decoration:none;margin-top:4px;\"\u003e← মূল ওয়েবসাইটে ফিরে যান\u003c/a\u003e\n    \u003c/div\u003e\n  \u003c/section\u003e\n\n  \u003c!-- PROTECTED ADMIN SHELL (Shown ONLY after server-verified ADMIN_SECRET) --\u003e\n  \u003cdiv id=\"adminAppShell\" class=\"hidden\"\u003e\n  \u003cheader\u003e\n    \u003cdiv class=\"header-inner\"\u003e\n      \u003cdiv class=\"header-left\"\u003e\n        \u003cbutton class=\"menu-btn\" onclick=\"openDrawer()\" aria-label=\"মেনু\"\u003e☰\u003c/button\u003e\n        \u003cdiv class=\"logo-badge\"\u003e\n          \u003cimg id=\"headerLogoImg\" src=\"\" alt=\"\" style=\"width:100%;height:100%;object-fit:cover;display:none;\" /\u003e\n          \u003cspan id=\"headerLogoText\"\u003eNU\u003c/span\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003cdiv style=\"font-weight:800;font-size:17px;letter-spacing:-.2px;\"\u003eNU STUDY HUB\u003c/div\u003e\n          \u003cdiv style=\"font-size:12px;color:var(--muted);\"\u003eজাতীয় বিশ্ববিদ্যালয়\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"header-right\"\u003e\n        \u003cbutton class=\"icon-circle\" title=\"নোটিশ\" onclick=\"openTab(\u0027notices\u0027)\"\u003e🔔\u003c/button\u003e\n        \u003cbutton class=\"avatar-circle\" id=\"connPill\" title=\"অ্যাডমিন কী\" onclick=\"openAuthModal()\"\u003eF\u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/header\u003e\n\n  \u003c!-- Side Drawer Menu (☰) for extra Admin tools without cluttering Dashboard --\u003e\n  \u003cdiv id=\"drawerBackdrop\" class=\"drawer-backdrop\" onclick=\"closeDrawer()\"\u003e\u003c/div\u003e\n  \u003caside id=\"drawerPanel\" class=\"drawer-panel hidden\"\u003e\n    \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;\"\u003e\n      \u003cb style=\"font-size:16px;\"\u003eঅ্যাডমিন মেনু\u003c/b\u003e\n      \u003cbutton class=\"icon-circle\" onclick=\"closeDrawer()\"\u003e✕\u003c/button\u003e\n    \u003c/div\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"openTab(\u0027dashboard\u0027);closeDrawer()\"\u003e🛡️ অ্যাডমিন ড্যাশবোর্ড\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"openTab(\u0027materials\u0027);closeDrawer()\"\u003e📚 সব প্রকাশিত কনটেন্ট\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"openTab(\u0027curriculum\u0027);closeDrawer()\"\u003e🎓 কোর্স, বিভাগ ও বিষয়\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"openTab(\u0027notices\u0027);closeDrawer()\"\u003e🔔 নোটিশ প্রকাশ\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"openTab(\u0027ads\u0027);closeDrawer()\"\u003e⚙️ লোগো, বিজ্ঞাপন ও ইউজার\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"autoInitDatabase();closeDrawer()\"\u003e⚡ ১-ক্লিকে ডেটাবেস সেটআপ\u003c/button\u003e\n    \u003cbutton class=\"drawer-item\" onclick=\"logoutAdmin()\" style=\"color:#b91c1c;\"\u003e🔒 লগআউট / লক করুন\u003c/button\u003e\n  \u003c/aside\u003e\n\n  \u003c!-- DB Setup Prompt Card Modal (only usable after Admin login) --\u003e\n  \u003cdiv id=\"authModal\" class=\"modal-backdrop\"\u003e\n    \u003cdiv class=\"modal-card\"\u003e\n      \u003cdiv style=\"font-size:18px;font-weight:800;\"\u003eডেটাবেস স্ট্যাটাস\u003c/div\u003e\n      \u003cdiv id=\"connFeedback\" class=\"status\"\u003eডেটাবেস সেটআপ প্রয়োজন হতে পারে।\u003c/div\u003e\n      \u003cbutton class=\"btn-sage\" onclick=\"autoInitDatabase()\"\u003e⚡ ১-ক্লিকে ডেটাবেস ও টেবিল তৈরি করুন\u003c/button\u003e\n      \u003cbutton class=\"btn-outline\" onclick=\"closeAuthModal()\"\u003eবন্ধ করুন\u003c/button\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003cmain class=\"container\"\u003e\n    \u003c!-- 1. ADMIN DASHBOARD HOME (exact match to screenshots 1 \u0026 2) --\u003e\n    \u003csection id=\"tab-dashboard\" style=\"display:grid;gap:16px;\"\u003e\n      \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;\"\u003e\n        \u003cdiv style=\"font-size:25px;font-weight:800;\"\u003eঅ্যাডমিন ড্যাশবোর্ড\u003c/div\u003e\n        \u003cbutton id=\"dbWarningBtn\" class=\"btn-sage hidden\" onclick=\"autoInitDatabase()\"\u003e⚡ ১-ক্লিকে DB সেটআপ\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"stats-3\"\u003e\n        \u003cdiv class=\"stat-card\" style=\"background:linear-gradient(135deg,#e0724d,#c85835);cursor:pointer;\" onclick=\"openMaterialsFilter(\u0027book\u0027)\"\u003e\n          \u003cdiv id=\"statBooks\" class=\"num\"\u003e০\u003c/div\u003e\n          \u003cdiv class=\"lbl\"\u003eবই\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"stat-card\" style=\"background:linear-gradient(135deg,#668b68,#4d6c4f);cursor:pointer;\" onclick=\"openTab(\u0027ads\u0027)\"\u003e\n          \u003cdiv id=\"statUsers\" class=\"num\"\u003e০\u003c/div\u003e\n          \u003cdiv class=\"lbl\"\u003eইউজার\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"stat-card\" style=\"background:linear-gradient(135deg,#e4ae29,#c99114);cursor:pointer;\" onclick=\"openMaterialsFilter(\u0027suggestion\u0027)\"\u003e\n          \u003cdiv id=\"statSuggestions\" class=\"num\"\u003e০\u003c/div\u003e\n          \u003cdiv class=\"lbl\"\u003eসাজেশন\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cbutton class=\"action-card\" style=\"background:#fffdf8;\" onclick=\"openMaterialsFilter(\u0027all\u0027)\"\u003e\n        \u003cdiv class=\"action-icon\" style=\"background:#edf3ed;color:var(--sage);\"\u003e📚\u003c/div\u003e\n        \u003cdiv\u003e\n          \u003cdiv class=\"action-title\"\u003eসব প্রকাশিত বই ও কনটেন্ট ম্যানেজ করুন\u003c/div\u003e\n          \u003cdiv class=\"action-sub\"\u003eএখান থেকে বই এডিট, অধ্যায় যোগ বা মুছতে পারবেন\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n      \u003c/button\u003e\n\n      \u003cdiv style=\"display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1px solid var(--border);border-radius:14px;padding:10px 14px;flex-wrap:wrap;\"\u003e\n        \u003cdiv style=\"font-size:12.5px;color:var(--muted);\"\u003eচালু কোর্স: \u003cb id=\"activeCoursesStrip\" style=\"color:var(--ink);\"\u003eলোড হচ্ছে...\u003c/b\u003e\u003c/div\u003e\n        \u003cbutton class=\"btn-outline\" style=\"padding:5px 10px;font-size:12px;\" onclick=\"openTab(\u0027curriculum\u0027)\"\u003eপরিবর্তন\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003cdiv\u003e\n        \u003cdiv style=\"font-size:19px;font-weight:800;\"\u003eনতুন আপলোড\u003c/div\u003e\n        \u003cdiv style=\"font-size:13px;color:var(--muted);margin-top:2px;\"\u003eযে ধরনের কন্টেন্ট যোগ করবেন সেটি বেছে নিন\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"action-list\"\u003e\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027book\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#fdede7;color:var(--coral);\"\u003e📖\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eবই আপলোড\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eতথ্য, অধ্যায়, ক/খ/গ বিভাগ ও প্রশ্নোত্তর\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027suggestion\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#edf3ed;color:var(--sage);\"\u003e💡\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eসাজেশন আপলোড\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eবিষয়ভিত্তিক সাজেশন প্রকাশ করুন\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027past_question\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#edf1f5;color:#475569;\"\u003e❓\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eপ্রশ্নব্যাংক আপলোড\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eবিগত সালের প্রশ্ন আলাদাভাবে সাজান\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027super_suggestion\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#fdede7;color:var(--coral);\"\u003e✨\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eসুপার সাজেশন\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eআপডেট সুপার সাজেশন প্রকাশ করুন\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027incourse\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#edf3ed;color:var(--sage);\"\u003e🎓\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eইনকোর্স\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eইনকোর্স পরীক্ষার প্রস্তুতি\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openUploadFlow(\u0027model_test\u0027)\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#fbf3de;color:#b45309;\"\u003e📝\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eস্পেশাল মডেল টেস্ট\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003eবিশেষ মডেল টেস্ট যোগ করুন\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n\n        \u003cbutton class=\"action-card\" onclick=\"openExamBuilder()\"\u003e\n          \u003cdiv class=\"action-icon\" style=\"background:#ede9fe;color:#6d28d9;\"\u003e🏆\u003c/div\u003e\n          \u003cdiv\u003e\n            \u003cdiv class=\"action-title\"\u003eফাইনাল / প্রস্তুতিমূলক পরীক্ষা\u003c/div\u003e\n            \u003cdiv class=\"action-sub\"\u003e১০০% প্রগ্রেস পূর্ণ হলে শিক্ষার্থী ফাইনাল পরীক্ষা দিতে পারবে\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cspan class=\"chev\"\u003e›\u003c/span\u003e\n        \u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 2. STEP-BY-STEP UPLOAD (exact match to screenshots 3 \u0026 4) --\u003e\n    \u003csection id=\"tab-upload\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv id=\"uploadCatHeading\" style=\"font-size:22px;font-weight:800;\"\u003eবই আপলোড\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"stepper\"\u003e\n        \u003cbutton id=\"stepBtn1\" class=\"step-pill active\" onclick=\"setUploadStep(1)\"\u003e১ · বইয়ের তথ্য\u003c/button\u003e\n        \u003cbutton id=\"stepBtn2\" class=\"step-pill\" onclick=\"setUploadStep(2)\"\u003e২ · অধ্যায়\u003c/button\u003e\n        \u003cbutton id=\"stepBtn3\" class=\"step-pill\" onclick=\"setUploadStep(3)\"\u003e৩ · বিভাগ ও প্রশ্ন\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003cdiv id=\"uploadStep1\" class=\"card\"\u003e\n        \u003cdiv\u003e\n          \u003clabel\u003eশিরোনাম\u003c/label\u003e\n          \u003cinput id=\"matTitle\" placeholder=\"যেমন: রাষ্ট্রবিজ্ঞান পরিচিতি / বাংলা ১ম পত্র\" /\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003clabel\u003eপৃষ্ঠা সংখ্যা (আনুমানিক — পরেও এডিট করা যাবে)\u003c/label\u003e\n          \u003cinput id=\"matPages\" type=\"number\" placeholder=\"যেমন: ২৪\" value=\"20\" /\u003e\n        \u003c/div\u003e\n\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cdiv\u003e\n            \u003clabel\u003eকোর্স (অনার্স / ডিগ্রি / মাস্টার্স)\u003c/label\u003e\n            \u003cselect id=\"upCourse\" onchange=\"syncUploadCascade(\u0027course\u0027)\"\u003e\u003c/select\u003e\n          \u003c/div\u003e\n          \u003cdiv\u003e\n            \u003clabel\u003eবর্ষ\u003c/label\u003e\n            \u003cselect id=\"upYear\" onchange=\"syncUploadCascade(\u0027year\u0027)\"\u003e\u003c/select\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n\n        \u003c!-- Shown cleanly when Degree (or BA/BSS/BBS/BSC) is selected --\u003e\n        \u003cdiv id=\"upDegreeBranchWrap\" class=\"hidden\"\u003e\n          \u003clabel\u003eডিগ্রির শাখা (BA ও BSS-এ কমন বিষয় হলে উভয়ই বাছাই করতে পারেন)\u003c/label\u003e\n          \u003cselect id=\"upDegreeBranch\"\u003e\n            \u003coption value=\"BA / BSS (উভয় শাখার জন্য)\"\u003eBA ও BSS (উভয়ই)\u003c/option\u003e\n            \u003coption value=\"BA (বিএ)\"\u003eBA (বিএ)\u003c/option\u003e\n            \u003coption value=\"BSS (বিএসএস)\"\u003eBSS (বিএসএস)\u003c/option\u003e\n            \u003coption value=\"BBS (বিবিএস)\"\u003eBBS (বিবিএস)\u003c/option\u003e\n            \u003coption value=\"BSc (বিএসসি)\"\u003eBSc (বিএসসি)\u003c/option\u003e\n          \u003c/select\u003e\n        \u003c/div\u003e\n\n        \u003cdiv\u003e\n          \u003clabel\u003eবিভাগ / ডিপার্টমেন্ট\u003c/label\u003e\n          \u003cselect id=\"upDept\" onchange=\"syncUploadCascade(\u0027dept\u0027)\"\u003e\u003c/select\u003e\n        \u003c/div\u003e\n\n        \u003cdiv\u003e\n          \u003clabel\u003eবিষয় / খণ্ড বা পত্র (যেমন: রাষ্ট্রবিজ্ঞান ৩য় খণ্ড, বাংলা ১ম পত্র)\u003c/label\u003e\n          \u003cinput id=\"upSubjectInline\" placeholder=\"বিষয় বা খণ্ডের নাম লিখুন...\" /\u003e\n          \u003cselect id=\"upSubjectSelect\" onchange=\"onPickSubjectDropdown()\" style=\"margin-top:8px;\"\u003e\u003c/select\u003e\n        \u003c/div\u003e\n\n        \u003c!-- Category-specific fields so ALL 7 options work distinctly --\u003e\n        \u003cdiv id=\"catPastYearWrap\" class=\"hidden\"\u003e\n          \u003clabel\u003eপরীক্ষার সাল (প্রশ্নব্যাংক)\u003c/label\u003e\n          \u003cinput id=\"catPastYear\" placeholder=\"যেমন: ২০২৩, ২০২২, ২০২১\" /\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"catSuperPctWrap\" class=\"hidden\"\u003e\n          \u003clabel\u003eসুপার সাজেশন কমন (%) ব্যাজ\u003c/label\u003e\n          \u003cinput id=\"catSuperPct\" placeholder=\"যেমন: ৯৯% কমন (চূড়ান্ত)\" value=\"৯৯% কমন\" /\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"catIncourseWrap\" class=\"hidden\"\u003e\n          \u003clabel\u003eইনকোর্স নম্বর ও নির্দেশনা\u003c/label\u003e\n          \u003cinput id=\"catIncourseInfo\" placeholder=\"যেমন: ২০ নম্বর · ১ম ইনকোর্স / অ্যাসাইনমেন্ট\" /\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"catModelWrap\" class=\"hidden\"\u003e\n          \u003clabel\u003eমডেল টেস্ট সময় ও পূর্ণমান\u003c/label\u003e\n          \u003cinput id=\"catModelInfo\" placeholder=\"যেমন: সময় ৬০ মিনিট · পূর্ণমান ১০০\" /\u003e\n        \u003c/div\u003e\n\n        \u003c!-- Strictly Book-only PDF / Drive option --\u003e\n        \u003cdiv id=\"bookPdfGroup\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;padding:12px;display:grid;gap:6px;\"\u003e\n          \u003cdiv style=\"font-weight:800;font-size:13px;color:var(--coral);\"\u003eঐচ্ছিক: বইয়ের PDF বা Google Drive (ডাউনলোড বন্ধ থাকবে)\u003c/div\u003e\n          \u003cinput id=\"matPdf\" type=\"file\" accept=\"application/pdf\" /\u003e\n          \u003cinput id=\"matDriveUrl\" placeholder=\"অথবা Google Drive লিংক দিন (ঐচ্ছিক)\" /\u003e\n        \u003c/div\u003e\n\n        \u003cdiv class=\"info-banner\" id=\"uploadTipsText\"\u003e\n          বই প্রকাশের পর অধ্যায় ও ক, খ, গ বিভাগে প্রশ্নোত্তর যোগ করতে পারবেন। নিচের লেখাটি ঐচ্ছিক (ভূমিকা বা মূল টেক্সট)।\n        \u003c/div\u003e\n\n        \u003ctextarea id=\"matBody\" rows=\"7\" placeholder=\"এখানে পুরো লেখা লিখুন বা পেস্ট করুন...\u0026#10;\u0026#10;টিপস: লাইনের শুরুতে ## দিলে সেটি উপশিরোনাম হবে। খালি লাইন দিলে নতুন অনুচ্ছেদ।\"\u003e\u003c/textarea\u003e\n\n        \u003cdiv style=\"display:flex;gap:8px;\"\u003e\n          \u003cbutton id=\"cancelEditBtn\" class=\"btn-outline hidden\" style=\"flex:0.6;\" onclick=\"cancelMaterialEdit()\"\u003eবাতিল\u003c/button\u003e\n          \u003cbutton id=\"publishMatBtn\" class=\"btn-coral\" style=\"flex:1;\" onclick=\"publishMaterial()\"\u003eপ্রকাশ করুন\u003c/button\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"uploadStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003c!-- Step 2: Chapter --\u003e\n      \u003cdiv id=\"uploadStep2\" class=\"card hidden\"\u003e\n        \u003cdiv style=\"font-weight:800;font-size:15px;\"\u003eঅধ্যায় নির্বাচন বা নতুন অধ্যায় যোগ করুন\u003c/div\u003e\n        \u003cselect id=\"chMaterial\" onchange=\"loadBookChaptersForEditor()\"\u003e\u003c/select\u003e\n        \u003cdiv id=\"existingChaptersBox\" style=\"display:flex;gap:6px;flex-wrap:wrap;\"\u003e\u003c/div\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cinput id=\"chNumber\" type=\"number\" value=\"1\" placeholder=\"অধ্যায় নং\" onchange=\"syncSelectedChapterQa()\" /\u003e\n          \u003cinput id=\"chTitle\" placeholder=\"অধ্যায়ের নাম (যেমন: অধ্যায় ১: রাষ্ট্রবিজ্ঞান)\" /\u003e\n        \u003c/div\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"goToChapterQaStep()\"\u003eপরবর্তী: ক / খ / গ বিভাগ ও প্রশ্নোত্তর →\u003c/button\u003e\n      \u003c/div\u003e\n\n      \u003c!-- Step 3: Q\u0026A Builder (NO JSON) --\u003e\n      \u003cdiv id=\"uploadStep3\" class=\"card hidden\"\u003e\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\"\u003e\n          \u003cdiv id=\"activeChSummary\" style=\"font-weight:800;font-size:15px;\"\u003eক / খ / গ বিভাগে প্রশ্ন ও উত্তর\u003c/div\u003e\n          \u003cbutton class=\"btn-outline\" style=\"padding:5px 10px;font-size:12px;\" onclick=\"setUploadStep(2)\"\u003e← অধ্যায় বদলান\u003c/button\u003e\n        \u003c/div\u003e\n        \u003cselect id=\"chPart\" onchange=\"syncSelectedChapterQa()\"\u003e\n          \u003coption value=\"partA\"\u003eক বিভাগ — জ্ঞানমূলক প্রশ্ন ও উত্তর\u003c/option\u003e\n          \u003coption value=\"partB\"\u003eখ বিভাগ — সংক্ষিপ্ত প্রশ্ন ও উত্তর\u003c/option\u003e\n          \u003coption value=\"partC\"\u003eগ বিভাগ — বিস্তারিত / রচনামূলক প্রশ্ন ও উত্তর\u003c/option\u003e\n        \u003c/select\u003e\n        \u003cdiv id=\"chPartHint\" class=\"info-banner\"\u003eক বিভাগ: ১–২ লাইনের জ্ঞানমূলক প্রশ্ন ও সংক্ষিপ্ত উত্তর যোগ করুন।\u003c/div\u003e\n        \u003cinput id=\"qaQInput\" placeholder=\"প্রশ্ন লিখুন...\" /\u003e\n        \u003ctextarea id=\"qaAInput\" rows=\"2\" placeholder=\"উত্তর লিখুন...\"\u003e\u003c/textarea\u003e\n        \u003cbutton type=\"button\" class=\"btn-sage\" onclick=\"addQaToDraft()\"\u003e+ তালিকায় প্রশ্ন-উত্তর যোগ করুন\u003c/button\u003e\n        \u003cdiv id=\"qaDraftList\" style=\"display:grid;gap:6px;\"\u003e\u003c/div\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"saveChapterQa()\"\u003eঅধ্যায় ও প্রশ্নোত্তর সেভ করুন\u003c/button\u003e\n        \u003cdiv id=\"chapterStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 2B. OPTION 7: FINAL PREPARATORY EXAM BUILDER --\u003e\n    \u003csection id=\"tab-exam\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv style=\"font-size:21px;font-weight:800;\"\u003eফাইনাল / প্রস্তুতিমূলক পরীক্ষা\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"info-banner\"\u003e\n        এই পরীক্ষা শুধুমাত্র তখনই শিক্ষার্থীর জন্য আনলক হবে, যখন তার ওই বর্ষ/বিষয়ের বই ও সাজেশন পড়া **১০০% সম্পূর্ণ** হবে।\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cselect id=\"exDept\" onchange=\"syncExamCascade(\u0027dept\u0027)\"\u003e\u003c/select\u003e\n          \u003cselect id=\"exYear\" onchange=\"syncExamCascade(\u0027year\u0027)\"\u003e\u003c/select\u003e\n        \u003c/div\u003e\n        \u003cselect id=\"exCourse\" onchange=\"syncExamCascade(\u0027course\u0027)\"\u003e\u003c/select\u003e\n        \u003cinput id=\"exSubjectInline\" placeholder=\"বিষয় লিখুন অথবা নিচে বাছাই করুন\" /\u003e\n        \u003cselect id=\"exSubjectSelect\"\u003e\u003c/select\u003e\n        \u003cinput id=\"exQuestion\" placeholder=\"MCQ প্রশ্ন লিখুন...\" /\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cinput id=\"exOpt0\" placeholder=\"অপশন ক\" /\u003e\n          \u003cinput id=\"exOpt1\" placeholder=\"অপশন খ\" /\u003e\n          \u003cinput id=\"exOpt2\" placeholder=\"অপশন গ\" /\u003e\n          \u003cinput id=\"exOpt3\" placeholder=\"অপশন ঘ\" /\u003e\n        \u003c/div\u003e\n        \u003cselect id=\"exCorrect\"\u003e\n          \u003coption value=\"0\"\u003eসঠিক উত্তর: অপশন ক\u003c/option\u003e\n          \u003coption value=\"1\"\u003eসঠিক উত্তর: অপশন খ\u003c/option\u003e\n          \u003coption value=\"2\"\u003eসঠিক উত্তর: অপশন গ\u003c/option\u003e\n          \u003coption value=\"3\"\u003eসঠিক উত্তর: অপশন ঘ\u003c/option\u003e\n        \u003c/select\u003e\n        \u003cinput id=\"exExplanation\" placeholder=\"সংক্ষিপ্ত ব্যাখ্যা (ঐচ্ছিক)\" /\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"saveExamQuestion()\"\u003eপ্রশ্ন সেভ করুন\u003c/button\u003e\n        \u003cdiv id=\"examStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 3. PUBLISHED MATERIALS LIST --\u003e\n    \u003csection id=\"tab-materials\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv style=\"font-size:21px;font-weight:800;\"\u003eসব প্রকাশিত কনটেন্ট\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv id=\"materialsList\" style=\"display:grid;gap:10px;\"\u003e\u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 4. CURRICULUM (COURSES + DEPARTMENTS) --\u003e\n    \u003csection id=\"tab-curriculum\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv style=\"font-size:21px;font-weight:800;\"\u003eকোর্স, বিভাগ ও বিষয়\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\"\u003e\n          \u003cdiv style=\"font-weight:800;\"\u003eচালু কোর্সসমূহ\u003c/div\u003e\n          \u003cbutton class=\"btn-outline\" onclick=\"keepOnlyMainThreeCourses()\"\u003eশুধু ডিগ্রি, অনার্স ও মাস্টার্স রাখুন\u003c/button\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"coursesToggleList\" style=\"display:grid;gap:8px;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eনতুন কোর্স যোগ করুন\u003c/div\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cinput id=\"courseName\" placeholder=\"নাম (যেমন: Degree / LLB)\" /\u003e\n          \u003cinput id=\"courseYears\" type=\"number\" min=\"1\" max=\"5\" value=\"3\" /\u003e\n        \u003c/div\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"addCourse()\"\u003eকোর্স যোগ করুন\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eনতুন বিভাগ যোগ করুন\u003c/div\u003e\n        \u003cinput id=\"deptNameBn\" placeholder=\"বিভাগের নাম (যেমন: ইতিহাস)\" /\u003e\n        \u003cselect id=\"deptCourse\"\u003e\u003c/select\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"addDepartment()\"\u003eবিভাগ যোগ করুন\u003c/button\u003e\n        \u003cdiv id=\"curriculumStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 5. NOTICES --\u003e\n    \u003csection id=\"tab-notices\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv style=\"font-size:21px;font-weight:800;\"\u003eনোটিশ প্রকাশ\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cinput id=\"noticeTitle\" placeholder=\"নোটিশের শিরোনাম\" /\u003e\n        \u003ctextarea id=\"noticeBody\" rows=\"4\" placeholder=\"বিস্তারিত লিখুন...\"\u003e\u003c/textarea\u003e\n        \u003clabel\u003eঐচ্ছিক নোটিশ ছবি\u003c/label\u003e\n        \u003cinput id=\"noticeImage\" type=\"file\" accept=\"image/*\" /\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"publishNotice()\"\u003eনোটিশ প্রকাশ করুন\u003c/button\u003e\n        \u003cdiv id=\"noticeStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003c!-- 6. SETTINGS, LOGO, ADS \u0026 USERS --\u003e\n    \u003csection id=\"tab-ads\" class=\"hidden\" style=\"display:grid;gap:14px;\"\u003e\n      \u003cdiv class=\"upload-head\"\u003e\n        \u003cbutton class=\"back-btn\" onclick=\"openTab(\u0027dashboard\u0027)\"\u003e‹\u003c/button\u003e\n        \u003cdiv style=\"font-size:21px;font-weight:800;\"\u003eলোগো, বিজ্ঞাপন ও ইউজার\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eঅ্যাপ ও ওয়েবসাইট লোগো (শুধুমাত্র অ্যাডমিন)\u003c/div\u003e\n        \u003cdiv style=\"display:flex;align-items:center;gap:12px;\"\u003e\n          \u003cimg id=\"brandLogoPreview\" src=\"\" alt=\"\" style=\"width:48px;height:48px;border-radius:12px;object-fit:cover;display:none;border:1px solid var(--border);\" /\u003e\n          \u003cdiv style=\"font-size:12.5px;color:var(--muted);\"\u003eলোগো না দিলে সবার কাছে \u0027NU\u0027 দেখাবে। আপলোড করলে সবার কাছে চলে যাবে।\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cinput id=\"brandLogoFile\" type=\"file\" accept=\"image/*\" /\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"uploadBrandLogo()\"\u003eলোগো আপলোড করুন\u003c/button\u003e\n        \u003cdiv id=\"logoStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eবিজ্ঞাপন (AdMob / Adsterra) ও Google লগইন সেটিংস\u003c/div\u003e\n        \u003clabel\u003e\u003cinput id=\"adsEnabled\" type=\"checkbox\" style=\"width:auto;margin-right:8px;\" checked /\u003eAndroid অ্যাপে AdMob চালু রাখুন\u003c/label\u003e\n        \u003cinput id=\"admobAppId\" placeholder=\"AdMob App ID\" /\u003e\n        \u003cinput id=\"rewardedUnitId\" placeholder=\"Rewarded Ad Unit ID\" /\u003e\n        \u003cinput id=\"bannerUnitId\" placeholder=\"Banner Ad Unit ID\" /\u003e\n        \u003cdiv class=\"grid-2\"\u003e\n          \u003cdiv\u003e\u003clabel\u003eঅ্যাডের সময় (সেকেন্ড)\u003c/label\u003e\u003cinput id=\"adDuration\" type=\"number\" value=\"30\" /\u003e\u003c/div\u003e\n          \u003cdiv\u003e\u003clabel\u003eআনলক সময় (মিনিট)\u003c/label\u003e\u003cinput id=\"unlockMinutes\" type=\"number\" value=\"240\" /\u003e\u003c/div\u003e\n        \u003c/div\u003e\n        \u003clabel\u003e\u003cinput id=\"webAdsEnabled\" type=\"checkbox\" style=\"width:auto;margin-right:8px;\" checked /\u003eওয়েবে Adsterra চালু রাখুন\u003c/label\u003e\n        \u003cinput id=\"adsterraSmartlink\" placeholder=\"Adsterra Direct Link URL\" /\u003e\n        \u003ctextarea id=\"adsterraBannerHtml\" rows=\"2\" placeholder=\"Adsterra Banner HTML কোড (ঐচ্ছিক)\"\u003e\u003c/textarea\u003e\n        \u003cdiv style=\"border-top:1px dashed var(--border);padding-top:10px;margin-top:4px;display:grid;gap:6px;\"\u003e\n          \u003clabel style=\"margin:0;\"\u003eContinue with Google — Web Client ID\u003c/label\u003e\n          \u003cinput id=\"googleWebClientId\" placeholder=\"xxxxx.apps.googleusercontent.com (Google Cloud Web Client ID)\" /\u003e\n          \u003cdiv style=\"font-size:11px;color:var(--muted);line-height:1.45;\"\u003eসেভ করলে অ্যাপ রিবিল্ড ছাড়াই Web ও Android অ্যাপে Continue with Google চালু হবে। Google Cloud Console-এ Android Client-এর জন্য Package: \u003cb\u003ecom.nustudyhub.app\u003c/b\u003e এবং Debug SHA-1: \u003cb\u003e62:20:0C:7F:2D:B9:0B:34:EC:FD:99:7E:29:7E:6C:21:8B:54:65:54\u003c/b\u003e যুক্ত করুন।\u003c/div\u003e\n        \u003c/div\u003e\n        \u003cbutton class=\"btn-coral\" onclick=\"saveAdSettings()\"\u003eবিজ্ঞাপন ও লগইন সেটিংস সেভ করুন\u003c/button\u003e\n        \u003cdiv id=\"adStatus\" class=\"status\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"card\"\u003e\n        \u003cdiv style=\"font-weight:800;\"\u003eনিবন্ধিত শিক্ষার্থী তালিকা\u003c/div\u003e\n        \u003cdiv id=\"usersList\" style=\"display:grid;gap:6px;font-size:13px;\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n  \u003c/main\u003e\n\n  \u003c!-- Bottom 4-Tab Nav matching exact Lovable screenshots --\u003e\n  \u003cnav class=\"bottom-nav\"\u003e\n    \u003ca class=\"nav-btn\" href=\"/\"\u003e\u003cspan\u003e🏠\u003c/span\u003e\u003cspan\u003eহোম\u003c/span\u003e\u003c/a\u003e\n    \u003cbutton class=\"nav-btn\" onclick=\"openTab(\u0027notices\u0027, this)\"\u003e\u003cspan\u003e🔔\u003c/span\u003e\u003cspan\u003eনোটিশ\u003c/span\u003e\u003c/button\u003e\n    \u003cbutton class=\"nav-btn\" onclick=\"openTab(\u0027ads\u0027, this)\"\u003e\u003cspan\u003e👤\u003c/span\u003e\u003cspan\u003eপ্রোফাইল\u003c/span\u003e\u003c/button\u003e\n    \u003cbutton class=\"nav-btn active\" onclick=\"openTab(\u0027dashboard\u0027, this)\"\u003e\u003cspan\u003e🛡️\u003c/span\u003e\u003cspan\u003eঅ্যাডমিন\u003c/span\u003e\u003c/button\u003e\n  \u003c/nav\u003e\n  \u003c/div\u003e\n\n  \u003cscript\u003e\n    const CAT_LABELS = {\n      book: \"বই আপলোড\",\n      suggestion: \"সাজেশন আপলোড\",\n      past_question: \"প্রশ্নব্যাংক আপলোড\",\n      super_suggestion: \"সুপার সাজেশন\",\n      incourse: \"ইনকোর্স\",\n      model_test: \"স্পেশাল মডেল টেস্ট\",\n    };\n\n    const toBn = (s) =\u003e String(s).replace(/[0-9]/g, (d) =\u003e \"০১২৩৪৫৬৭৮৯\"[d]);\n    let adminData = null;\n    let activeCategory = \"book\";\n    let editingMaterialId = null;\n    let qaDraftItems = [];\n\n    const savedKey = sessionStorage.getItem(\"nu_admin_key\") || \"\";\n    if (savedKey) document.getElementById(\"adminKey\").value = savedKey;\n\n    const headers = () =\u003e {\n      const k = document.getElementById(\"adminKey\").value.trim();\n      if (k) sessionStorage.setItem(\"nu_admin_key\", k);\n      return { \"Content-Type\": \"application/json\", \"X-Admin-Key\": k };\n    };\n\n    function logoutAdmin() {\n      sessionStorage.removeItem(\"nu_admin_key\");\n      document.getElementById(\"adminKey\").value = \"\";\n      document.getElementById(\"adminAppShell\").classList.add(\"hidden\");\n      document.getElementById(\"adminLoginGate\").classList.remove(\"hidden\");\n      closeDrawer();\n    }\n\n    function toggleAdminPassVis() {\n      const inp = document.getElementById(\"adminKey\");\n      inp.type = inp.type === \"password\" ? \"text\" : \"password\";\n    }\n\n    async function loginAdmin() {\n      const errEl = document.getElementById(\"loginError\");\n      const btn = document.getElementById(\"adminLoginBtn\");\n      errEl.classList.add(\"hidden\");\n      const k = document.getElementById(\"adminKey\").value.trim();\n      if (!k) {\n        errEl.textContent = \"আগে Admin Secret Key লিখুন।\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      if (btn) { btn.disabled = true; btn.textContent = \"যাচাই হচ্ছে...\"; }\n      const res = await fetch(\"/api/admin/verify\", { headers: { \"X-Admin-Key\": k } });\n      if (btn) { btn.disabled = false; btn.textContent = \"লগইন করুন\"; }\n      if (!res.ok) {\n        sessionStorage.removeItem(\"nu_admin_key\");\n        errEl.textContent = \"ভুল Admin Secret Key! সঠিক পাসওয়ার্ড দিন।\";\n        errEl.classList.remove(\"hidden\");\n        return;\n      }\n      sessionStorage.setItem(\"nu_admin_key\", k);\n      document.getElementById(\"adminLoginGate\").classList.add(\"hidden\");\n      document.getElementById(\"adminAppShell\").classList.remove(\"hidden\");\n      await loadOverview(false);\n    }\n\n    function openDrawer() {\n      document.getElementById(\"drawerBackdrop\").style.display = \"block\";\n      document.getElementById(\"drawerPanel\").classList.remove(\"hidden\");\n    }\n    function closeDrawer() {\n      document.getElementById(\"drawerBackdrop\").style.display = \"none\";\n      document.getElementById(\"drawerPanel\").classList.add(\"hidden\");\n    }\n    function openAuthModal() { document.getElementById(\"authModal\").style.display = \"grid\"; }\n    function closeAuthModal() { document.getElementById(\"authModal\").style.display = \"none\"; }\n\n    function openTab(name, navBtn) {\n      [\"dashboard\", \"upload\", \"exam\", \"materials\", \"curriculum\", \"notices\", \"ads\"].forEach((t) =\u003e {\n        document.getElementById(\"tab-\" + t).classList.add(\"hidden\");\n      });\n      document.getElementById(\"tab-\" + name).classList.remove(\"hidden\");\n      if (navBtn) {\n        document.querySelectorAll(\".nav-btn\").forEach((b) =\u003e b.classList.remove(\"active\"));\n        navBtn.classList.add(\"active\");\n      }\n      window.scrollTo({ top: 0, behavior: \"smooth\" });\n    }\n\n    function openUploadFlow(cat, keepEditId) {\n      if (!keepEditId) {\n        editingMaterialId = null;\n        document.getElementById(\"matTitle\").value = \"\";\n        document.getElementById(\"matPages\").value = \"20\";\n        document.getElementById(\"matBody\").value = \"\";\n        document.getElementById(\"matDriveUrl\").value = \"\";\n        document.getElementById(\"publishMatBtn\").textContent = \"প্রকাশ করুন\";\n        document.getElementById(\"cancelEditBtn\").classList.add(\"hidden\");\n      }\n      activeCategory = cat;\n      const isBook = cat === \"book\";\n      document.getElementById(\"uploadCatHeading\").textContent = (editingMaterialId ? \"সম্পাদনা: \" : \"\") + (CAT_LABELS[cat] || \"আপলোড\");\n      document.getElementById(\"bookPdfGroup\").classList.toggle(\"hidden\", !isBook);\n      document.getElementById(\"catPastYearWrap\").classList.toggle(\"hidden\", cat !== \"past_question\");\n      document.getElementById(\"catSuperPctWrap\").classList.toggle(\"hidden\", cat !== \"super_suggestion\");\n      document.getElementById(\"catIncourseWrap\").classList.toggle(\"hidden\", cat !== \"incourse\");\n      document.getElementById(\"catModelWrap\").classList.toggle(\"hidden\", cat !== \"model_test\");\n\n      const tips = {\n        book: \"বই প্রকাশের পর অনেকগুলো অধ্যায় এবং প্রতিটি অধ্যায়ে ক, খ ও গ বিভাগ যোগ করতে পারবেন। পৃষ্ঠা সংখ্যা পরেও এডিট করা যাবে।\",\n        suggestion: \"সাজেশন পত্রে সরাসরি ক, খ ও গ বিভাগের প্রশ্নোত্তর বা মূল পয়েন্ট লিখুন (PDF লাগবে না)।\",\n        past_question: \"বিগত সালের প্রশ্নব্যাংকে পরীক্ষার সাল উল্লেখ করে প্রশ্ন ও উত্তর দিন।\",\n        super_suggestion: \"সুপার সাজেশনে কমন (%) উল্লেখ করে চূড়ান্ত শর্ট নোট লিখুন।\",\n        incourse: \"কলেজ ইনকোর্স পরীক্ষার নম্বর ও সংক্ষিপ্ত প্রশ্ন-উত্তর লিখুন।\",\n        model_test: \"স্পেশাল মডেল টেস্টের সময়, পূর্ণমান ও প্রশ্নপত্র যোগ করুন।\",\n      };\n      document.getElementById(\"uploadTipsText\").textContent = tips[cat] || tips.book;\n      document.getElementById(\"uploadStatus\").textContent = \"\";\n      setUploadStep(1);\n      openTab(\"upload\");\n    }\n\n    function cancelMaterialEdit() {\n      editingMaterialId = null;\n      openTab(\"materials\");\n    }\n\n    function setUploadStep(step) {\n      [1, 2, 3].forEach((n) =\u003e {\n        document.getElementById(\"uploadStep\" + n).classList.toggle(\"hidden\", n !== step);\n        document.getElementById(\"stepBtn\" + n).classList.toggle(\"active\", n === step);\n      });\n    }\n\n    async function autoInitDatabase() {\n      const fb = document.getElementById(\"connFeedback\");\n      fb.textContent = \"ডেটাবেস সেটআপ চলছে...\";\n      const res = await fetch(\"/api/admin/init-db\", { method: \"POST\", headers: headers() });\n      const data = await res.json().catch(() =\u003e ({}));\n      fb.textContent = data.message || data.error || \"ত্রুটি হয়েছে।\";\n      if (res.ok) loadOverview(true);\n    }\n\n    async function loadOverview(closeModalOnSuccess) {\n      const fb = document.getElementById(\"connFeedback\");\n      const res = await fetch(\"/api/admin/overview\", { headers: headers() });\n      if (!res.ok) {\n        const err = await res.json().catch(() =\u003e ({}));\n        if (res.status === 401) {\n          logoutAdmin();\n          return;\n        }\n        fb.textContent = err.error || \"ডেটাবেস এখনো সেটআপ করা হয়নি।\";\n        document.getElementById(\"dbWarningBtn\").classList.remove(\"hidden\");\n        if (err.error \u0026\u0026 String(err.error).includes(\"no such table\")) {\n          openAuthModal();\n        } else if (err.error) {\n          alert(err.error);\n        }\n        return;\n      }\n      adminData = await res.json();\n      fb.textContent = \"সংযুক্ত হয়েছে ✅\";\n      document.getElementById(\"dbWarningBtn\").classList.add(\"hidden\");\n      if (closeModalOnSuccess) closeAuthModal();\n\n      document.getElementById(\"statBooks\").textContent = toBn(adminData.stats.books ?? 0);\n      document.getElementById(\"statUsers\").textContent = toBn(adminData.stats.users ?? 0);\n      document.getElementById(\"statSuggestions\").textContent = toBn(adminData.stats.suggestions ?? 0);\n\n      renderMaterialsList(\"all\");\n\n      const allCourses = adminData.courses || [];\n      const activeCourses = allCourses.filter((c) =\u003e c.is_active);\n      const upCourses = activeCourses.length ? activeCourses : allCourses;\n      document.getElementById(\"activeCoursesStrip\").textContent = upCourses.map((c) =\u003e c.name).join(\" · \") || \"কোনো কোর্স নেই\";\n      document.getElementById(\"upCourse\").innerHTML = upCourses.map((c) =\u003e `\u003coption value=\"${c.id}\"\u003e${c.name}\u003c/option\u003e`).join(\"\");\n      document.getElementById(\"exCourse\").innerHTML = upCourses.map((c) =\u003e `\u003coption value=\"${c.id}\"\u003e${c.name}\u003c/option\u003e`).join(\"\");\n      document.getElementById(\"deptCourse\").innerHTML = allCourses.map((c) =\u003e `\u003coption value=\"${c.id}\"\u003e${c.name}\u003c/option\u003e`).join(\"\");\n      syncUploadCascade(\"course\");\n      syncExamCascade(\"course\");\n\n      document.getElementById(\"chMaterial\").innerHTML = (adminData.materials || []).map((m) =\u003e `\u003coption value=\"${m.id}\"\u003e${m.title_bn}\u003c/option\u003e`).join(\"\");\n\n      document.getElementById(\"coursesToggleList\").innerHTML = allCourses.map((c) =\u003e `\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border:1px solid var(--border);border-radius:12px;\"\u003e\n          \u003cdiv\u003e\u003cb\u003e${c.name}\u003c/b\u003e \u003cspan style=\"font-size:12px;color:var(--muted);\"\u003e(${toBn(c.duration_years)} বছর)\u003c/span\u003e\u003c/div\u003e\n          \u003cbutton class=\"${c.is_active ? \"btn-sage\" : \"btn-outline\"}\" onclick=\"toggleCourse(\u0027${c.id}\u0027, ${c.is_active ? 0 : 1})\"\u003e\n            ${c.is_active ? \"চালু আছে\" : \"বন্ধ (লুকানো)\"}\n          \u003c/button\u003e\n        \u003c/div\u003e\n      `).join(\"\");\n\n      document.getElementById(\"usersList\").innerHTML = (adminData.users || []).map((u) =\u003e `\n        \u003cdiv style=\"padding:8px 10px;border:1px solid var(--border);border-radius:12px;\"\u003e\n          \u003cb\u003e${u.full_name}\u003c/b\u003e · ${u.email} \u003cdiv style=\"color:var(--muted);font-size:12px;\"\u003e${u.course_id || \"-\"} · ${toBn(u.year_number)}ম বর্ষ\u003c/div\u003e\n        \u003c/div\u003e\n      `).join(\"\") || \"কোনো নিবন্ধিত ইউজার নেই।\";\n\n      if (adminData.adSettings) {\n        const a = adminData.adSettings;\n        document.getElementById(\"adsEnabled\").checked = !!a.ads_enabled;\n        document.getElementById(\"admobAppId\").value = a.admob_app_id || \"\";\n        document.getElementById(\"rewardedUnitId\").value = a.rewarded_unit_id || \"\";\n        document.getElementById(\"bannerUnitId\").value = a.banner_unit_id || \"\";\n        document.getElementById(\"adDuration\").value = a.ad_duration_seconds || 30;\n        document.getElementById(\"unlockMinutes\").value = a.unlock_duration_minutes || 240;\n        document.getElementById(\"webAdsEnabled\").checked = !!a.web_ads_enabled;\n        document.getElementById(\"adsterraSmartlink\").value = a.adsterra_smartlink || \"\";\n        document.getElementById(\"adsterraBannerHtml\").value = a.adsterra_banner_html || \"\";\n        document.getElementById(\"googleWebClientId\").value = a.google_web_client_id || \"\";\n        if (a.app_logo_r2_key) {\n          const url = \"/api/files/\" + a.app_logo_r2_key;\n          const p = document.getElementById(\"brandLogoPreview\");\n          p.src = url; p.style.display = \"block\";\n          const h = document.getElementById(\"headerLogoImg\");\n          h.src = url; h.style.display = \"block\";\n          document.getElementById(\"headerLogoText\").style.display = \"none\";\n        }\n      }\n    }\n\n    function syncUploadCascade(level) {\n      if (!adminData) return;\n      const courseId = document.getElementById(\"upCourse\").value;\n      const course = (adminData.courses || []).find((c) =\u003e c.id === courseId);\n      const isDeg = courseId === \"degree\" || [\"ba\", \"bss\", \"bbs\", \"bsc\"].includes(courseId);\n      document.getElementById(\"upDegreeBranchWrap\").classList.toggle(\"hidden\", !isDeg);\n\n      if (level === \"course\" \u0026\u0026 course) {\n        document.getElementById(\"upYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =\u003e\n          `\u003coption value=\"${i + 1}\"\u003e${toBn(i + 1)}ম বর্ষ\u003c/option\u003e`\n        ).join(\"\");\n      }\n      const year = Number(document.getElementById(\"upYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const mappedIds = new Set((adminData.departmentMappings || [])\n          .filter((m) =\u003e m.course_id === courseId \u0026\u0026 m.year_number === year)\n          .map((m) =\u003e m.department_id));\n        const matched = (adminData.departments || []).filter((d) =\u003e mappedIds.has(d.id));\n        const depts = matched.length ? matched : (adminData.departments || []);\n        document.getElementById(\"upDept\").innerHTML = depts.map((d) =\u003e `\u003coption value=\"${d.id}\"\u003e${d.name_bn}\u003c/option\u003e`).join(\"\");\n      }\n      const deptId = document.getElementById(\"upDept\").value;\n      const subs = (adminData.subjects || []).filter((s) =\u003e s.course_id === courseId \u0026\u0026 s.department_id === deptId \u0026\u0026 s.year_number === year);\n      document.getElementById(\"upSubjectSelect\").innerHTML =\n        `\u003coption value=\"\"\u003e-- বিদ্যমান বিষয় বাছাই (ঐচ্ছিক) --\u003c/option\u003e` +\n        subs.map((s) =\u003e `\u003coption value=\"${s.id}\"\u003e${s.title_bn}\u003c/option\u003e`).join(\"\");\n    }\n\n    function onPickSubjectDropdown() {\n      if (document.getElementById(\"upSubjectSelect\").value) {\n        document.getElementById(\"upSubjectInline\").value = \"\";\n      }\n    }\n\n    function openExamBuilder() {\n      document.getElementById(\"examStatus\").textContent = \"\";\n      syncExamCascade(\"course\");\n      openTab(\"exam\");\n    }\n\n    function syncExamCascade(level) {\n      if (!adminData) return;\n      const courseId = document.getElementById(\"exCourse\").value;\n      const course = (adminData.courses || []).find((c) =\u003e c.id === courseId);\n      if (level === \"course\" \u0026\u0026 course) {\n        document.getElementById(\"exYear\").innerHTML = Array.from({ length: course.duration_years }, (_, i) =\u003e\n          `\u003coption value=\"${i + 1}\"\u003e${toBn(i + 1)}ম বর্ষ\u003c/option\u003e`\n        ).join(\"\");\n      }\n      const year = Number(document.getElementById(\"exYear\").value || 1);\n      if (level === \"course\" || level === \"year\") {\n        const mappedIds = new Set((adminData.departmentMappings || [])\n          .filter((m) =\u003e m.course_id === courseId \u0026\u0026 m.year_number === year)\n          .map((m) =\u003e m.department_id));\n        const matched = (adminData.departments || []).filter((d) =\u003e mappedIds.has(d.id));\n        const depts = matched.length ? matched : (adminData.departments || []);\n        document.getElementById(\"exDept\").innerHTML = depts.map((d) =\u003e `\u003coption value=\"${d.id}\"\u003e${d.name_bn}\u003c/option\u003e`).join(\"\");\n      }\n      const deptId = document.getElementById(\"exDept\").value;\n      const subs = (adminData.subjects || []).filter((s) =\u003e s.course_id === courseId \u0026\u0026 s.department_id === deptId \u0026\u0026 s.year_number === year);\n      document.getElementById(\"exSubjectSelect\").innerHTML =\n        `\u003coption value=\"\"\u003e-- বিষয় বাছাই (ঐচ্ছিক) --\u003c/option\u003e` +\n        subs.map((s) =\u003e `\u003coption value=\"${s.id}\"\u003e${s.title_bn}\u003c/option\u003e`).join(\"\");\n    }\n\n    async function saveExamQuestion() {\n      const st = document.getElementById(\"examStatus\");\n      const optionsBn = [\n        document.getElementById(\"exOpt0\").value.trim(),\n        document.getElementById(\"exOpt1\").value.trim(),\n        document.getElementById(\"exOpt2\").value.trim(),\n        document.getElementById(\"exOpt3\").value.trim(),\n      ];\n      if (!document.getElementById(\"exQuestion\").value.trim() || optionsBn.some((o) =\u003e !o)) {\n        st.textContent = \"প্রশ্ন ও ৪টি অপশন পূরণ করুন।\";\n        return;\n      }\n      const res = await fetch(\"/api/admin/quiz-questions\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({\n          subjectId: document.getElementById(\"exSubjectSelect\").value,\n          subjectTitleBn: document.getElementById(\"exSubjectInline\").value.trim(),\n          courseId: document.getElementById(\"exCourse\").value,\n          departmentId: document.getElementById(\"exDept\").value,\n          yearNumber: Number(document.getElementById(\"exYear\").value || 1),\n          questionBn: document.getElementById(\"exQuestion\").value.trim(),\n          optionsBn,\n          correctIndex: Number(document.getElementById(\"exCorrect\").value || 0),\n          explanationBn: document.getElementById(\"exExplanation\").value.trim(),\n        }),\n      });\n      const data = await res.json().catch(() =\u003e ({}));\n      if (res.ok) {\n        st.textContent = \"প্রস্তুতিমূলক পরীক্ষার প্রশ্ন সেভ হয়েছে ✅\";\n        [\"exQuestion\", \"exOpt0\", \"exOpt1\", \"exOpt2\", \"exOpt3\", \"exExplanation\"].forEach((id) =\u003e document.getElementById(id).value = \"\");\n        loadOverview(false);\n      } else {\n        st.textContent = data.error || \"সেভ করা যায়নি।\";\n      }\n    }\n\n    function renderMaterialsList(filterCat) {\n      const list = (adminData?.materials || []).filter((m) =\u003e {\n        if (filterCat === \"book\") return m.category === \"book\";\n        if (filterCat === \"suggestion\") return m.category === \"suggestion\" || m.category === \"super_suggestion\";\n        return true;\n      });\n      document.getElementById(\"materialsList\").innerHTML = list.map((m) =\u003e `\n        \u003cdiv class=\"card\" style=\"padding:12px 14px;gap:6px;\"\u003e\n          \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\"\u003e\n            \u003cdiv\u003e\n              \u003cdiv style=\"font-weight:800;font-size:14.5px;\"\u003e${m.title_bn}\u003c/div\u003e\n              \u003cdiv style=\"font-size:12px;color:var(--muted);\"\u003e${CAT_LABELS[m.category] || m.category} · ${toBn(m.page_count)} পৃষ্ঠা\u003c/div\u003e\n            \u003c/div\u003e\n            \u003cdiv style=\"display:flex;gap:6px;\"\u003e\n              \u003cbutton class=\"btn-outline\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"startEditMaterial(\u0027${m.id}\u0027)\"\u003e✏️ এডিট\u003c/button\u003e\n              \u003cbutton class=\"btn-outline\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"editChaptersFor(\u0027${m.id}\u0027)\"\u003e+ অধ্যায়\u003c/button\u003e\n              \u003cbutton class=\"btn-danger\" onclick=\"deleteMaterial(\u0027${m.id}\u0027)\"\u003eমুছুন\u003c/button\u003e\n            \u003c/div\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n      `).join(\"\") || `\u003cdiv class=\"card\"\u003eএই ক্যাটাগরিতে এখনো কোনো কনটেন্ট নেই।\u003c/div\u003e`;\n    }\n\n    function openMaterialsFilter(filterCat) {\n      renderMaterialsList(filterCat);\n      openTab(\"materials\");\n    }\n\n    function startEditMaterial(matId) {\n      const m = (adminData?.materials || []).find((x) =\u003e x.id === matId);\n      if (!m) return;\n      editingMaterialId = m.id;\n      openUploadFlow(m.category, true);\n      document.getElementById(\"matTitle\").value = m.title_bn || \"\";\n      document.getElementById(\"matPages\").value = m.page_count || 10;\n      document.getElementById(\"matBody\").value = m.body_text_bn || \"\";\n      document.getElementById(\"matDriveUrl\").value = (m.r2_pdf_key \u0026\u0026 m.r2_pdf_key.startsWith(\"http\")) ? m.r2_pdf_key : \"\";\n      const sub = (adminData?.subjects || []).find((s) =\u003e s.id === m.subject_id);\n      if (sub) {\n        document.getElementById(\"upCourse\").value = sub.course_id;\n        syncUploadCascade(\"course\");\n        document.getElementById(\"upYear\").value = String(sub.year_number || 1);\n        syncUploadCascade(\"year\");\n        document.getElementById(\"upDept\").value = sub.department_id;\n        syncUploadCascade(\"dept\");\n        document.getElementById(\"upSubjectSelect\").value = sub.id;\n      }\n      document.getElementById(\"publishMatBtn\").textContent = \"আপডেট সেভ করুন\";\n      document.getElementById(\"cancelEditBtn\").classList.remove(\"hidden\");\n    }\n\n    let activeBookChapters = { chapters: [], qaPages: [] };\n\n    function editChaptersFor(matId) {\n      openUploadFlow(\"book\", true);\n      document.getElementById(\"chMaterial\").value = matId;\n      loadBookChaptersForEditor();\n      setUploadStep(2);\n    }\n\n    async function loadBookChaptersForEditor() {\n      const matId = document.getElementById(\"chMaterial\").value;\n      if (!matId) return;\n      const res = await fetch(\"/api/materials/\" + encodeURIComponent(matId));\n      if (!res.ok) return;\n      activeBookChapters = await res.json();\n      const chs = activeBookChapters.chapters || [];\n      document.getElementById(\"existingChaptersBox\").innerHTML = chs.map((c) =\u003e\n        `\u003cbutton type=\"button\" class=\"btn-outline\" style=\"padding:6px 10px;font-size:12px;\" onclick=\"pickExistingChapter(${c.chapter_number}, \u0027${String(c.title_bn || \u0027\u0027).replace(/\u0027/g, \"\\\\\u0027\")}\u0027)\"\u003e${c.title_bn}\u003c/button\u003e`\n      ).join(\"\") || `\u003cspan style=\"font-size:12px;color:var(--muted);\"\u003eএখনো কোনো অধ্যায় নেই—নিচে ১ম অধ্যায় তৈরি করুন।\u003c/span\u003e`;\n      syncSelectedChapterQa();\n    }\n\n    function pickExistingChapter(num, title) {\n      document.getElementById(\"chNumber\").value = num;\n      document.getElementById(\"chTitle\").value = title;\n      syncSelectedChapterQa();\n    }\n\n    function goToChapterQaStep() {\n      syncSelectedChapterQa();\n      setUploadStep(3);\n    }\n\n    function syncSelectedChapterQa() {\n      const num = Number(document.getElementById(\"chNumber\").value || 1);\n      const title = document.getElementById(\"chTitle\").value.trim() || (\"অধ্যায় \" + toBn(num));\n      const part = document.getElementById(\"chPart\").value;\n      document.getElementById(\"activeChSummary\").textContent = title;\n      const hints = {\n        partA: \"ক বিভাগ: ১–২ লাইনের জ্ঞানমূলক প্রশ্ন ও সংক্ষিপ্ত উত্তর যোগ করুন।\",\n        partB: \"খ বিভাগ: সংক্ষিপ্ত বিশ্লেষণধর্মী প্রশ্ন ও উত্তর যোগ করুন।\",\n        partC: \"গ বিভাগ: দীর্ঘ ও বিস্তারিত রচনামূলক প্রশ্ন ও উত্তর যোগ করুন।\",\n      };\n      document.getElementById(\"chPartHint\").textContent = hints[part] || hints.partA;\n      document.getElementById(\"qaAInput\").rows = part === \"partC\" ? 6 : part === \"partB\" ? 4 : 2;\n\n      const ch = (activeBookChapters.chapters || []).find((c) =\u003e Number(c.chapter_number) === num);\n      if (ch) {\n        if (!document.getElementById(\"chTitle\").value.trim()) document.getElementById(\"chTitle\").value = ch.title_bn || \"\";\n        const page = (activeBookChapters.qaPages || []).find((p) =\u003e p.chapter_id === ch.id \u0026\u0026 p.section_part === part);\n        try {\n          qaDraftItems = page ? JSON.parse(page.qa_json || \"[]\") : [];\n        } catch { qaDraftItems = []; }\n      } else {\n        qaDraftItems = [];\n      }\n      renderQaDraftList();\n    }\n\n    async function publishMaterial() {\n      const status = document.getElementById(\"uploadStatus\");\n      let r2PdfKey = null;\n      if (activeCategory === \"book\") {\n        const fileInput = document.getElementById(\"matPdf\");\n        const driveUrl = document.getElementById(\"matDriveUrl\").value.trim();\n        if (fileInput.files.length \u003e 0) {\n          status.textContent = \"PDF আপলোড হচ্ছে...\";\n          const fd = new FormData();\n          fd.append(\"file\", fileInput.files[0]);\n          fd.append(\"folder\", \"books\");\n          const upRes = await fetch(\"/api/admin/upload-file\", {\n            method: \"POST\", headers: { \"X-Admin-Key\": document.getElementById(\"adminKey\").value.trim() }, body: fd,\n          });\n          const upJson = await upRes.json();\n          if (!upRes.ok) { status.textContent = \"PDF আপলোড ব্যর্থ হয়েছে।\"; return; }\n          r2PdfKey = upJson.key;\n        } else if (driveUrl) {\n          r2PdfKey = driveUrl;\n        }\n      }\n\n      const courseId = document.getElementById(\"upCourse\").value;\n      const isDeg = courseId === \"degree\" || [\"ba\", \"bss\", \"bbs\", \"bsc\"].includes(courseId);\n      let descParts = [];\n      if (isDeg) descParts.push(\"শাখা: \" + document.getElementById(\"upDegreeBranch\").value);\n      if (activeCategory === \"past_question\" \u0026\u0026 document.getElementById(\"catPastYear\").value.trim()) {\n        descParts.push(\"পরীক্ষার সাল: \" + document.getElementById(\"catPastYear\").value.trim());\n      } else if (activeCategory === \"super_suggestion\" \u0026\u0026 document.getElementById(\"catSuperPct\").value.trim()) {\n        descParts.push(document.getElementById(\"catSuperPct\").value.trim());\n      } else if (activeCategory === \"incourse\" \u0026\u0026 document.getElementById(\"catIncourseInfo\").value.trim()) {\n        descParts.push(document.getElementById(\"catIncourseInfo\").value.trim());\n      } else if (activeCategory === \"model_test\" \u0026\u0026 document.getElementById(\"catModelInfo\").value.trim()) {\n        descParts.push(document.getElementById(\"catModelInfo\").value.trim());\n      }\n\n      const subjectId = document.getElementById(\"upSubjectSelect\").value;\n      const subjectTitleBn = document.getElementById(\"upSubjectInline\").value.trim();\n      const res = await fetch(\"/api/admin/materials\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify({\n          id: editingMaterialId || undefined,\n          subjectId,\n          subjectTitleBn,\n          courseId,\n          departmentId: document.getElementById(\"upDept\").value,\n          yearNumber: Number(document.getElementById(\"upYear\").value || 1),\n          category: activeCategory,\n          titleBn: document.getElementById(\"matTitle\").value.trim(),\n          descriptionBn: descParts.join(\" · \"),\n          bodyTextBn: document.getElementById(\"matBody\").value,\n          pageCount: Number(document.getElementById(\"matPages\").value || 10),\n          r2PdfKey,\n        }),\n      });\n      const data = await res.json().catch(() =\u003e ({}));\n      if (!res.ok) { status.textContent = data.error || \"প্রকাশ করতে সমস্যা হয়েছে।\"; return; }\n      const wasEdit = Boolean(editingMaterialId);\n      editingMaterialId = null;\n      document.getElementById(\"publishMatBtn\").textContent = \"প্রকাশ করুন\";\n      document.getElementById(\"cancelEditBtn\").classList.add(\"hidden\");\n      status.textContent = wasEdit\n        ? \"বই ও পৃষ্ঠা সংখ্যা আপডেট হয়েছে ✅\"\n        : \"সফলভাবে প্রকাশিত হয়েছে ✅ (অধ্যায় ও প্রশ্ন যোগ করতে ২য় ধাপে যান)\";\n      await loadOverview(false);\n      if (data.id) document.getElementById(\"chMaterial\").value = data.id;\n    }\n\n    async function deleteMaterial(id) {\n      if (!confirm(\"কনটেন্টটি মুছে ফেলতে চান?\")) return;\n      await fetch(`/api/admin/materials/${id}`, { method: \"DELETE\", headers: headers() });\n      loadOverview(false);\n    }\n\n    function addQaToDraft() {\n      const q = document.getElementById(\"qaQInput\").value.trim();\n      const a = document.getElementById(\"qaAInput\").value.trim();\n      if (!q || !a) { alert(\"প্রশ্ন ও উত্তর দুটিই লিখুন\"); return; }\n      qaDraftItems.push({ question: q, answer: a });\n      document.getElementById(\"qaQInput\").value = \"\";\n      document.getElementById(\"qaAInput\").value = \"\";\n      renderQaDraftList();\n    }\n\n    function renderQaDraftList() {\n      document.getElementById(\"qaDraftList\").innerHTML = qaDraftItems.map((item, i) =\u003e `\n        \u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--soft-input);border:1px solid var(--border);border-radius:12px;padding:8px 10px;\"\u003e\n          \u003cdiv style=\"font-size:13px;\"\u003e\u003cb\u003e${toBn(i + 1)}. ${item.question}\u003c/b\u003e\u003cdiv style=\"color:var(--muted);\"\u003eউত্তর: ${item.answer}\u003c/div\u003e\u003c/div\u003e\n          \u003cbutton type=\"button\" class=\"btn-danger\" onclick=\"qaDraftItems.splice(${i},1);renderQaDraftList()\"\u003eবাদ\u003c/button\u003e\n        \u003c/div\u003e\n      `).join(\"\");\n    }\n\n    async function saveChapterQa() {\n      const q = document.getElementById(\"qaQInput\").value.trim();\n      const a = document.getElementById(\"qaAInput\").value.trim();\n      if (q \u0026\u0026 a) { qaDraftItems.push({ question: q, answer: a }); document.getElementById(\"qaQInput\").value = \"\"; document.getElementById(\"qaAInput\").value = \"\"; }\n      if (!qaDraftItems.length) { alert(\"অন্তত একটি প্রশ্ন ও উত্তর লিখুন\"); return; }\n      const res = await fetch(\"/api/admin/chapters\", {\n        method: \"POST\",\n        headers: headers(),\n        body: JSON.stringify({\n          materialId: document.getElementById(\"chMaterial\").value,\n          chapterNumber: Number(document.getElementById(\"chNumber\").value || 1),\n          titleBn: document.getElementById(\"chTitle\").value.trim() || \"অধ্যায় ১\",\n          sectionPart: document.getElementById(\"chPart\").value,\n          pageNumber: 1,\n          qaItems: qaDraftItems,\n        }),\n      });\n      if (res.ok) {\n        await loadBookChaptersForEditor();\n      }\n      document.getElementById(\"chapterStatus\").textContent = res.ok ? \"অধ্যায় ও প্রশ্নোত্তর সেভ হয়েছে ✅\" : \"ত্রুটি হয়েছে।\";\n    }\n\n    async function toggleCourse(id, isActive) {\n      await fetch(\"/api/admin/courses/toggle\", {\n        method: \"POST\", headers: headers(), body: JSON.stringify({ id, isActive }),\n      });\n      loadOverview(false);\n    }\n\n    async function keepOnlyMainThreeCourses() {\n      const keep = new Set([\"honours\", \"ba\", \"masters\", \"degree\"]);\n      for (const c of (adminData?.courses || [])) {\n        const shouldActive = keep.has(c.id) ? 1 : 0;\n        if (Boolean(c.is_active) !== Boolean(shouldActive)) {\n          await fetch(\"/api/admin/courses/toggle\", {\n            method: \"POST\", headers: headers(), body: JSON.stringify({ id: c.id, isActive: shouldActive }),\n          });\n        }\n      }\n      loadOverview(false);\n    }\n\n    async function addCourse() {\n      await fetch(\"/api/admin/courses\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ name: document.getElementById(\"courseName\").value, durationYears: Number(document.getElementById(\"courseYears\").value || 3) }),\n      });\n      document.getElementById(\"curriculumStatus\").textContent = \"নতুন কোর্স যুক্ত হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    async function addDepartment() {\n      await fetch(\"/api/admin/departments\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ nameBn: document.getElementById(\"deptNameBn\").value, courseId: document.getElementById(\"deptCourse\").value }),\n      });\n      document.getElementById(\"curriculumStatus\").textContent = \"নতুন বিভাগ যুক্ত হয়েছে ✅\";\n      loadOverview(false);\n    }\n\n    async function publishNotice() {\n      const st = document.getElementById(\"noticeStatus\");\n      let imageR2Key = null;\n      const imgInput = document.getElementById(\"noticeImage\");\n      if (imgInput.files.length \u003e 0) {\n        st.textContent = \"ছবি আপলোড হচ্ছে...\";\n        const fd = new FormData();\n        fd.append(\"file\", imgInput.files[0]);\n        fd.append(\"folder\", \"notices\");\n        const upRes = await fetch(\"/api/admin/upload-file\", {\n          method: \"POST\", headers: { \"X-Admin-Key\": document.getElementById(\"adminKey\").value.trim() }, body: fd,\n        });\n        const upJson = await upRes.json();\n        if (upRes.ok) imageR2Key = upJson.key;\n      }\n      const res = await fetch(\"/api/admin/notices\", {\n        method: \"POST\", headers: headers(),\n        body: JSON.stringify({ titleBn: document.getElementById(\"noticeTitle\").value, bodyBn: document.getElementById(\"noticeBody\").value, imageR2Key }),\n      });\n      st.textContent = res.ok ? \"নোটিশ প্রকাশিত হয়েছে ✅\" : \"ত্রুটি হয়েছে।\";\n    }\n\n    async function uploadBrandLogo() {\n      const fileInput = document.getElementById(\"brandLogoFile\");\n      const st = document.getElementById(\"logoStatus\");\n      if (!fileInput.files.length) { st.textContent = \"আগে লোগো ছবি বেছে নিন।\"; return; }\n      const fd = new FormData();\n      fd.append(\"file\", fileInput.files[0]);\n      fd.append(\"folder\", \"brand\");\n      const upRes = await fetch(\"/api/admin/upload-file\", {\n        method: \"POST\", headers: { \"X-Admin-Key\": document.getElementById(\"adminKey\").value.trim() }, body: fd,\n      });\n      const upJson = await upRes.json();\n      if (!upRes.ok || !upJson.key) { st.textContent = \"লোগো আপলোড ব্যর্থ হয়েছে।\"; return; }\n      await saveAdSettings(upJson.key);\n      st.textContent = \"লোগো সেভ হয়েছে ✅ সবার অ্যাপে আপডেট হবে।\";\n      loadOverview(false);\n    }\n\n    async function saveAdSettings(appLogoR2Key = \"\") {\n      const res = await fetch(\"/api/admin/ad-settings\", {\n        method: \"PUT\", headers: headers(),\n        body: JSON.stringify({\n          adsEnabled: document.getElementById(\"adsEnabled\").checked,\n          admobAppId: document.getElementById(\"admobAppId\").value,\n          rewardedUnitId: document.getElementById(\"rewardedUnitId\").value,\n          bannerUnitId: document.getElementById(\"bannerUnitId\").value,\n          adDurationSeconds: Number(document.getElementById(\"adDuration\").value),\n          unlockDurationMinutes: Number(document.getElementById(\"unlockMinutes\").value),\n          webAdsEnabled: document.getElementById(\"webAdsEnabled\").checked,\n          adsterraSmartlink: document.getElementById(\"adsterraSmartlink\").value,\n          adsterraBannerHtml: document.getElementById(\"adsterraBannerHtml\").value,\n          googleWebClientId: document.getElementById(\"googleWebClientId\").value.trim(),\n          appLogoR2Key,\n        }),\n      });\n      document.getElementById(\"adStatus\").textContent = res.ok ? \"সেটিংস সংরক্ষিত হয়েছে ✅\" : \"ত্রুটি হয়েছে।\";\n    }\n\n    if (savedKey) loginAdmin();\n  \u003c/script\u003e\n\u003c/body\u003e\n\u003c/html\u003e\n";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Key",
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

function isAdminAuthorized(request, env, url) {
  const secret = env.ADMIN_SECRET || "nu-admin-dev-key";
  const headerKey = request.headers.get("X-Admin-Key");
  const queryKey = url?.searchParams.get("key");
  return headerKey === secret || queryKey === secret;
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
      page_count INTEGER NOT NULL DEFAULT 10, r2_pdf_key TEXT, download_count INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now'))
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
      role TEXT NOT NULL DEFAULT 'student', created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY, email TEXT NOT NULL, otp_code TEXT NOT NULL, expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now'))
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
      app_logo_r2_key TEXT NOT NULL DEFAULT '', google_web_client_id TEXT NOT NULL DEFAULT ''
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
    `INSERT OR IGNORE INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits) VALUES
      ('sub_pol_1','211901','রাষ্ট্রবিজ্ঞান পরিচিতি','Introduction to Political Science','honours','political_science',1,4),
      ('sub_acc_1','212501','হিসাববিজ্ঞান নীতি ও প্রয়োগ','Principles of Accounting','honours','accounting',1,4),
      ('sub_eng_1','211101','ইংলিশ রিডিং স্কিলস','English Reading Skills','honours','english',1,4),
      ('sub_deg_ba_1','111001','স্বাধীন বাংলাদেশের অভ্যুদয়ের ইতিহাস','History of Independent Bangladesh','ba','general_arts',1,4),
      ('sub_mas_acc_1','312501','উচ্চতর উৎপাদন ব্যয় হিসাববিজ্ঞান','Advanced Cost Accounting','masters','accounting',1,4)`,
    `INSERT OR IGNORE INTO materials (id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, download_count, is_published) VALUES
      ('mat_pol_book','sub_pol_1','book','রাষ্ট্রবিজ্ঞান পরিচিতি — পূর্ণাঙ্গ পাঠ','অনার্স ১ম বর্ষের অধ্যায়ভিত্তিক পূর্ণাঙ্গ গাইড ও ক/খ/গ প্রশ্নোত্তর।','## রাষ্ট্রবিজ্ঞানের মৌলিক ধারণা\nরাষ্ট্রবিজ্ঞান রাষ্ট্র, সরকার ও রাজনৈতিক আচরণ নিয়ে আলোচনা করে।',24,1240,1),
      ('mat_pol_sug','sub_pol_1','suggestion','চূড়ান্ত সাজেশন — রাষ্ট্রবিজ্ঞান পরিচিতি','পরীক্ষার জন্য ক, খ ও গ বিভাগের বাছাইকৃত প্রশ্নোত্তর।','## সাজেশন নির্দেশিকা\nক-বিভাগের অতি-সংক্ষিপ্ত প্রশ্নগুলো নিয়মিত চর্চা করুন।',14,980,1),
      ('mat_pol_super','sub_pol_1','super_suggestion','আপডেট সুপার সাজেশন (৯৯% কমন)','শেষ মুহূর্তের প্রস্তুতির জন্য সংক্ষিপ্ত সুপার সাজেশন।','## সুপার সাজেশন\n১. সার্বভৌমত্বের সংজ্ঞা ও বৈশিষ্ট্য।\n২. আইন ও নৈতিকতার সম্পর্ক।',18,2150,1),
      ('mat_acc_book','sub_acc_1','book','হিসাববিজ্ঞান নীতিমালা — পূর্ণাঙ্গ পাঠ','হিসাব সমীকরণ, জাবেদা, খতিয়ান ও আর্থিক বিবরণী।','## হিসাব সমীকরণ\nAssets = Liabilities + Owner Equity',32,860,1)`,
    `INSERT OR IGNORE INTO material_chapters (id, material_id, chapter_number, title_bn, intro_bn) VALUES
      ('ch_pol_1','mat_pol_book',1,'অধ্যায় ১: রাষ্ট্রবিজ্ঞানের প্রকৃতি ও পরিধি','রাষ্ট্রবিজ্ঞানের সংজ্ঞা, উৎপত্তি এবং আধুনিক রাষ্ট্রচিন্তা।'),
      ('ch_pol_2','mat_pol_book',2,'অধ্যায় ২: রাষ্ট্র, সার্বভৌমত্ব ও আইন','রাষ্ট্রের উপাদান, সার্বভৌমত্বের একত্ববাদী ও বহুত্ববাদী তত্ত্ব।')`,
    `INSERT OR IGNORE INTO material_qa_pages (id, chapter_id, section_part, page_number, qa_json) VALUES
      ('qa_pol_1a','ch_pol_1','partA',1,'[{"question":"রাষ্ট্রবিজ্ঞানের জনক কে?","answer":"গ্রিক দার্শনিক অ্যারিস্টটল।"},{"question":"Polis শব্দের অর্থ কী?","answer":"নগররাষ্ট্র (City State)।"}]'),
      ('qa_pol_1b','ch_pol_1','partB',1,'[{"question":"রাষ্ট্রবিজ্ঞান পাঠের গুরুত্ব সংক্ষেপে লেখ।","answer":"নাগরিক অধিকার, দায়িত্ববোধ, শাসনব্যবস্থা ও গণতান্ত্রিক মূল্যবোধ বোঝার জন্য রাষ্ট্রবিজ্ঞান পাঠ অপরিহার্য।"}]'),
      ('qa_pol_1c','ch_pol_1','partC',1,'[{"question":"রাষ্ট্রবিজ্ঞানের সংজ্ঞা দাও এবং এর পরিধি আলোচনা কর।","answer":"অ্যারিস্টটল, গার্নার ও ল্যাস্কির সংজ্ঞা উল্লেখ করে রাষ্ট্র, সরকার, সংবিধান, আন্তর্জাতিক সম্পর্ক ও রাজনৈতিক আচরণ বিশ্লেষণ করুন।"}]')`,
    `INSERT OR IGNORE INTO quiz_questions (id, subject_id, question_bn, options_json, correct_index, explanation_bn) VALUES
      ('qz_pol_1','sub_pol_1','রাষ্ট্রবিজ্ঞানের জনক কে?','["প্লেটো","অ্যারিস্টটল","সক্রেটিস","ম্যাকিয়াভেলি"]',1,'অ্যারিস্টটলকে রাষ্ট্রবিজ্ঞানের জনক বলা হয়।'),
      ('qz_pol_2','sub_pol_1','রাষ্ট্রের অপরিহার্য উপাদান কয়টি?','["২টি","৩টি","৪টি","৫টি"]',2,'জনসমষ্টি, নির্দিষ্ট ভূখণ্ড, সরকার ও সার্বভৌমত্ব—এই ৪টি উপাদান।')`,
    `INSERT OR IGNORE INTO notices (id, title_bn, body_bn, is_published) VALUES
      ('not_1','অনার্স পরীক্ষা ও ফর্ম ফিলাপের সময়সূচি প্রকাশ','জাতীয় বিশ্ববিদ্যালয়ের আসন্ন পরীক্ষার সময়সূচি ও ইন-কোর্স নম্বর জমার নির্দেশনা প্রকাশিত হয়েছে।',1),
      ('not_2','আপডেট সুপার সাজেশন যুক্ত হয়েছে','অনার্স ও ডিগ্রি ১ম–৪র্থ বর্ষের নতুন সুপার সাজেশন ও মডেল টেস্ট সেকশন আপডেট করা হয়েছে।',1)`,
    `INSERT OR IGNORE INTO ad_settings (id, ads_enabled, admob_app_id, rewarded_unit_id, banner_unit_id, ad_duration_seconds, unlock_duration_minutes) VALUES
      (1,1,'ca-app-pub-3940256099942544~3347511713','ca-app-pub-3940256099942544/5224354917','ca-app-pub-3940256099942544/6300978111',30,240)`,
  ];
  await db.batch(seedStatements.map((s) => db.prepare(s)));
}

async function handleApi(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }

  try {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api\/?/, "");

    if (request.method === "GET" && path === "admin/verify") {
      if (!isAdminAuthorized(request, env, url)) {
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

  // ---------- PUBLIC BOOTSTRAP & CATALOG ----------
  if (request.method === "GET" && path === "bootstrap") {
    const [courses, departments, mappings, subjects, materials, notices, adSettings] =
      await Promise.all([
        env.DB.prepare("SELECT * FROM courses WHERE is_active = 1 ORDER BY sort_order").all(),
        env.DB.prepare("SELECT * FROM departments WHERE is_active = 1 ORDER BY name_bn").all(),
        env.DB.prepare("SELECT * FROM department_mappings").all(),
        env.DB.prepare("SELECT * FROM subjects WHERE is_active = 1 ORDER BY code").all(),
        env.DB.prepare(
          "SELECT id, subject_id, category, title_bn, description_bn, page_count, r2_pdf_key, download_count, created_at FROM materials WHERE is_published = 1 ORDER BY created_at DESC"
        ).all(),
        env.DB.prepare(
          "SELECT * FROM notices WHERE is_published = 1 ORDER BY published_at DESC"
        ).all(),
        env.DB.prepare("SELECT * FROM ad_settings WHERE id = 1").first(),
      ]);

    const rawAd = adSettings;
    const googleWebClientId = env.GOOGLE_WEB_CLIENT_ID || String(rawAd?.google_web_client_id || "");

    return json(
      {
        courses: courses.results,
        departments: departments.results,
        departmentMappings: mappings.results,
        subjects: subjects.results,
        materials: materials.results,
        notices: notices.results,
        adSettings,
        googleWebClientId,
      },
      200,
      0
    );
  }

  // ---------- MATERIAL DETAIL (CHAPTERS + ক/খ/গ Q&A) ----------
  const matMatch = path.match(/^materials\/([^/]+)$/);
  if (request.method === "GET" && matMatch) {
    const materialId = decodeURIComponent(matMatch[1]);
    const material = await env.DB.prepare("SELECT * FROM materials WHERE id = ?")
      .bind(materialId)
      .first();
    if (!material) return json({ error: "Material not found" }, 404);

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

    const quizRes = await env.DB.prepare(
      "SELECT * FROM quiz_questions WHERE subject_id = ?"
    )
      .bind(material.subject_id)
      .all();

    return json(
      {
        material,
        chapters: chaptersRes.results,
        qaPages,
        quizQuestions: quizRes.results,
      },
      200,
      0
    );
  }

  const dlMatch = path.match(/^materials\/([^/]+)\/download$/);
  if (request.method === "POST" && dlMatch) {
    const materialId = decodeURIComponent(dlMatch[1]);
    await env.DB.prepare(
      "UPDATE materials SET download_count = download_count + 1 WHERE id = ?"
    )
      .bind(materialId)
      .run();
    return json({ ok: true });
  }

  // ---------- FINAL PREPARATORY EXAM QUESTIONS BY SUBJECT ----------
  const quizSubMatch = path.match(/^quiz\/([^/]+)$/);
  if (request.method === "GET" && quizSubMatch) {
    const subjectId = decodeURIComponent(quizSubMatch[1]);
    const res = await env.DB.prepare("SELECT * FROM quiz_questions WHERE subject_id = ?")
      .bind(subjectId)
      .all();
    return json({ quizQuestions: res.results }, 200, 120);
  }

  // ---------- R2 FILE STREAMING (PDFs & USER AVATARS) ----------
  if (request.method === "GET" && path.startsWith("files/")) {
    const key = decodeURIComponent(path.slice("files/".length));
    const obj = await env.STORAGE_BUCKET.get(key);
    if (!obj) return json({ error: "File not found in R2" }, 404);

    const headers = new Headers(CORS);
    obj.writeHttpMetadata(headers);
    headers.set("etag", obj.httpEtag);
    headers.set("Content-Disposition", "inline");
    headers.set("Cache-Control", "public, max-age=86400");
    return new Response(obj.body, { headers });
  }

  // ---------- AUTH, PROFILE & EXAM SUBMISSION ----------
  if (request.method === "POST" && path === "auth/register") {
    const body = (await request.json());
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const fullName = String(body.fullName || "").trim();
    if (!email || !password || !fullName) {
      return json({ error: "সবগুলো তথ্য পূরণ করুন" }, 400);
    }
    const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?")
      .bind(email)
      .first();
    if (existing) return json({ error: "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে" }, 409);

    const id = crypto.randomUUID();
    const passwordHash = await sha256Hex(password);
    await env.DB.prepare(
      "INSERT INTO users (id, full_name, email, password_hash, course_id, department_id, year_number) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(
        id,
        fullName,
        email,
        passwordHash,
        body.courseId || "honours",
        body.departmentId || "political_science",
        Number(body.yearNumber || 1)
      )
      .run();

    return json({
      user: {
        id,
        fullName,
        email,
        courseId: body.courseId || "honours",
        departmentId: body.departmentId || "political_science",
        yearNumber: Number(body.yearNumber || 1),
      },
    });
  }

  if (request.method === "POST" && path === "auth/login") {
    const body = (await request.json());
    const email = String(body.email || "").trim().toLowerCase();
    const passwordHash = await sha256Hex(String(body.password || ""));
    const user = await env.DB.prepare(
      "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed, role FROM users WHERE email = ? AND password_hash = ?"
    )
      .bind(email, passwordHash)
      .first();
    if (!user) return json({ error: "ইমেইল বা পাসওয়ার্ড সঠিক নয়" }, 401);
    return json({ user });
  }

  // ---------- CONTINUE WITH GOOGLE ----------
  if (request.method === "POST" && path === "auth/google") {
    const body = (await request.json());
    const idToken = String(body.idToken || "").trim();
    if (!idToken) return json({ error: "Google ID token required" }, 400);

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!verifyRes.ok) return json({ error: "Google টোকেন যাচাই করা যায়নি" }, 401);
    const tokenInfo = (await verifyRes.json());
    let expectedClientId = env.GOOGLE_WEB_CLIENT_ID || "";
    if (!expectedClientId) {
      try {
        const cfg = (await env.DB.prepare("SELECT google_web_client_id FROM ad_settings WHERE id = 1").first());
        expectedClientId = String(cfg?.google_web_client_id || "").trim();
      } catch { /* older table without column */ }
    }
    if (expectedClientId && tokenInfo.aud !== expectedClientId) {
      return json({ error: "Google client mismatch" }, 401);
    }

    const email = String(tokenInfo.email || "").trim().toLowerCase();
    const googleName = String(tokenInfo.name || email.split("@")[0]);
    if (!email) return json({ error: "Google ইমেইল পাওয়া যায়নি" }, 400);

    let user = await env.DB.prepare(
      "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed FROM users WHERE email = ?"
    )
      .bind(email)
      .first();

    if (!user) {
      const id = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO users (id, full_name, email, password_hash, course_id, department_id, year_number, auth_provider, profile_completed) VALUES (?, ?, ?, '', '', '', 1, 'google', 0)"
      )
        .bind(id, googleName, email)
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
      };
    }

    return json({ user });
  }

  // ---------- COMPLETE / UPDATE ACADEMIC PROFILE ----------
  if (request.method === "PUT" && path === "auth/profile") {
    const body = (await request.json());
    const userId = String(body.userId || "").trim();
    const fullName = String(body.fullName || "").trim();
    const courseId = String(body.courseId || "").trim();
    const departmentId = String(body.departmentId || "").trim();
    const yearNumber = Number(body.yearNumber || 1);
    if (!userId || !fullName || !courseId || !departmentId) {
      return json({ error: "নাম, কোর্স, বর্ষ ও বিভাগ সঠিকভাবে পূরণ করুন" }, 400);
    }

    await env.DB.prepare(
      "UPDATE users SET full_name = ?, course_id = ?, department_id = ?, year_number = ?, profile_completed = 1 WHERE id = ?"
    )
      .bind(fullName, courseId, departmentId, yearNumber, userId)
      .run();

    const updated = await env.DB.prepare(
      "SELECT id, full_name, email, course_id, department_id, year_number, avatar_r2_key, profile_completed FROM users WHERE id = ?"
    )
      .bind(userId)
      .first();
    return json({ user: updated });
  }

  // ---------- BREVO EMAIL OTP PASSWORD RESET ----------
  if (request.method === "POST" && path === "auth/forgot-password") {
    const body = (await request.json());
    const email = String(body.email || "").trim().toLowerCase();
    if (!email) return json({ error: "আপনার নিবন্ধিত ইমেইল লিখুন" }, 400);

    const user = await env.DB.prepare("SELECT id, full_name FROM users WHERE email = ?")
      .bind(email)
      .first();
    if (!user) return json({ error: "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি" }, 404);

    if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL) {
      return json({ error: "সার্ভারে Brevo API Key সেট করা নেই" }, 500);
    }

    const rand = new Uint32Array(1);
    crypto.getRandomValues(rand);
    const otp = String(100000 + (rand[0] % 900000));
    const resetId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 10 * 60_000).toISOString();

    await env.DB.prepare(
      "INSERT INTO password_resets (id, email, otp_code, expires_at, used) VALUES (?, ?, ?, ?, 0)"
    )
      .bind(resetId, email, otp, expiresAt)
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
      return json({ error: "Brevo দিয়ে OTP ইমেইল পাঠানো যায়নি" }, 502);
    }
    return json({ ok: true, message: "আপনার ইমেইলে ৬-ডিজিটের OTP কোড পাঠানো হয়েছে" });
  }

  if (request.method === "POST" && path === "auth/reset-password") {
    const body = (await request.json());
    const email = String(body.email || "").trim().toLowerCase();
    const otp = String(body.otp || "").trim();
    const newPassword = String(body.newPassword || "");
    if (!email || otp.length != 6 || newPassword.length < 4) {
      return json({ error: "সঠিক ইমেইল, ৬-ডিজিটের OTP ও কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন" }, 400);
    }

    const row = await env.DB.prepare(
      "SELECT id, expires_at FROM password_resets WHERE email = ? AND otp_code = ? AND used = 0 ORDER BY created_at DESC LIMIT 1"
    )
      .bind(email, otp)
      .first();

    if (!row || new Date(String(row.expires_at)).getTime() < Date.now()) {
      return json({ error: "OTP কোডটি সঠিক নয় বা মেয়াদ শেষ হয়ে গেছে" }, 400);
    }

    const nextHash = await sha256Hex(newPassword);
    await Promise.all([
      env.DB.prepare("UPDATE users SET password_hash = ?, auth_provider = 'email' WHERE email = ?")
        .bind(nextHash, email)
        .run(),
      env.DB.prepare("UPDATE password_resets SET used = 1 WHERE id = ?")
        .bind(row.id)
        .run(),
    ]);

    return json({ ok: true, message: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে" });
  }

  if (request.method === "POST" && path === "exams/submit") {
    const body = (await request.json());
    if (!body.userId || !body.subjectId) {
      return json({ error: "পরীক্ষা জমা দিতে লগইন প্রয়োজন" }, 401);
    }
    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO user_exam_results (id, user_id, subject_id, score, total_questions) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(
        id,
        String(body.userId),
        String(body.subjectId),
        Number(body.score || 0),
        Number(body.totalQuestions || 0)
      )
      .run();
    return json({ ok: true, id });
  }

  // ---------- ADMIN PANEL ROUTES (PROTECTED BY X-Admin-Key or ?key=) ----------
  if (path.startsWith("admin/")) {
    if (!isAdminAuthorized(request, env, url)) {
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
      const [bookCount, sugCount, userCount, courses, departments, mappings, subjects, materials, notices, users, adSettings] =
        await Promise.all([
          env.DB.prepare("SELECT COUNT(*) as total FROM materials WHERE category = 'book'").first(),
          env.DB.prepare("SELECT COUNT(*) as total FROM materials WHERE category IN ('suggestion', 'super_suggestion')").first(),
          env.DB.prepare("SELECT COUNT(*) as total FROM users").first(),
          env.DB.prepare("SELECT * FROM courses ORDER BY sort_order").all(),
          env.DB.prepare("SELECT * FROM departments ORDER BY name_bn").all(),
          env.DB.prepare("SELECT * FROM department_mappings").all(),
          env.DB.prepare("SELECT * FROM subjects ORDER BY code").all(),
          env.DB.prepare("SELECT * FROM materials ORDER BY created_at DESC").all(),
          env.DB.prepare("SELECT * FROM notices ORDER BY published_at DESC").all(),
          env.DB.prepare("SELECT id, full_name, email, course_id, department_id, year_number, created_at FROM users ORDER BY created_at DESC").all(),
          env.DB.prepare("SELECT * FROM ad_settings WHERE id = 1").first(),
        ]);

      return json({
        stats: {
          books: bookCount?.total || 0,
          users: userCount?.total || 0,
          suggestions: sugCount?.total || 0,
          subjects: subjects.results.length,
        },
        courses: courses.results,
        departments: departments.results,
        departmentMappings: mappings.results,
        subjects: subjects.results,
        materials: materials.results,
        notices: notices.results,
        users: users.results,
        adSettings,
      });
    }

    if (request.method === "POST" && path === "admin/upload-file") {
      const formData = await request.formData();
      const file = formData.get("file");
      const folder = String(formData.get("folder") || "pdfs");
      if (!(file instanceof File)) return json({ error: "File required" }, 400);

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const key = `${folder}/${Date.now()}_${safeName}`;
      await env.STORAGE_BUCKET.put(key, await file.arrayBuffer(), {
        httpMetadata: { contentType: file.type || "application/pdf" },
      });
      return json({ key, url: `/api/files/${key}` });
    }

    if (request.method === "POST" && path === "admin/materials") {
      const body = (await request.json());
      const id = String(body.id || crypto.randomUUID());
      const category = String(body.category || "book");
      let subjectId = String(body.subjectId || "").trim();

      // Auto find-or-create subject inline when user types subjectTitleBn directly inside the Upload form
      const inlineSubjectTitle = String(body.subjectTitleBn || "").trim();
      if (!subjectId && inlineSubjectTitle) {
        const courseId = String(body.courseId || "honours");
        const departmentId = String(body.departmentId || "political_science");
        const yearNumber = Number(body.yearNumber || 1);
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
            "INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active) VALUES (?, '', ?, ?, ?, ?, ?, 4, 1)"
          )
            .bind(subjectId, inlineSubjectTitle, inlineSubjectTitle, courseId, departmentId, yearNumber)
            .run();
          await env.DB.prepare(
            "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
          )
            .bind(departmentId, courseId, yearNumber)
            .run();
        }
      }

      if (!subjectId) {
        return json({ error: "বিষয় নির্বাচন বা টাইপ করুন" }, 400);
      }

      // PDF/Drive attachments are strictly allowed ONLY for 'book' category; all other categories are text-only.
      const pdfRef = category === "book" && body.r2PdfKey ? String(body.r2PdfKey).trim() : null;
      await env.DB.prepare(
        `INSERT INTO materials (id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, r2_pdf_key, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET
           subject_id=excluded.subject_id,
           category=excluded.category,
           title_bn=excluded.title_bn,
           description_bn=excluded.description_bn,
           body_text_bn=excluded.body_text_bn,
           page_count=excluded.page_count,
           r2_pdf_key=CASE WHEN excluded.category='book' THEN COALESCE(excluded.r2_pdf_key, materials.r2_pdf_key) ELSE NULL END`
      )
        .bind(
          id,
          subjectId,
          category,
          String(body.titleBn),
          String(body.descriptionBn || ""),
          String(body.bodyTextBn || ""),
          Number(body.pageCount || 10),
          pdfRef
        )
        .run();
      return json({ ok: true, id, subjectId });
    }

    if (request.method === "POST" && path === "admin/chapters") {
      const body = (await request.json());
      const materialId = String(body.materialId);
      const chapterNumber = Number(body.chapterNumber || 1);
      // Reuse existing chapter row for same (materialId, chapterNumber) so ক/খ/গ sections stay inside ONE chapter
      const existingCh = await env.DB.prepare(
        "SELECT id FROM material_chapters WHERE material_id = ? AND chapter_number = ? LIMIT 1"
      )
        .bind(materialId, chapterNumber)
        .first();
      const chapterId = String(body.id || existingCh?.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO material_chapters (id, material_id, chapter_number, title_bn, intro_bn)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET title_bn=excluded.title_bn, intro_bn=excluded.intro_bn`
      )
        .bind(
          chapterId,
          materialId,
          chapterNumber,
          String(body.titleBn),
          String(body.introBn || "")
        )
        .run();

      if (body.sectionPart && Array.isArray(body.qaItems)) {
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
            JSON.stringify(body.qaItems)
          )
          .run();
      }
      return json({ ok: true, chapterId });
    }

    if (request.method === "POST" && path === "admin/notices") {
      const body = (await request.json());
      const id = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO notices (id, title_bn, body_bn, image_r2_key, is_published) VALUES (?, ?, ?, ?, 1)"
      )
        .bind(
          id,
          String(body.titleBn),
          String(body.bodyBn || ""),
          body.imageR2Key ? String(body.imageR2Key) : null
        )
        .run();
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/courses") {
      const body = (await request.json());
      const id = String(body.id || String(body.name || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"));
      await env.DB.prepare(
        `INSERT INTO courses (id, name, duration_years, is_active, sort_order)
         VALUES (?, ?, ?, 1, 99)
         ON CONFLICT(id) DO UPDATE SET name=excluded.name, duration_years=excluded.duration_years`
      )
        .bind(id, String(body.name), Number(body.durationYears || 3))
        .run();
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/departments") {
      const body = (await request.json());
      const id = String(body.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO departments (id, name_bn, name_en, is_active)
         VALUES (?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET name_bn=excluded.name_bn, name_en=excluded.name_en`
      )
        .bind(id, String(body.nameBn), String(body.nameEn || body.nameBn))
        .run();
      if (body.courseId) {
        const years = Number(body.maxYears || 4);
        for (let yr = 1; yr <= years; yr++) {
          await env.DB.prepare(
            "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
          )
            .bind(id, String(body.courseId), yr)
            .run();
        }
      }
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/quiz-questions") {
      const body = (await request.json());
      let subjectId = String(body.subjectId || "").trim();
      const inlineSubjectTitle = String(body.subjectTitleBn || "").trim();
      if (!subjectId && inlineSubjectTitle) {
        const courseId = String(body.courseId || "honours");
        const departmentId = String(body.departmentId || "political_science");
        const yearNumber = Number(body.yearNumber || 1);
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
            "INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active) VALUES (?, '', ?, ?, ?, ?, ?, 4, 1)"
          )
            .bind(subjectId, inlineSubjectTitle, inlineSubjectTitle, courseId, departmentId, yearNumber)
            .run();
          await env.DB.prepare(
            "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
          )
            .bind(departmentId, courseId, yearNumber)
            .run();
        }
      }
      if (!subjectId || !body.questionBn || !Array.isArray(body.optionsBn)) {
        return json({ error: "বিষয়, প্রশ্ন ও ৪টি অপশন দিন" }, 400);
      }
      const id = String(body.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO quiz_questions (id, subject_id, question_bn, options_json, correct_index, explanation_bn)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET question_bn=excluded.question_bn, options_json=excluded.options_json, correct_index=excluded.correct_index, explanation_bn=excluded.explanation_bn`
      )
        .bind(
          id,
          subjectId,
          String(body.questionBn),
          JSON.stringify(body.optionsBn),
          Number(body.correctIndex || 0),
          String(body.explanationBn || "")
        )
        .run();
      return json({ ok: true, id, subjectId });
    }

    if (request.method === "POST" && path === "admin/courses/toggle") {
      const body = (await request.json());
      await env.DB.prepare("UPDATE courses SET is_active = ? WHERE id = ?")
        .bind(body.isActive ? 1 : 0, String(body.id))
        .run();
      return json({ ok: true });
    }

    if (request.method === "POST" && path === "admin/subjects") {
      const body = (await request.json());
      const id = String(body.id || crypto.randomUUID());
      const courseId = String(body.courseId);
      const departmentId = String(body.departmentId);
      const yearNumber = Number(body.yearNumber || 1);
      await env.DB.prepare(
        `INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET code=excluded.code, title_bn=excluded.title_bn`
      )
        .bind(
          id,
          String(body.code || ""),
          String(body.titleBn),
          String(body.titleEn || body.titleBn),
          courseId,
          departmentId,
          yearNumber,
          Number(body.credits || 4)
        )
        .run();
      await env.DB.prepare(
        "INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES (?, ?, ?)"
      )
        .bind(departmentId, courseId, yearNumber)
        .run();
      return json({ ok: true, id });
    }

    const delMatMatch = path.match(/^admin\/materials\/([^/]+)$/);
    if (request.method === "DELETE" && delMatMatch) {
      await env.DB.prepare("DELETE FROM materials WHERE id = ?")
        .bind(decodeURIComponent(delMatMatch[1]))
        .run();
      return json({ ok: true });
    }

    if (request.method === "PUT" && path === "admin/ad-settings") {
      const body = (await request.json());
      try {
        await env.DB.prepare("ALTER TABLE ad_settings ADD COLUMN google_web_client_id TEXT NOT NULL DEFAULT ''").run();
      } catch { /* column already exists */ }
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
          app_logo_r2_key = COALESCE(NULLIF(?, ''), app_logo_r2_key),
          google_web_client_id = ?
         WHERE id = 1`
      )
        .bind(
          body.adsEnabled ? 1 : 0,
          String(body.admobAppId || ""),
          String(body.rewardedUnitId || ""),
          String(body.bannerUnitId || ""),
          Number(body.adDurationSeconds || 30),
          Number(body.unlockDurationMinutes || 240),
          body.webAdsEnabled ? 1 : 0,
          String(body.adsterraSmartlink || ""),
          String(body.adsterraBannerHtml || ""),
          String(body.appLogoR2Key || ""),
          String(body.googleWebClientId || "").trim()
        )
        .run();
      return json({ ok: true });
    }
  }

    return json({ error: "Not found" }, 404);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return json(
      {
        error: "সার্ভার বা D1 ডেটাবেস ত্রুটি: " + message,
      },
      500
    );
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env);
    }
    if (url.pathname === '/admin' || url.pathname === '/admin/' || url.pathname === '/admin/index.html') {
      return new Response(ADMIN_HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    return new Response(STUDENT_HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
};
