"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowDown, ArrowUpRight, Flame } from "lucide-react";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { SprinklerHead } from "@/components/ui/SprinklerHead";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

function AlarmUnit() {
  return (
    <div className="relative mx-auto w-[clamp(100px,10vw,150px)]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-64px] h-20 w-2 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#d2d2d2] via-[#f7f7f7] to-[#a8a8a8] shadow-sm"
      />
      <div className="relative mx-auto flex h-[clamp(72px,7vw,94px)] w-[clamp(72px,7vw,94px)] items-center justify-center rounded-full border border-[#8f141a] bg-gradient-to-br from-[#f05a50] via-[#d62828] to-[#941319] shadow-[0_20px_35px_rgba(100,50,35,.2),inset_0_2px_4px_rgba(255,255,255,.35)]">
        <div className="flex h-1/2 w-1/2 items-center justify-center rounded-full bg-[#f7f3ed] shadow-[inset_0_2px_8px_rgba(0,0,0,.12)]">
          <span className="h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_10px_rgba(214,40,40,.65)]" />
        </div>
      </div>

      <div className="relative mt-5 rounded-md border-[5px] border-[#c92127] bg-[#f6f1e9] p-3 shadow-[0_24px_45px_rgba(100,50,35,.18)]">
        <div className="flex items-center justify-center gap-1.5 text-[#b5181f]">
          <Flame aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
          <span className="text-[8px] font-bold tracking-[0.18em]">FIRE</span>
        </div>
        <div className="mt-3 flex justify-center gap-1">
          <span className="h-1.5 w-5 rounded-sm bg-brand/20" />
          <span className="h-1.5 w-5 rounded-sm bg-brand/20" />
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
        <span aria-hidden="true" className="h-1 w-1 bg-brand" />
        Alarm / 02
      </p>
    </div>
  );
}

