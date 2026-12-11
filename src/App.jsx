import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TelemetryPreview from "./components/TelemetryPreview";

const CAPABILITIES = [
  {
    code: "01 // LOGGING",
    title: "100Hz OBD-II & CAN Telemetry",
    description:
      "Stream boost pressure, oil temperature, brake bias, and tire temps straight into your garage build profile with zero packet drop.",
  },
  {
    code: "02 // REGISTRY",
    title: "Versioned Mod & Setup Sheets",
    description:
      "Track coilover click settings, alignment camber specs, and ECU map revisions per circuit so every track day builds on proven data.",
  },
  {
    code: "03 // ANALYSIS",
    title: "Corner-by-Corner Delta Overlay",
    description:
      "Compare braking points and apex speeds across sessions to shave tenths off your lap times before touching hardware.",
  },
];

const BUILD_TIERS = [
  {
    name: "Street Spec",
    price: "$0",
    period: "/month",
    badge: "CLUB",
    featured: false,
    summary: "Essential digital garage logbook for weekend canyon and autocross builds.",
    perks: [
      "Up to 2 registered chassis profiles",
      "Manual setup & alignment sheet history",
      "Standard CSV telemetry import",
    ],
  },
  {
    name: "Track Spec",
    price: "$29",
    period: "/month",
    badge: "MOST POPULAR",
    featured: true,
    summary: "Real-time pit-wall telemetry sync and multi-track suspension presets.",
    perks: [
      "Unlimited chassis & build spec revisions",
      "100Hz live CAN-Bus logger pairing",
      "Sector delta & tire heat-cycle alerts",
    ],
  },
  {
    name: "Time Attack",
    price: "$79",
    period: "/month",
    badge: "PRO TEAM",
    featured: false,
    summary: "Multi-engineer garage access with live pit-to-paddock telemetry sharing.",
    perks: [
      "5 race engineer seats per garage",
      "Custom sensor channel calibration",
      "Priority cloud backup & API webhooks",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "Register Chassis & Spec Sheet",
    detail: "Log your base car, model year, and suspension baseline in the Garage Registry.",
  },
  {
    step: "STEP 02",
    title: "Plug In & Run Your Stint",
    detail: "Pair the Apex CAN module to capture live engine, brake, and GPS sector metrics.",
  },
  {
    step: "STEP 03",
    title: "Compare Deltas & Dial In",
    detail: "Review corner exit speeds in the paddock and lock your winning setup for the next session.",
  },
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedTier, setSelectedTier] = useState("Track Spec");

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-asphalt-50 text-asphalt-950 transition-colors duration-300 dark:bg-asphalt-950 dark:text-asphalt-50">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        {/* HERO SECTION: 1-col at 360px, 12-col CSS Grid at lg:1024px+ */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 md:pt-16 lg:px-8 lg:py-[var(--spacing-section)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy (7 cols on desktop) */}
            <div className="animate-pit-entrance lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-asphalt-300 bg-white px-3 py-1 font-mono text-xs font-medium text-asphalt-800 dark:border-asphalt-800 dark:bg-asphalt-900 dark:text-telemetry-cyan">
                <span className="h-2 w-2 rounded-full bg-apex-red" />
                <span>TELEMETRY OS v4.2 · BUILT FOR TRACK GARAGES</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-asphalt-950 sm:text-5xl lg:text-6xl dark:text-white">
                Every lap logged. Every{" "}
                <span className="text-apex-red">garage build</span> dialed to perfection.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-asphalt-700 sm:text-lg dark:text-asphalt-300">
                Unify your car build specs, suspension geometry, and 100Hz live CAN-Bus
                telemetry in one pit-lane command center—from street-tuned daily drivers
                to dedicated time-attack chassis.
              </p>

              {/* CTA Buttons (Flexbox row/column responsive) */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#specs"
                  className="inline-flex items-center justify-center rounded-xl bg-apex-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-apex-red/20 transition hover:bg-apex-crimson"
                >
                  Start Garage Build Log
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-xl border border-asphalt-300 bg-white px-6 py-3.5 text-sm font-semibold text-asphalt-900 transition hover:border-asphalt-900 dark:border-asphalt-700 dark:bg-asphalt-900 dark:text-asphalt-100 dark:hover:border-telemetry-cyan"
                >
                  Explore Telemetry Specs
                </a>
              </div>

              {/* Key Metrics Strip (3-col Grid) */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-asphalt-200 pt-6 dark:border-asphalt-800">
                <div>
                  <p className="font-mono text-xl font-bold text-asphalt-950 sm:text-2xl dark:text-white">
                    100Hz
                  </p>
                  <p className="text-xs text-asphalt-700 dark:text-asphalt-300">
                    CAN Sample Rate
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-asphalt-950 sm:text-2xl dark:text-white">
                    &lt;12ms
                  </p>
                  <p className="text-xs text-asphalt-700 dark:text-asphalt-300">
                    Pit-Wall Latency
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-asphalt-950 sm:text-2xl dark:text-white">
                    480+
                  </p>
                  <p className="text-xs text-asphalt-700 dark:text-asphalt-300">
                    Circuits Mapped
                  </p>
                </div>
              </div>
            </div>

            {/* Live Telemetry Card (5 cols on desktop) */}
            <div className="lg:col-span-5">
              <TelemetryPreview />
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION: CSS Grid (1 col at 360px, 3 cols at md:768px+) */}
        <section
          id="features"
          className="border-y border-asphalt-200 bg-white py-16 dark:border-asphalt-800 dark:bg-asphalt-900/50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-apex-red">
                Hardware &amp; Software Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-asphalt-950 sm:text-4xl dark:text-white">
                Built for builders who measure everything
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CAPABILITIES.map((item) => (
                <article
                  key={item.code}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-asphalt-200 bg-asphalt-50 p-6 transition hover:border-apex-red dark:border-asphalt-800 dark:bg-asphalt-950 dark:hover:border-telemetry-cyan"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-telemetry-cyan">
                      {item.code}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-asphalt-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-asphalt-700 dark:text-asphalt-300">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW SECTION: Responsive 3-column CSS Grid */}
        <section id="workflow" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-telemetry-cyan">
              Paddock Workflow
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-asphalt-950 sm:text-4xl dark:text-white">
              From garage lift to checkered flag
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[var(--radius-card)] border border-asphalt-200 bg-white p-6 dark:border-asphalt-800 dark:bg-asphalt-900"
              >
                <span className="inline-block rounded bg-asphalt-100 px-2.5 py-1 font-mono text-xs font-bold text-apex-red dark:bg-asphalt-800">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-asphalt-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-asphalt-700 dark:text-asphalt-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BUILD TIERS / PRICING: CSS Grid (1 col mobile, 3 cols desktop) + Flex card internals */}
        <section
          id="specs"
          className="border-t border-asphalt-200 bg-white py-16 dark:border-asphalt-800 dark:bg-asphalt-900/50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-apex-red">
                  Garage Packages
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-asphalt-950 sm:text-4xl dark:text-white">
                  Choose your build spec tier
                </h2>
              </div>
              <p className="font-mono text-xs text-asphalt-700 dark:text-asphalt-300">
                ACTIVE SELECTION:{" "}
                <span className="font-bold text-apex-red">{selectedTier.toUpperCase()}</span>
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BUILD_TIERS.map((tier) => {
                const isSelected = selectedTier === tier.name;
                return (
                  <div
                    key={tier.name}
                    className={`flex flex-col justify-between rounded-[var(--radius-card)] border p-6 transition ${
                      tier.featured
                        ? "border-apex-red bg-asphalt-50 shadow-lg dark:border-apex-red dark:bg-asphalt-950"
                        : "border-asphalt-200 bg-asphalt-50 dark:border-asphalt-800 dark:bg-asphalt-950"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-asphalt-950 dark:text-white">
                          {tier.name}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                            tier.featured
                              ? "bg-apex-red text-white"
                              : "bg-asphalt-200 text-asphalt-800 dark:bg-asphalt-800 dark:text-asphalt-300"
                          }`}
                        >
                          {tier.badge}
                        </span>
                      </div>

                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="font-display text-4xl font-bold text-asphalt-950 dark:text-white">
                          {tier.price}
                        </span>
                        <span className="text-sm text-asphalt-700 dark:text-asphalt-300">
                          {tier.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-asphalt-700 dark:text-asphalt-300">
                        {tier.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-asphalt-200 pt-5 text-sm dark:border-asphalt-800">
                        {tier.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2 text-asphalt-800 dark:text-asphalt-200"
                          >
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-pit-green" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedTier(tier.name)}
                      className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        isSelected
                          ? "bg-apex-red text-white hover:bg-apex-crimson"
                          : "border border-asphalt-300 bg-white text-asphalt-900 hover:border-apex-red dark:border-asphalt-700 dark:bg-asphalt-900 dark:text-white dark:hover:border-telemetry-cyan"
                      }`}
                    >
                      {isSelected ? `Selected · ${tier.name}` : `Select ${tier.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER: Flexbox responsive bar */}
      <footer className="border-t border-asphalt-200 bg-asphalt-50 py-8 dark:border-asphalt-800 dark:bg-asphalt-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-asphalt-700 sm:flex-row sm:px-6 lg:px-8 dark:text-asphalt-300">
          <p className="font-mono">
            APEX OS // GARAGE TELEMETRY &amp; BUILD REGISTRY
          </p>
          <p>Built with Tailwind CSS v4 (@theme) · Mobile-First Responsive</p>
        </div>
      </footer>
    </div>
  );
}
