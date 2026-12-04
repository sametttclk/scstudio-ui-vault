import React, { useEffect, useState } from 'react';
import { ArrowUp, Minus, Plus } from 'lucide-react';
import { CopyRulesButton } from '../themes/primitives';

type SolarLayerId = 'cekirdek' | 'radyatif' | 'konvektif' | 'korona';

interface SolarLayer {
  id: SolarLayerId;
  label: string;
  temp: string;
  radius: string;
  detail: string;
  svgRadius: number;
}

const SOLAR_LAYERS: SolarLayer[] = [
  {
    id: 'cekirdek',
    label: 'Çekirdek',
    temp: '15.000.000 K',
    radius: '0 – 0.25 R☉',
    detail: 'Hidrojen atomlarının helyuma dönüştüğü nükleer füzyon merkezi; saniyede 600 milyon ton kütle enerjiye dönüşür.',
    svgRadius: 34,
  },
  {
    id: 'radyatif',
    label: 'Radyatif Bölge',
    temp: '7.000.000 K',
    radius: '0.25 – 0.70 R☉',
    detail: 'Fotonların yoğun plazma içinde sayısız soğurulma ve salınım döngüsüyle dışarıya doğru ilerlediği katman.',
    svgRadius: 68,
  },
  {
    id: 'konvektif',
    label: 'Konvektif Katman',
    temp: '2.000.000 K',
    radius: '0.70 – 1.00 R☉',
    detail: 'Yükselen sıcak plazma akımlarının enerjiyi fotosfere taşıdığı dinamik dolaşım kuşağı.',
    svgRadius: 102,
  },
  {
    id: 'korona',
    label: 'Korona',
    temp: '1.500.000 K',
    radius: '> 1.00 R☉',
    detail: 'Yalnızca tam Güneş tutulmalarında çıplak gözle seçilebilen, güneş rüzgârlarının doğduğu dış atmosfer.',
    svgRadius: 136,
  },
];

const ACCORDION_ITEMS = [
  {
    id: '01',
    title: '01 / Kayalık İç Gezegenler',
    meta: 'MERKÜR · VENÜS · DÜNYA · MARS',
    body: 'Güneş’e en yakın dört gezegen, yüksek yoğunluklu silikat kabukları ve metalik çekirdekleriyle tanımlanır. İnce atmosferlerinden yoğun sera etkisine kadar gezegen evriminin dört farklı senaryosunu sunarlar.',
  },
  {
    id: '02',
    title: '02 / Gaz ve Buz Devleri',
    meta: 'JÜPİTER · SATÜRN · URANÜS · NEPTÜN',
    body: 'Asteroit kuşağının ötesinde hidrojen, helyum ve derin buz mantolarıyla devasa kütleçekim kuyuları yer alır. Jüpiter ve Satürn, iç Güneş Sistemi’ni göktaşı yağmurlarına karşı dengeleyen kütleçekimsel kalkan görevi görür.',
  },
  {
    id: '03',
    title: '03 / Kuiper Kuşağı ve Ötesi',
    meta: '30 AU — 50 AU · HELİOPOZ SINIRI',
    body: 'Neptün yörüngesinin hemen ötesinde donmuş cüce gezegenler ve ilkel kuyruklu yıldız çekirdekleri bulunur. Bu bölge, 4.6 milyar yıl önceki güneş bulutsusunun bozulmamış fosil kaydını taşır.',
  },
];

