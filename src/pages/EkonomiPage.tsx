import React, { useMemo, useState } from 'react';
import { CandlestickChart, LineChart, Check } from 'lucide-react';

interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  vol: number;
}

interface Instrument {
  symbol: string;
  name: string;
  exchange: string;
  bid: number;
  ask: number;
  changePct: number;
  volumeM: string;
  candles: Candle[];
}

function makeCandles(base: number, step: number, trend: number): Candle[] {
  const times = [
    '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30',
  ];
  const wave = [0.25, -0.35, 0.75, 0.45, -0.55, 0.35, 0.9, -0.2, 0.65, 0.75, -0.45, 0.4, 0.85, -0.25, 0.7, 0.55];
  let curr = base;
  return times.map((time, i) => {
    const open = curr;
    const close = open + (wave[i] + trend * 0.35) * step;
    const high = Math.max(open, close) + Math.abs(step * (0.35 + (i % 3) * 0.2));
    const low = Math.min(open, close) - Math.abs(step * (0.3 + ((i + 1) % 3) * 0.18));
    curr = close;
    return {
      time,
      open,
      high,
      low,
      close,
      vol: 28 + ((i * 17 + Math.round(Math.abs(wave[i]) * 42)) % 68),
    };
  });
}

const INSTRUMENTS: Instrument[] = [
  {
    symbol: 'BIST 100',
    name: 'Borsa İstanbul Ana Endeks',
    exchange: 'BIST',
    bid: 10842.5,
    ask: 10844.0,
    changePct: 1.34,
    volumeM: '$2.91B',
    candles: makeCandles(10695, 22, 0.9),
  },
  {
    symbol: 'XAU/USD',
    name: 'Ons Altın Spot',
    exchange: 'LBMA',
    bid: 2684.2,
    ask: 2684.8,
    changePct: 0.76,
    volumeM: '$2.15B',
    candles: makeCandles(2662, 3.8, 0.8),
  },
  {
    symbol: 'USD/TRY',
    name: 'Dolar / Türk Lirası',
    exchange: 'FX',
    bid: 35.412,
    ask: 35.424,
    changePct: 0.18,
    volumeM: '$1.84B',
    candles: makeCandles(35.34, 0.015, 0.45),
  },
  {
    symbol: 'EUR/USD',
    name: 'Euro / ABD Doları',
    exchange: 'FX',
    bid: 1.0842,
    ask: 1.0844,
    changePct: -0.24,
    volumeM: '$4.92B',
    candles: makeCandles(1.0874, 0.0006, -0.7),
  },
  {
    symbol: 'THYAO',
    name: 'Türk Hava Yolları A.O.',
    exchange: 'BIST',
    bid: 318.25,
    ask: 318.5,
    changePct: 2.15,
    volumeM: '$845M',
    candles: makeCandles(311.4, 1.1, 1.0),
  },
  {
    symbol: 'US10Y',
    name: 'ABD 10 Yıllık Tahvil',
    exchange: 'TVC',
    bid: 4.185,
    ask: 4.191,
    changePct: 0.41,
    volumeM: '$3.18B',
    candles: makeCandles(4.155, 0.006, 0.6),
  },
];

type Timeframe = '15D' | '1S' | '4S' | '1G' | '1H';

