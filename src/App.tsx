import React, { useEffect, useState } from 'react';
import { CONCEPT_LIST, ConceptId, DESIGN_SYSTEMS } from './themes/registry';
import { CopyRulesButton } from './themes/primitives';
import { KurumsalPage } from './pages/KurumsalPage';
import { SavunmaPage } from './pages/SavunmaPage';
import { EkonomiPage } from './pages/EkonomiPage';
import { SaglikPage } from './pages/SaglikPage';
import { StudyoPage } from './pages/StudyoPage';

export const App: React.FC = () => {
  const [activeConcept, setActiveConcept] = useState<ConceptId>('kurumsal');
  const meta = DESIGN_SYSTEMS[activeConcept];
  const isDark = activeConcept === 'savunma';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeConcept);
  }, [activeConcept]);

  return (
    <div
      data-theme={activeConcept}
      className="min-h-screen flex flex-col bg-[var(--ds-bg)] text-[var(--ds-text)] font-sans-ds transition-colors duration-300"
    >
      {/* Frosted Translucent Navigation Bar */}
      <nav
        aria-label="Konsept Değiştirici"
        className={`sticky top-0 z-50 backdrop-blur-2xl saturate-180 border-b transition-colors duration-300 ${
          isDark
            ? 'bg-black/75 border-white/[0.08]'
            : 'bg-[var(--ds-bg)]/80 border-black/[0.06]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 h-[54px] flex items-center justify-between gap-4">
          {/* Minimal Studio Mark */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: 'var(--ds-accent)' }}
            />
            <span className="text-[13px] font-semibold tracking-[-0.02em]">
              SCStudio Vault
            </span>
          </div>

          {/* Centered Segmented Pill Switcher */}
          <div
            className={`flex items-center gap-0.5 p-1 rounded-full overflow-x-auto ${
              isDark ? 'bg-white/[0.08]' : 'bg-black/[0.05]'
            }`}
          >
            {CONCEPT_LIST.map((item) => {
              const isActive = item.id === activeConcept;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveConcept(item.id)}
                  className={`px-3.5 py-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-[#F5F5F7] text-[#1D1D1F]'
                        : 'bg-white text-[#1D1D1F]'
                      : isDark
                      ? 'text-[#A1A1A6] hover:text-white'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>

          {/* Right Copy Rules Pill */}
          <div className="shrink-0 hidden sm:block">
            <CopyRulesButton concept={activeConcept} compact />
          </div>
        </div>
      </nav>

      {/* Active Showcase */}
      <main className="flex-1">
        {activeConcept === 'kurumsal' && <KurumsalPage />}
        {activeConcept === 'savunma' && <SavunmaPage />}
        {activeConcept === 'ekonomi' && <EkonomiPage />}
        {activeConcept === 'saglik' && <SaglikPage />}
        {activeConcept === 'yorunge' && <StudyoPage />}
      </main>

      {/* Minimal Spec Footer */}
      <footer
        className={`${activeConcept === 'yorunge' ? 'mt-0 bg-[#08090C] border-white/[0.08] text-[#94A3B8]' : 'mt-16'} border-t ${
          isDark ? 'border-white/[0.08]' : 'border-black/[0.06]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[var(--ds-text-muted)]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-medium text-[var(--ds-text-secondary)]">
              {meta.name} · {meta.subtitle}
            </span>
            <span>·</span>
            <span className="font-mono-ds text-[11px]">
              /design-systems/{meta.mdFilename}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {meta.swatches.map((s) => (
              <span
                key={s.hex}
                title={`${s.label}: ${s.hex}`}
                className={`w-3.5 h-3.5 rounded-full border ${
                  isDark ? 'border-white/20' : 'border-black/15'
                }`}
                style={{ backgroundColor: s.hex }}
              />
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
