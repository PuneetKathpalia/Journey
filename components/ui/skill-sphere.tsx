"use client";

import {
  useState,
  useEffect,
  useMemo,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  siCplusplus,
  siExpress,
  siFramer,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siRedis,
  siShadcnui,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import {
  Binary,
  Bot,
  Boxes,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Gauge,
  KeyRound,
  Layers3,
  Lightbulb,
  Network,
  Pause,
  Play,
  Server,
  Sparkles,
  Trophy,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface SkillSphereItem {
  name: string;
  category: string;
  categoryIcon: LucideIcon;
}

interface SkillSphereProps {
  skills: SkillSphereItem[];
  selectedSkill: SkillSphereItem;
  onSelect: (skill: SkillSphereItem) => void;
}

type Point = {
  x: number;
  y: number;
  z: number;
};

type Rotation = {
  x: number;
  y: number;
};

type PointerPosition = {
  x: number;
  y: number;
  time: number;
};

const brandIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  "Framer Motion": siFramer,
  "Shadcn UI": siShadcnui,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  "Socket.io": siSocketdotio,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Redis: siRedis,
  "Vercel AI SDK": siVercel,
  OOP: siCplusplus,
};

const skillIcons: Record<string, LucideIcon> = {
  "Aceternity UI": Sparkles,
  "REST APIs": Network,
  "JWT Auth": KeyRound,
  "Scalable APIs": Server,
  DSA: Binary,
  DBMS: Database,
  OOP: Boxes,
  "Operating Systems": Cpu,
  "Computer Networks": Network,
  "Prompt Engineering": Lightbulb,
  "LLM Apps": Bot,
  "AI Pipelines": Workflow,
  "System Design": Network,
  "Scalable Systems": Workflow,
  Performance: Gauge,
  "Clean Architecture": Layers3,
  "350+ DSA Problems": Trophy,
  Algorithms: Binary,
  "Competitive Coding": Code2,
  "Problem Solving": BrainCircuit,
};

function SkillIcon({
  skill,
  className,
}: {
  skill: SkillSphereItem;
  className: string;
}) {
  const brand = brandIcons[skill.name];
  if (brand) {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ color: `#${brand.hex}` }}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const Icon = skillIcons[skill.name] ?? skill.categoryIcon;
  return <Icon aria-hidden="true" className={className} />;
}

