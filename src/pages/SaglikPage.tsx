import React, { useState } from 'react';
import { Check, HeartPulse } from 'lucide-react';

interface ProtocolStep {
  id: string;
  time: string;
  title: string;
  owner: string;
  done: boolean;
}

interface LabMarker {
  id: string;
  category: 'biochem' | 'hema';
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  refLow: number;
  refHigh: number;
  status: 'Normal' | 'Sınırda' | 'Kritik';
}

const INITIAL_STEPS: ProtocolStep[] = [
  { id: '1', time: '08:15', title: 'Açlık Venöz Kan Örneklemesi', owner: 'Hem. Z. Akpınar', done: true },
  { id: '2', time: '09:40', title: 'Kardiyometabolik Biyobelirteç Analizi', owner: 'Bio. Dr. E. Tunç', done: true },
  { id: '3', time: '11:30', title: 'Klinik Karar Destek & Doz Kalibrasyonu', owner: 'Uzm. Dr. S. Karaca', done: false },
  { id: '4', time: '14:00', title: '12 Derivasyonlu Kontrol EKG', owner: 'Kardiyoloji Ünitesi', done: false },
];

const LAB_MARKERS: LabMarker[] = [
  { id: 'hba1c', category: 'biochem', name: 'HbA1c', value: 5.4, unit: '%', min: 3.5, max: 9.0, refLow: 4.0, refHigh: 5.6, status: 'Normal' },
  { id: 'hscrp', category: 'biochem', name: 'hs-CRP', value: 6.8, unit: 'mg/L', min: 0, max: 10, refLow: 0, refHigh: 3.0, status: 'Kritik' },
  { id: 'ldl', category: 'biochem', name: 'LDL Kolesterol', value: 118, unit: 'mg/dL', min: 40, max: 200, refLow: 50, refHigh: 100, status: 'Sınırda' },
  { id: 'egfr', category: 'biochem', name: 'eGFR', value: 96, unit: 'mL/dk', min: 30, max: 130, refLow: 90, refHigh: 125, status: 'Normal' },
  { id: 'hgb', category: 'hema', name: 'Hemoglobin', value: 14.2, unit: 'g/dL', min: 9.0, max: 19.0, refLow: 12.0, refHigh: 16.0, status: 'Normal' },
  { id: 'wbc', category: 'hema', name: 'Lökosit (WBC)', value: 11.4, unit: '10³/µL', min: 2.0, max: 16.0, refLow: 4.0, refHigh: 10.5, status: 'Sınırda' },
  { id: 'plt', category: 'hema', name: 'Trombosit', value: 248, unit: '10³/µL', min: 100, max: 500, refLow: 150, refHigh: 400, status: 'Normal' },
];

