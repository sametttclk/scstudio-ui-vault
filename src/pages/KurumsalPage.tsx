import React, { useState } from 'react';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';

interface ProgramItem {
  code: string;
  title: string;
  division: string;
  budget: string;
  progress: number;
  status: 'Onaylandı' | 'İncelemede' | 'Revizyon';
  summary: string;
}

const INITIAL_PROGRAMS: ProgramItem[] = [
  {
    code: 'PRJ-041',
    title: 'Marmara Enerji İletim Koridoru',
    division: 'Altyapı Mühendisliği',
    budget: '€14.8M',
    progress: 78,
    status: 'Onaylandı',
    summary: 'Yüksek gerilim hatlarının yer altına alınması ve akıllı şebeke geçişi.',
  },
  {
    code: 'PRJ-047',
    title: 'Ankara Ar-Ge Kampüsü Faz II',
    division: 'Mimari & Statik',
    budget: '€8.4M',
    progress: 52,
    status: 'İncelemede',
    summary: 'Sıfır karbon laboratuvar blokları ve sismik izolatörlü taşıyıcı sistem.',
  },
  {
    code: 'PRJ-053',
    title: 'Ege Liman Otonom Lojistik',
    division: 'Endüstriyel Sistemler',
    budget: '€21.1M',
    progress: 34,
    status: 'İncelemede',
    summary: 'Elektrikli vinç otomasyonu ve gerçek zamanlı konteyner yönlendirme.',
  },
  {
    code: 'PRJ-058',
    title: 'Su Geri Kazanım & Arıtma Tesisi',
    division: 'Çevre Mühendisliği',
    budget: '€6.3M',
    progress: 91,
    status: 'Onaylandı',
    summary: 'Endüstriyel kapalı devre su döngüsü ile yıllık %64 tasarruf hedefi.',
  },
];

