"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface DockItemData {
  link: string;
  Icon: React.ReactNode;
  target?: React.HTMLAttributeAnchorTarget;
  label?: string;
}

export interface AnimatedDockProps {
  className?: string;
  items: DockItemData[];
}

export function AnimatedDock({ className, items }: AnimatedDockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label="Quick navigation dock"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-14 w-fit items-center gap-2 rounded-full border px-3.5 py-2 backdrop-blur-xl transition-colors",
        "border-neutral-200/90 bg-white/90 shadow-[0_10px_35px_rgba(0,0,0,0.08)]",
        "dark:border-white/10 dark:bg-neutral-950/90 dark:shadow-[0_12px_40px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      {items.map((item, idx) => (
        <DockItem key={`${item.link}-${idx}`} mouseX={mouseX} item={item} />
      ))}
    </motion.nav>
  );
}

interface DockItemProps {
  mouseX: MotionValue<number>;
  item: DockItemData;
}

export function DockItem({ mouseX, item }: DockItemProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-130, 0, 130], [38, 52, 38]);
  const heightSync = useTransform(distance, [-130, 0, 130], [38, 52, 38]);
  const iconScaleSync = useTransform(distance, [-130, 0, 130], [1, 1.28, 1]);

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });
  const height = useSpring(heightSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });
  const iconScale = useSpring(iconScaleSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });

  const isExternal =
    item.target === "_blank" || item.link.startsWith("mailto:");

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height }}
      className={cn(
        "flex items-center justify-center rounded-full transition-colors",
        "text-neutral-600 hover:bg-neutral-100 hover:text-black",
        "dark:text-neutral-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
      )}
    >
      <motion.span
        style={{ scale: iconScale }}
        className="flex items-center justify-center"
      >
        {item.Icon}
      </motion.span>
    </motion.div>
  );

  if (isExternal) {
    return (
      <a
        href={item.link}
        target={item.target}
        rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
        aria-label={item.label}
        title={item.label}
        className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.link}
      target={item.target}
      aria-label={item.label}
      title={item.label}
      className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
    >
      {content}
    </Link>
  );
}

export default AnimatedDock;
