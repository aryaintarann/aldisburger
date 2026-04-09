# PRD — Aldi'S Burger Brand Identity Website

**Versi:** 1.0.0
**Status:** Draft Final
**Tech Stack:** Next.js 14 (App Router) + TypeScript
**Tanggal:** April 2026

---

## Daftar Isi

1. [Ringkasan Eksekutif](#1-ringkasan-eksekutif)
2. [Tujuan Proyek](#2-tujuan-proyek)
3. [Target Pengguna & Persona](#3-target-pengguna--persona)
4. [Brand Identity & Visual System](#4-brand-identity--visual-system)
5. [Data Menu Resmi](#5-data-menu-resmi)
6. [Arsitektur Halaman (Sitemap)](#6-arsitektur-halaman-sitemap)
7. [Spesifikasi Fitur Detail](#7-spesifikasi-fitur-detail)
8. [Spesifikasi Teknis & Arsitektur](#8-spesifikasi-teknis--arsitektur)
9. [Komponen UI & Design System](#9-komponen-ui--design-system)
10. [Performa, SEO & Aksesibilitas](#10-performa-seo--aksesibilitas)
11. [Kebutuhan Konten & Aset](#11-kebutuhan-konten--aset)
12. [Timeline & Milestones](#12-timeline--milestones)
13. [Kriteria Sukses & Metrik](#13-kriteria-sukses--metrik)
14. [Risiko & Mitigasi](#14-risiko--mitigasi)

---

## 1. Ringkasan Eksekutif

Aldi'S Burger adalah brand burger lokal milik Aldi Taher yang berbasis di Cempaka Putih, Jakarta Pusat. Brand ini viral di media sosial berkat gaya promosi unik dan humoris di Threads dan Instagram, dengan jargon ikonik:

> *"Aldi's Burger Cempaka Putih rotinya lembut dagingnya Juicy Lucy Mahalini Rizky Febian bisa pesan online."*

Website ini dirancang sebagai **brand identity website** — bukan sekadar halaman informasi, melainkan pengalaman digital yang mencerminkan karakter, kualitas, dan energi unik Aldi'S Burger. Dibangun dengan Next.js 14, website ini harus terasa cepat, mobile-first, dan mampu mengkonversi pengunjung menjadi pelanggan nyata di toko fisik maupun GoFood.

---

## 2. Tujuan Proyek

### 2.1 Tujuan Bisnis

| Tujuan | Deskripsi |
|--------|-----------|
| **Brand Awareness** | Membangun identitas visual yang kuat dan konsisten secara online |
| **Akuisisi Pelanggan** | Mengubah pengunjung website menjadi pelanggan aktif toko fisik/GoFood |
| **Kepercayaan** | Membangun trust melalui transparansi produk dan cerita brand |
| **Komunitas** | Mendorong engagement melalui sosial media dan user-generated content |

### 2.2 Tujuan Produk (Website)

- Menyajikan menu lengkap dengan deskripsi yang menggugah selera
- Menceritakan kisah brand dengan pendekatan autentik dan emosional
- Menampilkan lokasi toko dan informasi operasional secara jelas
- Menyediakan call-to-action yang mendorong kunjungan dan order
- Mengoptimalkan SEO lokal agar mudah ditemukan calon pelanggan di Jakarta

### 2.3 Scope

**Dalam Scope (v1.0):**
- Website brand identity responsif (mobile-first)
- Halaman: Home, Menu, Detail Menu, About, Galeri, Lokasi, Kontak, Promo
- Integrasi Google Maps
- SEO & Structured Data
- Integrasi sosial media dasar

**Di Luar Scope (v1.0):**
- Sistem pemesanan online / cart
- Payment gateway
- Loyalty program & membership
- Dashboard admin / CMS penuh
- Mobile app

---

## 3. Target Pengguna & Persona

### Persona 1 — Pengunjung Baru
- **Usia:** 18–35 tahun
- **Perilaku:** Pertama kali mendengar Aldi'S Burger dari sosial media atau teman
- **Motivasi:** Ingin tahu menu, harga, dan lokasi sebelum datang
- **Pain Point:** Info tidak lengkap, foto menu tidak menarik, lokasi tidak jelas

### Persona 2 — Pelanggan Loyal
- **Usia:** 20–40 tahun
- **Perilaku:** Sudah pernah makan, ingin kembali atau ajak orang lain
- **Motivasi:** Cek menu baru, jam buka, info promo terkini
- **Pain Point:** Website tidak diupdate, info promo tidak ada

### Persona 3 — Food Enthusiast
- **Usia:** 22–38 tahun
- **Perilaku:** Pencinta kuliner aktif yang mencari hidden gem burger lokal
- **Motivasi:** Ingin tahu brand story, bahan, dan keunikan produk
- **Pain Point:** Brand story tidak diceritakan, tidak ada info proses pembuatan

### Persona 4 — Calon Mitra / Media
- **Profil:** Jurnalis kuliner, food blogger, calon mitra bisnis
- **Motivasi:** Mencari kontak, informasi brand, dan credibility
- **Pain Point:** Kontak susah ditemukan, website tidak terkesan profesional

---

## 4. Brand Identity & Visual System

### 4.1 Brand Personality

- **Bold & Confident** — Bicara langsung, tidak malu-malu
- **Autentik Lokal** — Bangga jadi burger Indonesia, bukan tiruan brand asing
- **Fresh & Appetizing** — Semua terasa segar dan menggugah selera
- **Humoris** — Ringan, tidak kaku, dekat dengan anak muda
- **Memorable** — Satu kali lihat, susah dilupakan

### 4.2 Palet Warna (Rekomendasi)

| Nama | Hex | Penggunaan |
|------|-----|------------|
| Charcoal Black | `#1A1A1A` | Background utama, teks heading |
| Burger Red | `#E8401C` | Aksen utama, CTA button |
| Golden Crust | `#F5A623` | Highlight, badge, aksen sekunder |
| Cream White | `#F9F4EE` | Background sekunder, card |
| Lettuce Green | `#2C5F2E` | Badge "Fresh", elemen natural |
| Patty Brown | `#3D2B1F` | Elemen dekoratif, tekstur |

> Palet final disesuaikan dengan logo dan brand guidelines resmi yang sudah ada.

### 4.3 Tipografi

| Tipe | Font | Kegunaan |
|------|------|----------|
| Display / Heading | **Bebas Neue** atau **Anton** | Hero headline, nama menu besar |
| Body / Subheading | **DM Sans** atau **Plus Jakarta Sans** | Deskripsi, paragraf, UI teks |
| Accent / Harga | **Caveat** atau **Permanent Marker** | Harga, kutipan, label khusus |

### 4.4 Tone of Voice

| Konteks | Contoh Teks |
|---------|-------------|
| Hero headline | "Burger Lokal. Rasa Luar Biasa." |
| Deskripsi menu | "Patty sapi 150g, dibakar sempurna, saus rahasia yang bikin nagih." |
| Brand story | "Aldi'S Burger lahir dari obsesi sederhana: burger jujur, enak, terjangkau." |
| CTA | "Temukan Kami" / "Lihat Menu" / "Pesan Sekarang" |

---

## 5. Data Menu Resmi

> Sumber: GoFood, aldisburger.com, media coverage (nibble.id, IDNTimes). Terakhir diperbarui April 2026.

### 5.1 Menu Burger Utama

#### Brother Burger
- **Harga:** Rp 24.000
- **Patty:** 60g
- **Ukuran:** Reguler
- **Porsi:** 1 orang
- **Deskripsi:** Burger simpel untuk yang mau coba. Patty sapi 60g, roti bun lembut dipanggang, sayuran segar, saus spesial. Pilihan entry-level dengan cita rasa khas Aldi'S Burger.
- **Slug:** `brother-burger`
- **Tags:** `reguler`

#### Big Brother Burger ⭐ *Best Seller*
- **Harga:** Rp 29.000
- **Patty:** 100g
- **Ukuran:** 2× lebih tebal dari Brother
- **Porsi:** 1 orang
- **Deskripsi:** Favorit pelanggan! Patty lebih tebal, porsi lebih kenyang. Roti dipanggang sempurna, patty di-grill dengan olesan saus BBQ yang memberi aroma dan rasa khas. Worth it banget.
- **Slug:** `big-brother-burger`
- **Tags:** `best-seller`, `featured`

#### Gallagher Burger 🏆 *Monster Size*
- **Harga:** Rp 65.000
- **Patty:** 250g
- **Ukuran:** Monster / Jumbo
- **Porsi:** Cocok untuk 2–4 orang
- **Deskripsi:** "Burger Terbesar di Bumi!" Terinspirasi dari Liam Gallagher, vokalis OASIS. Monster burger dengan patty jumbo 250g, saus berlimpah, dan sayuran segar. Satu burger cukup untuk berempat!
- **Slug:** `gallagher-burger`
- **Tags:** `jumbo`, `featured`, `signature`

### 5.2 Add-On / Tambahan

| Item | Harga |
|------|-------|
| Extra Patty Brother | Rp 10.000 |
| Extra Patty Big Brother | Rp 16.000 |
| Cheese (Keju Slice) | Rp 5.000 |
| Mozza (Mozzarella) | Rp 8.000 |

### 5.3 Ringkasan Menu & Harga

| Menu | Berat Patty | Harga | Keterangan |
|------|-------------|-------|------------|
| Brother Burger | 60g | Rp 24.000 | Reguler |
| Big Brother Burger | 100g | Rp 29.000 | ⭐ Best Seller |
| Gallagher Burger | 250g | Rp 65.000 | 🏆 Monster Size |

### 5.4 Struktur Data TypeScript (untuk Implementasi)

```typescript
// types/menu.ts

export type MenuTag = 'best-seller' | 'new' | 'featured' | 'signature' | 'jumbo' | 'reguler';

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;         // dalam IDR (Rupiah)
  pattyWeight: number;   // dalam gram
  servings: string;      // contoh: "1 orang", "2-4 orang"
  category: 'burger' | 'sides' | 'drinks' | 'combo';
  tags: MenuTag[];
  availableAddOns: AddOn[];
  image: string;         // path ke /public/images/menu/
  isAvailable: boolean;
}

// data/menu.ts
export const menuItems: MenuItem[] = [
  {
    id: 'menu-001',
    slug: 'brother-burger',
    name: 'Brother Burger',
    description: 'Burger simpel untuk yang mau coba. Patty sapi 60g, roti bun lembut dipanggang, sayuran segar, dan saus spesial.',
    price: 24000,
    pattyWeight: 60,
    servings: '1 orang',
    category: 'burger',
    tags: ['reguler'],
    availableAddOns: ['addon-cheese', 'addon-mozza', 'addon-patty-brother'],
    image: '/images/menu/brother-burger.jpg',
    isAvailable: true,
  },
  {
    id: 'menu-002',
    slug: 'big-brother-burger',
    name: 'Big Brother Burger',
    description: 'Favorit pelanggan! Patty lebih tebal 100g, porsi lebih kenyang. Roti dipanggang, patty di-grill dengan saus BBQ.',
    price: 29000,
    pattyWeight: 100,
    servings: '1 orang',
    category: 'burger',
    tags: ['best-seller', 'featured'],
    availableAddOns: ['addon-cheese', 'addon-mozza', 'addon-patty-big-brother'],
    image: '/images/menu/big-brother-burger.jpg',
    isAvailable: true,
  },
  {
    id: 'menu-003',
    slug: 'gallagher-burger',
    name: 'Gallagher Burger',
    description: '"Burger Terbesar di Bumi!" Monster burger 250g terinspirasi Liam Gallagher. Cocok untuk 2-4 orang.',
    price: 65000,
    pattyWeight: 250,
    servings: '2-4 orang',
    category: 'burger',
    tags: ['jumbo', 'featured', 'signature'],
    availableAddOns: [],
    image: '/images/menu/gallagher-burger.jpg',
    isAvailable: true,
  },
];

export const addOns: AddOn[] = [
  { id: 'addon-patty-brother',     name: 'Extra Patty Brother',     price: 10000 },
  { id: 'addon-patty-big-brother', name: 'Extra Patty Big Brother', price: 16000 },
  { id: 'addon-cheese',            name: 'Cheese (Keju Slice)',      price: 5000  },
  { id: 'addon-mozza',             name: 'Mozza (Mozzarella)',       price: 8000  },
];
```

---

## 6. Arsitektur Halaman (Sitemap)

```
aldis-burger.com/
├── /                          → Homepage
├── /menu                      → Daftar semua menu
│   ├── /menu/brother-burger       → Detail Brother Burger
│   ├── /menu/big-brother-burger   → Detail Big Brother Burger
│   └── /menu/gallagher-burger     → Detail Gallagher Burger
├── /about                     → Tentang brand & brand story
├── /gallery                   → Galeri foto & Instagram feed
├── /location                  → Lokasi toko & jam buka
├── /contact                   → Formulir kontak & info
└── /promo                     → Promo aktif & paket hemat
```

### Detail Setiap Halaman

| Halaman | Route | Konten Utama |
|---------|-------|--------------|
| Homepage | `/` | Hero, Featured Menu, Brand Story snippet, Social Proof, CTA |
| Menu | `/menu` | Grid semua menu, filter kategori, search bar |
| Detail Menu | `/menu/[slug]` | Foto besar, deskripsi, add-on, menu rekomendasi |
| About | `/about` | Brand story lengkap, nilai-nilai, foto tim/kitchen |
| Galeri | `/gallery` | Masonry foto, lightbox, Instagram embed |
| Lokasi | `/location` | Google Maps, jam buka, panduan arah, WhatsApp |
| Kontak | `/contact` | Form kontak, info media/partnership |
| Promo | `/promo` | Promo aktif, paket combo, diskon spesial |

---

## 7. Spesifikasi Fitur Detail

### 7.1 Homepage

#### Hero Section — Prioritas: Tinggi
- Full-viewport hero dengan foto/video burger berkualitas tinggi sebagai background
- Headline bold dengan animasi fade/slide masuk (max 5 kata, impact tinggi)
- Dua CTA button: **"Lihat Menu"** (primary) dan **"Temukan Kami"** (secondary)
- Scroll indicator animasi di bagian bawah untuk mendorong eksplorasi
- Overlay gradient agar teks tetap terbaca di atas gambar apapun
- Di mobile: layout portrait, CTA stacked vertikal

#### Featured Menu Section — Prioritas: Tinggi
- Menampilkan 3 menu (satu per item: Brother, Big Brother, Gallagher) dalam card horizontal
- Setiap card berisi: foto, nama, deskripsi singkat (max 20 kata), harga, badge (Best Seller / Monster)
- Hover effect: card zoom-in ringan + overlay dengan CTA "Lihat Detail"
- Tombol "Lihat Semua Menu" di akhir section
- Di mobile: horizontal scroll carousel dengan drag/swipe support

#### Brand Story Snippet — Prioritas: Sedang
- Layout dua kolom: foto kitchen/Aldi di kiri, narasi singkat di kanan
- Narasi 3–4 kalimat tentang asal-usul brand, personal dan emosional
- Tombol "Kenali Kami Lebih Jauh" mengarah ke `/about`
- Animasi parallax ringan pada foto saat di-scroll

#### Social Proof Section — Prioritas: Sedang
- Rating overview (contoh: 4.8/5 dari Google Reviews) dengan star display
- Carousel 3–5 testimoni pelanggan pilihan
- Counter animasi: jumlah porsi terjual / tahun berdiri
- Badge media coverage jika tersedia (Nibble, IDNTimes, dll.)

### 7.2 Halaman Menu `/menu`

- Tab filter sticky per kategori: **Semua | Burgers | Add-On**
- Search bar untuk pencarian realtime (client-side filtering)
- Grid 2 kolom (mobile) / 3 kolom (desktop) dengan card setiap item
- Setiap card: foto, nama, deskripsi 1 baris, harga, badge
- Animasi staggered card masuk saat halaman pertama dimuat
- State kosong yang ramah jika hasil pencarian tidak ditemukan

### 7.3 Halaman Detail Menu `/menu/[slug]`

- Foto full-width di bagian atas (priority loading)
- Nama menu dalam heading besar, deskripsi lengkap
- Info: berat patty, ukuran, rekomendasi porsi
- Daftar add-on yang tersedia dengan harga
- Tombol "Pesan via GoFood" yang link ke halaman GoFood
- Section "Menu Lainnya" — 2 item rekomendasi di bawah
- Breadcrumb navigasi: Home → Menu → [Nama Menu]

### 7.4 Halaman About `/about`

- Brand story lengkap: latar belakang Aldi Taher, inspirasi nama Gallagher, filosofi burger murah berkualitas
- Nilai-nilai brand: Open Kitchen, Fresh Every Day, Harga Jujur
- Foto tim / foto dapur / foto proses memasak
- Quote ikonik brand sebagai highlight visual
- Timeline singkat perjalanan brand (opsional)

### 7.5 Halaman Lokasi `/location`

- Embed Google Maps interaktif dengan pin custom brand
- Tombol "Buka di Google Maps" dan "Dapatkan Arah" (deep link ke native maps di mobile)
- Jam operasional dengan indikator real-time: **"Buka Sekarang"** / **"Tutup"**
- Info lengkap: alamat, patokan (belakang Pizza Hut), nomor WA yang bisa langsung diklik
- Info parkir dan transportasi terdekat

### 7.6 Halaman Kontak `/contact`

- Form dengan field: Nama, Email, Nomor WA, Kategori (Pertanyaan / Feedback / Kerjasama Media / Catering & Event), Pesan
- Validasi client-side (React Hook Form + Zod) dan server-side (API Route)
- Konfirmasi sukses setelah submit
- Info sosial media: Instagram `@aldis.burger`, GoFood link

### 7.7 Galeri `/gallery`

- Masonry grid layout untuk foto berbagai rasio aspek
- Lightbox untuk foto ukuran penuh saat diklik
- Lazy loading dengan blur placeholder (next/image)
- Filter: **Semua | Makanan | Suasana Toko | Behind The Scenes**
- Embed Instagram feed terbaru (opsional, via Basic Display API)

### 7.8 Halaman Promo `/promo`

- Daftar promo aktif dalam card layout dengan tanggal berlaku
- Badge "Aktif" / "Segera Berakhir" berdasarkan tanggal
- Syarat dan ketentuan promo yang jelas
- CTA mengarah ke GoFood atau nomor WA

---

## 8. Spesifikasi Teknis & Arsitektur

### 8.1 Tech Stack

| Layer | Teknologi | Versi | Justifikasi |
|-------|-----------|-------|-------------|
| Framework | Next.js App Router | 14.x | SSG/ISR, SEO out-of-the-box, image optimization |
| Language | TypeScript | 5.x | Type safety, better DX, mengurangi runtime bugs |
| Styling | Tailwind CSS | 3.x | Utility-first, performa tinggi, konsisten |
| Animation | Framer Motion | 11.x | Smooth animation, gesture, server/client compatible |
| Gambar | next/image + Cloudinary | — | Auto WebP, lazy loading, responsive sizes |
| Konten | JSON lokal / Sanity CMS | — | Mudah update tanpa redeploy |
| Form | React Hook Form + Zod | — | Validasi client & server, performa baik |
| Maps | Google Maps API | — | Maps interaktif dengan custom marker |
| Analytics | Google Analytics 4 + Vercel Analytics | — | Tracking visitor dan conversion |
| Icons | Lucide React | — | Konsisten, tree-shakeable |
| Font | next/font (Google Fonts) | — | Self-hosted, zero CLS |
| Deployment | Vercel | — | Native Next.js support, CDN global |

### 8.2 Struktur Folder

```
aldis-burger/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx               # Homepage
│   │   ├── menu/
│   │   │   ├── page.tsx           # Menu listing
│   │   │   └── [slug]/page.tsx    # Detail menu
│   │   ├── about/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── location/page.tsx
│   │   ├── contact/page.tsx
│   │   └── promo/page.tsx
│   ├── api/
│   │   ├── contact/route.ts       # Form submission handler
│   │   └── menu/route.ts          # Menu data endpoint
│   ├── layout.tsx                 # Root layout (Navbar, Footer)
│   ├── not-found.tsx              # Custom 404
│   └── globals.css
├── components/
│   ├── ui/                        # Atom components (Button, Badge, Card)
│   ├── sections/                  # Page sections (Hero, FeaturedMenu, dll.)
│   └── layout/                   # Navbar, Footer
├── data/
│   ├── menu.ts                    # Data menu statis
│   └── testimonials.ts
├── lib/
│   ├── utils.ts                   # Helper functions
│   └── formatCurrency.ts          # Format harga IDR
├── public/
│   └── images/
│       ├── menu/                  # Foto setiap menu item
│       ├── gallery/               # Foto galeri
│       └── brand/                 # Logo, favicon
├── types/
│   └── index.ts                   # TypeScript interfaces
└── next.config.ts
```

### 8.3 Rendering Strategy per Halaman

| Halaman | Strategi | Revalidasi | Alasan |
|---------|----------|------------|--------|
| Homepage | SSG | — | Konten statis, performa maksimal |
| Menu Listing | SSG + ISR | 3600s (1 jam) | Menu bisa diupdate tanpa redeploy |
| Detail Menu | SSG + `generateStaticParams` | — | Pre-render semua slug, SEO optimal |
| Galeri | ISR | 86400s (24 jam) | Update foto harian sudah cukup |
| Lokasi | SSG | — | Data statis, jarang berubah |
| Promo | ISR | 3600s (1 jam) | Promo bisa berubah sewaktu-waktu |
| Kontak | SSG + Client Component | — | Layout statis, form interaktif client-side |

### 8.4 Environment Variables

```bash
# .env.local
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
GOFOOD_URL=https://gofood.co.id/jakarta/restaurant/aldi-s-burger-cempaka-putih-884b4289-aaa2-486f-9acb-d8ea534fc6a6
CONTACT_FORM_EMAIL=your_email@domain.com
WHATSAPP_NUMBER=628xxxxxxxxxx
```

---

## 9. Komponen UI & Design System

### 9.1 Komponen Inti

| Komponen | Deskripsi | Props Utama |
|----------|-----------|-------------|
| `<Navbar />` | Sticky navbar, logo, nav links, hamburger mobile, CTA "Pesan" | `transparent`, `scrolled` |
| `<Footer />` | Logo, nav links, sosmed icons, alamat, copyright | — |
| `<MenuCard />` | Card item menu: foto, nama, harga, badge | `item`, `size`, `showPrice` |
| `<HeroSection />` | Full-viewport hero, background, headline, CTA | `title`, `subtitle`, `cta`, `bgImage` |
| `<SectionWrapper />` | Container section dengan padding & max-width konsisten | `children`, `className`, `id` |
| `<Badge />` | Label kecil: Best Seller, New, Monster, Spicy | `variant`, `label` |
| `<Button />` | Button dengan variant: primary, secondary, outline, ghost | `variant`, `size`, `href`, `onClick` |
| `<ImageGallery />` | Masonry grid dengan lightbox | `images`, `columns` |
| `<TestimonialCard />` | Card testimoni: avatar, nama, rating, kutipan | `testimonial` |
| `<OpenStatusBadge />` | Badge dinamis "Buka/Tutup" berdasarkan jam operasional | `schedule` |
| `<AnimatedCounter />` | Counter angka animasi saat masuk viewport | `from`, `to`, `suffix` |
| `<AddOnSelector />` | Selector add-on pada halaman detail menu | `addOns`, `onSelect` |

### 9.2 Breakpoints & Responsivitas

| Breakpoint | Range | Layout |
|------------|-------|--------|
| Mobile | 320px – 767px | Single column, hamburger menu, touch-optimized |
| Tablet | 768px – 1023px | 2 kolom menu, nav links terlihat |
| Desktop | 1024px+ | 3–4 kolom menu, hover effects aktif |

> **Pendekatan:** Mobile-First. Mayoritas target audiens (18–35 tahun) mengakses dari smartphone. Estimasi 60%+ traffic dari mobile device.

---

## 10. Performa, SEO & Aksesibilitas

### 10.1 Target Core Web Vitals

| Metrik | Target | Keterangan |
|--------|--------|------------|
| LCP (Largest Contentful Paint) | < 2.5s | Gunakan `priority` prop pada hero image |
| CLS (Cumulative Layout Shift) | < 0.1 | Tentukan dimensi semua gambar secara eksplisit |
| INP (Interaction to Next Paint) | < 100ms | Hindari blocking JS di main thread |
| Lighthouse Score | ≥ 90 | Performance, SEO, Accessibility, Best Practices |

### 10.2 SEO Requirements

- Meta title & description unik per halaman (Next.js Metadata API)
- Open Graph tags untuk preview di WhatsApp, Instagram, Facebook
- Structured Data (JSON-LD):
  - `Restaurant` schema untuk halaman utama
  - `Menu` + `MenuItem` schema untuk halaman menu
  - `LocalBusiness` schema untuk halaman lokasi
- Sitemap XML otomatis (`next-sitemap` atau built-in Next.js 14)
- `robots.txt` yang dikonfigurasi dengan benar
- URL SEO-friendly: `/menu/big-brother-burger` bukan `/menu?id=2`
- Alt text deskriptif pada semua gambar
- Canonical URL pada setiap halaman

### 10.3 Aksesibilitas (WCAG 2.1 AA)

- Contrast ratio minimal 4.5:1 untuk teks normal, 3:1 untuk teks besar
- Keyboard navigable — semua elemen interaktif bisa diakses via `Tab`
- ARIA labels pada elemen non-teks (icon buttons, carousel controls)
- Focus ring yang terlihat jelas pada mode keyboard navigation
- Semantic HTML: penggunaan `h1`–`h6`, `nav`, `main`, `section`, `article` yang benar
- Skip-to-content link di bagian paling atas halaman

---

## 11. Kebutuhan Konten & Aset

### 11.1 Kebutuhan Foto

| Tipe Aset | Jumlah Min. | Spesifikasi | Prioritas |
|-----------|-------------|-------------|-----------|
| Foto Menu (Hero Shot) | 1 per item (3 total) | Min 1200×900px, latar netral, format WebP | Tinggi |
| Foto Lifestyle (burger in action) | 8–12 foto | Natural lighting, dalam konteks makan, 16:9 atau 4:5 | Tinggi |
| Foto Toko / Interior | 4–6 foto | Wide angle, pencahayaan baik, 16:9 | Sedang |
| Foto Founder / Tim | 1–3 foto | Suasana santai di dapur atau gerai | Sedang |
| Logo (semua format) | 1 set | SVG, PNG transparan, favicon 32×32 & 180×180 | Tinggi |
| Brand Video (hero background) | 1 video (opsional) | 15–30 detik, MP4/WebM, loop | Rendah |

### 11.2 Data yang Dibutuhkan per Menu Item

- Nama menu (resmi)
- Deskripsi (max 30 kata, menggugah selera)
- Harga (IDR)
- Berat patty (gram)
- Rekomendasi porsi
- Tags (best-seller, featured, dll.)
- Foto (sesuai spesifikasi di atas)

### 11.3 Konten Halaman About

- Kisah lengkap pendirian brand (500–700 kata)
- Nama dan bio singkat founder
- Nilai-nilai brand (3–5 poin)
- Kutipan ikonik untuk dijadikan highlight visual
- Timeline singkat brand (opsional)

---

## 12. Timeline & Milestones

### Minggu 1–2: Setup & Fondasi
- Init project Next.js 14 + TypeScript + Tailwind CSS
- Setup struktur folder dan konfigurasi dasar
- Buat design tokens: warna, font, spacing di `tailwind.config.ts`
- Kembangkan komponen UI dasar: Button, Badge, MenuCard, SectionWrapper
- Deploy staging ke Vercel

### Minggu 3–4: Halaman Utama
- Develop Navbar (sticky, transparent-to-solid on scroll) + Footer
- Homepage: Hero, Featured Menu, Brand Story, Social Proof sections
- Halaman Menu: listing, filter kategori, search realtime
- Integrasi data menu dari `data/menu.ts`
- Animasi dasar dengan Framer Motion (fade in, stagger, parallax)

### Minggu 5–6: Halaman Sekunder
- Halaman About dengan brand story
- Galeri: masonry layout + lightbox
- Halaman Lokasi: Google Maps embed + jam buka real-time
- Halaman Detail Menu `/menu/[slug]`
- Halaman Kontak + API Route form submission
- Halaman Promo

### Minggu 7: Optimasi & SEO
- Implementasi SEO lengkap (Metadata API, OG tags, JSON-LD)
- Image optimization audit (WebP, sizing, priority)
- Core Web Vitals optimization
- Aksesibilitas audit (color contrast, keyboard nav, ARIA)
- Sitemap XML + robots.txt
- Google Analytics 4 setup

### Minggu 8: Testing & Launch
- Cross-browser testing: Chrome, Safari, Firefox, Samsung Internet
- Mobile device testing: iOS Safari, Android Chrome
- Performance audit Lighthouse (target semua ≥ 90)
- Bug fixing & polish
- Staging review bersama klien
- Domain setup + SSL
- **Production launch** 🎉

---

## 13. Kriteria Sukses & Metrik

| Metrik | Target | Cara Ukur |
|--------|--------|-----------|
| Lighthouse Performance | ≥ 90 | Lighthouse CI di setiap deploy |
| Lighthouse SEO | ≥ 95 | Lighthouse CI |
| Lighthouse Accessibility | ≥ 90 | Lighthouse CI |
| Bounce Rate | < 55% | Google Analytics 4 |
| Avg. Time on Page | > 2 menit | Google Analytics 4 |
| Homepage → /menu CTR | > 40% | GA4 Event tracking |
| Maps Click-Through | > 15% | GA4 Event tracking |
| Mobile Traffic Share | ≥ 60% | GA4 Device category |
| GoFood Link Click | Tracked | GA4 Outbound click event |

---

## 14. Risiko & Mitigasi

| Risiko | Dampak | Probabilitas | Mitigasi |
|--------|--------|--------------|----------|
| Foto menu berkualitas rendah / tidak tersedia | Tinggi | Sedang | Jadwalkan sesi foto profesional sebelum development; siapkan placeholder sementara |
| Data menu tidak lengkap saat development | Sedang | Tinggi | Gunakan mock data; desain sistem agar mudah update konten |
| Brand assets (logo, warna) belum final | Tinggi | Sedang | Kumpulkan di sprint pertama; gunakan CSS variables agar mudah diganti |
| Google Maps API cost tinggi | Rendah | Rendah | Batasi map renders; atau gunakan OpenStreetMap + react-leaflet sebagai alternatif gratis |
| LCP lambat akibat foto hero besar | Tinggi | Sedang | Wajib gunakan `next/image` dengan `priority` prop, serve WebP, tambahkan blur placeholder |
| Menu bertambah / berubah setelah launch | Sedang | Tinggi | Struktur data JSON mudah diedit; ISR revalidasi otomatis tanpa redeploy |

---

## Appendix: Informasi Toko

| Detail | Keterangan |
|--------|------------|
| **Nama Toko** | Aldi'S Burger — Burgernya Indonesia |
| **Pemilik** | Aldi Taher |
| **Alamat** | Jl. Cempaka Putih Timur 12 No.8A, Cempaka Putih, Jakarta Pusat |
| **Patokan** | Belakang Pizza Hut Cempaka Putih |
| **Jam Buka** | Setiap hari, 09.00 – 22.00 WIB |
| **Instagram** | [@aldis.burger](https://instagram.com/aldis.burger) |
| **GoFood** | [Link GoFood](https://gofood.co.id/jakarta/restaurant/aldi-s-burger-cempaka-putih-884b4289-aaa2-486f-9acb-d8ea534fc6a6) |
| **Konsep** | Open Kitchen — burger dibuat langsung di depan pelanggan |

---

*PRD ini disiapkan untuk tim pengembang Next.js. Versi 1.0.0 — April 2026.*
*Data menu bersumber dari GoFood, aldisburger.com, nibble.id, dan IDNTimes.*