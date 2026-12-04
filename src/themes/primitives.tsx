import React, { useState } from 'react';
import { Check, Copy, ChevronDown } from 'lucide-react';
import { ConceptId, DESIGN_SYSTEMS } from './registry';

/* ============================================================================
   ARCHITECTURAL PILL COPY RULES & TOKENS BUTTON
   ============================================================================ */
export const CopyRulesButton: React.FC<{
  concept: ConceptId;
  compact?: boolean;
  forceDark?: boolean;
}> = ({ concept, compact = false, forceDark = false }) => {
  const [open, setOpen] = useState(false);
  const [copiedMode, setCopiedMode] = useState<string | null>(null);
  const meta = DESIGN_SYSTEMS[concept];
  const isDark = forceDark || concept === 'savunma';

  const copyPayload = async (mode: 'all' | 'md' | 'css') => {
    const content =
      mode === 'md'
        ? meta.markdown
        : mode === 'css'
        ? meta.css
        : `${meta.markdown}\n\n---\n\n## CSS DESIGN TOKENS (${meta.cssFilename})\n\n\`\`\`css\n${meta.css}\n\`\`\``;

    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedMode(mode);
    setOpen(false);
    setTimeout(() => setCopiedMode(null), 2200);
  };

  return (
    <div className="relative inline-flex items-center">
      <div
        className={`inline-flex items-center rounded-full p-0.5 transition-colors ${
          isDark
            ? 'bg-white/[0.08] border border-white/[0.12]'
            : 'bg-black/[0.05] border border-black/[0.06]'
        }`}
      >
        <button
          type="button"
          onClick={() => copyPayload('all')}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
            isDark
              ? 'text-[#F5F5F7] hover:bg-white/[0.08]'
              : 'text-[#1D1D1F] hover:bg-black/[0.05]'
          }`}
        >
          {copiedMode ? (
            <>
              <Check className="w-3.5 h-3.5 text-[var(--ds-positive)]" strokeWidth={2} />
              <span>
                {copiedMode === 'css'
                  ? 'CSS Kopyalandı'
                  : copiedMode === 'md'
                  ? 'MD Kopyalandı'
                  : 'Kopyalandı'}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 opacity-75" strokeWidth={1.5} />
              <span>{compact ? 'Kuralları Kopyala' : 'Kuralları / Token Kopyala'}</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Kopyalama seçenekleri"
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors cursor-pointer ${
            isDark
              ? 'text-[#A1A1A6] hover:bg-white/[0.1] hover:text-white'
              : 'text-[#515154] hover:bg-black/[0.06] hover:text-black'
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
      </div>

      {open && (
        <div
          className={`absolute right-0 top-full mt-2 z-50 w-64 rounded-[18px] p-1.5 backdrop-blur-2xl ${
            isDark
              ? 'bg-[#1C1C1F]/95 border border-white/[0.12] text-[#F5F5F7]'
              : 'bg-white/95 border border-black/[0.08] text-[#1D1D1F]'
          }`}
        >
          {[
            {
              mode: 'all' as const,
              title: 'Tam Paket (.md + .css)',
              desc: 'AI sistem kuralları ve CSS değişkenleri',
            },
            {
              mode: 'md' as const,
              title: meta.mdFilename,
              desc: 'Yalnızca Markdown tasarım şartnamesi',
            },
            {
              mode: 'css' as const,
              title: meta.cssFilename,
              desc: 'Yalnızca CSS Custom Properties',
            },
          ].map((opt) => (
            <button
              key={opt.mode}
              type="button"
              onClick={() => copyPayload(opt.mode)}
              className={`w-full text-left px-3 py-2 rounded-[12px] transition-colors cursor-pointer ${
                isDark ? 'hover:bg-white/[0.08]' : 'hover:bg-black/[0.04]'
              }`}
            >
              <div className="text-[12px] font-medium">{opt.title}</div>
              <div
                className={`text-[11px] ${
                  isDark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                }`}
              >
                {opt.desc}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
