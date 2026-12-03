import { memo, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { CountdownInfo } from '../../types/studio';

function pad2(num: number): string {
  return String(Math.max(0, num)).padStart(2, '0');
}

const BrassScrew = memo(function BrassScrew({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-[7px] w-[7px] sm:h-[9px] sm:w-[9px] rounded-full border border-[#8a6523]/70 bg-[radial-gradient(circle_at_32%_28%,#fff3c7_0%,#dbb054_50%,#87601c_100%)] shadow-[0_1px_1px_rgba(255,255,255,0.8),inset_0_1px_1px_rgba(68,45,10,0.35)] ${className}`}
    >
      <span className="absolute inset-x-[1.5px] top-1/2 h-[1.2px] -translate-y-1/2 -rotate-[32deg] rounded-full bg-[#52380c]/75" />
    </span>
  );
});

interface SplitFlapUnitProps {
  id: string;
  value: string;
  label: string;
  reducedMotion: boolean;
}

const SplitFlapUnit = memo(function SplitFlapUnit({
  id,
  value,
  label,
  reducedMotion,
}: SplitFlapUnitProps) {
  const [flipState, setFlipState] = useState({
    prev: value,
    curr: value,
    flipping: false,
    seq: 0,
  });

  // Sync during render so there is 0-frame flash before the mechanical flip starts
  if (value !== flipState.curr) {
    setFlipState({
      prev: flipState.curr,
      curr: value,
      flipping: !reducedMotion,
      seq: flipState.seq + 1,
    });
  }

  const digitClass =
    'tabular-digits font-sans min-[900px]:font-display text-[1.45rem] sm:text-[1.78rem] min-[900px]:text-[2.25rem] font-bold leading-none tracking-[0.01em] min-[900px]:tracking-[-0.02em] text-[#fffaf0] [text-shadow:0_1px_2px_rgba(8,14,11,0.55)] select-none';

  return (
    <div className="flex flex-1 min-[900px]:flex-none flex-col items-center gap-1 sm:gap-1.5 min-[900px]:gap-2 min-w-0 min-[900px]:w-[78px]">
      {/* Exact accessible value for screen readers & DOM selectors */}
      <span id={id} className="sr-only">
        {value}
      </span>

      {/* Physical Solari Split-Flap Mechanical Card */}
      <div
        aria-hidden="true"
        className="split-flap-scene relative h-[54px] sm:h-[62px] min-[900px]:h-[78px] w-full rounded-[9px] sm:rounded-[10px] min-[900px]:rounded-[11px] bg-[#16211c] shadow-[0_1.5px_0_#131c18,0_2.5px_0_#394941,0_4px_0_#101814,0_7px_11px_-3px_rgba(7,14,10,0.44)] min-[900px]:shadow-[0_2px_0_#131c18,0_3px_0_#394941,0_5px_0_#101814,0_6px_0_#2e3c35,0_10px_14px_-3px_rgba(7,14,10,0.52)]"
      >
        {/* Static TOP Half (reveals incoming / current value) */}
        <div className="relative h-1/2 w-full overflow-hidden rounded-t-[9px] sm:rounded-t-[11px] bg-gradient-to-b from-[#33493f] via-[#25372f] to-[#1b2923] border-x border-t border-[#4b6358]/55 shadow-[inset_0_1px_0_rgba(255,252,240,0.22)]">
          <span
            className={`absolute top-0 inset-x-0 h-[200%] flex items-center justify-center ${digitClass}`}
          >
            {flipState.curr}
          </span>
        </div>

        {/* Static BOTTOM Half (holds previous value until lower flap lands) */}
        <div className="relative h-1/2 w-full overflow-hidden rounded-b-[9px] sm:rounded-b-[11px] bg-gradient-to-b from-[#16221d] via-[#1f2f28] to-[#263830] border-x border-b border-[#0d1512]/80 shadow-[inset_0_-1px_0_rgba(255,248,230,0.09)]">
          <span
            className={`absolute -top-full inset-x-0 h-[200%] flex items-center justify-center ${digitClass}`}
          >
            {flipState.flipping ? flipState.prev : flipState.curr}
          </span>
        </div>

        {/* Animated Mechanical Flaps — mounted ONLY for ~400ms on the unit that changed */}
        {flipState.flipping && (
          <>
            <div
              key={`top-${flipState.seq}`}
              className="split-flap-top-anim pointer-events-none absolute top-0 inset-x-0 z-20 h-1/2 overflow-hidden rounded-t-[9px] sm:rounded-t-[11px] bg-gradient-to-b from-[#33493f] via-[#25372f] to-[#1b2923] border-x border-t border-[#4b6358]/55 shadow-[inset_0_1px_0_rgba(255,252,240,0.22)]"
            >
              <span
                className={`absolute top-0 inset-x-0 h-[200%] flex items-center justify-center ${digitClass}`}
              >
                {flipState.prev}
              </span>
              <span className="split-flap-top-shade absolute inset-0 bg-[#080e0b]" />
            </div>

            <div
              key={`bot-${flipState.seq}`}
              onAnimationEnd={() =>
                setFlipState((s) => (s.flipping ? { ...s, prev: s.curr, flipping: false } : s))
              }
              className="split-flap-bottom-anim pointer-events-none absolute bottom-0 inset-x-0 z-20 h-1/2 overflow-hidden rounded-b-[9px] sm:rounded-b-[11px] bg-gradient-to-b from-[#16221d] via-[#1f2f28] to-[#263830] border-x border-b border-[#0d1512]/80 shadow-[inset_0_-1px_0_rgba(255,248,230,0.09)]"
            >
              <span
                className={`absolute -top-full inset-x-0 h-[200%] flex items-center justify-center ${digitClass}`}
              >
                {flipState.curr}
              </span>
              <span className="split-flap-bottom-shade absolute inset-0 bg-[#080e0b]" />
            </div>
          </>
        )}

        {/* Crisp Mechanical Center Split Crease + Cast Shadow */}
        <span className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2">
          <span className="block h-px min-[900px]:h-[2px] w-full bg-[#09100d]/85 min-[900px]:bg-[#09100d] min-[900px]:shadow-[0_1px_2px_rgba(0,0,0,0.55)]" />
          <span className="block h-px w-full bg-white/[0.06] min-[900px]:bg-white/10" />
        </span>

        {/* Metallic Left & Right Brass Hinge Pins (outer-rim on mobile so digits breathe cleanly) */}
        <span className="pointer-events-none absolute left-0 min-[900px]:left-[2px] top-1/2 z-30 h-[8px] sm:h-[10px] min-[900px]:h-[12px] w-[2.5px] sm:w-[3px] min-[900px]:w-[4px] -translate-y-1/2 rounded-r-[2px] min-[900px]:rounded-[2px] bg-gradient-to-b from-[#7a581c] via-[#f6dd94] to-[#5e4112] shadow-[0_0_0_0.75px_rgba(9,15,12,0.75)]" />
        <span className="pointer-events-none absolute right-0 min-[900px]:right-[2px] top-1/2 z-30 h-[8px] sm:h-[10px] min-[900px]:h-[12px] w-[2.5px] sm:w-[3px] min-[900px]:w-[4px] -translate-y-1/2 rounded-l-[2px] min-[900px]:rounded-[2px] bg-gradient-to-b from-[#7a581c] via-[#f6dd94] to-[#5e4112] shadow-[0_0_0_0.75px_rgba(9,15,12,0.75)]" />
      </div>

      {/* Debossed Porcelain Unit Label */}
      <span className="text-[0.56rem] sm:text-[0.63rem] min-[900px]:text-[0.66rem] font-bold tracking-[0.12em] min-[900px]:tracking-[0.14em] leading-none uppercase text-[#4d3a24] [text-shadow:0_1px_0_rgba(255,255,255,0.88)]">
        {label}
      </span>
    </div>
  );
});

interface CountdownPanelProps {
  info: CountdownInfo;
}

export function CountdownPanel({ info }: CountdownPanelProps) {
  const reducedMotion = useReducedMotion();
  const units = [
    { id: 'cd-days', value: pad2(info.days), label: 'Days' },
    { id: 'cd-hours', value: pad2(info.hours), label: 'Hours' },
    { id: 'cd-minutes', value: pad2(info.minutes), label: 'Mins' },
    { id: 'cd-seconds', value: pad2(info.seconds), label: 'Secs' },
  ];

  return (
    <div
      id="countdown-panel"
      className="relative inline-flex w-full min-[900px]:w-auto flex-col items-center min-[900px]:items-start gap-1.5 min-[900px]:gap-3 min-[900px]:rounded-[22px] min-[900px]:border min-[900px]:border-[#cdb898] min-[900px]:bg-gradient-to-b min-[900px]:from-[#fffdf9] min-[900px]:via-[#f6eee0] min-[900px]:to-[#eae0cd] min-[900px]:px-5 min-[900px]:py-4.5 min-[900px]:shadow-[0_4px_0_#cbb799,0_14px_30px_rgba(29,43,36,0.14),0_4px_10px_rgba(29,43,36,0.08),inset_0_1px_0_#ffffff]"
    >
      {/* 4 Slotted Brass Corner Screws (Desktop standalone housing only; mobile dock owns outer screws) */}
      <BrassScrew className="hidden min-[900px]:block top-2.5 left-2.5" />
      <BrassScrew className="hidden min-[900px]:block top-2.5 right-2.5" />
      <BrassScrew className="hidden min-[900px]:block bottom-2.5 left-2.5" />
      <BrassScrew className="hidden min-[900px]:block bottom-2.5 right-2.5" />

      {/* Hairline Brass Caption on Mobile / Riveted Brushed-Brass Nameplate on Desktop */}
      <div className="flex w-full items-center justify-center min-[900px]:justify-between gap-2 min-[900px]:px-3">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c59b4d]/60 min-[900px]:hidden" />
        <span
          id="countdown-target-label"
          aria-live="polite"
          aria-atomic="true"
          className="inline-flex max-w-full items-center gap-1.5 min-[900px]:gap-2 text-[0.58rem] sm:text-[0.63rem] min-[900px]:text-[0.68rem] font-bold tracking-[0.13em] min-[900px]:tracking-[0.17em] text-[#785116] min-[900px]:text-[#2b1d0b] uppercase whitespace-nowrap [text-shadow:0_1px_0_rgba(255,255,255,0.85)] min-[900px]:rounded-full min-[900px]:border min-[900px]:border-[#a97d31]/55 min-[900px]:bg-gradient-to-r min-[900px]:from-[#d2a756] min-[900px]:via-[#f4dc98] min-[900px]:to-[#cca04e] min-[900px]:px-3 min-[900px]:py-0.5 min-[900px]:shadow-[0_1px_2px_rgba(45,30,10,0.18),inset_0_1px_0_rgba(255,252,235,0.75)] min-[900px]:[text-shadow:0_1px_0_rgba(255,248,220,0.55)]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8351d] shadow-[inset_0_1px_1px_rgba(255,210,195,0.7),0_0_0_1px_rgba(92,22,10,0.3)]"
          />
          <span className="truncate">{info.label}</span>
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c59b4d]/60 min-[900px]:hidden" />
      </div>

      {/* Recessed Mechanical Clock Bay */}
      <div
        id="countdown-grid"
        className="flex w-full items-start justify-center gap-1 sm:gap-2 rounded-[13px] sm:rounded-[16px] border border-[#d6c5aa] bg-gradient-to-b from-[#e4d7c1] via-[#ede2cf] to-[#f4ebdc] p-1.5 sm:p-2 min-[900px]:p-2.5 shadow-[inset_0_2px_6px_rgba(48,36,22,0.16),inset_0_-1px_0_rgba(255,255,255,0.85)]"
      >
        {units.map((unit, idx) => (
          <div key={unit.id} className="contents">
            <SplitFlapUnit
              id={unit.id}
              value={unit.value}
              label={unit.label}
              reducedMotion={reducedMotion}
            />
            {idx < units.length - 1 && (
              <span
                aria-hidden="true"
                className="flex flex-col gap-1.5 sm:gap-2 px-0 sm:px-0.5 pt-[19px] sm:pt-[22px] min-[900px]:pt-[30px] select-none"
              >
                <span className="h-[4px] w-[4px] sm:h-[6px] sm:w-[6px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff3c4_0%,#d8a238_52%,#7a5414_100%)] shadow-[0_1px_2px_rgba(28,20,10,0.42)]" />
                <span className="h-[4px] w-[4px] sm:h-[6px] sm:w-[6px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff3c4_0%,#d8a238_52%,#7a5414_100%)] shadow-[0_1px_2px_rgba(28,20,10,0.42)]" />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
