
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Timeline from "@/components/ui/timeline";

export default function Work() {
  const data = [
    {
      title: "2022 🚀",
      content: (
        <Card
          title="Start Journey"
          desc="Started my programming journey and entered the world of development, problem-solving and logic building."
          points={[
            "Learned C, C++, Python",
            "Started DSA & problem solving",
            "Built programming fundamentals",
            "Began solving LeetCode problems",
          ]}
          tags={["C++", "Python", "DSA", "Logic"]}
          color="blue"
        />
      ),
    },

    {
      title: "2023 🌐",
      content: (
        <Card
          title="Web Development"
          desc="Entered frontend development and started building modern responsive UI."
          points={[
            "HTML, CSS, JavaScript",
            "Responsive UI Development",
            "React Ecosystem",
            "Tailwind CSS",
          ]}
          tags={["HTML", "CSS", "React"]}
          color="cyan"
        />
      ),
    },

    {
      title: "2024 ⚡",
      content: (
        <Card
          title="Full Stack Engineering"
          desc="Built scalable full-stack applications with APIs and authentication."
          points={[
            "Node.js & Express",
            "MongoDB",
            "JWT Authentication",
            "Full Stack Projects",
          ]}
          tags={["Node.js", "MongoDB", "Auth"]}
          color="emerald"
        />
      ),
    },

    {
      title: "2025 🏆",
      content: (
        <Card
          title="Career Breakthrough"
          desc="Grew through advanced projects, problem-solving and professional opportunities."
          points={[
            "Offer from L7 Informatics",
            "Offer from MS Square",
            "Advanced Projects",
            "Strong DSA Practice",
          ]}
          tags={["Offers", "DSA"]}
          color="purple"
        />
      ),
    },

    /* =========================================================
       2026 — VISION WAVES
    ========================================================= */

    {
      title: "2026 🎯",
      highlight: true,
      content: (
        <Card
          title="Vision Waves"
          desc="Completed an internship in the Software Development Department as a Trainee from June to August 2026."
          points={[
            "Software Development Department",
            "Trainee Software Developer",
            "Development Tasks",
            "Professional Software Development Environment",
          ]}
          tags={[
            "Vision Waves",
            "Software Development",
            "Trainee",
          ]}
          color="cyan"
          highlight={true}
          certificate={true}
        />
      ),
    },

    /* =========================================================
       OCTOBER 2026 – PRESENT — PRODUCT-BASED COMPANY (SDE)
    ========================================================= */

    {
      title: "Oct 2026 – Present ✨",
      highlight: true,
      content: (
        <Card
          title="Product-Based Company"
          subtitleRole="Software Development Engineer (SDE)"
          subtitlePeriod="Oct 2026 – Present · Undisclosed Company"
          badgeText="Current"
          desc="Working as an SDE at a product-based company with a super chill, collaborative environment—shipping across multiple active product projects with ownership, fast iteration, and zero micromanagement."
          points={[
            "Software Development Engineer (SDE) across multiple product initiatives",
            "Chill, high-trust engineering culture with supportive peers and smooth code reviews",
            "Building end-to-end features, APIs, and responsive UI workflows across projects",
            "Balanced, focused pace that lets deep problem-solving and clean shipping thrive",
          ]}
          tags={[
            "SDE",
            "Product-Based",
            "Multi-Project",
            "Chill Culture",
          ]}
          color="cyan"
          highlight={true}
          isCurrentRole={true}
        />
      ),
    },
  ];

  return (
    <section
      id="work"
      className="
        relative
        overflow-hidden
        bg-white
        text-black
        dark:bg-black
        dark:text-white
      "
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="px-6 pt-24 text-center">
        <h2
          className="
            text-5xl
            font-black
            tracking-tight
            md:text-7xl
          "
        >
          Work &{" "}
          <span
            className="
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              bg-clip-text
              text-transparent
            "
          >
            Growth
          </span>
        </h2>

        <p
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-lg
            leading-relaxed
            text-neutral-600
            dark:text-neutral-400
          "
        >
          A journey of learning, building and continuously
          improving through real-world development.
        </p>
      </div>

      {/* =====================================================
          TIMELINE
      ===================================================== */}

      <div className="relative z-10 mt-16">
        <Timeline data={data} />
      </div>
    </section>
  );
}


/* ============================================================
   CARD COMPONENT
============================================================ */