export function SkillSphere({
  skills,
  selectedSkill,
  onSelect,
}: SkillSphereProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rotation = useRef<Rotation>({ x: -8, y: 0 });
  const rotationTarget = useRef<Rotation>({ x: -8, y: 0 });
  const velocity = useRef<Rotation>({ x: 0, y: 0 });
  const pointer = useRef<PointerPosition | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const drawNodesRef = useRef<() => void>(() => {});

  const orbitSkills = useMemo(
    () => skills.filter((skill) => skill.name !== selectedSkill.name),
    [skills, selectedSkill.name],
  );

  const points = useMemo<Point[]>(() => {
    const count = orbitSkills.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return orbitSkills.map((_, index) => {
      const y = 1 - (2 * (index + 0.5)) / count;
      const ring = Math.sqrt(1 - y * y);
      const angle = index * goldenAngle;

      return {
        x: Math.cos(angle) * ring,
        y,
        z: Math.sin(angle) * ring,
      };
    });
  }, [orbitSkills]);

  useEffect(() => {
    let frame = 0;
    let previousTime = 0;

    const drawNodes = () => {
      const stage = stageRef.current;
      if (stage) {
        const radius = Math.min(stage.clientWidth, stage.clientHeight) * 0.38;
        const cosX = Math.cos((rotation.current.x * Math.PI) / 180);
        const sinX = Math.sin((rotation.current.x * Math.PI) / 180);
        const cosY = Math.cos((rotation.current.y * Math.PI) / 180);
        const sinY = Math.sin((rotation.current.y * Math.PI) / 180);

        points.forEach((point, index) => {
          const node = nodeRefs.current[index];
          if (!node) return;

          const x = point.x * cosY + point.z * sinY;
          const z1 = -point.x * sinY + point.z * cosY;
          const y = point.y * cosX - z1 * sinX;
          const z = point.y * sinX + z1 * cosX;
          const depth = (z + 1) / 2;
          const scale = 0.78 + depth * 0.22;
          const opacity = 0.52 + depth * 0.48;

          if (node.style.left !== "50%") node.style.left = "50%";
          if (node.style.top !== "50%") node.style.top = "50%";
          node.style.transform =
            `translate3d(${(x * radius).toFixed(2)}px, ${(y * radius).toFixed(2)}px, ${(z * radius).toFixed(2)}px) ` +
            `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          node.style.opacity = opacity.toFixed(3);
          const zIndex = String(Math.round(10 + z * 20));
          if (node.style.zIndex !== zIndex) node.style.zIndex = zIndex;
        });
      }
    };

    drawNodesRef.current = drawNodes;

    const animate = (time: number) => {
      const elapsed = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;
      previousTime = time;

      if (!pointer.current) {
        if (!isPaused) {
          rotationTarget.current.y +=
            (prefersReducedMotion ? 6 : 14) * elapsed;
        }

        rotationTarget.current.x += velocity.current.x * elapsed;
        rotationTarget.current.y += velocity.current.y * elapsed;

        const friction = Math.exp(-5.5 * elapsed);
        velocity.current.x *= friction;
        velocity.current.y *= friction;
      }

      const smoothing = 1 - Math.exp(-20 * elapsed);
      rotation.current.x +=
        (rotationTarget.current.x - rotation.current.x) * smoothing;
      rotation.current.y +=
        (rotationTarget.current.y - rotation.current.y) * smoothing;

      drawNodes();
      frame = requestAnimationFrame(animate);
    };

    drawNodes();
    frame = requestAnimationFrame(animate);
    window.addEventListener("resize", drawNodes);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", drawNodes);
    };
  }, [isPaused, points, prefersReducedMotion]);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button")) {
      return;
    }

    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
    };
    velocity.current = { x: 0, y: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointer.current) return;

    const deltaX = event.clientX - pointer.current.x;
    const deltaY = event.clientY - pointer.current.y;
    const now = performance.now();
    const elapsed = Math.max((now - pointer.current.time) / 1000, 1 / 240);
    const rotationX = -deltaY * 0.45;
    const rotationY = deltaX * 0.45;
    const maxVelocity = 120;

    rotationTarget.current.x += rotationX;
    rotationTarget.current.y += rotationY;
    velocity.current = {
      x: Math.max(-maxVelocity, Math.min(maxVelocity, rotationX / elapsed)),
      y: Math.max(-maxVelocity, Math.min(maxVelocity, rotationY / elapsed)),
    };
    pointer.current = { x: event.clientX, y: event.clientY, time: now };
  };

  const stopDrag = () => {
    pointer.current = null;
  };

  return (
    <div
      ref={stageRef}
      role="group"
      aria-label="Interactive skill sphere. Select a skill or drag to rotate."
      className="relative mx-auto aspect-square w-full max-w-[400px] touch-pan-y select-none"
      onPointerDown={startDrag}
      onPointerMove={drag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full bg-cyan-400/[0.24] blur-[76px] dark:bg-cyan-400/[0.18]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9%] rounded-full border border-cyan-500/20 bg-[radial-gradient(circle_at_35%_28%,rgba(56,189,248,0.16),transparent_58%)] shadow-[inset_0_0_70px_rgba(14,165,233,0.12),0_0_55px_rgba(14,165,233,0.12)] dark:border-cyan-300/15 dark:bg-[radial-gradient(circle_at_35%_28%,rgba(56,189,248,0.12),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16%] rounded-full border border-dashed border-cyan-500/20 dark:border-cyan-300/15"
        style={{ transform: "rotateX(68deg)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16%] rounded-full border border-blue-500/10 dark:border-blue-300/10"
        style={{ transform: "rotateY(68deg)" }}
      />

      {orbitSkills.map((skill, index) => {
        const brandColor = brandIcons[skill.name]?.hex;

        return (
          <button
            key={skill.name}
            ref={(node) => {
              nodeRefs.current[index] = node;
            }}
            type="button"
            aria-label={`Select ${skill.name} in ${skill.category}`}
            aria-pressed={false}
            title={skill.name}
            onClick={() => onSelect(skill)}
            style={{
              left: `${50 + points[index].x * 38}%`,
              top: `${50 + points[index].y * 38}%`,
              transform: "translate(-50%, -50%)",
              willChange: "transform, opacity",
              boxShadow: brandColor
                ? `0 0 22px color-mix(in srgb, #${brandColor} 28%, transparent), 0 5px 16px rgba(15,23,42,0.18)`
                : undefined,
            }}
            className="absolute grid size-11 place-items-center rounded-full border border-white/80 bg-gradient-to-br from-white via-white to-cyan-50 p-[5px] text-cyan-700 shadow-[0_5px_18px_rgba(14,165,233,0.2)] backdrop-blur-xl transition-[border-color,box-shadow] hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)] focus-visible:z-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/25 dark:from-slate-900 dark:via-slate-950 dark:to-cyan-950 dark:text-cyan-300"
          >
            <span className="grid size-full place-items-center rounded-full bg-white/95 p-1 shadow-[inset_0_0_10px_rgba(14,165,233,0.12)]">
              <SkillIcon skill={skill} className="size-full" />
            </span>
          </button>
        );
      })}

      <button
        type="button"
        aria-label={isPaused ? "Resume globe rotation" : "Pause globe rotation"}
        aria-pressed={isPaused}
        title={isPaused ? "Resume rotation" : "Pause rotation"}
        onClick={() =>
          setIsPaused((paused) => {
            if (!paused) velocity.current = { x: 0, y: 0 };
            return !paused;
          })
        }
        className="absolute left-1/2 top-2 z-50 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-cyan-400/30 bg-white/85 text-cyan-700 shadow-[0_0_20px_rgba(34,211,238,0.2)] backdrop-blur-xl transition hover:scale-110 hover:border-cyan-400 dark:bg-slate-950/85 dark:text-cyan-300"
      >
        {isPaused ? (
          <Play aria-hidden="true" className="size-3.5" />
        ) : (
          <Pause aria-hidden="true" className="size-3.5" />
        )}
      </button>

      <button
        type="button"
        aria-label={`Selected skill: ${selectedSkill.name}`}
        aria-pressed="true"
        title={selectedSkill.name}
        onClick={() => onSelect(selectedSkill)}
        className="pointer-events-auto absolute left-1/2 top-1/2 z-40 grid size-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-500 p-[5px] shadow-[0_0_48px_rgba(34,211,238,0.52)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500"
      >
        <span className="grid size-full place-items-center rounded-full bg-white shadow-[inset_0_0_18px_rgba(14,165,233,0.16)]">
          <SkillIcon skill={selectedSkill} className="size-10" />
        </span>
      </button>

      <p className="pointer-events-none absolute bottom-1 left-0 right-0 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
        Drag to spin
      </p>
    </div>
  );
}
