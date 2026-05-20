const COLUMN_CHARS =
  "01アイウエオカキクケコΣΨΩ▓░∑∴⌬⌖⌗⌬∮≈≠";

function columnContent(seed: number) {
  let out = "";
  for (let i = 0; i < 48; i += 1) {
    out += COLUMN_CHARS[(seed + i * 7) % COLUMN_CHARS.length];
    out += "\n";
  }
  return out;
}

const COLUMN_SEEDS = [3, 11, 19, 27, 35, 8, 22, 31, 14, 40, 5, 17];

export function FallingCode() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.12] motion-reduce:opacity-[0.06]"
      aria-hidden
    >
      <div className="flex h-[120%] w-full justify-around gap-1 px-2 text-[10px] leading-tight sm:text-xs">
        {COLUMN_SEEDS.map((seed, i) => (
          <div
            key={seed}
            className={`motion-safe:animate-fall motion-reduce:animate-none whitespace-pre text-center opacity-80 will-change-transform ${
              i % 2 === 0 ? "text-lab-cyan" : "text-lab-magenta"
            }`}
            style={{
              animationDuration: `${14 + (i % 5) * 2}s`,
              animationDelay: `${i * -1.2}s`,
            }}
          >
            {columnContent(seed)}
          </div>
        ))}
      </div>
    </div>
  );
}
