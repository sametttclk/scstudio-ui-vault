import kurumsalMd from '@design-systems/01-kurumsal-editorial.md?raw';
import kurumsalCss from '@design-systems/kurumsal.css?raw';
import savunmaMd from '@design-systems/02-savunma-taktik.md?raw';
import savunmaCss from '@design-systems/savunma.css?raw';
import ekonomiMd from '@design-systems/03-ekonomi-terminal.md?raw';
import ekonomiCss from '@design-systems/ekonomi.css?raw';
import saglikMd from '@design-systems/04-saglik-klinik.md?raw';
import saglikCss from '@design-systems/saglik.css?raw';
import yorungeMd from '@design-systems/05-yorunge-editorial.md?raw';
import yorungeCss from '@design-systems/yorunge.css?raw';

export type ConceptId = 'kurumsal' | 'savunma' | 'ekonomi' | 'saglik' | 'yorunge';

export interface DesignSystemMeta {
  id: ConceptId;
  code: string;
  name: string;
  shortName: string;
  subtitle: string;
  radiusLabel: string;
  fontLabel: string;
  layoutLabel: string;
  mdFilename: string;
  cssFilename: string;
  markdown: string;
  css: string;
  swatches: { label: string; hex: string }[];
}

export const DESIGN_SYSTEMS: Record<ConceptId, DesignSystemMeta> = {
  kurumsal: {
    id: 'kurumsal',
    code: '01',
    name: 'KURUMSAL',
    shortName: 'Kurumsal',
    subtitle: 'Editorial & Architectural Light',
    radiusLabel: '6px–8px rafine mimari',
    fontLabel: 'Instrument Serif + Plus Jakarta Sans + JetBrains Mono',
    layoutLabel: 'Asimetrik 8/4 + Kartsız KPI Şeridi',
    mdFilename: '01-kurumsal-editorial.md',
    cssFilename: 'kurumsal.css',
    markdown: kurumsalMd,
    css: kurumsalCss,
    swatches: [
      { label: 'Zemin', hex: '#F8F7F4' },
      { label: 'Taş', hex: '#EFECE6' },
      { label: 'Metin', hex: '#1C1B18' },
      { label: 'Petrol', hex: '#1B4D3E' },
      { label: 'Çizgi', hex: '#DCD8D0' },
    ],
  },
  savunma: {
    id: 'savunma',
    code: '02',
    name: 'SAVUNMA SANAYİ',
    shortName: 'Savunma',
    subtitle: 'Tactical Telemetry & CAD Workbench',
    radiusLabel: '4px–6px taktik hassas',
    fontLabel: 'Space Grotesk (UPPER) + JetBrains Mono',
    layoutLabel: 'Sol Ray + CAD/Radar Viewport + Alt Log',
    mdFilename: '02-savunma-taktik.md',
    cssFilename: 'savunma.css',
    markdown: savunmaMd,
    css: savunmaCss,
    swatches: [
      { label: 'Grafit', hex: '#111315' },
      { label: 'Panel', hex: '#181B1E' },
      { label: 'Grid', hex: '#262A30' },
      { label: 'Amber', hex: '#E58517' },
      { label: 'Sinyal', hex: '#2DD4BF' },
    ],
  },
  ekonomi: {
    id: 'ekonomi',
    code: '03',
    name: 'EKONOMİ & FİNANS',
    shortName: 'Ekonomi',
    subtitle: 'Quantitative Terminal',
    radiusLabel: '6px–8px akıcı terminal',
    fontLabel: 'IBM Plex Sans + IBM Plex Mono (tabular)',
    layoutLabel: 'Mum/Alan Grafiği + Sağ İzleme Listesi & Emir Bileti',
    mdFilename: '03-ekonomi-terminal.md',
    cssFilename: 'ekonomi.css',
    markdown: ekonomiMd,
    css: ekonomiCss,
    swatches: [
      { label: 'Kanal', hex: '#F0F3FA' },
      { label: 'Panel', hex: '#FFFFFF' },
      { label: 'Mürekkep', hex: '#131722' },
      { label: 'Alış', hex: '#089981' },
      { label: 'Satış', hex: '#F23645' },
    ],
  },
  saglik: {
    id: 'saglik',
    code: '04',
    name: 'SAĞLIK & KLİNİK',
    shortName: 'Sağlık',
    subtitle: 'Biometric Calm & Precision Medical',
    radiusLabel: '10px–12px dingin klinik',
    fontLabel: 'Plus Jakarta Sans + JetBrains Mono',
    layoutLabel: 'Biyometrik Bant + Protokol + Lab Referans',
    mdFilename: '04-saglik-klinik.md',
    cssFilename: 'saglik.css',
    markdown: saglikMd,
    css: saglikCss,
    swatches: [
      { label: 'Porselen', hex: '#F6F9F8' },
      { label: 'Aktif', hex: '#FFFFFF' },
      { label: 'Arduvaz', hex: '#1E293B' },
      { label: 'Adaçayı', hex: '#0F766E' },
      { label: 'Mercan', hex: '#E11D48' },
    ],
  },
  yorunge: {
    id: 'yorunge',
    code: '05',
    name: 'YÖRÜNGE',
    shortName: 'Yörünge',
    subtitle: 'Scrollytelling Editorial',
    radiusLabel: 'Kutusuz 3 perdeli editoryal akış',
    fontLabel: 'Plus Jakarta Sans (300/500) + Instrument Serif + JetBrains Mono',
    layoutLabel: 'Koyu Uzay -> Sıcak Parşömen -> Gece Yörüngesi (6 Sahne)',
    mdFilename: '05-yorunge-editorial.md',
    cssFilename: 'yorunge.css',
    markdown: yorungeMd,
    css: yorungeCss,
    swatches: [
      { label: 'Uzay', hex: '#08090C' },
      { label: 'Ufuk', hex: '#1E3A5F' },
      { label: 'Parşömen', hex: '#F4F0E8' },
      { label: 'Mürekkep', hex: '#161615' },
      { label: 'Taş', hex: '#78736A' },
    ],
  },
};

export const CONCEPT_LIST: DesignSystemMeta[] = [
  DESIGN_SYSTEMS.kurumsal,
  DESIGN_SYSTEMS.savunma,
  DESIGN_SYSTEMS.ekonomi,
  DESIGN_SYSTEMS.saglik,
  DESIGN_SYSTEMS.yorunge,
];
