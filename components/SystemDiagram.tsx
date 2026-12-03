"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { systemComponents, systemNote } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const flowBranches = [
  { x1: 330, y1: 202, x2: 900, y2: 202 },
  { x1: 330, y1: 352, x2: 560, y2: 352 },
];

export function SystemDiagram() {
  const [active, setActive] = useState(0);
  const activeComponent = systemComponents[active];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const lastIndex = systemComponents.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    setActive(nextIndex);
    document.getElementById(`system-tab-${systemComponents[nextIndex].id}`)?.focus();
  }

  return (
    <section
      id="system"
      aria-labelledby="system-heading"
      className="border-t border-line bg-paper py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="06"
          label="The System / Component Overview"
          meta="Illustrative schematic"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="system-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              ONE SYSTEM.
              <br />
              CONNECTED AT
              <br />
              <span className="text-body/35">EVERY LEVEL.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-body lg:ml-auto">
              A fire protection system is a network, not a collection of parts.
              Explore the components that work together across a building.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 xl:grid-cols-12 xl:gap-12">
          <div className="order-2 xl:order-1 xl:col-span-4">
            <div
              className="border-t border-line"
              role="tablist"
              aria-label="System components"
              aria-orientation="vertical"
            >
              {systemComponents.map((component, index) => {
                const isActive = active === index;
                return (
                  <button
                    key={component.id}
                    id={`system-tab-${component.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="system-detail"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`group flex w-full items-center gap-4 border-b border-line py-4 text-left transition-colors duration-300 ${
                      isActive ? "bg-offwhite" : "hover:bg-offwhite/60"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center border font-display text-[10px] font-extrabold tracking-[0.08em] transition-colors duration-300 ${
                        isActive
                          ? "border-brand bg-brand text-white"
                          : "border-line text-body group-hover:border-body/40"
                      }`}
                    >
                      {component.letter}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-base font-semibold tracking-[-0.02em] ${
                          isActive ? "text-charcoal" : "text-body"
                        }`}
                      >
                        {component.name}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.18em] text-body/55">
                        {component.role}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`h-4 w-4 transition-all duration-300 ${
                        isActive
                          ? "text-brand"
                          : "-translate-x-1 text-body/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              id="system-detail"
              role="tabpanel"
              aria-labelledby={`system-tab-${activeComponent.id}`}
              aria-live="polite"
              className="mt-7 min-h-[190px] border-l-2 border-brand pl-5"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeComponent.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="eyebrow text-brand">
                    Component {activeComponent.letter} /{" "}
                    {activeComponent.role}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-none tracking-[-0.035em]">
                    {activeComponent.name}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-body">
                    {activeComponent.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-6 max-w-sm text-[11px] leading-relaxed text-body/80">
              {systemNote}
            </p>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal"
            >
              <span className="hairline-link">
                Discuss system requirements
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <Reveal className="order-1 min-w-0 xl:order-2 xl:col-span-8">
            <div className="min-w-0 border border-white/10 bg-charcoal p-3 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-brand" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    Samarth / System Schematic
                  </span>
                </div>
                <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/35">
                  Illustrative / Not to scale
                </span>
                <span className="basis-full text-[8px] font-semibold uppercase tracking-[0.18em] text-brand lg:hidden">
                  Swipe to explore the schematic →
                </span>
              </div>

              <div className="no-scrollbar w-full overflow-x-auto">
                <svg
                  viewBox="0 0 1000 680"
                  role="group"
                  aria-labelledby="system-diagram-title system-diagram-desc"
                  className="h-auto w-full min-w-[680px]"
                >
                  <title id="system-diagram-title">
                    Illustrative fire protection system schematic
                  </title>
                  <desc id="system-diagram-desc">
                    A multi-level building section showing a fire water riser,
                    sprinkler branch, hydrant line, hose reel, hose box and fire
                    extinguisher. Select a lettered hotspot to read about each
                    component.
                  </desc>

                  <defs>
                    <pattern
                      id="blueprint-grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="rgba(255,255,255,0.045)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <linearGradient id="riser-fade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#d62828" stopOpacity="0.45" />
                      <stop offset="0.2" stopColor="#d62828" stopOpacity="1" />
                      <stop offset="1" stopColor="#d62828" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  <rect width="1000" height="680" fill="#181818" />
                  <rect
                    width="1000"
                    height="680"
                    fill="url(#blueprint-grid)"
                  />

                  <g
                    fill="rgba(255,255,255,0.32)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="2.2"
                  >
                    <text x="180" y="72">
                      BUILDING SECTION / FIRE WATER NETWORK
                    </text>
                    <text x="820" y="72" textAnchor="end">
                      REF. SE-SYS-01
                    </text>
                  </g>

                  <rect
                    x="180"
                    y="90"
                    width="760"
                    height="540"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.2"
                  />

                  <g
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  >
                    <line x1="180" y1="250" x2="940" y2="250" />
                    <line x1="180" y1="460" x2="940" y2="460" />
                    <line x1="180" y1="620" x2="940" y2="620" />
                  </g>

                  <g
                    fill="rgba(255,255,255,0.38)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="2"
                    textAnchor="end"
                  >
                    <text x="164" y="104">
                      ROOF
                    </text>
                    <text x="164" y="246">
                      LEVEL 03
                    </text>
                    <text x="164" y="456">
                      LEVEL 02
                    </text>
                    <text x="164" y="616">
                      LEVEL 01
                    </text>
                  </g>

                  <g>
                    <line
                      x1="330"
                      y1="615"
                      x2="330"
                      y2="120"
                      stroke="url(#riser-fade)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <line
                      x1="330"
                      y1="615"
                      x2="330"
                      y2="120"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="330"
                      y1="615"
                      x2="330"
                      y2="120"
                      stroke="rgba(255,255,255,0.7)"
                      strokeWidth="1.6"
                      className="flow-line"
                    />
                    <text
                      x="344"
                      y="500"
                      fill="rgba(255,255,255,0.38)"
                      fontFamily="var(--font-sans)"
                      fontSize="8"
                      fontWeight="600"
                      letterSpacing="2"
                      transform="rotate(-90 344 500)"
                    >
                      MAIN RISER
                    </text>
                  </g>

                  {flowBranches.map((branch, index) => (
                    <g key={index}>
                      <line
                        x1={branch.x1}
                        y1={branch.y1}
                        x2={branch.x2}
                        y2={branch.y2}
                        stroke="#d62828"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <line
                        x1={branch.x1}
                        y1={branch.y1}
                        x2={branch.x2}
                        y2={branch.y2}
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.4"
                        className="flow-line"
                      />
                    </g>
                  ))}

                  <g stroke="rgba(255,255,255,0.4)" strokeWidth="1">
                    <line x1="500" y1="202" x2="500" y2="222" />
                    <line x1="740" y1="202" x2="740" y2="222" />
                    <line x1="860" y1="202" x2="860" y2="222" />
                  </g>
                  <g
                    fill="none"
                    stroke="#d62828"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="M492 222 L500 230 L508 222" />
                    <path d="M732 222 L740 230 L748 222" />
                    <path d="M852 222 L860 230 L868 222" />
                  </g>
                  <text
                    x="690"
                    y="190"
                    fill="rgba(255,255,255,0.35)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    SPRINKLER BRANCH
                  </text>

                  <rect
                    x="492"
                    y="342"
                    width="16"
                    height="20"
                    fill="#181818"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.2"
                  />
                  <text
                    x="378"
                    y="340"
                    fill="rgba(255,255,255,0.35)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    HYDRANT / LANDING VALVE
                  </text>

                  <g
                    fill="rgba(255,255,255,0.025)"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1.2"
                  >
                    <rect x="625" y="330" width="70" height="70" />
                    <rect x="730" y="500" width="80" height="80" />
                  </g>
                  <g
                    fill="none"
                    stroke="#d62828"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <circle cx="660" cy="365" r="22" />
                    <circle cx="660" cy="365" r="9" />
                    <line x1="660" y1="343" x2="660" y2="352" />
                    <line x1="660" y1="378" x2="660" y2="387" />
                  </g>
                  <g
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.2"
                  >
                    <line x1="744" y1="520" x2="796" y2="520" />
                    <line x1="744" y1="538" x2="796" y2="538" />
                    <line x1="744" y1="556" x2="796" y2="556" />
                  </g>
                  <g
                    fill="rgba(255,255,255,0.32)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="1.8"
                    textAnchor="middle"
                  >
                    <text x="660" y="418">
                      HOSE REEL
                    </text>
                    <text x="770" y="598">
                      HOSE BOX
                    </text>
                  </g>

                  <g>
                    <rect
                      x="853"
                      y="523"
                      width="20"
                      height="42"
                      rx="3"
                      fill="#d62828"
                    />
                    <line
                      x1="863"
                      y1="523"
                      x2="863"
                      y2="514"
                      stroke="rgba(255,255,255,0.7)"
                      strokeWidth="2"
                    />
                    <path
                      d="M853 529 C843 529 843 545 851 548"
                      fill="none"
                      stroke="rgba(255,255,255,0.55)"
                      strokeWidth="1.5"
                    />
                    <text
                      x="863"
                      y="590"
                      fill="rgba(255,255,255,0.32)"
                      fontFamily="var(--font-sans)"
                      fontSize="8"
                      fontWeight="600"
                      letterSpacing="1.8"
                      textAnchor="middle"
                    >
                      EXTINGUISHER
                    </text>
                  </g>

                  <g
                    fill="none"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.2"
                  >
                    <rect x="240" y="565" width="180" height="55" />
                    <circle cx="330" cy="592" r="16" fill="#181818" />
                    <path d="M323 592 L330 585 L337 592 L330 599 Z" />
                  </g>
                  <text
                    x="254"
                    y="612"
                    fill="rgba(255,255,255,0.38)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    PUMP ROOM
                  </text>

                  <g
                    fill="rgba(255,255,255,0.3)"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="1.8"
                  >
                    <text x="900" y="118" textAnchor="end">
                      N
                    </text>
                    <line
                      x1="912"
                      y1="122"
                      x2="912"
                      y2="102"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="1"
                    />
                    <path
                      d="M912 102 L908 108 L916 108 Z"
                      fill="rgba(255,255,255,0.3)"
                    />
                  </g>

                  {systemComponents.map((component, index) => {
                    const isActive = active === index;
                    return (
                      <g
                        key={component.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`Component ${component.letter}: ${component.name}. ${component.role}.`}
                        onClick={() => setActive(index)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setActive(index);
                          }
                        }}
                        className="svg-hotspot"
                      >
                        <circle
                          cx={component.hotspot.x}
                          cy={component.hotspot.y}
                          r="24"
                          fill="transparent"
                        />
                        {isActive ? (
                          <circle
                            cx={component.hotspot.x}
                            cy={component.hotspot.y}
                            r="17"
                            fill="none"
                            stroke="#d62828"
                            strokeWidth="1.4"
                            className="hotspot-pulse"
                          />
                        ) : null}
                        <circle
                          cx={component.hotspot.x}
                          cy={component.hotspot.y}
                          r="13"
                          fill={isActive ? "#d62828" : "#181818"}
                          stroke={isActive ? "#ffffff" : "#d62828"}
                          strokeWidth="1.6"
                          className="hotspot-ring"
                        />
                        <text
                          x={component.hotspot.x}
                          y={component.hotspot.y + 3.2}
                          fill="#ffffff"
                          fontFamily="var(--font-display)"
                          fontSize="8.5"
                          fontWeight="800"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {component.letter}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-3">
                <span className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Fire water path
                </span>
                <span className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  <span aria-hidden="true" className="h-2 w-2 border border-white/35" />
                  Building structure
                </span>
                <span className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-brand font-display text-[7px] font-bold text-white">
                    A
                  </span>
                  Select a component
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
