import React, { useState } from 'react';
import { Crosshair, Radio, Shield } from 'lucide-react';

interface LogEntry {
  ts: string;
  source: string;
  message: string;
  tone: 'signal' | 'amber' | 'neutral';
}

const INITIAL_LOGS: LogEntry[] = [
  {
    ts: '22:30:04',
    source: 'C4ISR',
    message: 'Faz dizili radar kalibrasyonu doğrulandı (Δθ < 0.02°).',
    tone: 'signal',
  },
  {
    ts: '22:30:19',
    source: 'TRK-04',
    message: 'Hedef A-714 kinematik kilit aktif · 18.420 ft · 412 kt.',
    tone: 'signal',
  },
  {
    ts: '22:30:44',
    source: 'CAD-MES',
    message: 'Türbin gövde flanşı Eksen-B sapması: +0.013 mm.',
    tone: 'amber',
  },
];

export const SavunmaPage: React.FC = () => {
  const [mode, setMode] = useState<'radar' | 'cad'>('radar');
  const [switches, setSwitches] = useState({
    iff: true,
    datalink: true,
    thermal: false,
    interlock: true,
  });
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

  const toggle = (key: keyof typeof switches, label: string) => {
    setSwitches((prev) => {
      const next = !prev[key];
      const now = new Date();
      const ts = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      setLogs((curr) => [
        {
          ts,
          source: 'CTRL',
          message: `${label} → ${next ? 'AKTİF' : 'BEKLEMEDE'}`,
          tone: (key === 'interlock' && !next ? 'amber' : 'signal') as LogEntry['tone'],
        },
        ...curr,
      ].slice(0, 6));
      return { ...prev, [key]: next };
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 pt-14 md:pt-20 pb-8 space-y-12">
      {/* Apple Watch Ultra / Mac Pro Dark Titanium Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E58517]/15 text-[#E58517] text-[12px] font-medium">
          <Radio className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>AEGIS C4ISR · Titanium Telemetry</span>
        </div>

        <h1 className="font-display text-[48px] sm:text-[64px] md:text-[72px] apple-headline text-[#F5F5F7] font-semibold">
          Milisaniye hassasiyetinde{' '}
          <span className="text-[#E58517]">komuta.</span>
        </h1>

        <p className="text-[18px] sm:text-[21px] apple-subhead text-[#A1A1A6] max-w-2xl mx-auto">
          Sıfır gürültülü koyu titanyum çalışma alanı. Gerçek zamanlı radar izi,
          mikron düzeyinde CAD tolerans doğrulaması ve anlık donanım kilidi.
        </p>

        {/* Floating Apple Mode Pill Switcher */}
        <div className="pt-2 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#1C1C1F] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setMode('radar')}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                mode === 'radar'
                  ? 'bg-[#F5F5F7] text-[#1D1D1F]'
                  : 'text-[#A1A1A6] hover:text-white'
              }`}
            >
              Radar & C4ISR
            </button>
            <button
              type="button"
              onClick={() => setMode('cad')}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                mode === 'cad'
                  ? 'bg-[#F5F5F7] text-[#1D1D1F]'
                  : 'text-[#A1A1A6] hover:text-white'
              }`}
            >
              CAD Tolerans Şeması
            </button>
          </div>
        </div>
      </section>

      {/* Centerpiece Dark Titanium Viewport Bento */}
      <section className="relative rounded-[28px] bg-[#141416] border border-white/[0.08] overflow-hidden">
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#F5F5F7]">
            <Crosshair className="w-4 h-4 text-[#E58517]" strokeWidth={1.75} />
            <span>{mode === 'radar' ? 'Kuzey Sektör Faz Dizili Radar' : 'Türbin Gövde Flanşı · ISO-2768'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/12 text-[#2DD4BF] font-mono-ds text-[11px]">
              LINK-16 · 11.4 ms
            </span>
            <span className="px-3 py-1 rounded-full bg-white/[0.06] text-[#A1A1A6] font-mono-ds text-[11px]">
              9.42 GHz
            </span>
          </div>
        </div>

        <div className="titanium-dots p-6 md:p-10 flex items-center justify-center min-h-[360px]">
          {mode === 'radar' ? (
            <svg
              viewBox="0 0 680 310"
              className="w-full max-w-[680px] h-auto"
              role="img"
              aria-label="Taktik radar telemetri ekranı"
            >
              <circle cx="340" cy="155" r="134" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
              <circle cx="340" cy="155" r="92" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="340" cy="155" r="50" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
              <line x1="180" y1="155" x2="500" y2="155" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="340" y1="12" x2="340" y2="298" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <path
                d="M340,155 L435,60 A134,134 0 0,1 472,134 Z"
                fill={switches.thermal ? 'rgba(229,133,23,0.16)' : 'rgba(45,212,191,0.12)'}
                stroke={switches.thermal ? '#E58517' : '#2DD4BF'}
                strokeWidth="1.2"
              />
              {/* Track 1 */}
              <circle cx="272" cy="96" r="5" fill="#2DD4BF" />
              <circle cx="272" cy="96" r="11" fill="none" stroke="#2DD4BF" strokeOpacity="0.35" strokeWidth="1.2" />
              <text x="150" y="94" fill="#F5F5F7" fontSize="11" fontFamily="JetBrains Mono">
                A-714 · 412 KT
              </text>
              <text x="150" y="108" fill="#86868B" fontSize="9.5" fontFamily="JetBrains Mono">
                IFF MODE-5 NOMİNAL
              </text>
              {/* Track 2 */}
              <circle cx="418" cy="112" r="5.5" fill="#E58517" />
              <circle cx="418" cy="112" r="12" fill="none" stroke="#E58517" strokeOpacity="0.45" strokeWidth="1.2" />
              <text x="440" y="110" fill="#E58517" fontSize="11" fontFamily="JetBrains Mono">
                U-092 · ÖNCELİKLİ
              </text>
              <text x="440" y="124" fill="#A1A1A6" fontSize="9.5" fontFamily="JetBrains Mono">
                64.2 KM · FL240
              </text>
              <circle cx="340" cy="155" r="3.5" fill="#F5F5F7" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 680 310"
              className="w-full max-w-[680px] h-auto"
              role="img"
              aria-label="CAD parça tolerans şeması"
            >
              <rect x="180" y="64" width="320" height="182" rx="14" fill="#1C1C1F" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
              <circle cx="340" cy="155" r="58" fill="#000000" stroke="#2DD4BF" strokeWidth="1.5" />
              <circle cx="340" cy="155" r="38" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />
              {[
                [218, 98],
                [462, 98],
                [218, 212],
                [462, 212],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="10" fill="#000000" stroke="#E58517" strokeWidth="1.4" />
              ))}
              <text x="292" y="46" fill="#E58517" fontSize="11" fontFamily="JetBrains Mono">
                180.00 ±0.020 mm
              </text>
              <text x="304" y="159" fill="#2DD4BF" fontSize="11.5" fontFamily="JetBrains Mono">
                Ø42.00 H7
              </text>
            </svg>
          )}
        </div>
      </section>

      {/* Titanium Bento Bottom Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Spec Numbers Bento */}
        <div className="lg:col-span-4 rounded-[28px] bg-[#141416] border border-white/[0.08] p-7 flex flex-col justify-between space-y-6">
          <div className="text-[12px] font-medium text-[#A1A1A6]">Sistem Telemetrisi</div>
          <div className="space-y-5">
            <div>
              <div className="text-[44px] font-semibold tracking-[-0.04em] text-[#F5F5F7] leading-none">
                11.4<span className="text-[20px] text-[#2DD4BF] ml-1">ms</span>
              </div>
              <div className="text-[13px] text-[#86868B] mt-1.5">Uçtan uca şifreli paket gecikmesi</div>
            </div>
            <div className="pt-4 border-t border-white/[0.07]">
              <div className="text-[44px] font-semibold tracking-[-0.04em] text-[#F5F5F7] leading-none">
                ±0.015<span className="text-[20px] text-[#E58517] ml-1">mm</span>
              </div>
              <div className="text-[13px] text-[#86868B] mt-1.5">Aktif eksen tolerans hassasiyeti</div>
            </div>
          </div>
        </div>

        {/* Apple Hardware Switches Bento */}
        <div className="lg:col-span-4 rounded-[28px] bg-[#141416] border border-white/[0.08] p-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#A1A1A6]">Donanım Kontrolleri</span>
            <Shield className="w-4 h-4 text-[#E58517]" strokeWidth={1.75} />
          </div>

          <div className="space-y-3">
            {[
              { key: 'iff' as const, label: 'IFF Mode-5 Sorgu' },
              { key: 'datalink' as const, label: 'Link-16 Senkronizasyon' },
              { key: 'thermal' as const, label: 'IR Termal Katman' },
              { key: 'interlock' as const, label: 'Emniyet Kilidi' },
            ].map((item) => {
              const on = switches[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggle(item.key, item.label)}
                  className="w-full flex items-center justify-between py-2.5 px-3.5 rounded-[16px] bg-[#1C1C1F] hover:bg-[#242428] transition-colors cursor-pointer"
                >
                  <span className="text-[14px] font-medium text-[#F5F5F7]">
                    {item.label}
                  </span>
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors inline-flex items-center ${
                      on
                        ? item.key === 'interlock'
                          ? 'bg-[#2DD4BF]'
                          : 'bg-[#E58517]'
                        : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        on ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Telemetry Feed Bento */}
        <div className="lg:col-span-4 rounded-[28px] bg-[#141416] border border-white/[0.08] p-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#A1A1A6]">Canlı Olay Akışı</span>
            <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
          </div>
          <div className="space-y-3">
            {logs.map((entry, idx) => (
              <div
                key={`${entry.ts}-${idx}`}
                className="p-3 rounded-[16px] bg-[#1C1C1F] space-y-1"
              >
                <div className="flex items-center justify-between font-mono-ds text-[10px]">
                  <span
                    className={
                      entry.tone === 'amber' ? 'text-[#E58517]' : 'text-[#2DD4BF]'
                    }
                  >
                    {entry.source}
                  </span>
                  <span className="text-[#6E6E73]">{entry.ts}</span>
                </div>
                <div className="text-[12.5px] text-[#E5E5EA] leading-snug">
                  {entry.message}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