export const EkonomiPage: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('BIST 100');
  const [timeframe, setTimeframe] = useState<Timeframe>('1G');
  const [chartType, setChartType] = useState<'candle' | 'area'>('candle');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [quantity, setQuantity] = useState('250');
  const [submitted, setSubmitted] = useState(false);

  const selected =
    INSTRUMENTS.find((i) => i.symbol === selectedSymbol) ?? INSTRUMENTS[0];
  const decimals = selected.bid < 10 ? 4 : 2;
  const isUp = selected.changePct >= 0;

  const activeCandles = useMemo(() => {
    const scale =
      timeframe === '15D' ? 0.6 : timeframe === '1S' ? 0.8 : timeframe === '4S' ? 1 : timeframe === '1G' ? 1.15 : 1.45;
    const base = selected.candles[0].open;
    return selected.candles.map((c) => ({
      ...c,
      open: base + (c.open - base) * scale,
      high: base + (c.high - base) * scale,
      low: base + (c.low - base) * scale,
      close: base + (c.close - base) * scale,
    }));
  }, [selected, timeframe]);

  const activeCandle =
    hoveredIdx !== null ? activeCandles[hoveredIdx] : activeCandles[activeCandles.length - 1];

  const chart = useMemo(() => {
    const W = 760;
    const H = 310;
    const axisW = 68;
    const plotW = W - axisW;
    const topPad = 18;
    const volH = 44;
    const bottomPad = 26;
    const priceH = H - topPad - volH - bottomPad;

    const minP = Math.min(...activeCandles.map((c) => c.low));
    const maxP = Math.max(...activeCandles.map((c) => c.high));
    const padP = (maxP - minP) * 0.09 || 1;
    const lo = minP - padP;
    const hi = maxP + padP;
    const span = hi - lo;

    const yOf = (p: number) => topPad + ((hi - p) / span) * priceH;
    const stepX = plotW / activeCandles.length;

    const gridTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const price = hi - t * span;
      return { price, y: yOf(price) };
    });

    const emaPoints = activeCandles
      .map((c, idx) => {
        const prev = activeCandles[Math.max(0, idx - 1)].close;
        const ema = prev * 0.55 + c.close * 0.45;
        return `${(idx * stepX + stepX / 2).toFixed(1)},${yOf(ema).toFixed(1)}`;
      })
      .join(' ');

    const areaLine = activeCandles
      .map((c, idx) => `${(idx * stepX + stepX / 2).toFixed(1)},${yOf(c.close).toFixed(1)}`)
      .join(' ');

    const areaFill = `M ${(stepX / 2).toFixed(1)},${topPad + priceH} ${activeCandles
      .map((c, idx) => `L ${(idx * stepX + stepX / 2).toFixed(1)},${yOf(c.close).toFixed(1)}`)
      .join(' ')} L ${((activeCandles.length - 0.5) * stepX).toFixed(1)},${topPad + priceH} Z`;

    const lastClose = activeCandles[activeCandles.length - 1].close;

    return {
      W,
      H,
      plotW,
      axisW,
      volH,
      stepX,
      yOf,
      gridTicks,
      emaPoints,
      areaLine,
      areaFill,
      lastClose,
      lastY: yOf(lastClose),
    };
  }, [activeCandles]);

  const qty = Math.max(0, parseFloat(quantity) || 0);
  const price = orderSide === 'BUY' ? selected.ask : selected.bid;
  const total = qty * price;

  return (
    <div className="max-w-[1200px] mx-auto px-5 pt-12 md:pt-16 pb-8 space-y-10">
      {/* Apple Stocks + TradingView Hero Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--ds-text-muted)]">
            <span>{selected.exchange}</span>
            <span>·</span>
            <span>{selected.name}</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-4">
            <h1 className="text-[44px] sm:text-[58px] apple-headline font-semibold text-[var(--ds-text)]">
              {selected.bid.toFixed(decimals)}
            </h1>
            <span
              className={`px-3.5 py-1 rounded-full text-[14px] font-semibold font-mono-ds ${
                isUp
                  ? 'bg-[var(--ds-positive-bg)] text-[var(--ds-positive)]'
                  : 'bg-[var(--ds-negative-bg)] text-[var(--ds-negative)]'
              }`}
            >
              {isUp ? '+' : ''}
              {selected.changePct.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Floating Apple Pill Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-black/[0.05]">
            {(['15D', '1S', '4S', '1G', '1H'] as Timeframe[]).map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                  timeframe === tf
                    ? 'bg-white text-[var(--ds-text)]'
                    : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-black/[0.05]">
            <button
              type="button"
              onClick={() => setChartType('candle')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                chartType === 'candle'
                  ? 'bg-white text-[var(--ds-text)]'
                  : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
              }`}
            >
              <CandlestickChart className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Mum</span>
            </button>
            <button
              type="button"
              onClick={() => setChartType('area')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                chartType === 'area'
                  ? 'bg-white text-[var(--ds-text)]'
                  : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
              }`}
            >
              <LineChart className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Alan</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main TradingView Bento Canvas */}
      <section className="bg-white rounded-[28px] p-5 sm:p-7 border border-black/[0.04] space-y-4">
        {/* Clean OHLC Readout Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-4 font-mono-ds text-[var(--ds-text-muted)]">
            <span className="font-sans-ds font-semibold text-[var(--ds-text)] text-[14px]">
              {selected.symbol}
            </span>
            <span>
              A <strong className="text-[var(--ds-text)]">{activeCandle.open.toFixed(decimals)}</strong>
            </span>
            <span>
              Y <strong className="text-[var(--ds-positive)]">{activeCandle.high.toFixed(decimals)}</strong>
            </span>
            <span>
              D <strong className="text-[var(--ds-negative)]">{activeCandle.low.toFixed(decimals)}</strong>
            </span>
            <span>
              K <strong className="text-[var(--ds-text)]">{activeCandle.close.toFixed(decimals)}</strong>
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono-ds text-[var(--ds-text-muted)]">
            <span className="text-[#0071E3]">● EMA 20</span>
            <span>Hacim {selected.volumeM}</span>
          </div>
        </div>

        {/* Crisp Interactive Candlestick + Volume SVG */}
        <svg
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          className="w-full h-auto select-none"
          onMouseLeave={() => setHoveredIdx(null)}
          role="img"
          aria-label={`${selected.symbol} grafiği`}
        >
          {chart.gridTicks.map((t, idx) => (
            <g key={idx}>
              <line x1="0" y1={t.y} x2={chart.plotW} y2={t.y} stroke="#F0F0F5" strokeWidth="1" />
              <text
                x={chart.plotW + 10}
                y={t.y + 3.5}
                fill="#86868B"
                fontSize="10"
                fontFamily="IBM Plex Mono"
              >
                {t.price.toFixed(decimals)}
              </text>
            </g>
          ))}

          {activeCandles.map((c, idx) => {
            const bull = c.close >= c.open;
            const x = idx * chart.stepX + chart.stepX * 0.25;
            const barW = Math.max(5, chart.stepX * 0.5);
            const barH = (c.vol / 100) * chart.volH;
            return (
              <rect
                key={`v-${idx}`}
                x={x}
                y={chart.H - 26 - barH}
                width={barW}
                height={barH}
                rx="3"
                fill={bull ? 'rgba(8,153,129,0.16)' : 'rgba(242,54,69,0.16)'}
              />
            );
          })}

          {chartType === 'candle' ? (
            <>
              <polyline
                fill="none"
                stroke="#0071E3"
                strokeWidth="1.6"
                strokeOpacity="0.85"
                points={chart.emaPoints}
              />
              {activeCandles.map((c, idx) => {
                const bull = c.close >= c.open;
                const color = bull ? '#089981' : '#F23645';
                const cx = idx * chart.stepX + chart.stepX / 2;
                const top = chart.yOf(Math.max(c.open, c.close));
                const bot = chart.yOf(Math.min(c.open, c.close));
                const bodyH = Math.max(3, bot - top);
                const bodyW = Math.max(7, chart.stepX * 0.44);
                return (
                  <g
                    key={c.time}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    className="cursor-crosshair"
                  >
                    {hoveredIdx === idx && (
                      <rect
                        x={idx * chart.stepX}
                        y="0"
                        width={chart.stepX}
                        height={chart.H - 24}
                        rx="6"
                        fill="rgba(0,113,227,0.05)"
                      />
                    )}
                    <line
                      x1={cx}
                      y1={chart.yOf(c.high)}
                      x2={cx}
                      y2={chart.yOf(c.low)}
                      stroke={color}
                      strokeWidth="1.4"
                    />
                    <rect
                      x={cx - bodyW / 2}
                      y={top}
                      width={bodyW}
                      height={bodyH}
                      rx="3"
                      fill={color}
                    />
                  </g>
                );
              })}
            </>
          ) : (
            <>
              <path
                d={chart.areaFill}
                fill={isUp ? 'rgba(8,153,129,0.12)' : 'rgba(242,54,69,0.12)'}
              />
              <polyline
                fill="none"
                stroke={isUp ? '#089981' : '#F23645'}
                strokeWidth="2.2"
                points={chart.areaLine}
              />
            </>
          )}

          <line
            x1="0"
            y1={chart.lastY}
            x2={chart.plotW}
            y2={chart.lastY}
            stroke={isUp ? '#089981' : '#F23645'}
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <rect
            x={chart.plotW + 4}
            y={chart.lastY - 10}
            width={chart.axisW - 6}
            height="20"
            rx="10"
            fill={isUp ? '#089981' : '#F23645'}
          />
          <text
            x={chart.plotW + 11}
            y={chart.lastY + 3.5}
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="600"
            fontFamily="IBM Plex Mono"
          >
            {chart.lastClose.toFixed(decimals)}
          </text>

          {activeCandles.map(
            (c, idx) =>
              idx % 3 === 0 && (
                <text
                  key={`t-${idx}`}
                  x={idx * chart.stepX + chart.stepX / 2}
                  y={chart.H - 6}
                  textAnchor="middle"
                  fill="#86868B"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                >
                  {c.time}
                </text>
              )
          )}
        </svg>
      </section>

      {/* Bottom Bento: Apple Stocks Watchlist (7 cols) + Sleek Order Ticket (5 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Watchlist Bento */}
        <div className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-7 border border-black/[0.04] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-[var(--ds-text)]">
              İzleme Listesi
            </h2>
            <span className="text-[12px] text-[var(--ds-text-muted)]">
              Anlık piyasa akışı
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {INSTRUMENTS.map((item) => {
              const pos = item.changePct >= 0;
              const isSel = item.symbol === selected.symbol;
              const dec = item.bid < 10 ? 4 : 2;
              return (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => {
                    setSelectedSymbol(item.symbol);
                    setSubmitted(false);
                  }}
                  className={`p-4 rounded-[20px] text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSel
                      ? 'bg-[#F5F5F7] ring-1 ring-[#0071E3]/35'
                      : 'hover:bg-[#F5F5F7]/70'
                  }`}
                >
                  <div>
                    <div className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--ds-text)]">
                      {item.symbol}
                    </div>
                    <div className="text-[12px] text-[var(--ds-text-muted)] mt-0.5">
                      {item.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-ds">
                    <div className="text-[14px] font-semibold text-[var(--ds-text)]">
                      {item.bid.toFixed(dec)}
                    </div>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        pos
                          ? 'bg-[var(--ds-positive-bg)] text-[var(--ds-positive)]'
                          : 'bg-[var(--ds-negative-bg)] text-[var(--ds-negative)]'
                      }`}
                    >
                      {pos ? '+' : ''}
                      {item.changePct.toFixed(2)}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Apple Order Ticket Bento */}
        <div className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-7 border border-black/[0.04] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-[var(--ds-text)]">
                Hızlı Emir
              </h2>
              <span className="text-[12px] font-mono-ds text-[var(--ds-text-muted)]">
                {selected.symbol}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#F5F5F7]">
              <button
                type="button"
                onClick={() => {
                  setOrderSide('BUY');
                  setSubmitted(false);
                }}
                className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                  orderSide === 'BUY'
                    ? 'bg-[var(--ds-positive)] text-white'
                    : 'text-[var(--ds-text-secondary)]'
                }`}
              >
                Alış · {selected.ask.toFixed(decimals)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderSide('SELL');
                  setSubmitted(false);
                }}
                className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                  orderSide === 'SELL'
                    ? 'bg-[var(--ds-negative)] text-white'
                    : 'text-[var(--ds-text-secondary)]'
                }`}
              >
                Satış · {selected.bid.toFixed(decimals)}
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-[12px] text-[var(--ds-text-muted)]">
                <span>Miktar</span>
                <div className="flex gap-1.5">
                  {['100', '250', '500'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setQuantity(p)}
                      className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-mono-ds text-[var(--ds-text-secondary)] hover:text-[#0071E3] cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <input
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full h-11 px-4 rounded-[14px] bg-[#F5F5F7] text-right font-mono-ds text-[16px] font-semibold text-[var(--ds-text)] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between pt-4 border-t border-black/[0.06]">
              <span className="text-[13px] text-[var(--ds-text-muted)]">Tahmini Takas</span>
              <span className="text-[24px] font-semibold tracking-[-0.03em] font-mono-ds text-[var(--ds-text)]">
                {total.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className={`w-full h-12 rounded-full text-[14px] font-semibold text-white inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-92 cursor-pointer ${
                orderSide === 'BUY' ? 'bg-[var(--ds-positive)]' : 'bg-[var(--ds-negative)]'
              }`}
            >
              {submitted ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Emir Masaya İletildi</span>
                </>
              ) : (
                <span>
                  {selected.symbol} {orderSide === 'BUY' ? 'Alış' : 'Satış'} Onayla
                </span>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