export const KurumsalPage: React.FC = () => {
  const [programs, setPrograms] = useState<ProgramItem[]>(INITIAL_PROGRAMS);
  const [selectedCode, setSelectedCode] = useState('PRJ-047');
  const [filter, setFilter] = useState<'Tümü' | 'İncelemede' | 'Onaylandı'>('Tümü');
  const [lastAction, setLastAction] = useState<string | null>(null);

  const selected =
    programs.find((p) => p.code === selectedCode) ?? programs[0];

  const visiblePrograms =
    filter === 'Tümü' ? programs : programs.filter((p) => p.status === filter);

  const updateStatus = (status: 'Onaylandı' | 'Revizyon') => {
    setPrograms((prev) =>
      prev.map((p) => (p.code === selected.code ? { ...p, status } : p))
    );
    setLastAction(`${selected.title} — "${status}" olarak işlendi.`);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 pt-14 md:pt-20 pb-8 space-y-16">
      {/* Editorial Light Architectural Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--ds-accent-subtle)] text-[var(--ds-accent)] text-[12px] font-medium">
          <span>Kadim Mühendislik</span>
          <span>·</span>
          <span>Q4 2026 Yönetim Portföyü</span>
        </div>

        <h1 className="font-display text-[48px] sm:text-[64px] md:text-[74px] display-headline text-[var(--ds-text)] font-normal">
          Mimari disiplin.{' '}
          <span className="italic text-[var(--ds-accent)]">Stratejik</span> kesinlik.
        </h1>

        <p className="text-[18px] sm:text-[21px] display-subhead text-[var(--ds-text-secondary)] max-w-2xl mx-auto font-normal">
          Sermaye taahhütlerini, mühendislik ilerlemesini ve yönetim kurulu kararlarını
          gürültüsüz tek bir editoryal akışta birleştirin.
        </p>

        {/* Monumental Borderless Metrics */}
        <div className="pt-6 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: '€62.3M', label: 'Aktif portföy hacmi' },
            { value: '98.4%', label: 'Bütçe disiplin oranı' },
            { value: '2.1 gün', label: 'Ortalama onay süresi' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.04em] text-[var(--ds-text)]">
                {stat.value}
              </div>
              <div className="text-[13px] text-[var(--ds-text-muted)] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architectural Bento Showcase Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Pure White Architectural Portfolio Bento */}
        <div className="lg:col-span-7 bg-[var(--ds-surface-elevated)] rounded-[28px] p-7 sm:p-8 border border-black/[0.05] flex flex-col justify-between space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[12px] font-medium text-[var(--ds-text-muted)]">
                Stratejik Programlar
              </div>
              <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[var(--ds-text)] mt-0.5">
                Operasyon Vitrini
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--ds-surface)]">
              {(['Tümü', 'İncelemede', 'Onaylandı'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    filter === tab
                      ? 'bg-white text-[var(--ds-text)]'
                      : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {visiblePrograms.map((item) => {
              const isSelected = item.code === selected.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedCode(item.code)}
                  className={`w-full text-left p-4 rounded-[20px] transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[var(--ds-surface)] ring-1 ring-[var(--ds-accent)]/25'
                      : 'hover:bg-[var(--ds-bg)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-ds text-[11px] text-[var(--ds-text-muted)]">
                        {item.code}
                      </span>
                      <span className="text-[12px] text-[var(--ds-text-muted)]">
                        · {item.division}
                      </span>
                    </div>
                    <div className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--ds-text)] mt-0.5 truncate">
                      {item.title}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right hidden sm:block">
                      <div className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--ds-text)]">
                        {item.budget}
                      </div>
                      <div className="text-[11px] text-[var(--ds-text-muted)]">
                        %{item.progress} tamamlandı
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-medium ${
                        item.status === 'Onaylandı'
                          ? 'bg-[var(--ds-positive-bg)] text-[var(--ds-positive)]'
                          : item.status === 'Revizyon'
                          ? 'bg-[var(--ds-danger-bg)] text-[var(--ds-danger)]'
                          : 'bg-[var(--ds-warning-bg)] text-[var(--ds-warning)]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 Cols: Deep Petrol Executive Decision Bento */}
        <div className="lg:col-span-5 bg-[#142922] text-[#F8F7F4] rounded-[28px] p-7 sm:p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#9BB7AD]">
                Yönetim Kurulu Karar Masası
              </span>
              <span className="font-mono-ds text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-[#D7E6E0]">
                {selected.code}
              </span>
            </div>

            <h3 className="font-display text-[32px] leading-[1.1] text-white font-normal">
              {selected.title}
            </h3>

            <p className="text-[14px] leading-relaxed text-[#B6C9C2]">
              {selected.summary}
            </p>

            {/* Clean Progress Bar */}
            <div className="pt-2 space-y-2">
              <div className="flex justify-between text-[12px] text-[#B6C9C2]">
                <span>Fiziksel Gerçekleşme</span>
                <span className="font-mono-ds text-white">%{selected.progress}</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#6EE7B7] transition-all duration-300"
                  style={{ width: `${selected.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between py-4 border-t border-white/10">
              <span className="text-[13px] text-[#9BB7AD]">Taahhüt Bütçesi</span>
              <span className="text-[28px] font-semibold tracking-[-0.03em] text-white">
                {selected.budget}
              </span>
            </div>

            {lastAction && (
              <div className="text-[12px] px-3.5 py-2 rounded-[14px] bg-white/10 text-[#D7E6E0]">
                {lastAction}
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateStatus('Onaylandı')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-[#F8F7F4] text-[#142922] text-[13px] font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>Onayla</span>
              </button>
              <button
                type="button"
                onClick={() => updateStatus('Revizyon')}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-white/10 text-white text-[13px] font-medium hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Revizyon</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 3-Column Editorial Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            eyebrow: 'Sürdürülebilirlik',
            title: 'Karbon nötr şantiye standartları.',
            desc: 'Tüm yeni altyapı projelerinde %100 izlenebilir tedarik ve enerji raporlaması.',
          },
          {
            eyebrow: 'Yönetişim',
            title: 'Anlık bağımsız denetim izi.',
            desc: 'Her imza ve bütçe revizyonu ISO-27001 zaman damgasıyla arşivlenir.',
          },
          {
            eyebrow: 'Sermaye Verimliliği',
            title: 'Sıfır gecikmeli nakit akışı.',
            desc: 'Avrupa Yatırım Bankası uyumlu hakediş ve döviz riski yönetimi.',
          },
        ].map((card) => (
          <div
            key={card.eyebrow}
            className="bg-[var(--ds-surface)] rounded-[24px] p-6 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ds-accent)]">
                {card.eyebrow}
              </div>
              <h3 className="text-[19px] font-semibold tracking-[-0.025em] text-[var(--ds-text)] leading-snug">
                {card.title}
              </h3>
              <p className="text-[14px] text-[var(--ds-text-secondary)] leading-relaxed">
                {card.desc}
              </p>
            </div>
            <div className="pt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ds-accent)]">
              <span>Raporu incele</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
