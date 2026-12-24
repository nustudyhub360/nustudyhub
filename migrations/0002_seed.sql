-- Seed data for NU Study Hub (Courses, Deduplicated Departments, Subjects, Materials, Notices, Ad Config)

INSERT OR IGNORE INTO courses (id, name, duration_years, is_active, sort_order) VALUES
  ('honours', 'Honours', 4, 1, 1),
  ('honours_pro', 'Honours Professional', 4, 1, 2),
  ('ba', 'BA', 3, 1, 3),
  ('bss', 'BSS', 3, 1, 4),
  ('bbs', 'BBS', 3, 1, 5),
  ('bsc', 'BSC', 3, 1, 6),
  ('masters', 'Masters', 1, 1, 7),
  ('prelim_masters', 'Preliminary Masters', 1, 1, 8),
  ('bed', 'B.Ed', 1, 1, 9),
  ('llb', 'LLB', 2, 1, 10);

INSERT OR IGNORE INTO departments (id, name_bn, name_en, is_active) VALUES
  ('political_science', 'রাষ্ট্রবিজ্ঞান', 'Political Science', 1),
  ('bangla', 'বাংলা', 'Bangla', 1),
  ('english', 'ইংরেজি', 'English', 1),
  ('economics', 'অর্থনীতি', 'Economics', 1),
  ('sociology', 'সমাজবিজ্ঞান', 'Sociology', 1),
  ('accounting', 'হিসাববিজ্ঞান', 'Accounting', 1),
  ('management', 'ব্যবস্থাপনা', 'Management', 1),
  ('marketing', 'মার্কেটিং', 'Marketing', 1),
  ('math', 'গণিত', 'Mathematics', 1),
  ('physics', 'পদার্থবিজ্ঞান', 'Physics', 1),
  ('chemistry', 'রসায়ন', 'Chemistry', 1),
  ('cse', 'কম্পিউটার সায়েন্স (CSE)', 'Computer Science & Engineering', 1),
  ('general_arts', 'সাধারণ কলা (BA)', 'General Arts', 1),
  ('general_social', 'সাধারণ সমাজবিজ্ঞান (BSS)', 'General Social Science', 1),
  ('general_business', 'সাধারণ ব্যবসায় শিক্ষা (BBS)', 'General Business Studies', 1),
  ('general_science', 'সাধারণ বিজ্ঞান (BSC)', 'General Science', 1);

INSERT OR IGNORE INTO department_mappings (department_id, course_id, year_number) VALUES
  ('political_science', 'honours', 1), ('political_science', 'honours', 2), ('political_science', 'honours', 3), ('political_science', 'honours', 4),
  ('political_science', 'bss', 1), ('political_science', 'bss', 2), ('political_science', 'bss', 3),
  ('political_science', 'masters', 1),
  ('accounting', 'honours', 1), ('accounting', 'honours', 2), ('accounting', 'honours', 3), ('accounting', 'honours', 4),
  ('accounting', 'bbs', 1), ('accounting', 'bbs', 2), ('accounting', 'bbs', 3),
  ('accounting', 'masters', 1),
  ('english', 'honours', 1), ('english', 'honours', 2), ('english', 'honours', 3), ('english', 'honours', 4),
  ('bangla', 'honours', 1), ('bangla', 'honours', 2), ('bangla', 'honours', 3), ('bangla', 'honours', 4),
  ('cse', 'honours_pro', 1), ('cse', 'honours_pro', 2), ('cse', 'honours_pro', 3), ('cse', 'honours_pro', 4),
  ('general_arts', 'ba', 1), ('general_arts', 'ba', 2), ('general_arts', 'ba', 3),
  ('general_social', 'bss', 1), ('general_social', 'bss', 2), ('general_social', 'bss', 3),
  ('general_business', 'bbs', 1), ('general_business', 'bbs', 2), ('general_business', 'bbs', 3),
  ('general_science', 'bsc', 1), ('general_science', 'bsc', 2), ('general_science', 'bsc', 3);

INSERT OR IGNORE INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits) VALUES
  ('sub_pol_1', '211901', 'রাষ্ট্রবিজ্ঞান পরিচিতি', 'Introduction to Political Science', 'honours', 'political_science', 1, 4),
  ('sub_acc_1', '212501', 'হিসাববিজ্ঞান নীতি ও প্রয়োগ', 'Principles of Accounting', 'honours', 'accounting', 1, 4),
  ('sub_eng_1', '211101', 'ইংলিশ রিডিং স্কিলস', 'English Reading Skills', 'honours', 'english', 1, 4),
  ('sub_deg_ba_1', '111001', 'স্বাধীন বাংলাদেশের অভ্যুদয়ের ইতিহাস', 'History of Independent Bangladesh', 'ba', 'general_arts', 1, 4),
  ('sub_mas_acc_1', '312501', 'উচ্চতর উৎপাদন ব্যয় হিসাববিজ্ঞান', 'Advanced Cost Accounting', 'masters', 'accounting', 1, 4);

