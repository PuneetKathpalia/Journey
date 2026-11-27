"use client";

import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

const DEMO_ITEMS: WorksWheelItem[] = [
  {
    tag: "01",
    title: "AFTER HOURS",
    subtitle: "OPEN WORLDS. LATE NIGHTS. CLUTCH MOMENTS.",
    image: "/images/off-clock/after-hours.jpg",
    alt: "Neon-lit electric blue city street glowing at night",
  },
  {
    tag: "02",
    title: "GAME ON",
    subtitle: "READ THE GAME. OWN THE MOMENT.",
    image: "/images/off-clock/game-on.jpg",
    alt: "Cricket stadium illuminated under bright floodlights at night",
  },
  {
    tag: "03",
    title: "THE RESET",
    subtitle: "GOOD MUSIC. STRONG CHAI. BETTER CONVERSATIONS.",
    image: "/images/off-clock/the-reset.jpg",
    alt: "Vintage stage microphone with warm amber spotlight bokeh",
  },
  {
    tag: "04",
    title: "THE LONG WAY",
    subtitle: "NEW ROUTES. NEW PLACES. NEW STORIES.",
    image: "/images/off-clock/the-long-way.jpg",
    alt: "Open road trip through dramatic red rock canyon landscapes",
  },
  {
    tag: "05",
    title: "BUILD MODE",
    subtitle: "FROM IDEAS TO INTERFACES TO REAL PRODUCTS.",
    image: "/images/off-clock/build-mode.jpg",
    alt: "Dark developer workstation showing code with deep blue lighting",
  },
];

export default function WorksWheelDemo() {
  return (
    <div className="bg-background text-foreground h-screen w-full">
      <WorksWheel items={DEMO_ITEMS} label="OFF CLOCK" />
    </div>
  );
}
