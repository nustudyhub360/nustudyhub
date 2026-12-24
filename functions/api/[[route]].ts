interface Env {
  DB: D1Database;
  STORAGE_BUCKET: R2Bucket;
  ADMIN_SECRET?: string;
  BREVO_API_KEY?: string;
  BREVO_SENDER_EMAIL?: string;
  BREVO_SENDER_NAME?: string;
  GOOGLE_WEB_CLIENT_ID?: string;
}

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Key",
};

function json(data: unknown, status = 200, cacheSeconds = 0): Response {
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

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function isAdminAuthorized(request: Request, env: Env, url?: URL): boolean {
  const secret = env.ADMIN_SECRET || "nu-admin-dev-key";
  const headerKey = request.headers.get("X-Admin-Key");
  const queryKey = url?.searchParams.get("key");
  return headerKey === secret || queryKey === secret;
}

async function initAndSeedDatabase(db: D1Database): Promise<void> {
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
      app_logo_r2_key TEXT NOT NULL DEFAULT ''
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
  ];
  for (const sql of safeAlters) {
    try { await db.prepare(sql).run(); } catch { /* column already exists */ }
  }

  const seedStatements = [
    `INSERT OR IGNORE INTO courses (id, name, duration_years, is_active, sort_order) VALUES
      ('honours','Honours',4,1,1),('honours_pro','Honours Professional',4,1,2),('ba','BA',3,1,3),
      ('bss','BSS',3,1,4),('bbs','BBS',3,1,5),('bsc','BSC',3,1,6),('masters','Masters',1,1,7),
      ('prelim_masters','Preliminary Masters',1,1,8),('bed','B.Ed',1,1,9),('llb','LLB',2,1,10)`,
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

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }

  try {
    if (!env.DB) {
      return json(
        {
          error:
            "Cloudflare Pages-এ D1 Database ('DB') এখনো Bind করা হয়নি। Settings -> Bindings-এ গিয়ে DB যুক্ত করে Retry deployment দিন।",
        },
        503
      );
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api\/?/, "");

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

    return json(
      {
        courses: courses.results,
        departments: departments.results,
        departmentMappings: mappings.results,
        subjects: subjects.results,
        materials: materials.results,
        notices: notices.results,
        adSettings,
      },
      200,
      120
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

    const chapterIds = chaptersRes.results.map((c: Record<string, unknown>) => c.id);
    let qaPages: Record<string, unknown>[] = [];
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
      120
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
    const body = (await request.json()) as Record<string, unknown>;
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
    const body = (await request.json()) as Record<string, unknown>;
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
    const body = (await request.json()) as Record<string, unknown>;
    const idToken = String(body.idToken || "").trim();
    if (!idToken) return json({ error: "Google ID token required" }, 400);

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!verifyRes.ok) return json({ error: "Google টোকেন যাচাই করা যায়নি" }, 401);
    const tokenInfo = (await verifyRes.json()) as Record<string, string>;
    if (env.GOOGLE_WEB_CLIENT_ID && tokenInfo.aud !== env.GOOGLE_WEB_CLIENT_ID) {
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
    const body = (await request.json()) as Record<string, unknown>;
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
    const body = (await request.json()) as Record<string, unknown>;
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
    const body = (await request.json()) as Record<string, unknown>;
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
    const body = (await request.json()) as Record<string, unknown>;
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
      const [matCount, userCount, dlSum, courses, departments, subjects, materials, notices, users, adSettings] =
        await Promise.all([
          env.DB.prepare("SELECT COUNT(*) as total FROM materials").first(),
          env.DB.prepare("SELECT COUNT(*) as total FROM users").first(),
          env.DB.prepare("SELECT COALESCE(SUM(download_count), 0) as total FROM materials").first(),
          env.DB.prepare("SELECT * FROM courses ORDER BY sort_order").all(),
          env.DB.prepare("SELECT * FROM departments ORDER BY name_bn").all(),
          env.DB.prepare("SELECT * FROM subjects ORDER BY code").all(),
          env.DB.prepare("SELECT * FROM materials ORDER BY created_at DESC").all(),
          env.DB.prepare("SELECT * FROM notices ORDER BY published_at DESC").all(),
          env.DB.prepare("SELECT id, full_name, email, course_id, department_id, year_number, created_at FROM users ORDER BY created_at DESC").all(),
          env.DB.prepare("SELECT * FROM ad_settings WHERE id = 1").first(),
        ]);

      return json({
        stats: {
          materials: matCount?.total || 0,
          users: userCount?.total || 0,
          downloads: dlSum?.total || 0,
        },
        courses: courses.results,
        departments: departments.results,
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
      const body = (await request.json()) as Record<string, unknown>;
      const id = String(body.id || crypto.randomUUID());
      const category = String(body.category || "book");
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
          String(body.subjectId),
          category,
          String(body.titleBn),
          String(body.descriptionBn || ""),
          String(body.bodyTextBn || ""),
          Number(body.pageCount || 10),
          pdfRef
        )
        .run();
      return json({ ok: true, id });
    }

    if (request.method === "POST" && path === "admin/chapters") {
      const body = (await request.json()) as Record<string, unknown>;
      const chapterId = String(body.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO material_chapters (id, material_id, chapter_number, title_bn, intro_bn)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET title_bn=excluded.title_bn, intro_bn=excluded.intro_bn`
      )
        .bind(
          chapterId,
          String(body.materialId),
          Number(body.chapterNumber || 1),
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
      const body = (await request.json()) as Record<string, unknown>;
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
      const body = (await request.json()) as Record<string, unknown>;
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
      const body = (await request.json()) as Record<string, unknown>;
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

    if (request.method === "POST" && path === "admin/subjects") {
      const body = (await request.json()) as Record<string, unknown>;
      const id = String(body.id || crypto.randomUUID());
      await env.DB.prepare(
        `INSERT INTO subjects (id, code, title_bn, title_en, course_id, department_id, year_number, credits, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET code=excluded.code, title_bn=excluded.title_bn`
      )
        .bind(
          id,
          String(body.code),
          String(body.titleBn),
          String(body.titleEn || body.titleBn),
          String(body.courseId),
          String(body.departmentId),
          Number(body.yearNumber || 1),
          Number(body.credits || 4)
        )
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
      const body = (await request.json()) as Record<string, unknown>;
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
          app_logo_r2_key = COALESCE(NULLIF(?, ''), app_logo_r2_key)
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
          String(body.appLogoR2Key || "")
        )
        .run();
      return json({ ok: true });
    }
  }

    return json({ error: "Not found" }, 404);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return json(
      {
        error: "সার্ভার বা D1 ডেটাবেস ত্রুটি: " + message,
      },
      500
    );
  }
};