function HoseReelUnit() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-74px] h-[135%] w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#d5d5d5] via-[#f7f7f7] to-[#ababab] shadow-sm"
      />
      <div className="relative aspect-[3/4] overflow-hidden rounded-[5px] border-[6px] border-[#c92127] bg-[#1e1916] shadow-[0_30px_60px_rgba(80,50,30,.24)]">
        <Image
          src="/images/hose-reel.jpg"
          alt="Fire hose reel inside a red cabinet"
          fill
          loading="eager"
          sizes="190px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 ring-1 ring-inset ring-white/25"
        />
        <div
          aria-hidden="true"
          className="absolute right-2 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-full bg-white/75 shadow"
        />
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
        <span aria-hidden="true" className="h-1 w-1 bg-brand" />
        Hose reel / 01
      </p>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    stiffness: 55,
    damping: 20,
    mass: 0.7,
  });
  const smoothY = useSpring(pointerY, {
    stiffness: 55,
    damping: 20,
    mass: 0.7,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.45]);

  const bgMouseX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const bgMouseY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const oculusX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const oculusY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const sprinklerX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const sprinklerY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const leftX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const leftY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const rightX = useTransform(smoothX, [-0.5, 0.5], [24, -24]);
  const rightY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const spotlightX = useTransform(smoothX, [-0.5, 0.5], ["32%", "68%"]);
  const spotlightY = useTransform(smoothY, [-0.5, 0.5], ["26%", "74%"]);
  const spotlight = useMotionTemplate`radial-gradient(52% 52% at ${spotlightX} ${spotlightY}, rgba(255, 255, 255, 0.52), transparent 72%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="hero-heading"
      className="hero-grain relative isolate min-h-[100svh] overflow-hidden bg-[#efe9df] text-charcoal"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(125%_85%_at_50%_-15%,#fffdfa_0%,#f4eee5_44%,#e6dccf_100%)]"
      />

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          style={reduce ? undefined : { x: bgMouseX, y: bgMouseY }}
          className="absolute inset-[-2%]"
        >
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.15] grayscale-[35%] mix-blend-multiply"
          />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { x: oculusX, y: oculusY }}
        className="absolute left-1/2 top-[-31vw] z-[1] h-[58vw] w-[96vw] -translate-x-1/2 overflow-hidden rounded-[50%] border border-[#d2c7b8]/70 bg-[#f7f3ed] shadow-[inset_0_-55px_110px_rgba(120,100,80,0.13),0_35px_80px_rgba(120,100,80,0.06)]"
      >
        <Image
          src={hero.image}
          alt=""
          fill
          loading="eager"
          sizes="96vw"
          className="object-cover object-center opacity-50 grayscale-[25%] mix-blend-multiply sepia-[0.14]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_58%_at_50%_42%,rgba(255,255,255,0.92)_0%,rgba(247,243,236,0.38)_55%,rgba(212,201,186,0.22)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[6%] rounded-[50%] border border-white/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[13%] rounded-[50%] border border-[#d7cdc0]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-[20%] bottom-[8%] h-px bg-gradient-to-r from-transparent via-[#d3b28d]/50 to-transparent"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[18%] left-[7%] z-[2] w-px bg-gradient-to-b from-transparent via-[#e0b27f]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[18%] right-[7%] z-[2] w-px bg-gradient-to-b from-transparent via-[#e0b27f]/50 to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-[27%] left-1/2 z-[1] h-[48%] w-[142%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,#fffdf8_0%,#f3ece2_46%,#ded4c6_100%)] opacity-90"
      />

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { background: spotlight }}
        className="pointer-events-none absolute inset-0 z-[3]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[clamp(5.5rem,9vw,7.5rem)] z-[5]"
      >
        <motion.div
          style={reduce ? undefined : { x: sprinklerX }}
          className="relative mx-auto w-[min(78vw,1100px)]"
        >
          <div className="relative h-[15px] rounded-full bg-gradient-to-b from-[#f06459] via-[#d62828] to-[#98171d] shadow-[0_16px_30px_rgba(120,40,30,0.2)]">
            {["8%", "30%", "70%", "92%"].map((left) => (
              <span
                key={left}
                className="absolute top-1/2 h-5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#f3f3f3] via-[#a6a6a6] to-[#ededed] shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
                style={{ left }}
              />
            ))}
            <span className="absolute left-1/2 top-1/2 h-7 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#f4f4f4] via-[#9c9c9c] to-[#ededed] shadow-[0_3px_8px_rgba(0,0,0,0.24)]" />
            <span className="absolute inset-x-0 top-[4px] h-px rounded-full bg-white/45" />
          </div>
        </motion.div>
      </div>

      <motion.div
        style={reduce ? undefined : { x: sprinklerX, y: sprinklerY }}
        className="pointer-events-none absolute left-1/2 top-[clamp(5.9rem,9.6vw,8rem)] z-[6] -translate-x-1/2"
      >
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[clamp(210px,30vw,340px)] w-[clamp(210px,30vw,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#a91f25]/20"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[clamp(260px,38vw,430px)] w-[clamp(260px,38vw,430px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9beb0]/30"
          />
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <SprinklerHead className="h-[clamp(160px,17vw,250px)] w-auto drop-shadow-[0_28px_30px_rgba(90,55,35,0.2)]" />
          </motion.div>
        </div>
        <span className="sr-only">{hero.caption}</span>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.55, ease: EASE }}
        className="absolute left-[2.5%] top-[47%] z-[4] hidden w-[clamp(130px,13vw,190px)] -translate-y-1/2 xl:block"
      >
        <motion.div style={reduce ? undefined : { x: leftX, y: leftY }}>
          <HoseReelUnit />
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: EASE }}
        className="absolute right-[2.5%] top-[47%] z-[4] hidden w-[clamp(130px,13vw,190px)] -translate-y-1/2 xl:block"
      >
        <motion.div style={reduce ? undefined : { x: rightX, y: rightY }}>
          <AlarmUnit />
        </motion.div>
      </motion.div>

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col items-center justify-center px-5 pb-16 pt-[clamp(14rem,36vh,21rem)] text-center sm:px-8"
      >
        <motion.div
          style={
            reduce ? undefined : { y: contentY, opacity: contentOpacity }
          }
          className="flex w-full flex-col items-center"
        >
          <motion.div
            variants={item}
            className="hero-pill inline-flex items-center gap-2.5 rounded-full border border-charcoal/15 bg-white/45 px-4 py-2 backdrop-blur-sm"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_rgba(214,40,40,0.55)]"
            />
            <span className="whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.2em] text-charcoal/65 min-[375px]:text-[8px] min-[375px]:tracking-[0.23em] sm:text-[9px]">
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-6 font-serif text-[clamp(3.2rem,16vw,4.8rem)] font-normal leading-[0.84] tracking-[-0.04em] text-[#1c1714] sm:mt-7 lg:text-[clamp(5.5rem,12vw,11.5rem)]"
          >
            <span className="block">{hero.headline[0]}</span>
            <span className="relative mt-1 inline-block">
              <span className="relative z-10 block italic text-[#b5181f]">
                {hero.headline[1]}
              </span>
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[7px] font-semibold uppercase tracking-[0.16em] text-charcoal/55 min-[375px]:text-[8px] min-[375px]:tracking-[0.2em] sm:mt-7 sm:gap-x-2.5 sm:text-[9px] sm:tracking-[0.23em]"
          >
            {hero.disciplines.map((discipline, index) => (
              <span key={discipline} className="flex items-center gap-2.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-brand/70">
                    /
                  </span>
                ) : null}
                {discipline}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-3 rounded-lg bg-brand px-6 text-sm font-medium text-white shadow-[0_14px_30px_rgba(214,40,40,0.22)] transition-colors duration-300 hover:bg-brand-deep"
              >
                {hero.primaryCta}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#expertise"
                className="group inline-flex h-12 items-center gap-3 rounded-lg border border-charcoal/20 bg-white/35 px-6 text-sm font-medium text-charcoal backdrop-blur-sm transition-colors duration-300 hover:border-charcoal/40 hover:bg-white/70"
              >
                {hero.secondaryCta}
                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden items-center justify-center border-t border-[#cfc3b4]/40 px-8 py-4 text-[8px] font-semibold uppercase tracking-[0.2em] text-charcoal/45 sm:flex">
        <span className="absolute left-8 flex items-center gap-2">
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand" />
          {hero.location}
        </span>
        <a
          href="#about"
          className="group flex items-center gap-2 transition-colors duration-300 hover:text-charcoal"
        >
          Scroll to explore
          <span
            aria-hidden="true"
            className="relative block h-4 w-px overflow-hidden bg-charcoal/20"
          >
            <span className="absolute inset-x-0 top-0 h-2 animate-[scroll-cue_2s_ease-in-out_infinite] bg-brand" />
          </span>
        </a>
        <span className="absolute right-24 hidden lg:block">
          Samarth / 01
        </span>
      </div>
    </section>
  );
}
