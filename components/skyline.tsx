/**
 * The hero's horizon: a row of HDB blocks with the sun behind them.
 * At night some windows are lit; in the morning the sun clears the rooftops.
 */

type Block = { x: number; w: number; h: number };

const far: Block[] = [
  { x: 40, w: 150, h: 92 },
  { x: 330, w: 90, h: 128 },
  { x: 560, w: 190, h: 84 },
  { x: 1060, w: 80, h: 124 },
  { x: 1200, w: 170, h: 84 },
  { x: 1420, w: 100, h: 124 },
];

// The gap between x = 790 and x = 1010 is where the sun rises.
const near: Block[] = [
  { x: 0, w: 110, h: 72 },
  { x: 170, w: 180, h: 56 },
  { x: 400, w: 76, h: 98 },
  { x: 488, w: 76, h: 98 },
  { x: 600, w: 190, h: 52 },
  { x: 1010, w: 84, h: 88 },
  { x: 1106, w: 84, h: 88 },
  { x: 1270, w: 190, h: 60 },
  { x: 1520, w: 80, h: 82 },
];

const BASE = 160;

/** A fixed pattern, so the same windows are lit on the server and in the browser. */
const isLit = (b: number, row: number, col: number) =>
  (b * 7 + row * 5 + col * 11 + row * col) % 9 === 0;

const windows = near.flatMap(({ x, w, h }, b) => {
  const cols = Math.floor((w - 12) / 14);
  const rows = Math.floor((h - 14) / 14);
  return Array.from({ length: rows * cols }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    return isLit(b, row, col)
      ? `M${x + 10 + col * 14} ${BASE - h + 10 + row * 14}h6v6h-6z`
      : "";
  });
});

// Kept to the margins and the top edge, clear of the text.
const stars = [
  [3, 22], [6, 48], [8, 9], [21, 6], [35, 8], [46, 5],
  [47, 58], [58, 8], [71, 5], [84, 9], [93, 26], [96, 52],
];

const outline = (blocks: Block[]) =>
  blocks.map(({ x, w, h }) => `M${x} ${BASE}v${-h}h${w}v${h}z`).join("");

export function Skyline() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="stars absolute inset-0 hidden lg:block">
        {stars.map(([left, top]) => (
          <span
            key={`${left}-${top}`}
            className="absolute size-[3px] rounded-full bg-[#9aa3cc]"
            style={{ left: `${left}%`, top: `${top}%` }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 sm:h-52">
        <div className="sun absolute left-[calc(50%-2px)] size-36 rounded-full bg-amber sm:left-[calc(50%+4px)] sm:size-48" />
        <svg
          viewBox={`0 0 1600 ${BASE}`}
          preserveAspectRatio="xMidYMax slice"
          className="skyline absolute inset-x-0 bottom-0 h-28 w-full sm:h-40"
        >
          <path d={outline(far)} fill="var(--block-far)" />
          <path d={outline(near)} fill="var(--block-near)" />
          <path d={windows.join("")} fill="var(--window)" />
        </svg>
      </div>
    </div>
  );
}
