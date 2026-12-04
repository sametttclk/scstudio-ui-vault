# Design System 05: YÖRÜNGE (Scrollytelling Editorial)

> **Karakter:** Dikey kaydırma hikayeleştirmesi (Scrollytelling) ve üç perdeli atmosfer geçişine (`Koyu Uzay -> Sıcak Parşömen -> Gece Yörüngesi`) dayanan uzun-form editoryal mimari. Standart kart veya yan panel olmadan, tipografik ölçek, teknik kesit çizimleri ve kaydırmaya senkronize vektör hareketiyle ilerleyen anlatı düzeni.

---

## 1. Üç Perdeli Renk Akışı ve Token Kuralları

| Perde / Rol | CSS Değişkeni | Hex / Değer | Kullanım Kuralı |
| :--- | :--- | :--- | :--- |
| **Perde 1 & 3 (Derin Uzay)** | `--ds-space-bg` | `#08090C` | Açılış atmosferi ve gece yörüngesi kapanış sahnesi. |
| **Atmosferik Ufuk Geçişi** | `--ds-horizon-blue` | `#1E3A5F` | Koyu uzaydan sıcak parşömene açılan mavi-gümüş ufuk gradyanı. |
| **Perde 2 (Ana Parşömen Zemin)** | `--ds-bg` | `#F4F0E8` | Sayfanın ana editoryal gövde zemini (sıcak krem / kâğıt). |
| **Ana Mürekkep Metin** | `--ds-text` | `#161615` | Parşömen üzerindeki başlıklar, teknik diyagram çizgileri ve veriler. |
| **İkincil Metin** | `--ds-text-secondary` / `--ds-text-muted` | `#4E4B45` / `#78736A` | Açıklamalar, alt başlıklar ve mikro etiketler. |
| **İnce Ayırıcı Çizgiler** | `--ds-border` | `rgba(22, 22, 21, 0.12)` | `1px solid` editoryal satır ve akordeon ayırıcıları. |

---

## 2. Tipografi Sistemi

- **Kademeli Dev Başlıklar:** `Plus Jakarta Sans` (`Light 300` ve `Medium 500`) + vurgu kelimelerinde italik `Instrument Serif` (`64px–104px`, `leading-[0.95]`, `tracking-[-0.04em]`).
- **Editoryal Gövde & Giriş Paragrafları:** `Plus Jakarta Sans` (`16px–26px`, `font-light`, `leading-[1.55]`).
- **Teknik Ölçü & Veri Etiketleri:** `JetBrains Mono` (`11px–13px`, `tabular-nums`, `uppercase`, `tracking-[0.18em]`).
- **Arka Plan Silik Kapanış Tipografisi:** Dev ölçek (`120px–220px`), düşük opaklık (`rgba(244, 240, 232, 0.06)`), tam ekran genişliğinde.

---

## 3. Altı Sahneli Scrollytelling Akış Mimarisi

1. **Sahne 01 — Atmosferik Giriş (Hero):** `#08090C` → `#1E3A5F` ufuk geçişi üzerinde sol-orta hizalı büyük ince editoryal giriş paragrafı.
2. **Sahne 02 — Kademeli Dev Başlık & Kayar Merkez Nesne:** `#F4F0E8` zemin üzerinde iki satırlı kademeli başlık ve `window.scrollY` ile senkronize süzülen/dönen yüksek detaylı vektör merkez kompozisyonu.
3. **Sahne 03 — Teknik Kesit & İç Yapı Diyagramı (Blueprint X-Ray):** `1px solid #161615` teknik çizgili katman kesiti ve tıklanabilir katman etiketleri.
4. **Sahne 04 — İki Sütunlu Teknik Özellik Tablosu:** Kart çerçevesi olmadan yalnızca ince yatay çizgilerle ayrılmış 2 sütunlu teknik veri düzeni.
5. **Sahne 05 — Dikey (`4:5`) Görsel Vitrin & Açılır Keşif Akordeonu:** Ortalanmış `4:5` illüstrasyon çerçevesi ve `+` / `−` ikonlu etkileşimli akordeon satırları.
6. **Sahne 06 — Karanlık Yörünge Kapanışı:** `#08090C` zeminde dev transparan tipografi, ufuk silüeti ve başa dön / kuralları kopyala aksiyonları.

---

## 4. Kesin Yasaklar (Anti-AI Rules)

1. Standart kutucuklar, yan paneller, gölgeli kart ızgaraları ve SaaS dashboard bileşenleri **KULLANMA**.
2. Tüm sayfayı tek bir düz koyu veya tek bir düz açık tona hapsetme; `Dark -> Warm Sand -> Dark` dramatik perde geçişini koru.
3. Neon gradyanlar, ağır `shadow-lg` efektleri ve üçüncü parti marka referansları **KULLANMA**.

---

## 5. AI Ajanı İçin Hazır Sistem Kuralı (Kopyala & Yapıştır)

```text
BU PROJEDE "YÖRÜNGE — Scrollytelling Editorial" TASARIM SİSTEMİNİ UYGULA:
- 3 Perdeli Renk Akışı: Perde 1 (#08090C -> #1E3A5F ufuk geçişi), Perde 2 (#F4F0E8 sıcak parşömen zemin, #161615 derin mürekkep metin, #78736A ikincil metin, rgba(22,22,21,0.12) ince çizgiler), Perde 3 (#08090C gece kapanışı).
- Fontlar: Plus Jakarta Sans (Light 300 / Medium 500) + italik Instrument Serif kademeli dev başlıklar; teknik verilerde JetBrains Mono (tabular-nums).
- Yerleşim: Standart kart veya yan panel olmadan 6 ardışık kaydırma sahnesi (Atmosferik Giriş -> Kaydırmaya Duyarlı Merkez SVG -> 1px Blueprint Kesit Diyagramı -> Kutusuz 2 Sütunlu Teknik Tablo -> 4:5 Görsel Vitrin + Akordeon -> Dev Silik Tipografili Koyu Kapanış).
- Yasaklar: SaaS kart kutuları, neon renkler, ağır gölgeler ve üçüncü parti marka isimleri kesinlikle yasaktır.
```
