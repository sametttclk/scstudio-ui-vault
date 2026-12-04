# Design System 04: SAĞLIK & KLİNİK (Biometric Calm & Precision Medical)

> **Karakter:** Modern biyoteknoloji laboratuvarı, genomik araştırma ve klinik karar destek sistemi. Güven veren, steril ama soğuk olmayan porselen-nane zemin, yüksek okunabilirlik, ferah nefes alma alanları ve hassas referans aralığı görselleştirmesi.

---

## 1. Renk Paleti ve Token Kuralları

| Rol | CSS Değişkeni | Hex | Kullanım Kuralı |
| :--- | :--- | :--- | :--- |
| **Ana Zemin** | `--ds-bg` | `#F6F9F8` | Yumuşak porselen / nane alt tonlu klinik arka plan. |
| **Aktif Çalışma Yüzeyi** | `--ds-surface-elevated` | `#FFFFFF` | Protokol panelleri, laboratuvar bulgu alanları, hasta özet bandı. |
| **İkincil Yüzey** | `--ds-surface` | `#EDF3F1` | Pasif sekmeler, referans aralığı kanalları, yan not alanları. |
| **Ana Metin** | `--ds-text` | `#1E293B` | Derin arduvaz — yüksek kontrastlı, uzun klinik vardiyalarda göz yormayan ton. |
| **Ana Klinik Renk** | `--ds-accent` | `#0F766E` | Sakinleştirici adaçayı / okyanus yeşili — birincil aksiyonlar, normal referans bandı. |
| **Kritik Uyarı (Mercan)** | `--ds-danger` | `#E11D48` | Yumuşak mercan — yalnızca kritik biyometrik sapmalar ve klinik alarmlar. |
| **Silik Kenarlık** | `--ds-border` | `#E2E8F0` | `1px solid` dingin bölüm ayırıcıları. |

---

## 2. Tipografi Sistemi

- **Başlıklar & Klinik Metinler:** Yüksek okunabilirlikli `Plus Jakarta Sans` (`14px` gövde, `1.55` satır yüksekliği, ferah okuma ritmi).
- **Biyometrik Ölçümler, Dozajlar ve Birimler:** `JetBrains Mono` (`font-variant-numeric: tabular-nums`). Değer ile birim (`mg/dL`, `bpm`, `mmol/L`) arasında görsel hiyerarşi korunur (değer koyu, birim muted).
- **Klinik Etiketler:** `11px–12px`, `font-medium`, net durum ayrımı.

---

## 3. Geometri ve Yerleşim (Layout) Kuralları

- **Köşe Yarıçapı:** Yumuşak ama disiplinli `8px` (`rounded-lg`). Ne agresif dik açı ne de oyuncak görünümlü `rounded-3xl`.
- **Gölge Politikası:** Büyük gölgeler (`shadow-md`, `shadow-lg`) **YASAKTIR**. Sadece `1px solid #E2E8F0` silik kenarlıklar ve `#F6F9F8` ↔ `#FFFFFF` yüzey farkı kullanılır.
- **Ferah Boşluk (Generous Whitespace):** Klinik karar hatalarını azaltmak için bileşenler arasında geniş nefes alma alanları (`gap-6` / `p-6`) bırakılır.
- **Klinik Yerleşim:**
  - **Üst Özet Bandı:** Hasta/denek kimlik, vital biyometrik değerler ve klinik risk durumu tek temiz yatay bantta.
  - **İki Sütunlu Çalışma Alanı:** Solda zaman çizelgeli klinik protokol adımları; sağda normal/sınır/kritik referans bantlarını gösteren SVG laboratuvar bulgu çubukları.

---

## 4. Bileşen Standartları

- **Butonlar:** `8px` köşe, rahat tıklama hedefi (`38px–40px`). Primary: `#0F766E` zemin + `#FFFFFF` metin. Secondary: `#FFFFFF` zemin + `1px solid #E2E8F0`. Kritik aksiyon: `#E11D48` border/text veya yumuşak mercan dolgu.
- **Inputlar:** `#FFFFFF` zemin, `1px solid #E2E8F0`, `8px` köşe, ferah iç boşluk, focus durumunda `border-color: #0F766E`.
- **Tablolar:** Ferah satır yüksekliği (`44px`), sadece yatay `1px solid #E2E8F0` çizgiler, kritik değerlerde yumuşak `#FFF1F2` satır vurgusu.
- **Rozetler (Badges):** `6px` köşe, solunda sakin nokta göstergesi, yüksek okunabilirlikli kontrast (`Normal`, `Takip`, `Kritik`).
- **Sekmeler (Tabs):** `#EDF3F1` zemin içinde temiz `6px` aktif `#FFFFFF` yüzey veya alt çizgili klinik navigasyon.
- **Uyarı Bantları (Alerts):** `8px` köşe, `1px` çerçeve, `#FFF1F2` zemin + `#E11D48` sol vurgu (kritik) veya `#E6F4F1` + `#0F766E` (bilgi).

---

## 5. Kesin Yasaklar (Anti-AI Rules)

1. Soğuk hastane mavisi gradyanları, mor/neon sağlık startup şablonları **KULLANMA**.
2. `shadow-lg` yüzen kart yığınları ve kalabalık dashboard widget'ları **KULLANMA**.
3. Kritik uyarı rengini (`#E11D48`) dekoratif amaçla **KULLANMA** — yalnızca gerçek klinik sapmalara sakla.
4. Sıkışık, dar satır aralıklı metin blokları oluşturma; tıbbi okunabilirlik her zaman önceliklidir.

---

## 6. AI Ajanı İçin Hazır Sistem Kuralı (Kopyala & Yapıştır)

```text
BU PROJEDE "SAĞLIK & KLİNİK — Biometric Calm & Precision Medical" TASARIM SİSTEMİNİ UYGULA:
- Palet: Ana zemin #F6F9F8, aktif yüzey #FFFFFF, ikincil yüzey #EDF3F1, ana metin #1E293B, birincil renk #0F766E (adaçayı/okyanus yeşili), kritik uyarı #E11D48 (yumuşak mercan), kenarlık #E2E8F0.
- Fontlar: Plus Jakarta Sans (ferah okunabilirlik) ve tüm biyometrik/laboratuvar değerlerinde JetBrains Mono (tabular-nums).
- Geometri: Disiplinli 8px border-radius, büyük gölge yok (shadow-lg yasak), 1px silik kenarlıklar ve ferah whitespace.
- Yerleşim: Üstte hasta/denek biyometrik özet bandı, solda zaman çizelgeli klinik protokol adımları, sağda normal/riskli referans bantlarını gösteren SVG laboratuvar bulgu çubukları.
- İkonlar: Lucide React, strokeWidth=1.5.
- Yasaklar: Mor/mavi SaaS gradyanları, ağır gölgeler, sıkışık yoğunluk ve dekoratif kırmızı kullanımı kesinlikle yasaktır.
```
