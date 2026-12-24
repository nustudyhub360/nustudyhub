# NU Study Hub — GitHub → Cloudflare Pages (D1 + R2) ডিপ্লয় গাইড

এই ফোল্ডারের সব ফাইল (`functions/`, `migrations/`, `public/`, `README.md`) সরাসরি আপনার GitHub রিপোজিটরির root-এ আপলোড/পুশ করুন। *(দ্রষ্টব্য: Cloudflare Dashboard-এর Bindings ট্যাব থেকে `+ Add` বাটন ব্যবহার করতে `wrangler.toml` না রাখাই সবচেয়ে সহজ।)*

## ধাপ ১: Cloudflare D1 ও R2 তৈরি করুন
1. **Cloudflare Dashboard → Storage & Databases → D1 SQL Database → Create**:
   - নাম দিন: `nu_study_hub_db`
   - তৈরি হলে **Console** ট্যাবে গিয়ে প্রথমে `migrations/0001_init.sql` এবং তারপর `migrations/0002_seed.sql`-এর কোড পেস্ট করে **Execute** করুন।
2. **Cloudflare Dashboard → R2 Object Storage → Create bucket**:
   - নাম দিন: `nu-study-hub-storage`

## ধাপ ২: GitHub থেকে Cloudflare Pages তৈরি করুন
1. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**।
2. আপনার GitHub রিপোজিটরি সিলেক্ট করুন।
3. Build settings:
   - **Framework preset:** `None`
   - **Build command:** *(খালি রাখুন)*
   - **Build output directory:** `public`
4. **Save and Deploy** চাপুন।

## ধাপ ৩: D1, R2 এবং Admin Key বাইন্ড করুন
1. আপনার ডিপ্লয় হওয়া Pages প্রজেক্টের **Settings → Bindings**-এ যান:
   - **D1 database binding:** Variable name = `DB` → আপনার `nu_study_hub_db` সিলেক্ট করুন।
   - **R2 bucket binding:** Variable name = `STORAGE_BUCKET` → আপনার `nu-study-hub-storage` সিলেক্ট করুন।
2. **Settings → Variables and Secrets**-এ নিচের ভেরিয়েবলগুলো যোগ করুন:
   - `ADMIN_SECRET` = আপনার অ্যাডমিন প্যানেল পাসওয়ার্ড
   - `BREVO_API_KEY` = Brevo অ্যাকাউন্টের API Key (OTP ইমেইল পাঠানোর জন্য)
   - `BREVO_SENDER_EMAIL` = Brevo-তে ভেরিফাই করা আপনার ইমেইল
   - `GOOGLE_WEB_CLIENT_ID` = *(ঐচ্ছিক)* Google Sign-In-এর Web Client ID
3. **Deployments → Retry deployment** দিন, ব্যস!

এখন `https://<your-project>.pages.dev/admin/`-এ গিয়ে সব বই, PDF, সাজেশন ও বিজ্ঞাপন টাইমার ম্যানেজ করতে পারবেন!
