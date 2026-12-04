# Design System 01: KURUMSAL (Editorial & Architectural Light)

> **Karakter:** İsviçre (Swiss) tasarım disiplini, üst düzey mühendislik, mimarlık ve yönetim danışmanlığı estetiği. Sıcak kağıt dokusu, yüksek tipografik kontrast, gölgesiz 1px mimari çizgiler.

---

## 1. Renk Paleti ve Token Kuralları

| Rol | CSS Değişkeni | Hex | Kullanım Kuralı |
| :--- | :--- | :--- | :--- |
| **Ana Zemin** | `--ds-bg` | `#F8F7F4` | Tüm sayfa arka planı (kırık beyaz / sıcak kağıt). |
| **İkincil Yüzey** | `--ds-surface` | `#EFECE6` | Yan paneller, tablo başlıkları, sekme arka planları (sıcak taş). |
| **Yükseltilmiş Yüzey** | `--ds-surface-elevated` | `#FFFFFF` | Yalnızca aktif inputlar ve öncelikli belge alanları. |
| **Ana Metin** | `--ds-text` | `#1C1B18` | Koyu antrasit/kahve — saf `#000000` yerine sıcak siyah. |
| **İkincil Metin** | `--ds-text-secondary` | `#57534A` | Açıklamalar, alt başlıklar, tablo meta bilgileri. |
| **Birincil Vurgu** | `--ds-accent` | `#1B4D3E` | Mat petrol yeşili — birincil aksiyonlar, aktif sekme alt çizgisi, onay durumları. |
| **İnce Çizgi (Hairline)** | `--ds-border` | `#DCD8D0` | `1px solid` bölüm ayırıcıları, tablo satırları, form sınırları. |
| **Uyarı / Risk** | `--ds-warning` / `--ds-danger` | `#9A5B13` / `#9B2C2C` | Mat, doymamış editoryal durum tonları. |

---

## 2. Tipografi Sistemi

- **Display / Sayfa Başlıkları:** `Instrument Serif` (normal veya seçici *italic* vurgu). Büyük ölçek (`32px–44px`), sıkı satır yüksekliği (`1.08`), `-0.01em` harf aralığı.
- **Arayüz / Gövde Metni:** `Plus Jakarta Sans` (`13px–15px`, düzenli ağırlık `400/500/600`).
- **Veri / Kod / Referans Numaraları:** `JetBrains Mono` (`11px–13px`, `font-variant-numeric: tabular-nums`). Bütçeler, belge kodları, tarihler ve KPI rakamları mutlaka mono veya tabular hizalı olur.
- **Etiketler (Kicker / Eyebrow):** `11px`, büyük harf (`uppercase`), `tracking-[0.14em]`, `--ds-text-muted`.

---

## 3. Geometri ve Yerleşim (Layout) Kuralları

- **Köşe Yarıçapı:** Maksimum `4px` (`rounded-[4px]`). `rounded-xl`, `rounded-2xl` veya hap (pill) formları yasaktır.
- **Gölge Politikası:** **SIFIR GÖLGE** (`shadow-none`). Derinlik yalnızca `#F8F7F4` ↔ `#EFECE6` ↔ `#FFFFFF` yüzey geçişleri ve `1px solid #DCD8D0` hairline çizgilerle verilir.
- **Kartsız KPI Şeridi:** Metrikleri ayrı kutulara/kartlara hapsetme. Yatay bir şeritte üst-alt `1px` çizgi ve aralarında `1px` dikey ayırıcı (`divide-x`) ile sun.
- **Asimetrik Grid:** Ana içerik 12 sütunlu sistemde `7/5` veya `8/4` asimetrik oranlarla bölünür (solda yoğun operasyon/proje dokümanı, sağda onay/karar mekanizması).
- **İkonografi:** `lucide-react`, `strokeWidth={1.5}`, `14px–16px` ölçüde, dekoratif değil işlevsel.

---

## 4. Bileşen Standartları

- **Butonlar:** `4px` radius, `1px` border. Primary: `#1B4D3E` zemin + `#F8F7F4` metin. Secondary: şeffaf zemin + `1px solid #1C1B18` kenarlık. Ghost: sadece alt çizgi veya yüzey tonu hover.
- **Inputlar:** `#FFFFFF` zemin, `1px solid #DCD8D0` çerçeve, `4px` radius, focus durumunda `border-color: #1B4D3E` (kalın glow/ring yok).
- **Tablolar:** Dış kutu gölgesi yok; üstte `1px solid #1C1B18` vurgulu başlık çizgisi, satırlar arası `1px solid #DCD8D0`. Hover sadece `#EFECE6` ton geçişi.
- **Rozetler (Badges):** `2px–4px` radius, ince `1px` border, soluk arka plan tonu, `JetBrains Mono` `11px` metin.
- **Sekmeler (Tabs):** Kutu/pill sekme yerine alt kenarda `2px solid #1B4D3E` çizgili editoryal sekme çubuğu.
- **Uyarı Bantları (Alerts):** Sol kenarda `3px` dikey aksan şeridi, `1px` çevre çizgisi, `#EFECE6` veya soluk durum zemini.

---

## 5. Kesin Yasaklar (Anti-AI Rules)

1. `slate-*`, `zinc-*`, `indigo-*`, `purple-*` gibi varsayılan Tailwind soğuk gri/mor paletleri **KULLANMA**.
2. `shadow-md`, `shadow-lg`, `backdrop-blur` glassmorphism ve gradyan butonlar **KULLANMA**.
3. Her bloğu `rounded-xl bg-white shadow p-6` kartlarına **HAPSETME**.
4. Başlıklarda emoji veya renkli ikon kutuları (gradient icon badge) **KULLANMA**.

---

## 6. AI Ajanı İçin Hazır Sistem Kuralı (Kopyala & Yapıştır)

```text
BU PROJEDE "KURUMSAL — Editorial & Architectural Light" TASARIM SİSTEMİNİ UYGULA:
- Palet: Zemin #F8F7F4, ikincil yüzey #EFECE6, ana metin #1C1B18, vurgu #1B4D3E, ince kenarlık #DCD8D0.
- Fontlar: Başlıklarda Instrument Serif, gövdede Plus Jakarta Sans, sayısal/kod verilerinde JetBrains Mono (tabular-nums).
- Geometri: Maksimum 4px border-radius. Sıfır box-shadow. Derinliği sadece 1px hairline border ve yüzey tonu farkıyla kur.
- Yerleşim: Kart kutularından kaçın. KPI verilerini dikey 1px çizgilerle ayrılmış yatay şeritte, ana içeriği 8/4 veya 7/5 asimetrik sütunlarda düzenle.
- İkonlar: Lucide React, strokeWidth=1.5.
- Yasaklar: Tailwind zinc/slate soğuk grileri, mor/mavi gradyanlar, shadow-lg, rounded-xl kartlar kesinlikle yasaktır.
```
