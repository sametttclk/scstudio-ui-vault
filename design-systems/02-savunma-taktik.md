# Design System 02: SAVUNMA SANAYİ (Tactical Telemetry & CAD Workbench)

> **Karakter:** Askeri aviyonik, C4ISR komuta-kontrol istasyonu ve endüstriyel CAD/MES mühendislik çalışma tezgahı. Mat grafit zırh yüzeyi, sıfır yuvarlatma, köşe nişangahları (corner ticks) ve yüksek kontrastlı amber/turkuaz sinyal hiyerarşisi.

---

## 1. Renk Paleti ve Token Kuralları

| Rol | CSS Değişkeni | Hex | Kullanım Kuralı |
| :--- | :--- | :--- | :--- |
| **Ana Zemin** | `--ds-bg` | `#111315` | Mat grafit / zırh grisi çalışma alanı zemini. |
| **Panel Yüzeyi** | `--ds-surface` | `#181B1E` | Yan kontrol rayları, enstrüman panelleri, log konsolu. |
| **Teknik Grid Çizgisi** | `--ds-border` | `#262A30` | `1px solid` çerçeveler, CAD koordinat ızgarası, hücre ayırıcıları. |
| **Birincil Metin** | `--ds-text` | `#E6E9ED` | Yüksek okunabilirlikli teknik beyaz-gri (göz yormayan parlaklık). |
| **Taktik Vurgu (Amber)** | `--ds-accent` | `#E58517` | Kritik aksiyonlar, aktif kilitleme/seçim, öncelikli uyarılar. |
| **Sinyal Turkuazı** | `--ds-signal` | `#2DD4BF` | Nominal telemetri, bağlantı aktifliği, sensör kalibrasyon onayı. |
| **Kritik Alarm** | `--ds-danger` | `#EF4444` | Yalnızca gerçek arıza, sınır aşımı veya emniyet kilidi ihlali. |

> **Önemli:** Klişe "Matrix / hacker yeşili" (`#00FF00`) ve parlak neon glow efektleri **KESİNLİKLE YASAKTIR**.

---

## 2. Tipografi Sistemi

- **Başlıklar & Panel Etiketleri:** `Space Grotesk`, **BÜYÜK HARF (`uppercase`)**, geniş harf aralığı (`tracking-[0.1em]` – `tracking-[0.16em]`), ağırlık `500/600`.
- **Telemetri, Koordinat, Parametre ve Loglar:** `JetBrains Mono`, zorunlu `font-variant-numeric: tabular-nums`. Tüm sayısal değerler sabit genişlikli hizada okunur.
- **Ölçek:** Kompakt mühendislik yoğunluğu — panel başlıkları `11px`, tablo/parametre değerleri `12px`, ana telemetri okumaları `18px–24px`.

---

## 3. Geometri ve Yerleşim (Layout) Kuralları

- **Köşe Yarıçapı:** `0px` (keskin dik açı) veya en fazla `2px`. Yuvarlatılmış kartlar kesinlikle yasaktır.
- **Köşe Nişangahları (Corner Ticks / Crosshairs):** Öncelikli CAD/radar çerçevelerinin 4 köşesinde `6px–8px` uzunluğunda `1px` vurgulu köşe çentikleri (`border-t border-l`) kullanılır.
- **Workbench Yerleşimi:**
  - **Sol Ray (`260px–300px`):** Sistem parametreleri, katman anahtarları, emniyetli taktik onay anahtarları (toggle switches).
  - **Merkez Viewport:** Teknik ızgaralı (`#262A30` arka plan çizgili) SVG radar/telemetri veya CAD tolerans şeması.
  - **Alt Şerit:** Canlı zaman damgalı sistem/telemetri olay akışı (log stream).
- **Gölge Politikası:** **SIFIR GÖLGE** (`shadow-none`). Çerçeveler sadece `1px solid #262A30` ile ayrılır.

---

## 4. Bileşen Standartları

- **Butonlar:** `0px` köşe, `uppercase`, `tracking-wider`, `11px` mono/grotesk. Primary: `#E58517` dolgu + `#111315` koyu metin. Secondary: `#181B1E` zemin + `1px solid #3B414A`.
- **Taktik Anahtarlar (Tactical Toggles):** Yuvarlak iOS toggle'ı yerine dikdörtgen `0px` ray içinde kayan keskin blok + `ARMED / SAFE` veya `ON / OFF` mono durum etiketi.
- **Inputlar:** `#111315` gömülü zemin, `1px solid #262A30` kenarlık, `JetBrains Mono`, focus durumunda `border-color: #E58517`.
- **Tablolar:** Hücre içi ızgara çizgili (`1px solid #262A30`), başlıklar `10px–11px` uppercase, sayısal sütunlar sağa hizalı `tabular-nums`.
- **Rozetler (Badges):** `0px` köşe, solunda `6px × 6px` kare sinyal indikatörü + `1px` çerçeve.
- **Sekmeler (Tabs):** Teknik dosya/enstrüman sekmesi; aktif sekmenin üst kenarında `2px solid #E58517` sinyal çizgisi.
- **Uyarı Bantları (Alerts):** `1px` keskin çerçeve, köşede durum kodu (`[WARN-402]`), sol şeritte `3px` amber veya kırmızı çizgi.

---

## 5. Kesin Yasaklar (Anti-AI Rules)

1. Klişe neon yeşil terminal, mor/mavi cyberpunk gradyanları ve `drop-shadow` glow efektleri **KULLANMA**.
2. `rounded-md`, `rounded-lg`, `rounded-xl` veya hap (pill) buton/rozetler **KULLANMA**.
3. Dekoratif boşluk israfı yapan pazarlama/SaaS kartları **KULLANMA**.
4. Düzensiz hizalanan orantılı rakamlar kullanma — her sayısal telemetri `tabular-nums` olmak zorundadır.

---

## 6. AI Ajanı İçin Hazır Sistem Kuralı (Kopyala & Yapıştır)

```text
BU PROJEDE "SAVUNMA SANAYİ — Tactical Telemetry & CAD Workbench" TASARIM SİSTEMİNİ UYGULA:
- Palet: Zemin #111315, panel yüzeyi #181B1E, teknik çizgiler #262A30, ana metin #E6E9ED, taktik vurgu #E58517 (amber), nominal sinyal #2DD4BF (turkuaz).
- Fontlar: Başlıklarda Space Grotesk (uppercase + tracking-wider), tüm telemetri/parametre/loglarda JetBrains Mono (tabular-nums).
- Geometri: 0px veya en fazla 2px border-radius. Sıfır box-shadow. Kritik viewport köşelerinde 1px corner-tick nişangah detayları kullan.
- Yerleşim: Sol dar kontrol rayı + merkezde ızgaralı CAD/telemetri viewport + altta canlı zaman damgalı log şeridi.
- İkonlar: Lucide React, strokeWidth=1.5.
- Yasaklar: Klişe hacker yeşili, mor/mavi neon gradyanlar, yuvarlatılmış SaaS kartları ve gölgeler kesinlikle yasaktır.
```