export const SaglikPage: React.FC = () => {
  const [steps, setSteps] = useState<ProtocolStep[]>(INITIAL_STEPS);
  const [panel, setPanel] = useState<'biochem' | 'hema'>('biochem');

  const toggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s))
    );
  };

  const markers = LAB_MARKERS.filter((m) => m.category === panel);

  return (
    <div className="max-w-[1200px] mx-auto px-5 pt-14 md:pt-20 pb-8 space-y-12">
      {/* Apple Health Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--ds-accent-subtle)] text-[var(--ds-accent)] text-[12px] font-medium">
          <HeartPulse className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Denek #TR-4092 · Ayşe Yılmaz · Protokol BIO-K14</span>
        </div>

        <h1 className="text-[46px] sm:text-[62px] md:text-[70px] apple-headline font-semibold text-[var(--ds-text)]">
          Biyometrik netlik.{' '}
          <span className="text-[var(--ds-accent)]">Klinik dinginlik.</span>
        </h1>

        <p className="text-[18px] sm:text-[21px] apple-subhead text-[var(--ds-text-secondary)] max-w-2xl mx-auto">
          Vital ölçümler, laboratuvar referans bantları ve klinik protokol adımları
          göz yormayan porselen yüzeylerde tek bakışta okunur.
        </p>
      </section>

      {/* Apple Health Vital Bento Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'İstirahat Nabzı', value: '68', unit: 'bpm', note: 'Normal sinüs ritmi', color: 'text-[#E11D48]' },
          { label: 'Kan Basıncı', value: '118/76', unit: 'mmHg', note: 'Optimal aralık', color: 'text-[#0F766E]' },
          { label: 'Oksijen (SpO₂)', value: '98.6', unit: '%', note: 'Stabil satürasyon', color: 'text-[#0369A1]' },
          { label: 'Vücut Isısı', value: '36.7', unit: '°C', note: 'Son ölçüm 10:45', color: 'text-[#0F766E]' },
        ].map((v) => (
          <div
            key={v.label}
            className="bg-white rounded-[24px] p-6 border border-black/[0.04] space-y-3"
          >
            <div className="text-[13px] font-medium text-[var(--ds-text-muted)]">
              {v.label}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-[36px] font-semibold tracking-[-0.04em] leading-none ${v.color}`}>
                {v.value}
              </span>
              <span className="text-[13px] font-mono-ds text-[var(--ds-text-muted)]">
                {v.unit}
              </span>
            </div>
            <div className="text-[12px] text-[var(--ds-text-secondary)]">{v.note}</div>
          </div>
        ))}
      </section>

      {/* Main Two-Column Apple Health Bento */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 5 Cols: Interactive Clinical Protocol */}
        <div className="lg:col-span-5 bg-white rounded-[28px] p-7 border border-black/[0.04] space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-[var(--ds-text)]">
              Klinik Protokol
            </h2>
            <span className="px-3 py-1 rounded-full bg-[var(--ds-accent-subtle)] text-[var(--ds-accent)] font-mono-ds text-[11px] font-semibold">
              {steps.filter((s) => s.done).length} / {steps.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleStep(step.id)}
                className="w-full text-left p-4 rounded-[20px] bg-[#F6F9F8] hover:bg-[#EDF3F1] transition-colors flex items-start gap-3.5 cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-6 h-6 rounded-full shrink-0 inline-flex items-center justify-center transition-colors ${
                    step.done
                      ? 'bg-[var(--ds-accent)] text-white'
                      : 'border-2 border-[var(--ds-border-strong)] bg-white'
                  }`}
                >
                  {step.done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-ds text-[11px] text-[var(--ds-text-muted)]">
                      {step.time}
                    </span>
                    <span className="text-[11px] text-[var(--ds-text-muted)]">
                      {step.owner}
                    </span>
                  </div>
                  <div
                    className={`text-[14px] font-semibold mt-0.5 ${
                      step.done
                        ? 'text-[var(--ds-text-muted)] line-through'
                        : 'text-[var(--ds-text)]'
                    }`}
                  >
                    {step.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right 7 Cols: Apple Health Reference Range Capsules */}
        <div className="lg:col-span-7 bg-white rounded-[28px] p-7 border border-black/[0.04] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-[var(--ds-text)]">
                Laboratuvar Referans Bantları
              </h2>
              <p className="text-[13px] text-[var(--ds-text-muted)] mt-0.5">
                hs-CRP değeri (6.8 mg/L) üst sınırın üzerinde izleniyor.
              </p>
            </div>

            <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-[#F6F9F8]">
              {[
                { id: 'biochem' as const, label: 'Biyokimya' },
                { id: 'hema' as const, label: 'Hematoloji' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPanel(t.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    panel === t.id
                      ? 'bg-white text-[var(--ds-accent)]'
                      : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {markers.map((m) => {
              const span = m.max - m.min;
              const pct = (v: number) => Math.max(3, Math.min(97, ((v - m.min) / span) * 100));
              const refStart = pct(m.refLow);
              const refWidth = Math.max(6, pct(m.refHigh) - refStart);
              const valPos = pct(m.value);
              const dotColor =
                m.status === 'Kritik'
                  ? '#E11D48'
                  : m.status === 'Sınırda'
                  ? '#D97706'
                  : '#0F766E';

              return (
                <div
                  key={m.id}
                  className={`p-4 rounded-[20px] ${
                    m.status === 'Kritik' ? 'bg-[#FFF1F2]' : 'bg-[#F6F9F8]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <div>
                      <span className="text-[15px] font-semibold text-[var(--ds-text)]">
                        {m.name}
                      </span>
                      <span className="ml-2 font-mono-ds text-[11px] text-[var(--ds-text-muted)]">
                        Ref {m.refLow}–{m.refHigh} {m.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-ds text-[16px] font-semibold text-[var(--ds-text)]">
                        {m.value}{' '}
                        <span className="text-[11px] font-normal text-[var(--ds-text-muted)]">
                          {m.unit}
                        </span>
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          m.status === 'Kritik'
                            ? 'bg-[#E11D48] text-white'
                            : m.status === 'Sınırda'
                            ? 'bg-[#FEF3C7] text-[#B45309]'
                            : 'bg-[#E6F4F1] text-[#0F766E]'
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                  </div>

                  {/* Smooth Apple Health Capsule Range Track */}
                  <svg viewBox="0 0 500 24" className="w-full h-6 overflow-visible">
                    <rect x="0" y="7" width="500" height="10" rx="5" fill="#E5ECEA" />
                    <rect
                      x={refStart * 5}
                      y="7"
                      width={refWidth * 5}
                      height="10"
                      rx="5"
                      fill="#99F6E4"
                    />
                    <circle
                      cx={valPos * 5}
                      cy="12"
                      r="7"
                      fill={dotColor}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
