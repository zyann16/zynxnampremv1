# Zynnxannamprem — Cloudflare Workers

Website Next.js 15 dengan login/register Supabase Auth, dashboard terlindungi, profil owner, dan integrasi server-side YJ API Alight Motion.

## Fitur yang dipertahankan
- `/login` dan `/register` menggunakan Supabase Auth (email/password).
- `/dashboard` dilindungi sesi Supabase.
- `POST /api/alight/send` dan `POST /api/alight/verify` meneruskan permintaan ke YJ API.
- `YJ_API_KEY` hanya digunakan di server Worker dan tidak memakai awalan `NEXT_PUBLIC_`.

## Deploy ke Cloudflare Workers

### 1. Siapkan repository
1. Ekstrak ZIP ini.
2. Upload seluruh isi folder `zynnxannamprem` ke repository GitHub.
3. Buka Cloudflare Dashboard → **Workers & Pages** → **Create** → **Workers** → **Import a repository**.
4. Pilih repository website ini. Pastikan konfigurasi memakai file `wrangler.jsonc` yang sudah tersedia.

### 2. Build settings
Gunakan:
- Build command: `npx @opennextjs/cloudflare build`
- Deploy command: `npx @opennextjs/cloudflare deploy`
- Root directory: folder yang berisi `package.json` dan `wrangler.jsonc` (biasanya `/` jika isi folder project langsung berada di root repository).

Jika memakai terminal lokal, jalankan `npm install`, lalu `npm run preview` untuk uji Worker lokal. Setelah berhasil login Cloudflare melalui `npx wrangler login`, jalankan `npm run deploy`.

### 3. Isi Environment Variables dan Secrets
Di Cloudflare Worker → **Settings → Variables and Secrets**, tambahkan variabel berikut. Untuk Workers Builds, isi juga variabel yang dibutuhkan saat build pada bagian **Build variables and secrets**.

| Nama | Jenis | Nilai |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Variable | Project URL Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Variable | Supabase anon/public key (atau publishable key yang didukung konfigurasi project) |
| `YJ_API_BASE_URL` | Variable | `https://api.qsr.web.id` |
| `YJ_API_KEY` | Secret | API key YJ pribadi |

`NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` harus tersedia saat build karena nilainya dipakai oleh browser bundle, dan juga tersedia saat runtime. `YJ_API_KEY` harus dibuat sebagai Secret runtime; jangan pernah menaruhnya di kode frontend, variabel `NEXT_PUBLIC_*`, atau repository.

### 4. Atur Supabase Auth
Di Supabase → **Authentication → URL Configuration**:
- Site URL: URL Worker kamu, misalnya `https://zynnxannamprem.<subdomain>.workers.dev`.
- Redirect URL: `https://zynnxannamprem.<subdomain>.workers.dev/auth/callback`.
- Tambahkan juga URL domain custom jika nanti dipakai.

### 5. Uji website
- Buka URL Worker.
- Buat akun dari `/register` dan selesaikan konfirmasi email jika diaktifkan.
- Login dan pastikan `/dashboard` terbuka.
- Tes fitur kirim dan verifikasi hanya dengan akun dan layanan yang memang kamu berhak gunakan.

## Pengembangan lokal
1. Gunakan Node.js 20 atau lebih baru.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env.local`, lalu isi nilai Supabase dan YJ.
4. `npm run dev` untuk Next.js lokal.
5. `npm run preview` untuk build dan uji di runtime Cloudflare Workers lokal.

## Catatan
- Proyek ini menggunakan OpenNext adapter untuk menjalankan Next.js di Cloudflare Workers. Jangan deploy sebagai static Pages karena aplikasi memakai middleware, Route Handlers, autentikasi, dan server-side API.
- File `wrangler.jsonc` mengaktifkan `nodejs_compat` dan memakai output `.open-next`.
- Pengaturan environment di dashboard Cloudflare diperlukan; file ZIP tidak berisi kredensial akun.
- Jangan upload `.env.local` atau API key rahasia ke GitHub.