function Card({
  title,
  subtitleRole,
  subtitlePeriod,
  badgeText,
  desc,
  points,
  tags,
  color,
  highlight,
  certificate,
  isCurrentRole,
}: {
  title: string;
  subtitleRole?: string;
  subtitlePeriod?: string;
  badgeText?: string;
  desc: string;
  points: string[];
  tags: string[];
  color: "blue" | "cyan" | "emerald" | "purple";
  highlight?: boolean;
  certificate?: boolean;
  isCurrentRole?: boolean;
}) {
  const [mode, setMode] = useState<"chill" | "shipping">("chill");
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const reduceMotion = mounted && Boolean(shouldReduceMotion);

  const colorClasses = {
    blue: {
      dot: "bg-blue-500",
      border:
        "border-blue-500/20 dark:border-blue-400/20",
      text:
        "text-blue-600 dark:text-blue-300",
      bg:
        "bg-blue-500/[0.05]",
      hover:
        "hover:border-blue-500/40",
    },

    cyan: {
      dot: "bg-cyan-400",
      border:
        "border-cyan-500/20 dark:border-cyan-400/20",
      text:
        "text-cyan-600 dark:text-cyan-300",
      bg:
        "bg-cyan-500/[0.05]",
      hover:
        "hover:border-cyan-500/40",
    },

    emerald: {
      dot: "bg-emerald-500",
      border:
        "border-emerald-500/20 dark:border-emerald-400/20",
      text:
        "text-emerald-600 dark:text-emerald-300",
      bg:
        "bg-emerald-500/[0.05]",
      hover:
        "hover:border-emerald-500/40",
    },

    purple: {
      dot: "bg-purple-500",
      border:
        "border-purple-500/20 dark:border-purple-400/20",
      text:
        "text-purple-600 dark:text-purple-300",
      bg:
        "bg-purple-500/[0.05]",
      hover:
        "hover:border-purple-500/40",
    },
  };

  const theme = colorClasses[color];

  const vibeModes: Record<
    "chill" | "shipping",
    { label: string; badge: string; copy: string }
  > = {
    chill: {
      label: "Chill Mode",
      badge: "High-Trust Flow",
      copy: "Zero micromanagement, calm async reviews, and supportive teammates — giving deep problem-solving room to breathe.",
    },
    shipping: {
      label: "Shipping Mode",
      badge: "Multi-Project Ownership",
      copy: "Fast iteration across multiple active product initiatives — building end-to-end features, clean APIs, and responsive UI.",
    },
  };

  const activeVibe = vibeModes[mode];

  return (
    <motion.div
      whileHover={
        isCurrentRole && !reduceMotion
          ? { y: -4 }
          : undefined
      }
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 24,
      }}
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        p-8
        backdrop-blur-xl

        border-black/10
        bg-white/70
        shadow-lg

        dark:border-white/10
        dark:bg-white/[0.03]
        dark:shadow-none

        ${
          isCurrentRole
            ? `
              border-cyan-500/30
              bg-gradient-to-br
              from-cyan-500/[0.11]
              via-indigo-500/[0.06]
              to-transparent
              shadow-[0_20px_60px_-20px_rgba(6,182,212,0.22)]
              hover:border-cyan-400/50

              dark:border-cyan-400/25
              dark:from-cyan-500/[0.13]
              dark:via-indigo-500/[0.08]
              dark:to-transparent
              dark:shadow-[0_20px_70px_-20px_rgba(34,211,238,0.18)]
              dark:hover:border-cyan-300/40
            `
            : highlight
              ? `
                border-cyan-500/20
                bg-gradient-to-br
                from-cyan-500/[0.08]
                via-blue-500/[0.04]
                to-transparent

                dark:border-cyan-400/15
                dark:from-cyan-500/[0.10]
                dark:via-blue-500/[0.05]
              `
              : ""
        }

        transition-colors
        duration-500
        ${highlight && !isCurrentRole ? "hover:-translate-y-1" : ""}
      `}
    >
      {/* =====================================================
          SUBTLE GLOW & CURRENT ROLE BORDER SHEEN
      ===================================================== */}

      {isCurrentRole && (
        <>
          <div
            aria-hidden="true"
            className="
              animate-work-sheen
              motion-reduce:hidden
              pointer-events-none
              absolute
              inset-y-0
              left-0
              w-1/2
              bg-gradient-to-r
              from-transparent
              via-cyan-400/[0.10]
              to-transparent
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-x-8
              top-0
              h-[1px]
              bg-gradient-to-r
              from-transparent
              via-cyan-400/80
              to-indigo-400/50
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-56
              w-56
              rounded-full
              bg-cyan-400/[0.12]
              blur-[90px]
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -bottom-20
              -left-20
              h-48
              w-48
              rounded-full
              bg-indigo-500/[0.10]
              blur-[80px]
            "
          />
        </>
      )}

      {highlight && !isCurrentRole && (
        <>
          <div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-48
              w-48
              rounded-full
              bg-cyan-400/[0.08]
              blur-[80px]
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-20
              -left-20
              h-40
              w-40
              rounded-full
              bg-blue-500/[0.05]
              blur-[70px]
            "
          />
        </>
      )}

      <div className="relative z-10">

        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="flex flex-wrap items-start justify-between gap-4">

          <div className="flex items-center gap-3.5">

            {/* VISION WAVES LOGO */}
            {highlight && title === "Vision Waves" && (
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-xl
                  border
                  border-cyan-400/20
                  bg-white
                  shadow-[0_0_25px_rgba(14,165,233,0.15)]
                "
              >
                <span
                  className="
                    text-sm
                    font-black
                    tracking-tight
                    text-blue-600
                  "
                >
                  VW
                </span>
              </div>
            )}

            {/* CURRENT ROLE MONOGRAM */}
            {isCurrentRole && (
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-cyan-400/30
                  bg-gradient-to-br
                  from-cyan-500/20
                  to-indigo-500/20
                  shadow-[0_0_25px_rgba(6,182,212,0.22)]
                "
              >
                <span
                  className="
                    bg-gradient-to-r
                    from-cyan-400
                    to-indigo-400
                    bg-clip-text
                    text-xs
                    font-black
                    tracking-wider
                    text-transparent
                  "
                >
                  SDE
                </span>
              </div>
            )}

            <div>
              <h3
                className="
                  text-3xl
                  font-black
                  tracking-tight
                  text-black
                  dark:text-white
                "
              >
                {title}
              </h3>

              {/* CURRENT ROLE SUBTITLE */}
              {isCurrentRole && (subtitleRole || subtitlePeriod) && (
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  {subtitleRole && (
                    <span
                      className="
                        text-sm
                        font-semibold
                        text-cyan-600
                        dark:text-cyan-400
                      "
                    >
                      {subtitleRole}
                    </span>
                  )}

                  {subtitleRole && subtitlePeriod && (
                    <span className="text-neutral-400">
                      •
                    </span>
                  )}

                  {subtitlePeriod && (
                    <span
                      className="
                        text-sm
                        text-neutral-500
                        dark:text-neutral-400
                      "
                    >
                      {subtitlePeriod}
                    </span>
                  )}
                </div>
              )}

              {/* VISION WAVES SUBTITLE */}
              {highlight && title === "Vision Waves" && (
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    className="
                      text-sm
                      font-medium
                      text-cyan-600
                      dark:text-cyan-400
                    "
                  >
                    Software Development
                  </span>

                  <span className="text-neutral-400">
                    •
                  </span>

                  <span
                    className="
                      text-sm
                      text-neutral-500
                      dark:text-neutral-400
                    "
                  >
                    June – August 2026
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* INTERNSHIP BADGE */}
          {highlight && title === "Vision Waves" && (
            <span
              className="
                hidden
                rounded-full
                border
                border-cyan-500/20
                bg-cyan-500/[0.06]
                px-3
                py-1.5
                text-xs
                font-semibold
                text-cyan-600
                dark:text-cyan-300
                sm:block
              "
            >
              Internship
            </span>
          )}

          {/* CURRENT ROLE LIVE BADGE */}
          {isCurrentRole && (
            <span
              className="
                inline-flex
                shrink-0
                items-center
                gap-2
                rounded-full
                border
                border-cyan-500/30
                bg-cyan-500/[0.10]
                px-3.5
                py-1.5
                text-xs
                font-semibold
                text-cyan-700
                dark:border-cyan-400/30
                dark:text-cyan-300
              "
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="
                    motion-reduce:hidden
                    absolute
                    inline-flex
                    h-full
                    w-full
                    animate-ping
                    rounded-full
                    bg-cyan-400
                    opacity-75
                  "
                />
                <span
                  className="
                    relative
                    inline-flex
                    h-2
                    w-2
                    rounded-full
                    bg-cyan-500
                    dark:bg-cyan-400
                  "
                />
              </span>
              <span>{badgeText ?? "Current"}</span>
            </span>
          )}
        </div>

        {/* ===================================================
            CURRENT ROLE MODE TOGGLE (CHILL | SHIPPING)
        =================================================== */}

        {isCurrentRole && (
          <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-white/70 p-4 dark:border-cyan-400/15 dark:bg-black/35">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Work mode toggle"
                className="inline-flex items-center rounded-full border border-black/10 bg-neutral-100/90 p-1 dark:border-white/10 dark:bg-white/[0.05]"
              >
                {(["chill", "shipping"] as const).map((option) => {
                  const isActive = mode === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
                      aria-pressed={isActive}
                      className={`
                        relative
                        z-10
                        cursor-pointer
                        rounded-full
                        px-4
                        py-1.5
                        text-xs
                        font-semibold
                        transition-colors
                        duration-200
                        ${
                          isActive
                            ? "text-white"
                            : "text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                        }
                      `}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="current-role-mode-pill"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 32,
                                }
                          }
                          className="
                            absolute
                            inset-0
                            -z-10
                            rounded-full
                            bg-gradient-to-r
                            from-cyan-500
                            to-indigo-500
                            shadow-[0_4px_14px_rgba(6,182,212,0.35)]
                          "
                        />
                      )}
                      {option === "chill" ? "Chill" : "Shipping"}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-semibold tracking-wide text-cyan-600 dark:text-cyan-400">
                {activeVibe.badge}
              </span>
            </div>

            <div className="mt-3 min-h-[2.75rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={mode}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -4 }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.18, ease: "easeOut" }
                  }
                  className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  {activeVibe.copy}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* ===================================================
            DESCRIPTION
        =================================================== */}

        <p
          className="
            mt-5
            leading-7
            text-neutral-700
            dark:text-neutral-300
          "
        >
          {desc}
        </p>

        {/* ===================================================
            POINTS
        =================================================== */}

        <ul
          className="
            mt-5
            space-y-3
            text-neutral-600
            dark:text-neutral-400
          "
        >
          {points.map((point, index) => (
            <motion.li
              key={index}
              initial={
                isCurrentRole
                  ? { opacity: 0, y: 10 }
                  : false
              }
              whileInView={
                isCurrentRole
                  ? { opacity: 1, y: 0 }
                  : undefined
              }
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay:
                  isCurrentRole && !reduceMotion
                    ? index * 0.06
                    : 0,
                ease: "easeOut",
              }}
              className="flex items-start gap-3"
            >
              <span
                className={`
                  mt-2
                  h-1.5
                  w-1.5
                  shrink-0
                  rounded-full
                  ${theme.dot}
                `}
              />

              <span>{point}</span>
            </motion.li>
          ))}
        </ul>

        {/* ===================================================
            TAGS
        =================================================== */}

        <div className="mt-6 flex flex-wrap gap-3">
          {tags.map((tag, index) => (
            <motion.span
              key={tag}
              initial={
                isCurrentRole
                  ? { opacity: 0, scale: 0.92 }
                  : false
              }
              whileInView={
                isCurrentRole
                  ? { opacity: 1, scale: 1 }
                  : undefined
              }
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay:
                  isCurrentRole && !reduceMotion
                    ? index * 0.05
                    : 0,
                ease: "easeOut",
              }}
              className={`
                rounded-full
                border
                px-4
                py-2
                text-sm
                font-semibold
                ${theme.border}
                ${theme.text}
                ${theme.bg}
                transition-all
                duration-300
                ${theme.hover}
              `}
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* ===================================================
            CERTIFICATE BUTTON
        =================================================== */}

        {certificate && (
          <div
            className="
              mt-7
              border-t
              border-black/10
              pt-6
              dark:border-white/[0.08]
            "
          >
            <a
              href="/certificates/s-internship-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-xl
                border
                border-cyan-500/20
                bg-cyan-500/[0.05]
                px-5
                py-3
                text-sm
                font-semibold
                text-cyan-600

                transition-all
                duration-300

                hover:-translate-y-0.5
                hover:border-cyan-500/40
                hover:bg-cyan-500/[0.10]
                hover:shadow-[0_8px_30px_rgba(14,165,233,0.10)]

                dark:text-cyan-300
                dark:hover:text-cyan-200
              "
            >
              <span>📄</span>

              <span>
                View Internship Certificate
              </span>

              <span
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-0.5
                "
              >
                ↗
              </span>
            </a>
          </div>
        )}

        {/* ===================================================
            VERIFIED FOOTER FOR VISION WAVES
        =================================================== */}

        {certificate && (
          <div
            className="
              mt-5
              flex
              items-center
              gap-2
              text-xs
              text-neutral-500
              dark:text-neutral-500
            "
          >
            <span
              className="
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                bg-cyan-500/10
                font-bold
                text-cyan-500
              "
            >
              ✓
            </span>

            Software Development Internship
          </div>
        )}

      </div>
    </motion.div>
  );
}



























// "use client";
// import Timeline from "@/components/ui/timeline";


// export default function Work() {
  
//   const data = [
//     {
//       title: "2022 🚀",
//       content: Card({
//         title: "Start Journey",
//         desc: "Started my programming journey and entered the world of development, problem-solving and logic building.",
//         points: [
//           "Learned C, C++, Python",
//           "Started DSA & problem solving",
//           "Built programming fundamentals",
//           "Began solving LeetCode problems",
//         ],
//         tags: ["C++", "Python", "DSA", "Logic"],
//         color: "blue",
//       }),
//     },

//     {
//       title: "2023 🌐",
//       content: Card({
//         title: "Web Development",
//         desc: "Entered frontend development and started building modern responsive UI.",
//         points: [
//           "HTML, CSS, JavaScript",
//           "Responsive UI Development",
//           "React Ecosystem",
//           "Tailwind CSS",
//         ],
//         tags: ["HTML", "CSS", "React"],
//         color: "cyan",
//       }),
//     },

//     {
//       title: "2024 ⚡",
//       content: Card({
//         title: "Full Stack Engineering",
//         desc: "Built scalable full-stack applications with APIs and authentication.",
//         points: [
//           "Node.js & Express",
//           "MongoDB",
//           "JWT Authentication",
//           "Full Stack Projects",
//         ],
//         tags: ["Node.js", "MongoDB", "Auth"],
//         color: "emerald",
//       }),
//     },

//     {
//       title: "2025 🏆",
//       content: Card({
//         title: "Career Breakthrough",
//         desc: "Grew through advanced projects, problem-solving and professional opportunities.",
//         points: [
//           "Offer from L7 Informatics",
//           "Offer from MS Square",
//           "Advanced Projects",
//           "Strong DSA Practice",
//         ],
//         tags: ["Offers", "DSA"],
//         color: "purple",
//       }),
//     },

//     /* =========================================================
//        2026 — VISION WAVES
//     ========================================================= */

//     {
//       title: "2026 🎯",
//       highlight: true,
//       content: Card({
//         title: "Vision Waves",
//         desc: "Completed an internship in the Software Development Department as a Trainee from June to August 2026.",
//         points: [
//           "Software Development Department",
//           "Trainee Software Developer",
//           "Development Tasks",
//           "Professional Software Development Environment",
//         ],
//         tags: [
//           "Vision Waves",
//           "Software Development",
//           "Trainee",
//         ],
//         color: "cyan",
//         highlight: true,
//         certificate: true,
//       }),
//     },


//   ];

//   return (
//     <section
//       id="work"
//       className="
//         relative
//         overflow-hidden
//         bg-white
//         text-black
//         dark:bg-black
//         dark:text-white
//       "
//     >
//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <div className="px-6 pt-24 text-center">
//         <h2
//           className="
//             text-5xl
//             font-black
//             tracking-tight
//             md:text-7xl
//           "
//         >
//           Work &amp;{" "}
//           <span
//             className="
//               bg-gradient-to-r
//               from-cyan-500
//               to-blue-500
//               bg-clip-text
//               text-transparent
//             "
//           >
//             Growth
//           </span>
//         </h2>

//         <p
//           className="
//             mx-auto
//             mt-6
//             max-w-2xl
//             text-lg
//             leading-relaxed
//             text-neutral-600
//             dark:text-neutral-400
//           "
//         >
//           A journey of learning, building and continuously
//           improving through real-world development.
//         </p>
//       </div>

//       {/* =====================================================
//           TIMELINE
//       ===================================================== */}

//       <div className="relative z-10 mt-16">
//         <Timeline data={data} />
//       </div>
//     </section>
//   );
// }


// /* ============================================================
//    CARD COMPONENT
// ============================================================ */



// function Card({
//   title,
//   desc,
//   points,
//   tags,
//   color,
//   highlight,
//   certificate,
//   subtitleRole,
//   subtitlePeriod,
//   badgeText,
//   isCurrentRole,
// }: {
//   title: string;
//   desc: string;
//   points: string[];
//   tags: string[];
//   color: "blue" | "cyan" | "emerald" | "purple";
//   highlight?: boolean;
//   certificate?: boolean;
//   subtitleRole?: string;
//   subtitlePeriod?: string;
//   badgeText?: string;
//   isCurrentRole?: boolean;
// }) {
//   const colorClasses = {
//     blue: {
//       dot: "bg-blue-500",
//       border:
//         "border-blue-500/20 dark:border-blue-400/20",
//       text:
//         "text-blue-600 dark:text-blue-300",
//       bg:
//         "bg-blue-500/[0.05]",
//       hover:
//         "hover:border-blue-500/40",
//     },

//     cyan: {
//       dot: "bg-cyan-400",
//       border:
//         "border-cyan-500/20 dark:border-cyan-400/20",
//       text:
//         "text-cyan-600 dark:text-cyan-300",
//       bg:
//         "bg-cyan-500/[0.05]",
//       hover:
//         "hover:border-cyan-500/40",
//     },

//     emerald: {
//       dot: "bg-emerald-500",
//       border:
//         "border-emerald-500/20 dark:border-emerald-400/20",
//       text:
//         "text-emerald-600 dark:text-emerald-300",
//       bg:
//         "bg-emerald-500/[0.05]",
//       hover:
//         "hover:border-emerald-500/40",
//     },

//     purple: {
//       dot: "bg-purple-500",
//       border:
//         "border-purple-500/20 dark:border-purple-400/20",
//       text:
//         "text-purple-600 dark:text-purple-300",
//       bg:
//         "bg-purple-500/[0.05]",
//       hover:
//         "hover:border-purple-500/40",
//     },
//   };


  
//   const theme = colorClasses[color];

//   return (
//     <div
//       className={`
//         relative
//         overflow-hidden
//         rounded-3xl
//         border
//         p-8
//         backdrop-blur-xl

//         border-black/10
//         bg-white/70
//         shadow-lg

//         dark:border-white/10
//         dark:bg-white/[0.03]
//         dark:shadow-none

//         ${
//           highlight
//             ? `
//               border-cyan-500/20
//               bg-gradient-to-br
//               from-cyan-500/[0.08]
//               via-blue-500/[0.04]
//               to-transparent

//               dark:border-cyan-400/15
//               dark:from-cyan-500/[0.10]
//               dark:via-blue-500/[0.05]
//             `
//             : ""
//         }

//         transition-all
//         duration-500
//         ${highlight ? "hover:-translate-y-1" : ""}
//       `}
//     >
//       {/* =====================================================
//           SUBTLE GLOW
//       ===================================================== */}

//       {highlight && (
//         <>
//           <div
//             className="
//               pointer-events-none
//               absolute
//               -right-20
//               -top-20
//               h-48
//               w-48
//               rounded-full
//               bg-cyan-400/[0.08]
//               blur-[80px]
//             "
//           />

//           <div
//             className="
//               pointer-events-none
//               absolute
//               -bottom-20
//               -left-20
//               h-40
//               w-40
//               rounded-full
//               bg-blue-500/[0.05]
//               blur-[70px]
//             "
//           />
//         </>
//       )}

//       <div className="relative z-10">

//         {/* ===================================================
//             HEADER
//         =================================================== */}

//         <div className="flex items-start justify-between gap-4">

//           <div className="flex items-center gap-3">

//             {/* VISION WAVES LOGO */}
//             {highlight && title === "Vision Waves" && (
//               <div
//                 className="
//                   flex
//                   h-12
//                   w-12
//                   shrink-0
//                   items-center
//                   justify-center
//                   overflow-hidden
//                   rounded-xl
//                   border
//                   border-cyan-400/20
//                   bg-white
//                   shadow-[0_0_25px_rgba(14,165,233,0.15)]
//                 "
//               >
//                 <span
//                   className="
//                     text-sm
//                     font-black
//                     tracking-tight
//                     text-blue-600
//                   "
//                 >
//                   VW
//                 </span>
//               </div>
//             )}

//             {/* CURRENT SDE EMBLEM (COMPANY NAME INTENTIONALLY HIDDEN) */}
//             {isCurrentRole && (
//               <div
//                 className="
//                   flex
//                   h-12
//                   w-12
//                   shrink-0
//                   items-center
//                   justify-center
//                   overflow-hidden
//                   rounded-xl
//                   border
//                   border-emerald-400/25
//                   bg-emerald-500/10
//                   shadow-[0_0_25px_rgba(16,185,129,0.14)]
//                 "
//               >
//                 <span
//                   className="
//                     text-xs
//                     font-black
//                     tracking-wider
//                     text-emerald-600
//                     dark:text-emerald-300
//                   "
//                 >
//                   SDE
//                 </span>
//               </div>
//             )}

//             <div>
//               <h3
//                 className="
//                   text-3xl
//                   font-black
//                   tracking-tight
//                   text-black
//                   dark:text-white
//                 "
//               >
//                 {title}
//               </h3>

//               {/* VISION WAVES SUBTITLE */}
//               {highlight && title === "Vision Waves" && (
//                 <div className="mt-1 flex flex-wrap items-center gap-2">
//                   <span
//                     className="
//                       text-sm
//                       font-medium
//                       text-cyan-600
//                       dark:text-cyan-400
//                     "
//                   >
//                     Software Development
//                   </span>

//                   <span className="text-neutral-400">
//                     •
//                   </span>

//                   <span
//                     className="
//                       text-sm
//                       text-neutral-500
//                       dark:text-neutral-400
//                     "
//                   >
//                     June – August 2026
//                   </span>
//                 </div>
//               )}

//               {/* CURRENT SDE SUBTITLE */}
//               {isCurrentRole && (
//                 <div className="mt-1 flex flex-wrap items-center gap-2">
//                   <span
//                     className="
//                       text-sm
//                       font-medium
//                       text-emerald-600
//                       dark:text-emerald-400
//                     "
//                   >
//                     {subtitleRole || "SDE"}
//                   </span>

//                   <span className="text-neutral-400">
//                     •
//                   </span>

//                   <span
//                     className="
//                       text-sm
//                       text-neutral-500
//                       dark:text-neutral-400
//                     "
//                   >
//                     {subtitlePeriod || "Oct 2026 – Present"}
//                   </span>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* INTERNSHIP BADGE */}
//           {highlight && title === "Vision Waves" && (
//             <span
//               className="
//                 hidden
//                 rounded-full
//                 border
//                 border-cyan-500/20
//                 bg-cyan-500/[0.06]
//                 px-3
//                 py-1.5
//                 text-xs
//                 font-semibold
//                 text-cyan-600
//                 dark:text-cyan-300
//                 sm:block
//               "
//             >
//               Internship
//             </span>
//           )}

//           {/* CURRENT ROLE BADGE */}
//           {isCurrentRole && (
//             <span
//               className="
//                 hidden
//                 rounded-full
//                 border
//                 border-emerald-500/25
//                 bg-emerald-500/10
//                 px-3
//                 py-1.5
//                 text-xs
//                 font-semibold
//                 text-emerald-700
//                 dark:text-emerald-300
//                 sm:block
//               "
//             >
//               {badgeText || "Current"}
//             </span>
//           )}
//         </div>

//         {/* ===================================================
//             DESCRIPTION
//         =================================================== */}

//         <p
//           className="
//             mt-5
//             leading-7
//             text-neutral-700
//             dark:text-neutral-300
//           "
//         >
//           {desc}
//         </p>

//         {/* ===================================================
//             POINTS
//         =================================================== */}

//         <ul
//           className="
//             mt-5
//             space-y-3
//             text-neutral-600
//             dark:text-neutral-400
//           "
//         >
//           {points.map((point, index) => (
//             <li
//               key={index}
//               className="flex items-start gap-3"
//             >
//               <span
//                 className={`
//                   mt-2
//                   h-1.5
//                   w-1.5
//                   shrink-0
//                   rounded-full
//                   ${theme.dot}
//                 `}
//               />

//               <span>{point}</span>
//             </li>
//           ))}
//         </ul>

//         {/* ===================================================
//             TAGS
//         =================================================== */}

//         <div className="mt-6 flex flex-wrap gap-3">
//           {tags.map((tag) => (
//             <span
//               key={tag}
//               className={`
//                 rounded-full
//                 border
//                 px-4
//                 py-2
//                 text-sm
//                 font-semibold
//                 ${theme.border}
//                 ${theme.text}
//                 ${theme.bg}
//                 transition-all
//                 duration-300
//                 ${theme.hover}
//               `}
//             >
//               {tag}
//             </span>
//           ))}
//         </div>






// {isCurrentRole && (
//           <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4 dark:border-emerald-400/20 dark:bg-emerald-500/[0.08]">
//             <div className="flex items-center gap-3.5">
//               <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-neutral-900">
//                 <img
//                   src="/bitmoji2.jpeg"
//                   alt="Developer working on laptop"
//                   className="h-12 w-12 rounded-xl object-cover"
//                 />
//                 <span className=" -right-1 -bottom-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[11px] text-white shadow">
//                   💻
//                 </span>
//               </div>

//               <div>
//                 <p className="text-sm font-bold text-neutral-900 dark:text-white">
//                   Chill Product Engineering · Multiple Projects
//                 </p>
//                 <p className="text-xs text-neutral-600 dark:text-neutral-400">
//                   SDE role · Smooth pace, high ownership, company undisclosed
//                 </p>
//               </div>
//             </div>

//             <span className="rounded-full border border-emerald-500/25 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-neutral-900/80 dark:text-emerald-300">
//               Chill Mode ☕
//             </span>
//           </div> 


// )}


        
//         {/* ===================================================
//             CERTIFICATE BUTTON
//         =================================================== */}

//         {certificate && (
//           <div
//             className="
//               mt-7
//               border-t
//               border-black/10
//               pt-6
//               dark:border-white/[0.08]
//             "
//           >
//             <a
//               href="/certificates/s-internship-certificate.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="
//                 group
//                 inline-flex
//                 items-center
//                 gap-2
//                 rounded-xl
//                 border
//                 border-cyan-500/20
//                 bg-cyan-500/[0.05]
//                 px-5
//                 py-3
//                 text-sm
//                 font-semibold
//                 text-cyan-600

//                 transition-all
//                 duration-300

//                 hover:-translate-y-0.5
//                 hover:border-cyan-500/40
//                 hover:bg-cyan-500/[0.10]
//                 hover:shadow-[0_8px_30px_rgba(14,165,233,0.10)]

//                 dark:text-cyan-300
//                 dark:hover:text-cyan-200
//               "
//             >
//               <span>📄</span>

//               <span>
//                 View Internship Certificate
//               </span>

//               <span
//                 className="
//                   transition-transform
//                   duration-300
//                   group-hover:translate-x-1
//                   group-hover:-translate-y-0.5
//                 "
//               >
//                 ↗
//               </span>
//             </a>
//           </div>
//         )}

//         {/* ===================================================
//             VERIFIED FOOTER FOR VISION WAVES
//         =================================================== */}

//         {certificate && (
//           <div
//             className="
//               mt-5
//               flex
//               items-center
//               gap-2
//               text-xs
//               text-neutral-500
//               dark:text-neutral-500
//             "
//           >
//             <span
//               className="
//                 flex
//                 h-5
//                 w-5
//                 items-center
//                 justify-center
//                 rounded-full
//                 bg-cyan-500/10
//                 font-bold
//                 text-cyan-500
//               "
//             >
//               ✓
//             </span>

//             Software Development Internship
//           </div>
//         )}

//         {/* ===================================================
//             ACTIVE ROLE FOOTER FOR CURRENT SDE
//         =================================================== */}

//         {isCurrentRole && (
//           <div
//             className="
//               mt-7
//               flex
//               flex-wrap
//               items-center
//               justify-between
//               gap-2
//               border-t
//               border-black/10
//               pt-5
//               text-xs
//               text-neutral-500
//               dark:border-white/[0.08]
//               dark:text-neutral-400
//             "
//           >
//             <div className="flex items-center gap-2">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               <span className="font-medium text-emerald-700 dark:text-emerald-300">
//                 Active · Oct 2026 – Present
//               </span>
//             </div>
//             <span>Company name kept private</span>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }