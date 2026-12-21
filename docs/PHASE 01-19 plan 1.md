# Chara AI - Ringkasan Rencana Website Phase 01-19 (Plan 1)

## Metadata & arsitektur website

- **Produk:** Website resmi Chara AI
- **Stack:** Vite multi-page dengan `index.html`, `about.html`, `privacy.html`, dan `terms.html`; Tailwind CSS.
- **Lokalisasi:** `ID`/`EN` persisten di `localStorage` (`chara_ai_lang`).
- **Tautan unduhan terpusat:** `src/scripts/links.js` melalui `APP_LINKS.googlePlayUrl`, `APP_LINKS.apkpureUrl`, dan `APP_LINKS.githubReleasesApkUrl`.
- **AdMob:** `public/app-ads.txt` memuat publisher `pub-2838098757607858`.
- **Aset:** screenshot/logo asli dari `Design/images/`, disalin untuk publikasi ke `public/assets/`.
- **Responsivitas:** audit mobile `360px` hingga desktop `1440px`.
- **Deploy:** GitHub `supportcharaai-collab/chara-ai-website` dan Vercel, sesuai informasi proyek yang diberikan.
- **Visual:** Minimalist Premium Black & Gold; copy menekankan local-first dan BYOK.

## Indeks status

Catatan sumber lama merujuk indeks arsip yang tidak termasuk dokumen website yang tersedia saat konsolidasi. Status dan rincian yang tercatat pada ringkasan sumber dipertahankan; hasil PHASE 10-12 dilengkapi dari laporan phase yang dibaca.

| Phase | Status | Fokus |
|---|---|---|
| PHASE 01 | Done | Bootstrap proyek, inventaris Stitch, Vite multi-page |
| PHASE 02 | Done | Landing page penuh dan i18n |
| PHASE 03 | Done | Halaman legal, `app-ads.txt` |
| PHASE 04 | Done | SEO, OpenGraph, responsivitas dan deployment checklist |
| PHASE 05 | Done | Logo dan screenshot asli |
| PHASE 06 | Done | CTA APK/Play Store dan konfigurasi link |
| PHASE 07 | Done | Penyempurnaan Hero mobile |
| PHASE 08 | Done | Carousel swipe dan skala mobile |
| PHASE 09 | Done | Proporsi kartu, FAQ, footer dan Hero |
| PHASE 10 | Done | Copy ramah pengguna, fitur, dan panduan API Key |
| PHASE 11 | Done | Sinkronisasi fitur dan perilaku unduhan |
| PHASE 12 | Done | Migrasi unduhan APK ke GitHub Releases (jalur historis; diselaraskan kembali pada PHASE 15) |
| PHASE 13 | Done | Sinkronisasi informasi produk dengan PHASE 32 aplikasi |
| PHASE 14 | Done | Informasi produk dan legal dengan bahasa sederhana |
| PHASE 15 | Done | Google Play, badge APK GitHub Releases, dan catatan rilis v1.0.3 |
| PHASE 16 | Done | Akurasi akses Guest/Google, starter Koin, tema, dan layout responsif |
| PHASE 17 | Done | Hierarki unduhan, WebP, QR lokal, dan penyempurnaan mobile/desktop |
| PHASE 18 | Done | Pemadatan mobile, sticky download, panduan instalasi/API, dan penghapusan konten duplikat |
| PHASE 19 | Done | Mockup mobile di atas Hero, CTA dua kolom, dan bantuan instalasi dalam modal |

## Ringkasan per phase

### PHASE 01 â€” Bootstrap & arsitektur

- **Tujuan:** menyiapkan proyek produksi ringan dan menginventarisasi arsip desain Stitch.
- **Perubahan kunci:** struktur Vite multi-page (`index.html`, `about.html`, `privacy.html`, `terms.html`), tema Black & Gold, fondasi switcher ID/EN, `.gitignore` dan `docs/DESIGN_INVENTORY.md`.
- **Audit/build:** `npm run build` berhasil (exit code 0); inventaris aset/desain dicatat. Tidak ada audit viewport rinci yang dinyatakan.

### PHASE 02 â€” Landing page & i18n

- **Tujuan:** mengisi seluruh landing page dengan konten produk yang akurat dan interaksi responsif.
- **Perubahan kunci:** header/mobile navigation, Hero, fitur, Coins & Pro, FAQ, footer, kamus `src/scripts/i18n.js` dan persistensi `localStorage` lintas halaman.
- **Audit/build:** i18n seluruh teks/atribut halaman utama dan navigasi diuji menurut acceptance criteria; `npm run build` berhasil (exit code 0).

### PHASE 03 â€” Legal & AdMob

- **Tujuan:** membuat halaman resmi Tentang, Privasi, Ketentuan dan memenuhi kebutuhan publikasi AdMob.
- **Perubahan kunci:** `about.html`, `privacy.html`, `terms.html`, sinkronisasi bahasa, TOC/navigasi; `public/app-ads.txt` dengan baris `google.com, pub-2838098757607858, DIRECT, f08c47fec0942fa0`; script `preview`.
- **Audit/build:** isi ID/EN dan publikasi `dist/app-ads.txt` tanpa BOM dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 04 â€” SEO, aksesibilitas & deploy

- **Tujuan:** melengkapi metadata browser/SEO dan memvalidasi empat halaman di layar 360â€“1440px.
- **Perubahan kunci:** favicon, web manifest, OG card, OpenGraph/Twitter metadata, JSON-LD `SoftwareApplication`, `robots.txt`, dan [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md).
- **Audit/build:** responsivitas 360â€“1440px, fokus keyboard, ARIA, i18n dan aset lokal diaudit; `npm run build` berhasil (exit code 0).

### PHASE 05 â€” Aset aplikasi asli

- **Tujuan:** mengganti ilustrasi placeholder dengan logo dan screenshot produk.
- **Perubahan kunci:** `Design/images/Logo_Aplikasi.png`, `Layar_Beranda.jpg`, `Ruang Obrolan.jpg`, `Layar_Reward.jpg` dipakai sebagai aset publik (`public/assets/`); halaman HTML, favicon/manifest, OG card dan `docs/DESIGN_INVENTORY.md` diselaraskan.
- **Audit/build:** rasio gambar dan responsivitas 360â€“1440px dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 06 â€” CTA dan link terpusat

- **Tujuan:** menyederhanakan Hero dan menyiapkan tautan unduhan tanpa URL palsu.
- **Perubahan kunci:** galeri tiga tab dihapus; CTA APK dan Google Play disediakan; `src/scripts/links.js` mengatur `APP_LINKS.apkDriveUrl`/`playStoreUrl` dan fallback pesan ketersediaan; nama properti tersebut adalah konfigurasi historis yang digantikan pada PHASE 15.
- **Audit/build:** sinkronisasi key i18n, responsivitas 360â€“1440px dan console dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 07 â€” Hero mobile

- **Tujuan:** memperbaiki proporsi CTA, tipografi dan mockup pada viewport mobile.
- **Perubahan kunci:** kelas layout di `index.html`/`src/styles/input.css`, CTA seragam, Hero terpusat di mobile, mockup lebih terbaca dan ruang kosong dikurangi.
- **Audit/build:** pengujian 360px, 768px, 1440px untuk ID/EN tanpa overflow; `npm run build` berhasil (exit code 0).

### PHASE 08 â€” Carousel & skala mobile

- **Tujuan:** membuat Hero lebih ringkas dan kartu fitur/monetisasi dapat digeser horizontal.
- **Perubahan kunci:** mockup Beranda di depan, mockup di atas Hero mobile, tipografi/padding lebih ringkas, carousel scroll-snap di bawah 768px dan grid pada layar lebih lebar.
- **Audit/build:** 360px, 768px, 1440px ID/EN dan `documentElement.scrollWidth <= window.innerWidth` dinyatakan lulus; `npm run build` berhasil (exit code 0).

### PHASE 09 â€” Konsistensi kartu hingga footer

- **Tujuan:** merapikan layering mockup, tinggi kartu, FAQ, CTA penutup dan footer mobile.
- **Perubahan kunci:** `index.html`, `src/styles/input.css`, `src/scripts/main.js`, `src/scripts/i18n.js`; pagination dots, kartu carousel setinggi/selebar seragam, FAQ ringkas, footer grid mobile.
- **Audit/build:** responsivitas 360px, 768px, 1440px ID/EN tanpa overflow; `npm run build` berhasil (exit code 0). Metadata phase menyebut status `Done`, sementara approval masih `pending`.

### PHASE 10 â€” Copy ramah pengguna dan fitur lengkap

- **Tujuan:** menjelaskan manfaat Chara AI dengan bahasa yang mudah dipahami pengunjung baru dan melengkapi konten landing page.
- **Perubahan kunci:** enam kelompok fitur, panduan tiga langkah API Key, penawaran 20 Koin gratis, iklan opsional, Paket Pro Rp15.000/2 Minggu, delapan FAQ, serta penyelarasan halaman Tentang, Privasi, dan Ketentuan.
- **Audit/build:** `npm run build` lulus (exit code 0); 169 kunci per bahasa simetris, semua atribut terjemahan HTML terpetakan, jargon terlarang dan bonus lama 15 Koin tidak ditemukan, serta tampilan ID/EN lulus pada 360, 768, dan 1440 piksel.

### PHASE 11 - Sinkronisasi klaim website dengan aplikasi

- Audit aplikasi mengonfirmasi karakter pribadi, mode Asisten GPT, duplikasi karakter, memori otomatis/terkunci, Gemini/OpenRouter/Groq/provider khusus, cadangan dan pemulihan lokal, serta tema Gelap/AMOLED/Terang dengan Bahasa Indonesia/English.
- Katalog publik/komunitas tidak ditemukan; klaim berbagi publik, ulasan, pelaporan, dan pemblokiran dihapus. Aplikasi juga tidak mendukung klaim Pro bebas iklan atau penyimpanan API Key terenkripsi yang terverifikasi, sehingga janji tersebut dihapus. Website mempertahankan bonus pengguna baru 20 Koin, hadiah iklan pilihan +10 Koin, dan rincian Pro Rp15.000 / 2 minggu.
- Perilaku tombol APK terverifikasi sebagai unduhan langsung dari Drive tanpa tab baru; tautan Play Store tetap kosong. Jalur Drive ini historis dan digantikan pada PHASE 15.
- Validasi tercatat: build website lulus (exit code 0), i18n memiliki 169 kunci per bahasa dan 163 atribut terjemahan HTML terpetakan, serta 24 kombinasi bahasa/viewport lulus tanpa horizontal overflow.

### PHASE 12 - Migrasi unduhan APK ke GitHub Releases

- Catatan historis: konfigurasi APK menunjuk asset GitHub Release tag `v1.0.2`, `Chara-AI-v1.0.2-release.apk`; URL Play Store tetap kosong. Pada PHASE 15 aset lama ini dicatat sebagai referensi historis, bukan sebagai rilis terverifikasi v1.0.3. Pada konfigurasi saat itu tombol APK mengunduh langsung tanpa membuka tab kosong.
- `flutter build apk --release --no-pub` tercatat lulus (exit code 0); APK berukuran 68.944.700 byte dan hanya disalin di bawah output build proyek Android. SHA-256 yang tercatat adalah `96E8174CFCB8CB190C1193CDEDB68AD8097FD29ABCFC99262BB4EEE72DDF6F17`.
- GitHub CLI belum tersedia saat pemeriksaan; URL asset publik memberi 404 sehingga unggahan rilis masih menunggu publikasi manual. URL yang dikonfigurasi tidak boleh dianggap unduhan publik terverifikasi sebelum asset diunggah dan diperiksa.
- Validasi website tercatat: `npm run build` lulus (exit code 0); tautan konfigurasi menuju GitHub Release dan tidak ada APK yang disalin ke repositori website.


### PHASE 13 - Sinkronisasi informasi PHASE 32 aplikasi

- Website diselaraskan dengan aplikasi Android PHASE 32 dalam Bahasa Indonesia dan English: login Google dan Guest, koin awal Guest 5 yang terikat perangkat, bonus Google +15 satu kali, debit 1 Koin per balasan sukses, iklan opsional +10 untuk Google, dan Pro Rp15.000 / 2 minggu untuk pesan AI tanpa batas selama 14 hari.
- Kebijakan Hybrid diperjelas: karakter Private, chat, Memory, Persona, dan API Key BYOK tetap lokal; data akun/dompet/Pro dan karakter Public beserta avatarnya disimpan di cloud bila pengguna memilih publikasi.
- Dokumen legal, FAQ, landing page, kamus ID/EN, dan metadata penawaran diselaraskan. Official links tetap dikelola melalui src/scripts/links.js; URL resmi tidak diganti dengan URL tebakan.
- Validasi aktual PHASE 32: `npm run build` berhasil (exit code 0); Tailwind selesai dalam 3293ms, Vite membangun empat halaman produksi dalam 1.94s. Responsivitas menggunakan layout yang sudah ada; audit browser otomatis baru tidak dijalankan.
### PHASE 14 - Plain-language product and legal information

- Updated the Indonesian and English landing page, About, Privacy Policy, and Terms to explain Google sign-in, 20 initial Built-in AI replies, and the 1-Coin charge for each successful AI reply with Built-in AI or a personal API key. Optional completed video ads give 10 Coins. Pro Membership unlocks Pro features for 14 days; it does not remove the per-reply Coin charge.
- Explained that private characters, chat history, Personas, and personal API keys stay on the phone. Android protects personal API keys and backup files exclude them. Google account details, Coin balance, Pro status, creator profiles, and public characters/images chosen for sharing are handled by Chara AI online services. Added plain-language information about AI-provider processing, public-content responsibility, backups, and deleting or resetting app data.
- Described character photos/opening messages/memories/rules, Personas, public character discovery, creator profiles/follow/share, the GPT Assistant, and supported AI providers. Replaced obsolete Guest/+15 and unlimited-message claims with current app behavior.
- Added official support details (`support.charaai@gmail.com`) and official website links (`https://chara-ai-website.vercel.app`) to translated page content and metadata. Added canonical and Open Graph URLs, translated descriptions/titles, and the website URL to SoftwareApplication JSON-LD. `src/scripts/links.js` already had the requested APK release URL; Play Store remains unconfigured rather than pointing to a guessed listing. `public/app-ads.txt` remains unchanged.
- Language audit: ID and EN each have 174 keys. All 258 translation attributes across the four HTML pages map to both dictionaries; no missing translation keys. The four pages load the shared language script and store the selected language under `chara_ai_lang`.
- Build: after installing the locked dependencies with `npm ci`, `npm run build` completed with Tailwind CSS and Vite building all four HTML pages (exit code 0). Browserslist reported that `caniuse-lite` is outdated; it did not block the build. A browser-based visual check at 360px and 1440px was not run in this environment.
- Constraints: no APK was copied into this repository; `.env.local`, `.vercel`, credentials, `public/app-ads.txt`, and package manifests were not modified.

### PHASE 15 - Google Play, APK Android, dan catatan rilis v1.0.3

- **Tujuan:** mengganti jalur Uptodown dengan Google Play Store dan menyediakan jalur unduhan APK dari GitHub Releases tanpa URL tebakan.
- **Perubahan kunci:** CTA navigasi, Hero, dan CTA penutup memakai `APP_LINKS.googlePlayUrl`; URL kosong sehingga tombol menampilkan fallback terlokalkan. CTA penutup menambahkan badge Android APK di bawah APKPure, mengambil jalur dari `APP_LINKS.githubReleasesApkUrl`; properti menunjuk aset APK aktif v1.0.3, kini selaras dengan Catatan Rilis website v1.0.3, tanpa membuka tab baru. `APP_LINKS.apkpureUrl` dipertahankan. Catatan rilis v1.0.3 ID/EN memuat lima pembaruan produk yang ditentukan untuk Lumi/Nara, pemuatan awal dan sesi Google, Guest/koin/Eksplorasi/iklan, draf Asisten GPT/lencana Koin, serta penyaringan konten dan roleplay.
- **Properti tautan aktual:** `googlePlayUrl` kosong; `apkpureUrl` tetap `https://apkpure.com/p/com.privateai.private_ai`; `githubReleasesApkUrl` kini memakai `https://github.com/supportcharaai-collab/chara-ai-website/releases/download/v1.0.3/CharaAI.v1.0.3.apk` (tag `v1.0.3`, nama `CharaAI.v1.0.3.apk`). Verifikasi HEAD berakhir HTTP 302 -> 200; respons akhir memiliki `Content-Type: application/vnd.android.package-archive` dan `Content-Length: 71658531` byte (71.658.531 byte). Dengan demikian aset APK live dan Catatan Rilis website sama-sama v1.0.3. Riwayat pemeriksaan sebelumnya: tag `v1.0.2.2` / `CharaAI.v1.02.apk` (70.698.145 byte), `v1.0.2.1` / `CharaAI.v1.02.apk` (70.698.049 byte), dan `v1.0.2` / `CharaAI.v1.0.2.apk` (71.658.531 byte) berakhir HTTP 200; URL historis `Chara-AI-v1.0.2-release.apk` berakhir HTTP 404. Tidak ada header Location atau URL presigned yang disimpan.
- **Verifikasi SHA-256, manifest, dan copy ketersediaan:** metadata aset GitHub `v1.0.3/CharaAI.v1.0.3.apk` mencatat 71.658.531 byte dan SHA-256 `2967787ec3735c400ba6f07f7118cdf2546761fb7c2f03229aa9be0c4d60eb11`; hash file lokal `release_artifacts/CharaAI v1.0.3.apk` dan `build/app/outputs/apk/release/CharaAI v1.0.3.apk` cocok identik. Pemeriksaan manifest lokal dengan `aapt dump badging` menghasilkan package `com.privateai.private_ai`, `versionName 1.0.3`, `versionCode 3`. Aset tag GitHub lama `v1.0.2/CharaAI.v1.0.2.apk` memiliki ukuran dan hash identik serta waktu pembaruan `2026-12-20T02:27:14Z`; file lokal `release_artifacts/CharaAI v1.0.2.apk` berbeda dengan SHA-256 `13616ecc0ab478db09f9684f21efa3f3ff26cf7f42e29aaa36d7df3686f98044`. Copy ketersediaan pada ringkasan dan butir terms ID/EN diperbarui: APKPure dan unduhan langsung GitHub v1.0.3 tersedia, sementara tautan Google Play Store tetap belum tersedia.
- **Berkas website dalam scope:** `src/scripts/links.js`, `src/scripts/main.js`, `src/scripts/i18n.js`, `src/styles/input.css`, `index.html`, `terms.html`, `docs/DEPLOYMENT_CHECKLIST.md`, `docs/README.md`, serta dokumen phase ini (rename dari `PHASE 01-14 plan 1.md`).
- **Validasi PHASE 15:** `npm run build` berhasil (exit code 0; Tailwind selesai dan Vite membangun empat halaman). Audit i18n menemukan 263 key ID dan 263 key EN yang simetris; 325 atribut terjemahan pada empat halaman terpetakan tanpa key hilang. Playwright, Puppeteer, dan browser executable tidak tersedia sehingga audit visual viewport tidak dijalankan. Pemeriksaan status Git tidak menunjukkan perubahan pada `public/app-ads.txt`, `public/.well-known/assetlinks.json`, package manifests, `.env.local`, atau `.vercel`; tidak ada APK ditambahkan.
- **Catatan tersisa:** URL Play Store belum tersedia. Aset APK live v1.0.3 dan Catatan Rilis website v1.0.3 kini selaras. Riwayat tag/ukuran aset v1.0.2.2, v1.0.2.1, dan v1.0.2 serta URL lama `Chara-AI-v1.0.2-release.apk` (404) dipertahankan sebagai hasil pemeriksaan sebelumnya. Temuan `v1.0.2` di luar kartu hanya berupa riwayat pemeriksaan tautan APK pada phase ini dan riwayat PHASE 12. Kartu HTML kini memakai teks statis v1.0.3 dan salinan terjemahan ID/EN juga v1.0.3. `index.html` tidak memiliki properti JSON-LD `softwareVersion` dan tidak memuat teks `1.0.2`. `package-lock.json` juga memuat `1.0.2` pada versi/resolusi dependensi `read-cache` (baris 1785-1786), `util-deprecate` (2114-2115), dan rentang `util-deprecate` (1750); semuanya metadata dependensi, bukan versi aplikasi, dan tidak diubah.

### PHASE 16 - Product accuracy and responsive download experience

- **Product copy:** corrected the non-Pro starter mechanic in Indonesian and English: Google access starts with 20 Coins and 20 Built-in AI quota; device-bound Guest starts with 10 Coins and 20 quota. Each successful Built-in AI reply spends 1 Coin and 1 quota while starter quota remains, so at least 1 Coin is required. After the 20 quota are used, non-Pro users can use BYOK at 1 Coin per successful reply or subscribe to Pro. Preserved Pro at Rp15,000 / 2 weeks, 14 days without Coin deductions, +5 Coins per daily check-in, optional video ad +10 Coins, Message Suggestions and regenerate at 0 Coins, and Continue Reply/GPT Assistant at 1 Coin for non-Pro.
- **Access, theme, and availability:** updated Hero, FAQ, About, Privacy, and Terms to explain Google and Guest access, including Guest Home characters Lumi, Nara, and Yao and public characters in Explore. Android read-only evidence in `lib/features/settings/data/appearance_mode_provider.dart` confirms user-selectable `dark`, `amoled`, and `light` modes; feature copy retains all three. Google Play buttons use short Coming Soon labels and keep the localized unavailable-link message separate. `src/scripts/links.js` was not changed; the Play Store URL remains empty and APKPure/GitHub Releases v1.0.3 remain configured.
- **Layout:** tightened desktop navigation spacing and type, tuned Hero phone mockups for wide layouts, and balanced download button sizing across Hero and closing sections. Release Notes v1.0.3 use five list items with CSS bullets only; the copy contains no manually embedded bullet markers. APK installation guidance remains next to the APKPure and GitHub APK download options.
- **i18n and validation:** `chara_ai_lang` persistence remains intact. The dictionaries have 263 unique keys each and match exactly; 359 translated HTML attributes across four pages map to both languages. Final `npm run build` completed successfully (exit code 0; Tailwind 836 ms, Vite 344 ms). Static search found no Uptodown, `play.google.com`, or obsolete free-without-Coins starter claim; AMOLED/Terang matches are intentional and supported by app settings. Visual browser audit at 360, 768, 1024, and 1440 px was not run; Playwright and Puppeteer are absent from the project dependencies and no browser executable was available. No Android files, protected files, package manifests, or APK artifacts were changed.
- **Consolidation:** the active source was `PHASE 01-15 plan 1.md`; all PHASE 01-15 history was retained when this file was renamed to `PHASE 01-16 plan 1.md`.


### PHASE 17 - Download hierarchy, mobile guidance, and desktop QR

- **Tujuan dan perubahan:** menjadikan unduhan APK resmi v1.0.3 sebagai CTA utama pada header, Hero, dan sticky bar; APKPure sebagai tombol sekunder; Google Play sebagai badge status. Hero memakai copy ringkas, langkah pasang APK yang dapat dibuka, bantuan membuka halaman di Chrome, opsi salin tautan dengan toast, dan carousel mockup swipeable dengan overlay status bar bersih. Sticky CTA mobile muncul setelah Hero tidak lagi terlihat dan memperhitungkan safe-area bawah.
- **Halaman dan fitur:** menu desktop diringkas menjadi Fitur, Karakter, Koin & Pro, FAQ, dan Panduan. Koin & Pro diringkas dan rumus lengkap dipusatkan di FAQ. Panduan API Key dipindah setelah Koin & Pro serta menegaskan AI bawaan siap dipakai tanpa API key. FAQ menjadi dua kolom di desktop; perbandingan AI Bawaan/BYOK tetap berupa tabel desktop dan kartu bertumpuk di mobile. Kartu kreator dipisah dari Asisten AI; empat kartu karakter memakai portrait monogram/siluet karena aset ilustrasi karakter belum ada di `public/assets/` atau `Design/images/`.
- **Aset dan dependensi:** Pillow 13.0.0 lokal mengonversi salinan screenshot ke WebP: `screen-beranda.webp` 70,206 byte, `screen-obrolan.webp` 98,286 byte, dan `screen-reward.webp` 47,358 byte. Total turun dari 989,365 byte menjadi 215,850 byte (78.2% lebih kecil). JPG sumber tetap utuh; PNG logo/OG tetap dipakai untuk kompatibilitas crawler. `qrcode` ditambahkan ke `package.json`/`package-lock.json`; SVG QR dibuat secara lokal di browser dari `APP_LINKS.githubReleasesApkUrl` tanpa API gambar eksternal. Ukuran APK v1.0.3 yang tercatat pada dokumentasi rilis adalah 71,658,531 byte (68.3 MiB). Minimum Android tidak ditemukan di dokumentasi website dan tidak diverifikasi pada proyek Android, maka tidak dicantumkan.
- **i18n:** kamus ID/EN masing-masing memiliki 273 key unik dan identik; semua 368 atribut terjemahan pada empat halaman terpetakan. Tidak ada sisa label `Asisten GPT`/`GPT Assistant` atau key Catatan Rilis aktif. `localStorage` tetap memakai `chara_ai_lang`.
- **Build dan aset publik:** `npm run build` lulus (exit code 0); Tailwind selesai dalam 1,076 ms dan Vite membangun empat halaman dalam 603 ms. `dist/app-ads.txt` dan `dist/.well-known/assetlinks.json` hadir; file sumber tetap tidak berubah. Tiga WebP tersedia di `dist/assets/`. Tidak ada Playwright/Puppeteer atau executable browser, sehingga audit otomatis viewport 360, 412, 768, 1366x768, dan 1440 px tidak dijalankan. Perlu uji fisik di Chrome Android serta browser dalam TikTok/Instagram/WhatsApp, dan pemilik masih perlu memasok ilustrasi Luna, Arka, Mila, dan Riven jika ingin portrait asli.
- **Ketersediaan Android:** CTA APK dan QR menggunakan properti `githubReleasesApkUrl` aktif v1.0.3 dari `src/scripts/links.js`; APKPure memakai `apkpureUrl` aktif. `googlePlayUrl` tetap kosong dan hanya status Coming Soon ditampilkan. Tidak ada URL unduhan yang di-hardcode di HTML.
- **Konsolidasi:** file aktif sebelumnya `PHASE 01-16 plan 1.md` dipertahankan seluruh riwayatnya dan di-rename menjadi `PHASE 01-17 plan 1.md`; `docs/README.md` diperbarui ke nama baru.



### PHASE 18 - Mobile-first download and content refinement

- **Hero mobile:** the official v1.0.3 APK remains the primary gold CTA. APKPure, installation steps, and Open in Chrome now share one compact inline row. File information is shortened to 68.3 MB and developer-signing copy. Google Play availability moved beneath the phone mockup on mobile; the desktop status and QR presentation remain in place. Installation guidance opens in an accessible dialog with close button, backdrop, and Escape support.
- **Sticky download:** added Chara AI v1.0.3 and 68.3 MB beside a compact download pill. The bar appears after leaving the hero and hides while the closing CTA or footer intersects, with safe-area padding retained.
- **Mobile content:** feature cards align icon and title horizontally; character cards use compact circular avatars in the swipe carousel. Removed the duplicate play-style cards. The API guide now starts folded on mobile and expands through a labelled toggle; desktop content remains expanded. Removed the repeated About link from the Explore footer column while retaining the informational About link.
- **Translations and implementation:** updated Indonesian and English copy and removed translation keys for the deleted play-style section. `src/scripts/links.js`, protected association/ad files, and public image assets were not edited.
- **Validation:** build and output integrity checks are recorded below after this phase implementation. Browser viewport checks were not available in this environment.
- **Consolidation:** preserved the full PHASE 01-17 history while renaming this active plan to `PHASE 01-18 plan 1.md`; updated the documentation index and release checklist references.


### PHASE 19 - Mobile hero order and compact downloads

- **Hero mobile:** the phone mockup is visually ordered above the headline below the `md` breakpoint. Screens are scaled down, retain horizontal swipe, and use `object-fit: contain` so screenshot content is not cropped vertically. Desktop ordering remains unchanged.
- **Download actions:** Hero buttons use compact equal-width columns with the version-independent labels `Unduh APK` and `Unduh di APKPure` (localized in English). The mobile helper line reads `Cara pasang`, `68.3 MB`, and developer signing status. Sticky download now shows `Chara AI`, `68,3 MB`, and `Unduh` without a version number.
- **Installation modal:** moved Open in Chrome and Copy page link actions into the `Cara pasang` dialog alongside the installation steps. The mobile Hero no longer displays Open in Chrome. Google Play status moved from the Hero mockup to the footer on mobile; desktop availability status remains.
- **i18n:** updated ID/EN button, modal, and sticky labels. `chara_ai_lang` storage behavior is unchanged.
- **Validation:** `npm run build` completed successfully (exit code 0; measured wall duration 3.85 seconds). Tailwind completed in 1,003 ms and Vite built four pages in 583 ms. The ID and EN dictionaries have 271 keys each with no duplicates; all 368 translated attribute occurrences (252 distinct keys) across four pages map to both dictionaries. Browser viewport and manual Android checks were not available in this run. `dist/app-ads.txt` and `dist/.well-known/assetlinks.json` were present after build; their protected source files were not edited.
- **Consolidation:** kept all PHASE 01-18 history and renamed this document to `PHASE 01-19 plan 1.md`; updated links in `docs/README.md` and `docs/DEPLOYMENT_CHECKLIST.md`.
