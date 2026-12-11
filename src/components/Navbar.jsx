export default function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-asphalt-200/80 bg-asphalt-50/90 backdrop-blur-md dark:border-asphalt-800 dark:bg-asphalt-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity (1D Flex row) */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-apex-red font-mono text-sm font-bold text-white shadow-sm">
            AX
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-asphalt-950 dark:text-white">
              APEX<span className="text-apex-red">OS</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-asphalt-700 dark:text-asphalt-300">
              Garage &amp; Telemetry
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (Hidden on 360px mobile, visible from md:768px) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-asphalt-700 transition hover:text-apex-red dark:text-asphalt-300 dark:hover:text-white"
          >
            Capabilities
          </a>
          <a
            href="#specs"
            className="text-sm font-medium text-asphalt-700 transition hover:text-apex-red dark:text-asphalt-300 dark:hover:text-white"
          >
            Build Tiers
          </a>
          <a
            href="#workflow"
            className="text-sm font-medium text-asphalt-700 transition hover:text-apex-red dark:text-asphalt-300 dark:hover:text-white"
          >
            Pit Workflow
          </a>
        </nav>

        {/* Actions (1D Flex cluster) */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center gap-1.5 rounded-lg border border-asphalt-300 bg-white px-3 py-2 font-mono text-xs font-medium text-asphalt-900 transition hover:border-apex-red dark:border-asphalt-700 dark:bg-asphalt-900 dark:text-asphalt-100 dark:hover:border-telemetry-cyan"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isDark ? "bg-telemetry-cyan" : "bg-telemetry-amber"
              }`}
            />
            <span>{isDark ? "DARK" : "LIGHT"}</span>
          </button>

          <a
            href="#specs"
            className="hidden rounded-lg bg-apex-red px-4 py-2 text-xs font-semibold text-white transition hover:bg-apex-crimson sm:inline-flex"
          >
            Configure Rig
          </a>
        </div>
      </div>
    </header>
  );
}
