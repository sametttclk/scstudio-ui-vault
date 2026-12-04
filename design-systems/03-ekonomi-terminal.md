# Design System 03: EKONOMİ & FİNANS (TradingView Pro & Quantitative Terminal)

> **Karakter:** TradingView ve kurumsal hazine masası disiplininde akıcı, yüksek yoğunluklu finansal çalışma alanı. `#F0F3FA` kanal boşluklarıyla ayrılmış `8px` yumuşak köşeli beyaz paneller, mum/alan grafiği + sağ fiyat ekseni, interaktif izleme listesi ve hızlı emir bileti.

---

## 1. Renk Paleti ve Token Kuralları

| Rol | CSS Değişkeni | Hex | Kullanım Kuralı |
| :--- | :--- | :--- | :--- |
| **Kanal Zemini (Gutter)** | `--ds-bg` | `#F0F3FA` | Panelleri ayıran ince 6px–8px dış çalışma tuvali. |
| **Aktif Panel** | `--ds-surface-elevated` | `#FFFFFF` | Grafik tuvali, izleme listesi ve emir paneli yüzeyi (`rounded-[8px]`). |
| **İkincil Yüzey** | `--ds-surface` | `#F8F9FD` | Tablo başlıkları, segment anahtar zemini, özet satırları. |
| **Ana Metin** | `--ds-text` | `#131722` | Yüksek kontrastlı mürekkep siyahı — semboller ve ana fiyatlar. |
| **Aktif Vurgu** | `--ds-accent` | `#2962FF` | Aktif zaman dilimi, seçili enstrüman göstergesi ve focus halkası. |
| **Yükseliş (Bull)** | `--ds-positive` | `#089981` | TradingView zümrüt yeşili — yükseliş mumları, pozitif değişim, alış. |
| **Düşüş (Bear)** | `--ds-negative` | `#F23645` | TradingView mercan kırmızısı — düşüş mumları, negatif değişim, satış. |
| **İnce Çizgi** | `--ds-border` | `#E0E3EB` | `1px solid` panel sınırları ve grafik eksen kılavuzları. |

---

## 2. Tipografi Sistemi

- **Arayüz & Başlıklar:** Kompakt `IBM Plex Sans` (`12px–14px` gövde, `16px–20px` bölüm başlıkları, `600` ağırlık).
- **Tüm Rakam / Oran / Fiyat / Hacim Kolonları:** Zorunlu `IBM Plex Mono` + `font-variant-numeric: tabular-nums`. Ondalık noktalar dikey eksende birebir hizalanır.
- **Tablo Başlıkları:** `10px–11px`, büyük harf (`uppercase`), `tracking-[0.06em]`, `--ds-text-muted`.

---

## 3. Geometri ve Yerleşim (Layout) Kuralları

- **Köşe Yarıçapı:** Kesinlikle `2px` (`rounded-[2px]`).
- **Yoğunluk (High-Density Padding):** Tablo satırları `py-1.5 px-2.5` (`28px–32px` satır yüksekliği). Gereksiz boşluk israfı yapılmaz; kullanıcı tek bakışta 10+ enstrümanı kıyaslayabilmelidir.
- **Terminal Akışı:**
  - **Üst Şerit:** Yatay piyasa/likidite ticker bandı (`border-b`).
  - **Ana Alan (Asimetrik 8/4 veya 9/3):** Solda çok kolonlu, filtrelenebilir ve sıralanabilir finansal veri tablosu; sağda dikey çizgiyle ayrılmış minimal SVG fiyat/getiri grafiği ve hızlı emir/hesaplama paneli.
- **Gölge Politikası:** **SIFIR GÖLGE** (`shadow-none`).

---

## 4. Bileşen Standartları

- **Butonlar:** `2px` köşe, kompakt yükseklik (`28px–32px`), `12px` medium. Alış/Pozitif: `#0D7A43`, Satış/Negatif: `#B91C1C`, Nötr/Terminal: `#0F172A`.
- **Inputlar:** `28px–32px` kompakt yükseklik, `#FFFFFF` zemin, `1px solid #D9DEE7`, `IBM Plex Mono`, sağa hizalı sayısal giriş.
- **Tablolar:** Yatay `1px solid #E5E9F0` çizgiler, `#F4F5F7` zebra ayrımı, aktif sıralama sütununda net ok göstergesi, sayısal tüm kolonlar sağa hizalı (`text-right`).
- **Rozetler (Badges):** `2px` köşe, kompakt `10px–11px` mono, pozitif/negatif tonlu arka plan + net metin.
- **Sekmeler (Tabs):** Kompakt şerit sekmeler, aktif sekmede `#0F172A` alt çizgi (`2px`) ve koyu metin.
- **Uyarı Bantları (Alerts):** Tek satırlık yüksek yoğunluklu piyasa/risk bildirimi, sol `3px` durum şeridi.

---

## 5. Kesin Yasaklar (Anti-AI Rules)

1. Koyu neon "kripto borsası" temaları, parlak cam/blur panelleri ve mor gradyanlar **KULLANMA**.
2. Geniş `p-6`, `rounded-xl`, `shadow-lg` kartlarla ekran alanını israf **ETME**.
3. Sayısal kolonlarda orantılı font (non-tabular) **KULLANMA**; fiyatlar dikeyde asla kaymamalıdır.
4. Süs amaçlı büyük ikonlar ve boşluklu pazarlama başlıkları **KULLANMA**.

---

## 6. AI Ajanı İçin Hazır Sistem Kuralı (Kopyala & Yapıştır)

```text
BU PROJEDE "EKONOMİ & FİNANS — High-Density Quantitative Terminal" TASARIM SİSTEMİNİ UYGULA:
- Palet: Ana zemin #FFFFFF, satır/panel ayrımı #F4F5F7, ana metin #0F172A, pozitif #0D7A43, negatif #B91C1C, kenarlık #D9DEE7.
- Fontlar: Kompakt IBM Plex Sans ve tüm sayı/fiyat/oran/hacim kolonlarında zorunlu IBM Plex Mono (tabular-nums, text-right).
- Geometri: 2px border-radius, sıfır box-shadow, yüksek yoğunluklu kompakt padding (satır yüksekliği ~30px).
- Yerleşim: Üstte likidite/piyasa ticker şeridi, ortada sıralanabilir/filtrelenebilir çizgili veri tablosu, sağda ince dikey çizgiyle ayrılmış SVG grafik ve hızlı hesaplama/emir paneli.
- İkonlar: Lucide React, strokeWidth=1.5.
- Yasaklar: Neon kripto gradyanları, rounded-xl kartlar, shadow-lg ve düşük yoğunluklu pazarlama boşlukları kesinlikle yasaktır.
```
