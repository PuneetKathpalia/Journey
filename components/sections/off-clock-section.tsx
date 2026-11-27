"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

interface OffClockWorld extends WorksWheelItem {
  id: string;
  category: string;
  subtitle: string;
  mood: string;
}

const OFF_CLOCK_WORLDS: OffClockWorld[] = [
  {
    id: "after-hours",
    category: "Gaming",
    title: "AFTER HOURS",
    subtitle: "OPEN WORLDS. LATE NIGHTS. CLUTCH MOMENTS.",
    mood: "Neon · Freedom · Adrenaline",
    image: "/images/off-clock/after-hours.jpg",
    alt: "Neon-lit futuristic Tokyo street glowing with electric cyan and violet reflections at night",
    objectPosition: "center center",
  },
  {
    id: "game-on",
    category: "Cricket Under Lights",
    title: "GAME ON",
    subtitle: "READ THE GAME. OWN THE MOMENT.",
    mood: "Energy · Precision · Pressure",
    image: "/images/off-clock/game-on.jpg",
    alt: "Packed cricket stadium illuminated by bright floodlights under an electric blue night sky",
    objectPosition: "center 55%",
  },
  {
    id: "the-reset",
    category: "Music & Chai",
    title: "THE RESET",
    subtitle: "GOOD MUSIC. STRONG CHAI. BETTER CONVERSATIONS.",
    mood: "Warmth · Calm · Atmosphere",
    image: "/images/off-clock/the-reset.jpg",
    alt: "Intimate close-up of a vintage stage microphone with warm amber spotlight bokeh",
    objectPosition: "center 45%",
  },
  {
    id: "the-long-way",
    category: "Road & Rail Trips",
    title: "THE LONG WAY",
    subtitle: "NEW ROUTES. NEW PLACES. NEW STORIES.",
    mood: "Freedom · Discovery · Movement",
    image: "/images/off-clock/the-long-way.jpg",
    alt: "Dramatic snow-capped mountain range with atmospheric clouds and vast valley vistas",
    objectPosition: "center center",
  },
  {
    id: "build-mode",
    category: "Full-Stack Craft",
    title: "BUILD MODE",
    subtitle: "FROM IDEAS TO INTERFACES TO REAL PRODUCTS.",
    mood: "Craft · Curiosity · Creation",
    image: "/images/off-clock/build-mode.jpg",
    alt: "Dark developer workstation monitor displaying code with deep blue and purple ambient lighting",
    objectPosition: "center 40%",
  },
];

export default function OffClockSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  const reduceMotion = Boolean(shouldReduceMotion);
  const activeWorld = OFF_CLOCK_WORLDS[activeIndex] ?? OFF_CLOCK_WORLDS[0];

  return (
    <section
      id="off-clock"
      aria-labelledby="off-clock-heading"
      className="relative w-full overflow-x-hidden bg-white text-black dark:bg-black dark:text-white"
    >
      {/* Soft ambient color keeps the image carousel as the focal point. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-[18%] top-[24%] h-72 w-72 rounded-full bg-cyan-400/[0.08] blur-[100px] dark:bg-cyan-400/[0.1]"
        />
        <div
          className="absolute bottom-[10%] right-[14%] h-80 w-80 rounded-full bg-violet-400/[0.06] blur-[110px] dark:bg-violet-400/[0.08]"
        />
      </div>

      {/* =====================================================
          DESKTOP & TABLET — FULL-SCREEN 100svh CANVAS
      ===================================================== */}
      <div className="relative z-10 hidden w-full flex-col justify-between md:flex md:h-[100svh] md:min-h-[620px]">
        {/* Top Editorial Header */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="flex items-end justify-between gap-8 px-8 pt-8 lg:px-14 lg:pt-10"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-neutral-500 dark:text-neutral-400">
              A LITTLE BEYOND THE CODE
            </p>
            <h2
              id="off-clock-heading"
              className="mt-2 text-4xl font-black tracking-[-0.06em] text-black dark:text-white lg:text-6xl"
            >
              PK AFTER HOURS.
            </h2>
          </div>

          <div className="max-w-md text-right">
            <p className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 lg:text-base">
              Life beyond the screen.
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 lg:text-sm">
              Games, good music, match nights, and the long way home. A few
              things that keep me curious when the laptop closes.
            </p>
          </div>
        </motion.div>

        {/* Floating gallery stage */}
        <div className="relative w-full flex-1">
          <WorksWheel
            items={OFF_CLOCK_WORLDS}
            label="A LITTLE OFF-SCRIPT"
            onActiveChange={setActiveIndex}
            className="h-full w-full"
          />
        </div>

        <div className="flex items-center justify-between border-t border-black/[0.06] px-8 py-4 text-xs dark:border-white/[0.06] lg:px-14">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-wide text-black dark:text-white">
              {activeWorld.category}
            </span>
            <span className="hidden text-neutral-500 lg:inline dark:text-neutral-400">
              {activeWorld.mood}
            </span>
          </div>

          <span className="font-mono text-[11px] tracking-wider text-neutral-500 dark:text-neutral-400">
            Scroll or drag to explore
          </span>
        </div>
      </div>

      {/* =====================================================
          MOBILE — FULL-SCREEN EDITORIAL DECK
      ===================================================== */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 py-12 md:hidden">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            A LITTLE BEYOND THE CODE
          </p>
          <h2
            className="mt-3 text-4xl font-black tracking-[-0.06em] text-black dark:text-white"
          >
            PK AFTER HOURS.
          </h2>
          <p className="mt-2 text-base font-medium text-neutral-800 dark:text-neutral-200">
            Life beyond the screen.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Games, good music, match nights, and the long way home. A few things
            that keep me curious when the laptop closes.
          </p>
        </div>

        <div
          role="region"
          aria-label="Off the clock worlds"
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {OFF_CLOCK_WORLDS.map((world) => (
            <article
              key={world.id}
              className="relative w-[86vw] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-2xl bg-neutral-950 text-white shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={world.image}
                  alt={world.alt}
                  loading="lazy"
                  style={
                    world.objectPosition
                      ? { objectPosition: world.objectPosition }
                      : undefined
                  }
                  className="size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                />
              </div>

              <div className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  {world.category}
                </p>
                <h3 className="mt-1 text-2xl font-black tracking-tight text-white">
                  {world.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed tracking-wide text-neutral-300">
                  {world.subtitle}
                </p>
                <p className="mt-3 font-mono text-[11px] text-neutral-400">
                  {world.mood}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-4 text-center font-mono text-[11px] tracking-wider text-neutral-500 dark:text-neutral-400">
          Swipe to explore
        </p>
      </div>
    </section>
  );
}
