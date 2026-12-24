-- Cloudflare D1 Schema for NU Study Hub (National University Bangladesh)

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  duration_years INTEGER NOT NULL DEFAULT 3,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS departments (
  id TEXT PRIMARY KEY,
  name_bn TEXT NOT NULL,
  name_en TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1
);

-- Deduplicated mapping of which departments belong to which course & year
CREATE TABLE IF NOT EXISTS department_mappings (
  department_id TEXT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  year_number INTEGER NOT NULL,
  PRIMARY KEY (department_id, course_id, year_number)
);

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  title_en TEXT NOT NULL,
  course_id TEXT NOT NULL REFERENCES courses(id),
  department_id TEXT NOT NULL REFERENCES departments(id),
  year_number INTEGER NOT NULL,
  credits INTEGER NOT NULL DEFAULT 4,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_subjects_filter
  ON subjects(course_id, department_id, year_number);

-- 6 categories: book, suggestion, past_question, super_suggestion, incourse, model_test
CREATE TABLE IF NOT EXISTS materials (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (
    category IN ('book', 'suggestion', 'past_question', 'super_suggestion', 'incourse', 'model_test')
  ),
  title_bn TEXT NOT NULL,
  description_bn TEXT NOT NULL DEFAULT '',
  body_text_bn TEXT NOT NULL DEFAULT '',
  page_count INTEGER NOT NULL DEFAULT 10,
  r2_pdf_key TEXT,
  download_count INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS material_chapters (
  id TEXT PRIMARY KEY,
  material_id TEXT NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
  chapter_number INTEGER NOT NULL,
  title_bn TEXT NOT NULL,
  intro_bn TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS material_qa_pages (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES material_chapters(id) ON DELETE CASCADE,
  section_part TEXT NOT NULL CHECK (section_part IN ('partA', 'partB', 'partC')),
  page_number INTEGER NOT NULL DEFAULT 1,
  qa_json TEXT NOT NULL -- JSON array: [{"question":"...","answer":"..."}]
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  question_bn TEXT NOT NULL,
  options_json TEXT NOT NULL,
  correct_index INTEGER NOT NULL,
  explanation_bn TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS notices (
  id TEXT PRIMARY KEY,
  title_bn TEXT NOT NULL,
  body_bn TEXT NOT NULL,
  image_r2_key TEXT,
  published_at TEXT NOT NULL DEFAULT (datetime('now')),
  is_published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  course_id TEXT,
  department_id TEXT,
  year_number INTEGER NOT NULL DEFAULT 1,
  avatar_r2_key TEXT,
  auth_provider TEXT NOT NULL DEFAULT 'email',
  profile_completed INTEGER NOT NULL DEFAULT 1,
  role TEXT NOT NULL DEFAULT 'student',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS password_resets (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  otp_code TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS user_exam_results (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  taken_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ad_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  ads_enabled INTEGER NOT NULL DEFAULT 1,
  admob_app_id TEXT NOT NULL DEFAULT '',
  rewarded_unit_id TEXT NOT NULL DEFAULT '',
  banner_unit_id TEXT NOT NULL DEFAULT '',
  ad_duration_seconds INTEGER NOT NULL DEFAULT 30,
  unlock_duration_minutes INTEGER NOT NULL DEFAULT 240, -- Default 4 hours
  web_ads_enabled INTEGER NOT NULL DEFAULT 1,
  adsterra_smartlink TEXT NOT NULL DEFAULT '',
  adsterra_banner_html TEXT NOT NULL DEFAULT '',
  app_logo_r2_key TEXT NOT NULL DEFAULT ''
);
