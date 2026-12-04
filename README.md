# SCStudio UI Vault — Master Design System & Multi-Concept Showcase

[![React](https://img.shields.io/badge/React-19-1D1D1F?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-1D1D1F?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-1D1D1F?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-1D1D1F?style=flat-square&logo=vite&logoColor=FFC107)](https://vite.dev/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Live-0F766E?style=flat-square&logo=githubpages&logoColor=FFFFFF)](https://sametttclk.github.io/scstudio-ui-vault/)

Gelecekteki web projelerinde referans şablon ve taşınabilir **Design Tokens** kütüphanesi olarak kullanılmak üzere geliştirilmiş, beş farklı sektörel tasarım karakterini tek çatı altında sergileyen çok konseptli UI vitrini.

**Canlı Demo:** [https://sametttclk.github.io/scstudio-ui-vault/](https://sametttclk.github.io/scstudio-ui-vault/)

---

## Mimari Yaklaşım

Modern yapay zeka kodlama ajanlarının (**Antigravity**, **Claude Code**, **OpenCode**, **Cursor**) varsayılan olarak ürettiği tekdüze *"generic SaaS / AI dashboard"* estetiğini (soğuk gri/mor neon gradyanlar, ağır `shadow-lg` kart yığınları, kutu içine hapsedilmiş CRUD tabloları) kırmak amacıyla üç temel mühendislik ilkesi üzerine kurulmuştur:

1. **Bento Yüzey Hiyerarşisi (Surface-First Depth):** Görsel derinlik ağır gölgeler veya gürültülü çerçeveler yerine; yüzey tonu geçişleri (`surface shifts`), `24px–28px` **Architectural Bento Grid** modülleri, sıkı takip aralıklı (`tracking-[-0.038em]`) display tipografi ve ferah negatif alan (whitespace) disipliniyle sağlanır.
2. **Sektörel Kimlik İzolasyonu (`[data-theme]` Scoped Tokens):** Her tasarım sistemi yalnızca renk değiştiren bir tema değil; kendi **CSS Custom Properties** (`--ds-*`) paleti, tipografi eşleşmesi, etkileşim bileşenleri ve bilgi mimarisiyle izole edilmiş bağımsız bir görsel dildir.
3. **Single Source of Truth (`?raw` Doküman & Token Aktarımı):** Kök dizindeki `/design-systems/` altında yer alan taşınabilir `.md` tasarım şartnameleri ve `.css` token dosyaları, `src/themes/registry.ts` üzerinden Vite `?raw` import mekanizmasıyla doğrudan uygulamaya bağlanır. Üst bardaki **Kuralları Kopyala** menüsü her zaman diskteki gerçek dosyaların birebir kopyasını üretir.

---

## 5 Ana Tasarım Sistemi

| Kod & Konsept | Tasarım Atmosferi | Renk Paleti (Hex) | Font Eşleşmesi | Taşınabilir Dosyalar |
| :--- | :--- | :--- | :--- | :--- |
| **01 Kurumsal (Editorial)** | Swiss tasarım disiplini & **Editorial Light** mimari ışık estetiği | Zemin `#F8F7F4` · Taş `#EFECE6` · Metin `#1C1B18` · Petrol `#1B4D3E` · Çizgi `#DCD8D0` | `Instrument Serif` + `Inter` + `JetBrains Mono` | `design-systems/01-kurumsal-editorial.md`<br>`design-systems/kurumsal.css` |
| **02 Savunma Sanayi (Tactical)** | **Titanium Dark Telemetry**, C4ISR komuta telemetrisi & CAD tolerans tezgahı | Zemin `#000000` · Panel `#141416` · Yüzey `#1C1C1F` · Amber `#E58517` · Sinyal `#2DD4BF` | `Space Grotesk` + `JetBrains Mono` (`tabular-nums`) | `design-systems/02-savunma-taktik.md`<br>`design-systems/savunma.css` |
| **03 Ekonomi & Finans (Terminal)** | **Quantitative Terminal** akıcı piyasa çalışma alanı & OHLC mum grafiği | Kanal `#F5F5F7` · Panel `#FFFFFF` · Mürekkep `#1D1D1F` · Alış `#089981` · Satış `#F23645` · Vurgu `#0071E3` | `Inter` + `IBM Plex Mono` (`tabular-nums`) | `design-systems/03-ekonomi-terminal.md`<br>`design-systems/ekonomi.css` |
| **04 Sağlık & Klinik (Biometric)** | **Biometric Clinical** dingin porselen izlem & laboratuvar referans bantları | Zemin `#F6F9F8` · Aktif `#FFFFFF` · Arduvaz `#1E293B` · Adaçayı `#0F766E` · Mercan `#E11D48` | `Inter` + `JetBrains Mono` (`tabular-nums`) | `design-systems/04-saglik-klinik.md`<br>`design-systems/saglik.css` |
| **05 · Yörünge (Scrollytelling Editorial)** | 3 perdeli renk akışı (`Koyu Uzay -> Sıcak Parşömen -> Gece`), kaydırmaya duyarlı 6 sahne | Uzay `#08090C` · Ufuk `#1E3A5F` · Parşömen `#F4F0E8` · Mürekkep `#161615` · Taş `#78736A` | `Plus Jakarta Sans (300/500)` + `Instrument Serif` + `JetBrains Mono` | `design-systems/05-yorunge-editorial.md`<br>`design-systems/yorunge.css` |

## 🖼️ Canlı Konsept Önizlemeleri (Showcase Previews)

| **01 · Kurumsal (Editorial & Architectural)** | **02 · Savunma Sanayi (Tactical & CAD)** |
| :---: | :---: |
| ![Kurumsal Editorial](docs/screenshots/01-kurumsal.png) | ![Savunma Taktik](docs/screenshots/02-savunma.png) |
| **03 · Ekonomi & Finans (Quantitative Terminal)** | **04 · Sağlık & Klinik (Biometric Calm)** |
| ![Ekonomi Terminal](docs/screenshots/03-ekonomi.png) | ![Sağlık Klinik](docs/screenshots/04-saglik.png) |

---

## Klasör Mimarisi

```text
scstudio-ui-vault/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # main dalına push sonrası otomatik GitHub Pages deploy
├── design-systems/                     # Yeni projelere doğrudan kopyalanabilir kural & token setleri
│   ├── 01-kurumsal-editorial.md
│   ├── kurumsal.css
│   ├── 02-savunma-taktik.md
│   ├── savunma.css
│   ├── 03-ekonomi-terminal.md
│   ├── ekonomi.css
│   ├── 04-saglik-klinik.md
│   ├── saglik.css
│   ├── 05-yorunge-editorial.md
│   └── yorunge.css
├── docs/
│   └── screenshots/                    # 4 konseptin vitrin ekran görüntüleri
│       ├── 01-kurumsal.png
│       ├── 02-savunma.png
│       ├── 03-ekonomi.png
│       └── 04-saglik.png
├── src/
│   ├── pages/                          # 5 sektörel vitrin sayfası
│   │   ├── KurumsalPage.tsx
│   │   ├── SavunmaPage.tsx
│   │   ├── EkonomiPage.tsx
│   │   ├── SaglikPage.tsx
│   │   └── StudyoPage.tsx
│   ├── themes/                         # Tema kayıt defteri (?raw) ve ortak UI bileşenleri
│   │   ├── registry.ts
│   │   └── primitives.tsx
│   ├── App.tsx                         # Buzlu cam üst bar, konsept değiştirici ve kabuk
│   ├── index.css                       # Tailwind v4 + tüm tasarım sistemi token importları
│   ├── main.tsx                        # React 19 giriş noktası
│   └── vite-env.d.ts
├── .gitignore
├── index.html                          # Google Fonts yükleyici & kök belge
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts                      # base: '/scstudio-ui-vault/' ve @design-systems alias yapılandırması
└── README.md
```

---

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js `>= 20.x`
- npm `>= 10.x`

### Yerel Geliştirme

```bash
# 1. Depoyu klonlayın
git clone https://github.com/sametttclk/scstudio-ui-vault.git
cd scstudio-ui-vault

# 2. Bağımlılıkları kurun
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

### Üretim Derlemesi ve Önizleme

```bash
# TypeScript tip kontrolü + Vite production build (dist/)
npm run build

# Üretim paketini yerel sunucuda doğrula
npm run preview
```

> **Not (Windows PowerShell):** Sisteminizde script yürütme politikası (ExecutionPolicy) kısıtlıysa komutları `npm.cmd install`, `npm.cmd run dev` ve `npm.cmd run build` şeklinde çalıştırabilirsiniz.

---

## AI Ajanlarına Entegrasyon Rehberi

Bu depodaki herhangi bir tasarım sistemini yeni bir projeye (**Antigravity**, **Claude Code**, **OpenCode**, **Cursor** vb.) aktarmak için şu 3 adımı izleyin:

### 1. İlgili `.md` ve `.css` Dosyalarını Hedef Projeye Kopyalayın
Örneğin **Ekonomi & Finans** tasarım sistemini kullanmak için:
- `design-systems/ekonomi.css` dosyasını hedef projenizin `src/styles/ekonomi.css` dizinine kopyalayın ve ana CSS dosyanızda `@import "./styles/ekonomi.css";` ile dahil edin.
- `design-systems/03-ekonomi-terminal.md` dosyasını hedef projenizin kök dizinine `UI_RULES.md` adıyla kopyalayın.
- *(Alternatif olarak canlı vitrinde üst sağdaki **Kuralları Kopyala** butonundan tam paketi tek tıkla panoya alabilirsiniz.)*

### 2. Kök HTML Elemanına Tema Özniteliğini Ekleyin

```html
<html lang="tr" data-theme="ekonomi">
```

### 3. AI Ajanına Sistem Kuralını Verin

Yeni projenizde AI ajanına şu talimatı vermeniz yeterlidir:

```text
Bu projedeki tüm UI bileşenlerini ve sayfa yerleşimlerini kök dizindeki `UI_RULES.md`
tasarım şartnamesine ve `src/styles/ekonomi.css` içindeki CSS Custom Properties (`--ds-*`)
tokenlarına birebir uyarak geliştir. Varsayılan shadcn/Tailwind soğuk gri paletlerini,
ağır gölgeleri ve genel amaçlı SaaS kart şablonlarını kullanma.
```

---

## 👤 Geliştirici

**Samet Çolak** — Yazılım Mühendisi  
- Portfolio: [sametttclk.github.io](https://sametttclk.github.io/)  
- Linktree: [sametttclk.github.io/linktree](https://sametttclk.github.io/linktree/)  
- GitHub: [@sametttclk](https://github.com/sametttclk)