INSERT OR IGNORE INTO materials (id, subject_id, category, title_bn, description_bn, body_text_bn, page_count, download_count, is_published) VALUES
  ('mat_pol_book', 'sub_pol_1', 'book', 'রাষ্ট্রবিজ্ঞান পরিচিতি — পূর্ণাঙ্গ পাঠ', 'অনার্স ১ম বর্ষের অধ্যায়ভিত্তিক পূর্ণাঙ্গ গাইড ও ক/খ/গ প্রশ্নোত্তর।', '## রাষ্ট্রবিজ্ঞানের মৌলিক ধারণা\nরাষ্ট্রবিজ্ঞান রাষ্ট্র, সরকার ও রাজনৈতিক আচরণ নিয়ে আলোচনা করে।', 24, 1240, 1),
  ('mat_pol_sug', 'sub_pol_1', 'suggestion', 'চূড়ান্ত সাজেশন — রাষ্ট্রবিজ্ঞান পরিচিতি', 'পরীক্ষার জন্য ক, খ ও গ বিভাগের বাছাইকৃত প্রশ্নোত্তর।', '## সাজেশন নির্দেশিকা\nক-বিভাগের অতি-সংক্ষিপ্ত প্রশ্নগুলো নিয়মিত চর্চা করুন।', 14, 980, 1),
  ('mat_pol_super', 'sub_pol_1', 'super_suggestion', 'আপডেট সুপার সাজেশন (৯৯% কমন)', 'শেষ মুহূর্তের প্রস্তুতির জন্য সংক্ষিপ্ত সুপার সাজেশন।', '## সুপার সাজেশন\n১. সার্বভৌমত্বের সংজ্ঞা ও বৈশিষ্ট্য।\n২. আইন ও নৈতিকতার সম্পর্ক।', 18, 2150, 1),
  ('mat_acc_book', 'sub_acc_1', 'book', 'হিসাববিজ্ঞান নীতিমালা — পূর্ণাঙ্গ পাঠ', 'হিসাব সমীকরণ, জাবেদা, খতিয়ান ও আর্থিক বিবরণী।', '## হিসাব সমীকরণ\nAssets = Liabilities + Owner Equity', 32, 860, 1);

INSERT OR IGNORE INTO material_chapters (id, material_id, chapter_number, title_bn, intro_bn) VALUES
  ('ch_pol_1', 'mat_pol_book', 1, 'অধ্যায় ১: রাষ্ট্রবিজ্ঞানের প্রকৃতি ও পরিধি', 'রাষ্ট্রবিজ্ঞানের সংজ্ঞা, উৎপত্তি এবং আধুনিক রাষ্ট্রচিন্তা।'),
  ('ch_pol_2', 'mat_pol_book', 2, 'অধ্যায় ২: রাষ্ট্র, সার্বভৌমত্ব ও আইন', 'রাষ্ট্রের উপাদান, সার্বভৌমত্বের একত্ববাদী ও বহুত্ববাদী তত্ত্ব।');

INSERT OR IGNORE INTO material_qa_pages (id, chapter_id, section_part, page_number, qa_json) VALUES
  ('qa_pol_1a', 'ch_pol_1', 'partA', 1, '[{"question":"রাষ্ট্রবিজ্ঞানের জনক কে?","answer":"গ্রিক দার্শনিক অ্যারিস্টটল।"},{"question":"Polis শব্দের অর্থ কী?","answer":"নগররাষ্ট্র (City State)।"}]'),
  ('qa_pol_1b', 'ch_pol_1', 'partB', 1, '[{"question":"রাষ্ট্রবিজ্ঞান পাঠের গুরুত্ব সংক্ষেপে লেখ।","answer":"নাগরিক অধিকার, দায়িত্ববোধ, শাসনব্যবস্থা ও গণতান্ত্রিক মূল্যবোধ বোঝার জন্য রাষ্ট্রবিজ্ঞান পাঠ অপরিহার্য।"}]'),
  ('qa_pol_1c', 'ch_pol_1', 'partC', 1, '[{"question":"রাষ্ট্রবিজ্ঞানের সংজ্ঞা দাও এবং এর পরিধি আলোচনা কর।","answer":"অ্যারিস্টটল, গার্নার ও ল্যাস্কির সংজ্ঞা উল্লেখ করে রাষ্ট্র, সরকার, সংবিধান, আন্তর্জাতিক সম্পর্ক ও রাজনৈতিক আচরণ বিশ্লেষণ করুন।"}]');

INSERT OR IGNORE INTO quiz_questions (id, subject_id, question_bn, options_json, correct_index, explanation_bn) VALUES
  ('qz_pol_1', 'sub_pol_1', 'রাষ্ট্রবিজ্ঞানের জনক কে?', '["প্লেটো","অ্যারিস্টটল","সক্রেটিস","ম্যাকিয়াভেলি"]', 1, 'অ্যারিস্টটলকে রাষ্ট্রবিজ্ঞানের জনক বলা হয়।'),
  ('qz_pol_2', 'sub_pol_1', 'রাষ্ট্রের অপরিহার্য উপাদান কয়টি?', '["২টি","৩টি","৪টি","৫টি"]', 2, 'জনসমষ্টি, নির্দিষ্ট ভূখণ্ড, সরকার ও সার্বভৌমত্ব—এই ৪টি উপাদান।');

INSERT OR IGNORE INTO notices (id, title_bn, body_bn, is_published) VALUES
  ('not_1', 'অনার্স পরীক্ষা ও ফর্ম ফিলাপের সময়সূচি প্রকাশ', 'জাতীয় বিশ্ববিদ্যালয়ের আসন্ন পরীক্ষার সময়সূচি ও ইন-কোর্স নম্বর জমার নির্দেশনা প্রকাশিত হয়েছে।', 1),
  ('not_2', 'আপডেট সুপার সাজেশন যুক্ত হয়েছে', 'অনার্স ও ডিগ্রি ১ম–৪র্থ বর্ষের নতুন সুপার সাজেশন ও মডেল টেস্ট সেকশন আপডেট করা হয়েছে।', 1);

INSERT OR IGNORE INTO ad_settings (id, ads_enabled, admob_app_id, rewarded_unit_id, banner_unit_id, ad_duration_seconds, unlock_duration_minutes) VALUES
  (1, 1, 'ca-app-pub-3940256099942544~3347511713', 'ca-app-pub-3940256099942544/5224354917', 'ca-app-pub-3940256099942544/6300978111', 30, 240);
