"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { productCategories, productsNote } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const totalItems = productCategories.reduce(
  (total, category) => total + category.items.length,
  0,
);

export function ProductCatalogue() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(0);
  const activeCategory = productCategories[active];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const lastIndex = productCategories.length - 1;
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
    const nextCategory = productCategories[nextIndex];
    document.getElementById(`product-tab-${nextCategory.key}`)?.focus();
  }

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-line bg-paper py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="04"
          label="Product Collection"
          meta={`${productCategories.length.toString().padStart(2, "0")} categories / ${totalItems} product lines`}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="products-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              THE FIRE PROTECTION
              <br />
              <span className="text-body/35">CATALOGUE.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-body lg:ml-auto">
              A coordinated range of extinguishing equipment, water-based
              systems, detection, suppression, passive protection and site
              safety essentials.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 hidden gap-14 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Product categories"
              aria-orientation="vertical"
              className="border-t border-line"
            >
              {productCategories.map((category, index) => {
                const isActive = active === index;
                return (
                  <button
                    key={category.key}
                    id={`product-tab-${category.key}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="product-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`group flex w-full items-center gap-4 border-b border-l-2 border-line px-4 py-5 text-left transition-colors duration-300 ${
                      isActive
                        ? "border-l-brand bg-offwhite"
                        : "border-l-transparent hover:bg-offwhite/60"
                    }`}
                  >
                    <span
                      className={`w-5 font-display text-[11px] font-extrabold tracking-[0.12em] ${
                        isActive ? "text-brand" : "text-body/50"
                      }`}
                    >
                      {category.letter}
                    </span>
                    <span
                      className={`flex-1 font-display text-lg font-semibold tracking-[-0.025em] ${
                        isActive ? "text-charcoal" : "text-body"
                      }`}
                    >
                      {category.title}
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-body/55">
                      {category.items.length.toString().padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`h-4 w-4 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-brand opacity-100"
                          : "-translate-x-1 text-body opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-6 max-w-sm text-xs leading-relaxed text-body">
              {productsNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              id="product-panel"
              aria-labelledby={`product-tab-${activeCategory.key}`}
              tabIndex={0}
              className="lg:sticky lg:top-28"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
                {productCategories.map((category, index) => (
                  <div
                    key={category.key}
                    aria-hidden={active !== index}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active === index
                        ? "scale-100 opacity-100"
                        : "scale-[1.03] opacity-0"
                    }`}
                  >
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent"
                />
                <div className="absolute left-5 top-5 bg-white px-3 py-2">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                    Collection {activeCategory.letter}
                  </span>
                </div>
                <div className="absolute bottom-5 right-5 flex items-center gap-2 bg-charcoal/80 px-3 py-2 backdrop-blur-sm">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-brand" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    {activeCategory.items.length.toString().padStart(2, "0")}{" "}
                    product lines
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-6 border-b border-line pb-7 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow text-brand">
                    Category {activeCategory.letter}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold leading-none tracking-[-0.04em] md:text-4xl">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-body">
                    {activeCategory.description}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="group inline-flex shrink-0 items-center gap-3 border border-line px-4 py-3 text-[9px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:border-charcoal hover:bg-charcoal hover:text-white"
                >
                  Enquire
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Product lines">
                {activeCategory.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-3 py-2 text-xs text-charcoal"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:hidden">
          <div className="border-t border-line">
            {productCategories.map((category, index) => {
              const isOpen = mobileOpen === index;
              return (
                <div key={category.key} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setMobileOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-product-${category.key}`}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`w-5 font-display text-[11px] font-extrabold ${
                        isOpen ? "text-brand" : "text-body/50"
                      }`}
                    >
                      {category.letter}
                    </span>
                    <span className="flex-1 font-display text-lg font-semibold tracking-[-0.025em]">
                      {category.title}
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-body/55">
                      {category.items.length.toString().padStart(2, "0")}
                    </span>
                    {isOpen ? (
                      <Minus
                        aria-hidden="true"
                        className="h-4 w-4 text-brand"
                      />
                    ) : (
                      <Plus
                        aria-hidden="true"
                        className="h-4 w-4 text-body"
                      />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`mobile-product-${category.key}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6">
                          <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
                            <Image
                              src={category.image}
                              alt={category.imageAlt}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </div>
                          <p className="mt-4 text-sm leading-relaxed text-body">
                            {category.description}
                          </p>
                          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                            {category.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2 text-xs text-charcoal"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 bg-brand"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#contact"
                            className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand"
                          >
                            Enquire about this range
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-4 w-4"
                            />
                          </a>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-body">
            {productsNote}
          </p>
        </div>
      </div>
    </section>
  );
}
