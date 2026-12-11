const LIVE_CHANNELS = [
  { label: "BOOST", value: "1.48", unit: "BAR", accent: "text-telemetry-cyan" },
  { label: "OIL TEMP", value: "104", unit: "°C", accent: "text-telemetry-amber" },
  { label: "AFR", value: "12.6", unit: "λ", accent: "text-pit-green" },
  { label: "LAP DELTA", value: "-0.42", unit: "SEC", accent: "text-apex-red" },
];

export default function TelemetryPreview() {
  return (
    <div className="animate-pit-entrance rounded-[var(--radius-card)] border border-asphalt-200 bg-white p-4 shadow-xl sm:p-6 dark:border-asphalt-800 dark:bg-asphalt-900">
      {/* Top Status Strip (Flexbox) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-asphalt-200 pb-3 dark:border-asphalt-800">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-pit-green" />
          <span className="font-mono text-xs font-bold tracking-wider text-asphalt-900 dark:text-asphalt-100">
            CAN-BUS STREAM · 100HZ
          </span>
        </div>
        <span className="rounded bg-asphalt-100 px-2 py-0.5 font-mono text-[11px] text-asphalt-700 dark:bg-asphalt-800 dark:text-telemetry-cyan">
          CHASSIS #FL5-042
        </span>
      </div>

      {/* 2x2 Sensor Matrix (CSS Grid) */}
      <div className="grid grid-cols-2 gap-3">
        {LIVE_CHANNELS.map((ch) => (
          <div
            key={ch.label}
            className="rounded-xl border border-asphalt-200/80 bg-asphalt-50 p-3.5 dark:border-asphalt-800 dark:bg-asphalt-950"
          >
            <p className="font-mono text-[11px] tracking-wider text-asphalt-700 dark:text-asphalt-300">
              {ch.label}
            </p>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className={`font-mono text-2xl font-bold sm:text-3xl ${ch.accent}`}>
                {ch.value}
              </span>
              <span className="font-mono text-xs text-asphalt-700 dark:text-asphalt-300">
                {ch.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sector Split Bar (Flexbox) */}
      <div className="mt-4 rounded-xl border border-asphalt-200/80 bg-asphalt-50 p-3.5 dark:border-asphalt-800 dark:bg-asphalt-950">
        <div className="mb-2 flex items-center justify-between font-mono text-xs">
          <span className="text-asphalt-700 dark:text-asphalt-300">SESSION BEST · JARAMA</span>
          <span className="font-bold text-pit-green">1:38.914</span>
        </div>
        <div className="flex h-2 w-full gap-1 overflow-hidden rounded-full bg-asphalt-200 dark:bg-asphalt-800">
          <div className="w-1/3 bg-pit-green" />
          <div className="w-1/3 bg-telemetry-cyan" />
          <div className="w-1/3 bg-apex-red" />
        </div>
      </div>
    </div>
  );
}