export const StudyoPage: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeLayer, setActiveLayer] = useState<SolarLayerId>('cekirdek');
  const [openAccordion, setOpenAccordion] = useState<string>('01');

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Scroll-driven organic motion values for Sahne 02 Solar System Centerpiece
  const clampedProgress = Math.min(1, Math.max(0, (scrollY - 260) / 900));
  const floatY = (clampedProgress - 0.5) * -46;
  const orbitScale = 0.94 + clampedProgress * 0.12;
  const innerOrbitDeg = scrollY * 0.045;
  const outerOrbitDeg = scrollY * -0.024;

  const selectedLayer =
    SOLAR_LAYERS.find((l) => l.id === activeLayer) ?? SOLAR_LAYERS[0];

  return (
    <div className="w-full overflow-x-clip">
      {/* =====================================================================
          PERDE 1 · SAHNE 01 — ATMOSFERİK GİRİŞ (DARK SPACE -> HORIZON BLUE)
          ===================================================================== */}
      <section
        className="relative min-h-[86vh] flex flex-col justify-between px-6 md:px-14 pt-20 pb-24 text-[#F4F0E8]"
        style={{
          background:
            'linear-gradient(180deg, #08090C 0%, #0C1422 44%, #1E3A5F 76%, #7C8FA6 91%, #F4F0E8 100%)',
        }}
      >
        {/* Subtle Starfield & Horizon Arc SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55"
        >
          {[
            [180, 90, 1.2],
            [420, 140, 1],
            [710, 72, 1.4],
            [980, 118, 1],
            [1240, 84, 1.3],
            [310, 230, 0.9],
            [880, 210, 1.1],
            [1150, 240, 0.9],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#F4F0E8" fillOpacity="0.65" />
          ))}
          <path
            d="M -40 540 Q 720 350 1480 540"
            fill="none"
            stroke="rgba(244, 240, 232, 0.25)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] w-full mx-auto flex items-center justify-between font-mono-ds text-[11px] uppercase tracking-[0.22em] text-[#94A3B8]">
          <span>05 · YÖRÜNGE / SCROLLYTELLING</span>
          <span>4.6 MİLYAR YIL · HELİOSFER</span>
        </div>

        {/* Left-Center Editorial Intro Paragraph */}
        <div className="relative z-10 max-w-[1160px] w-full mx-auto my-auto py-16">
          <div className="max-w-3xl space-y-6">
            <div className="font-mono-ds text-[11px] uppercase tracking-[0.24em] text-[#B6C7DC]">
              PERDE 01 · ATMOSFERİK GİRİŞ
            </div>
            <p className="font-display text-[26px] sm:text-[36px] md:text-[42px] font-light leading-[1.28] tracking-[-0.025em] text-[#F4F0E8]">
              Güneş Sistemi, 4.6 milyar yıllık kütleçekim dengesiyle sekiz gezegeni ve yüzlerce
              uyduyu tek bir{' '}
              <span className="font-serif-ds italic font-normal text-[#DCE8F7]">
                harmonik yörüngede
              </span>{' '}
              tutar.
            </p>
            <p className="text-[15px] sm:text-[17px] font-light text-[#CBD5E1] max-w-xl leading-relaxed">
              Karanlık uzay boşluğundan ekliptik düzlemin hassas geometrisine doğru aşağı kaydırarak
              kozmik ölçeği keşfedin.
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-[1160px] w-full mx-auto font-mono-ds text-[10px] uppercase tracking-[0.24em] text-[#161615]/70">
          EKLİPTİK DÜZLEM · 0° EĞİM REFERANSI
        </div>
      </section>

      {/* =====================================================================
          PERDE 2 — SICAK KREM / PARŞÖMEN EDİTORYAL GÖVDE (#F4F0E8)
          ===================================================================== */}
      <div className="bg-[#F4F0E8] text-[#161615]">
        {/* SAHNE 02 — KADEMELİ DEV BAŞLIK & KAYAR MERKEZ NESNE */}
        <section className="max-w-[1160px] mx-auto px-6 md:px-14 pt-20 pb-28 space-y-14">
          {/* Staggered Two-Line Giant Editorial Headline */}
          <div className="space-y-2">
            <div className="font-mono-ds text-[11px] uppercase tracking-[0.22em] text-[#78736A]">
              SAHNE 02 · EKLİPTİK YÖRÜNGE KOMPOZİSYONU
            </div>
            <h1 className="font-display text-[64px] sm:text-[92px] md:text-[116px] leading-[0.94] tracking-[-0.04em] text-[#161615]">
              <span className="block font-light text-left">Kozmik</span>
              <span className="block font-medium text-right sm:pr-12">
                <span className="font-serif-ds italic font-normal">Denge</span>
              </span>
            </h1>
          </div>

          {/* Scroll-Driven Solar System Centerpiece SVG */}
          <div className="relative py-6 flex flex-col items-center justify-center">
            <div
              className="w-full max-w-[780px] will-change-transform transition-transform duration-150 ease-out"
              style={{
                transform: `translate3d(0, ${floatY.toFixed(1)}px, 0) scale(${orbitScale.toFixed(
                  3
                )})`,
              }}
            >
              <svg
                viewBox="0 0 760 520"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Güneş ve İç/Dış Gezegenler ekliptik yörünge kompozisyonu"
              >
                {/* Outer Reference Crosshairs */}
                <line x1="380" y1="16" x2="380" y2="504" stroke="rgba(22,22,21,0.08)" strokeWidth="1" />
                <line x1="40" y1="260" x2="720" y2="260" stroke="rgba(22,22,21,0.08)" strokeWidth="1" />

                {/* Outer Giant Orbits (Counter-Rotating Slowly with Scroll) */}
                <g transform={`rotate(${outerOrbitDeg.toFixed(2)} 380 260)`}>
                  {/* Neptune */}
                  <ellipse cx="380" cy="260" rx="330" ry="222" fill="none" stroke="rgba(22,22,21,0.14)" strokeWidth="1" />
                  <circle cx="672" cy="158" r="7" fill="#1E3A5F" />
                  <text x="686" y="161" fill="#78736A" fontSize="9.5" fontFamily="JetBrains Mono">
                    NEPTÜN · 30.1 AU
                  </text>

                  {/* Uranus */}
                  <ellipse cx="380" cy="260" rx="284" ry="190" fill="none" stroke="rgba(22,22,21,0.14)" strokeWidth="1" />
                  <circle cx="122" cy="176" r="6.5" fill="#4E6E81" />

                  {/* Saturn + Rings */}
                  <ellipse cx="380" cy="260" rx="236" ry="158" fill="none" stroke="rgba(22,22,21,0.18)" strokeWidth="1" />
                  <g transform="translate(572, 358)">
                    <ellipse cx="0" cy="0" rx="20" ry="6" transform="rotate(-18)" fill="none" stroke="#161615" strokeWidth="1.2" />
                    <circle cx="0" cy="0" r="9.5" fill="#C4A97D" stroke="#161615" strokeWidth="1" />
                  </g>
                  <text x="596" y="362" fill="#161615" fontSize="9.5" fontFamily="JetBrains Mono">
                    SATÜRN
                  </text>

                  {/* Jupiter */}
                  <ellipse cx="380" cy="260" rx="188" ry="126" fill="none" stroke="rgba(22,22,21,0.20)" strokeWidth="1" />
                  <circle cx="212" cy="316" r="13" fill="#B68B60" stroke="#161615" strokeWidth="1" />
                  <text x="150" y="342" fill="#161615" fontSize="9.5" fontFamily="JetBrains Mono">
                    JÜPİTER · 5.2 AU
                  </text>
                </g>

                {/* Asteroid Belt */}
                <ellipse
                  cx="380"
                  cy="260"
                  rx="150"
                  ry="100"
                  fill="none"
                  stroke="rgba(22,22,21,0.22)"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                />

                {/* Inner Terrestrial Orbits (Rotating Harmonically with Scroll) */}
                <g transform={`rotate(${innerOrbitDeg.toFixed(2)} 380 260)`}>
                  {/* Mars */}
                  <ellipse cx="380" cy="260" rx="122" ry="82" fill="none" stroke="rgba(22,22,21,0.22)" strokeWidth="1" />
                  <circle cx="486" cy="218" r="4.5" fill="#9B3D2B" />

                  {/* Earth (01 AU Highlight) */}
                  <ellipse cx="380" cy="260" rx="94" ry="63" fill="none" stroke="#1E3A5F" strokeWidth="1.15" />
                  <circle cx="302" cy="224" r="5.5" fill="#1E3A5F" />
                  <circle cx="302" cy="224" r="10" fill="none" stroke="rgba(30,58,95,0.35)" strokeWidth="1" />
                  <text x="234" y="212" fill="#1E3A5F" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">
                    DÜNYA · 01 AU
                  </text>

                  {/* Venus */}
                  <ellipse cx="380" cy="260" rx="68" ry="46" fill="none" stroke="rgba(22,22,21,0.18)" strokeWidth="1" />
                  <circle cx="436" cy="286" r="4" fill="#A68A64" />

                  {/* Mercury */}
                  <ellipse cx="380" cy="260" rx="44" ry="30" fill="none" stroke="rgba(22,22,21,0.18)" strokeWidth="1" />
                  <circle cx="352" cy="283" r="3" fill="#5C5852" />
                </g>

                {/* Sun Core */}
                <circle cx="380" cy="260" r="24" fill="rgba(200,155,80,0.14)" />
                <circle cx="380" cy="260" r="15" fill="#161615" />
                <circle cx="380" cy="260" r="7" fill="#F4F0E8" />
              </svg>
            </div>

            <div className="mt-4 font-mono-ds text-[10px] uppercase tracking-[0.22em] text-[#78736A]">
              KAYDIRMA SENKRONİZASYONU AKTİF · AÇISAL KAYMA {innerOrbitDeg.toFixed(1)}°
            </div>
          </div>
        </section>

        {/* SAHNE 03 — TEKNİK KESİT & İÇ YAPI DİYAGRAMI (BLUEPRINT X-RAY) */}
        <section className="border-t border-[rgba(22,22,21,0.12)] py-24 md:py-28 px-6 md:px-14">
          <div className="max-w-[1160px] mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="font-mono-ds text-[11px] uppercase tracking-[0.22em] text-[#78736A]">
                  SAHNE 03 · BLUEPRINT X-RAY KESİT
                </div>
                <h2 className="font-display text-[36px] sm:text-[52px] font-light tracking-[-0.03em] leading-[1.05] mt-2">
                  GÜNEŞ SİSTEMİ ·{' '}
                  <span className="font-mono-ds font-medium text-[#1E3A5F]">01 AU</span>
                </h2>
              </div>

              {/* Clickable Layer Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {SOLAR_LAYERS.map((layer) => {
                  const active = layer.id === activeLayer;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      className={`px-3.5 py-1.5 rounded-full font-mono-ds text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161615] text-[#F4F0E8] border-[#161615]'
                          : 'bg-transparent text-[#4E4B45] border-[rgba(22,22,21,0.22)] hover:border-[#161615]'
                      }`}
                    >
                      {layer.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technical 1px Ink Cross-Section Diagram + Active Layer Readout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex justify-center">
                <svg
                  viewBox="0 0 560 340"
                  className="w-full max-w-[560px] h-auto"
                  role="img"
                  aria-label="Güneş iç yapı katmanları ve yörünge eksantrikliği kesit diyagramı"
                >
                  {/* Eccentricity Reference Ellipse */}
                  <ellipse
                    cx="290"
                    cy="170"
                    rx="252"
                    ry="136"
                    fill="none"
                    stroke="rgba(22,22,21,0.16)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Axis Lines */}
                  <line x1="20" y1="170" x2="540" y2="170" stroke="rgba(22,22,21,0.14)" strokeWidth="1" />
                  <line x1="230" y1="14" x2="230" y2="326" stroke="rgba(22,22,21,0.14)" strokeWidth="1" />

                  {/* Concentric Clickable Cutaway Rings */}
                  {[...SOLAR_LAYERS].reverse().map((layer) => {
                    const isSel = layer.id === activeLayer;
                    return (
                      <circle
                        key={layer.id}
                        cx="230"
                        cy="170"
                        r={layer.svgRadius}
                        onClick={() => setActiveLayer(layer.id)}
                        className="cursor-pointer transition-all duration-300"
                        fill={
                          isSel
                            ? 'rgba(30, 58, 95, 0.14)'
                            : layer.id === 'cekirdek'
                            ? 'rgba(22, 22, 21, 0.08)'
                            : 'rgba(244, 240, 232, 0.55)'
                        }
                        stroke={isSel ? '#1E3A5F' : '#161615'}
                        strokeWidth={isSel ? '1.6' : '1'}
                        strokeDasharray={layer.id === 'korona' ? '3 3' : undefined}
                      />
                    );
                  })}

                  {/* Active Callout Pointer */}
                  <line
                    x1={230 + selectedLayer.svgRadius * 0.72}
                    y1={170 - selectedLayer.svgRadius * 0.68}
                    x2="412"
                    y2="78"
                    stroke="#161615"
                    strokeWidth="1"
                  />
                  <circle
                    cx={230 + selectedLayer.svgRadius * 0.72}
                    cy={170 - selectedLayer.svgRadius * 0.68}
                    r="3.5"
                    fill="#1E3A5F"
                  />
                  <text x="418" y="74" fill="#161615" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="600">
                    {selectedLayer.label.toUpperCase()}
                  </text>
                  <text x="418" y="90" fill="#78736A" fontSize="9.5" fontFamily="JetBrains Mono">
                    {selectedLayer.temp}
                  </text>

                  {/* Eccentricity Aphelion / Perihelion Markers */}
                  <text x="456" y="164" fill="#78736A" fontSize="9" fontFamily="JetBrains Mono">
                    AFEL · 1.017 AU
                  </text>
                  <text x="26" y="164" fill="#78736A" fontSize="9" fontFamily="JetBrains Mono">
                    PERİHEL · 0.983 AU
                  </text>
                </svg>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[rgba(22,22,21,0.12)] pt-8 lg:pt-0 lg:pl-10 space-y-5">
                <div className="font-mono-ds text-[11px] uppercase tracking-[0.2em] text-[#1E3A5F]">
                  SEÇİLİ KATMAN · {selectedLayer.radius}
                </div>
                <h3 className="font-serif-ds italic text-[38px] leading-none text-[#161615]">
                  {selectedLayer.label}
                </h3>
                <p className="text-[15px] text-[#4E4B45] leading-relaxed">
                  {selectedLayer.detail}
                </p>
                <div className="pt-4 border-t border-[rgba(22,22,21,0.12)] flex items-baseline justify-between">
                  <span className="font-mono-ds text-[11px] uppercase tracking-[0.16em] text-[#78736A]">
                    SICAKLIK EŞİĞİ
                  </span>
                  <span className="font-mono-ds text-[18px] font-medium text-[#161615]">
                    {selectedLayer.temp}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SAHNE 04 — İKİ SÜTUNLU TEKNİK ÖZELLİK TABLOSU (EDITORIAL SPEC GRID) */}
        <section className="border-t border-[rgba(22,22,21,0.12)] py-24 px-6 md:px-14">
          <div className="max-w-[1160px] mx-auto space-y-10">
            <div className="font-mono-ds text-[11px] uppercase tracking-[0.22em] text-[#78736A]">
              SAHNE 04 · TEMEL ASTROFİZİK VERİLERİ
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
              {[
                { label: 'Yörünge Hızı', value: '29.78 km/s', note: 'Dünya ortalama yörünge hızı' },
                { label: 'Işık Süresi', value: '8 dk 20 sn', note: 'Güneş fotosferinden 1 AU mesafe' },
                { label: 'Ortalama Mesafe', value: '149.6 Milyon km', note: '1 Astronomik Birim (01 AU)' },
                { label: 'Kütle Oranı', value: '%99.86 Güneş', note: 'Toplam sistem kütlesindeki pay' },
                { label: 'Sistem Kaçış Hızı', value: '42.1 km/s', note: '1 AU noktasında heliocentrik eşik' },
                { label: 'Eksen Eğikliği', value: '23.44°', note: 'Mevsimsel döngü referans açısı' },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="py-6 border-b border-[rgba(22,22,21,0.12)] flex items-baseline justify-between gap-4"
                >
                  <div>
                    <div className="text-[15px] font-medium text-[#161615]">{spec.label}</div>
                    <div className="text-[12px] text-[#78736A] mt-0.5">{spec.note}</div>
                  </div>
                  <div className="font-mono-ds text-[18px] sm:text-[20px] font-medium text-[#161615] text-right whitespace-nowrap">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SAHNE 05 — 4:5 GÖRSEL VİTRİN & AÇILIR KEŞİF AKORDEONU */}
        <section className="border-t border-[rgba(22,22,21,0.12)] py-24 md:py-32 px-6 md:px-14">
          <div className="max-w-[820px] mx-auto space-y-14">
            {/* Centered 4:5 Editorial Eclipse / Planet Frame */}
            <div className="space-y-5 text-center">
              <div className="mx-auto max-w-[420px] aspect-[4/5] rounded-[20px] overflow-hidden relative bg-[#0B0E14] border border-[rgba(22,22,21,0.16)] flex items-center justify-center">
                <svg
                  viewBox="0 0 400 500"
                  className="w-full h-full"
                  role="img"
                  aria-label="Tam tutulma ve gezegen yörüngesi editoryal illüstrasyonu"
                >
                  <defs>
                    <radialGradient id="eclipseGlow" cx="50%" cy="46%" r="44%">
                      <stop offset="0%" stopColor="#F4F0E8" stopOpacity="0.95" />
                      <stop offset="48%" stopColor="#1E3A5F" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#08090C" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="400" height="500" fill="#08090C" />
                  <circle cx="200" cy="230" r="145" fill="url(#eclipseGlow)" />
                  {/* Corona Rings */}
                  <circle cx="200" cy="230" r="118" fill="none" stroke="rgba(244,240,232,0.22)" strokeWidth="1" />
                  <circle cx="200" cy="230" r="94" fill="none" stroke="rgba(244,240,232,0.35)" strokeWidth="1" strokeDasharray="3 4" />
                  {/* Dark Eclipse Disk */}
                  <circle cx="200" cy="230" r="76" fill="#08090C" stroke="#F4F0E8" strokeWidth="1.2" />
                  {/* Fine Latitude Hairline */}
                  <line x1="40" y1="230" x2="360" y2="230" stroke="rgba(244,240,232,0.16)" strokeWidth="1" />
                  <text
                    x="200"
                    y="440"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="JetBrains Mono"
                    letterSpacing="3"
                  >
                    TOTAL ECLIPSE · CORONA STUDY
                  </text>
                </svg>
              </div>

              <p className="text-[15px] text-[#4E4B45] max-w-md mx-auto leading-relaxed">
                Tutulma anında fotosferin perdelenmesiyle görünür hâle gelen güneş tacı, gezegenler
                arası manyetik alanın başlangıç sınırını çizer.
              </p>
            </div>

            {/* Interactive + / − Editorial Accordion */}
            <div className="border-t border-[rgba(22,22,21,0.14)]">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className="border-b border-[rgba(22,22,21,0.14)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                      className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div>
                        <div className="font-mono-ds text-[10px] uppercase tracking-[0.2em] text-[#78736A]">
                          {item.meta}
                        </div>
                        <div className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#161615] mt-1">
                          {item.title}
                        </div>
                      </div>
                      <span className="w-9 h-9 rounded-full border border-[rgba(22,22,21,0.18)] flex items-center justify-center text-[#161615] shrink-0 group-hover:bg-[#161615] group-hover:text-[#F4F0E8] transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.5} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-7 pr-12 text-[15px] text-[#4E4B45] leading-relaxed">
                        {item.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          PERDE 3 · SAHNE 06 — KARANLIK YÖRÜNGE KAPANIŞI (#08090C)
          ===================================================================== */}
      <section className="relative bg-[#08090C] text-[#F4F0E8] pt-28 pb-20 px-6 md:px-14 overflow-hidden">
        {/* Giant Transparent Background Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-semibold tracking-[0.14em] text-[22vw] leading-none text-[#F4F0E8]/[0.05] whitespace-nowrap"
        >
          KOZMOS
        </div>

        {/* Planet Horizon Silhouette Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-auto opacity-85"
        >
          <defs>
            <linearGradient id="horizonRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#08090C" />
              <stop offset="50%" stopColor="#6084B0" />
              <stop offset="100%" stopColor="#08090C" />
            </linearGradient>
          </defs>
          <path
            d="M -60 240 Q 720 40 1500 240 Z"
            fill="#0A0D13"
            stroke="url(#horizonRim)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] mx-auto text-center space-y-8">
          <div className="font-mono-ds text-[11px] uppercase tracking-[0.24em] text-[#94A3B8]">
            PERDE 03 · GECE YÖRÜNGESİ KAPANIŞI
          </div>
          <h2 className="font-display text-[36px] sm:text-[54px] font-light tracking-[-0.03em] leading-[1.06] text-[#F4F0E8]">
            Sonsuz yörüngede{' '}
            <span className="font-serif-ds italic font-normal text-[#B6C7DC]">
              yeni bir başlangıç.
            </span>
          </h2>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F0E8] text-[#08090C] text-[13px] font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
              <span>Yukarı Başa Dön</span>
            </button>
            <CopyRulesButton concept="yorunge" forceDark />
          </div>
        </div>
      </section>
    </div>
  );
};
