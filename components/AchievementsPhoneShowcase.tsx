// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "motion/react";
// import {
//   IconTrophy,
//   IconRocket,
//   IconBrandGithub,
//   IconUser,
//   IconHeart,
//   IconSparkles,
//   IconArrowUpRight,
//   IconFlame,
// } from "@tabler/icons-react";
// import { cn } from "@/lib/utils";
// import { LiquidGlass } from "@/components/ui/liquid-glass";

// const TABS = [
//   { label: "Trophies", icon: IconTrophy },
//   { label: "Startup", icon: IconRocket },
//   { label: "74+ Repos", icon: IconBrandGithub },
//   { label: "Profile", icon: IconUser },
// ];

// export function AchievementsPhoneShowcase() {
//   const reduceMotion = useReducedMotion();
//   const [active, setActive] = useState(0);
//   const [likes, setLikes] = useState(128);
//   const [liked, setLiked] = useState(false);

//   const toggleLike = () => {
//     setLiked((prev) => !prev);
//     setLikes((prev) => (liked ? prev - 1 : prev + 1));
//   };

//   return (
//     <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 lg:flex-row lg:justify-between">
//       {/* Left Narrative Column */}
//       <div className="max-w-xl space-y-5 text-center lg:text-left">
//         <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-cyan-400 uppercase">
//           <IconSparkles className="size-3.5" />
//           Interactive Milestone Pocket
//         </span>
//         <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
//           Trophies, Seed Funding &{" "}
//           <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//             74+ Repositories
//           </span>
//         </h2>
//         <p className="text-base leading-relaxed text-neutral-400">
//           Tap through the Liquid Glass dock inside the device to explore my
//           hackathon wins, ₹1 Lakh startup seed funding milestone, and open-source
//           engineering output.
//         </p>

//         {/* Quick Highlight Pills */}
//         <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
//           <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 px-4 py-2.5 text-left">
//             <p className="text-xs text-amber-300/80">Hackathons & Cups</p>
//             <p className="text-sm font-semibold text-white">Podium & TenzorX</p>
//           </div>
//           <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 text-left">
//             <p className="text-xs text-emerald-300/80">EzzGrow Startup</p>
//             <p className="text-sm font-semibold text-white">₹1L Seed Funded</p>
//           </div>
//           <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-2.5 text-left">
//             <p className="text-xs text-blue-300/80">GitHub Output</p>
//             <p className="text-sm font-semibold text-white">74+ Repositories</p>
//           </div>
//         </div>
//       </div>

//       {/* Right Interactive Liquid Glass Phone */}
//       <div className="relative flex justify-center">
//         {/* Ambient Backlight Glow for Liquid Glass Refraction */}
//         <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-amber-500/20 blur-3xl" />

//         <div className="relative h-[650px] w-[326px] overflow-hidden rounded-[50px] border-[6px] border-neutral-800 bg-neutral-950 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
//           {/* Top Liquid Glass Header with Your Photo on Right */}
//           <LiquidGlass
//             radius={28}
//             bevelDepth={12}
//             scale={36}
//             tint={0.2}
//             className="absolute inset-x-3 top-3 z-20 shadow-[0_8px_24px_rgb(0_0_0/0.4),inset_0_1px_0_rgb(255_255_255/0.15)]"
//             contentClassName="flex h-14 items-center justify-between px-4"
//           >
//             <div>
//               <p className="text-[10px] font-medium tracking-wider text-cyan-400 uppercase">
//                 Puneet OS
//               </p>
//               <span className="text-sm font-semibold tracking-tight text-white">
//                 {TABS[active].label}
//               </span>
//             </div>

//             <div className="flex items-center gap-2.5">
//               <button
//                 onClick={toggleLike}
//                 aria-label="Send kudos"
//                 className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20"
//               >
//                 <IconHeart
//                   className={cn(
//                     "size-3.5 transition",
//                     liked ? "fill-rose-500 text-rose-500" : "text-neutral-300"
//                   )}
//                 />
//                 <span>{likes}</span>
//               </button>

//               {/* Replace src with your actual avatar image path */}
//               <div className="relative">
//                 <img
//                   src="/avatar.png"
//                   alt="Puneet Kathpalia"
//                   className="size-8 rounded-full border border-white/25 object-cover"
//                 />
//                 <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-400 ring-2 ring-neutral-950" />
//               </div>
//             </div>
//           </LiquidGlass>

//           {/* Scrollable Inner Screen Content */}
//           <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none]">
//             <AnimatePresence mode="wait">
//               {active === 0 && (
//                 <motion.div
//                   key="trophies"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* Trophy Hero Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 via-neutral-900 to-neutral-900 p-4">
//                     <div className="mb-3 flex items-center justify-between">
//                       <span className="flex size-11 items-center justify-center rounded-2xl bg-amber-400/20 text-2xl shadow-inner">
//                         🏆
//                       </span>
//                       <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
//                         HACKATHON CUPS
//                       </span>
//                     </div>
//                     <h3 className="text-base font-bold text-white">
//                       Hackathon & Pitch Wins
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-neutral-300">
//                       Built & shipped rapid AI and full-stack prototypes under
//                       24–36 hr deadlines, including TenzorX National AI Hackathon.
//                     </p>
//                   </div>

//                   {/* Second Cup Card */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
//                         🥇
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           350+ DSA Problems
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           LeetCode & Competitive Logic
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Third Cup Card */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-purple-500/15 text-xl">
//                         🎖️
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           Multiple Tech Offers
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Vision Waves, L7 Informatics & MS Square
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 1 && (
//                 <motion.div
//                   key="startup"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* ₹1 Lakh Seed Funding Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 via-neutral-900 to-neutral-900 p-4">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
//                         SEED FUNDED
//                       </span>
//                       <IconFlame className="size-5 text-emerald-400" />
//                     </div>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       ₹1,00,000
//                     </p>
//                     <p className="text-xs font-medium text-emerald-300">
//                       Startup Seed Funding · EzzGrow Co-Founder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       Co-founded EzzGrow to help startups launch fast web apps,
//                       e-commerce platforms, and growth systems—generating ₹77K+
//                       in client revenue.
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2.5">
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-white">5+</p>
//                       <p className="text-[11px] text-neutral-400">
//                         Live Client Apps
//                       </p>
//                     </div>
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-white">₹77K+</p>
//                       <p className="text-[11px] text-neutral-400">
//                         Revenue Built
//                       </p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 2 && (
//                 <motion.div
//                   key="repos"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="flex flex-col gap-3"
//                 >
//                   <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 p-4">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-2xl font-extrabold text-white">
//                         74+ Repos
//                       </h3>
//                       <a
//                         href="https://github.com/puneetkathpalia"
//                         target="_blank"
//                         rel="noreferrer"
//                         className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white/20"
//                       >
//                         GitHub <IconArrowUpRight className="size-3.5" />
//                       </a>
//                     </div>
//                     <p className="mt-1 text-xs text-neutral-300">
//                       Full-stack architectures, Spring Boot APIs, React UI
//                       systems, and automation tools.
//                     </p>
//                   </div>

//                   {[
//                     {
//                       name: "MedCare Scheduler",
//                       stack: "Spring Boot · React · RBAC",
//                     },
//                     {
//                       name: "Mini CRM Platform",
//                       stack: "Node · MongoDB · Redis",
//                     },
//                     {
//                       name: "Fleet & E-Commerce Core",
//                       stack: "Next.js · TypeScript · Tailwind",
//                     },
//                   ].map((repo) => (
//                     <div
//                       key={repo.name}
//                       className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
//                     >
//                       <p className="text-sm font-semibold text-white">
//                         {repo.name}
//                       </p>
//                       <p className="mt-0.5 text-[11px] text-cyan-400">
//                         {repo.stack}
//                       </p>
//                     </div>
//                   ))}
//                 </motion.div>
//               )}

//               {active === 3 && (
//                 <motion.div
//                   key="profile"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center"
//                 >
//                   <img
//                     src="/avatar.png"
//                     alt="Puneet Kathpalia"
//                     className="size-20 rounded-full border-2 border-cyan-400/50 object-cover shadow-lg"
//                   />
//                   <h3 className="mt-3 text-base font-bold text-white">
//                     Puneet Kathpalia
//                   </h3>
//                   <p className="text-xs text-cyan-400">
//                     FullStack Engineer · Startup Builder
//                   </p>
//                   <p className="mt-2.5 text-xs leading-relaxed text-neutral-300">
//                     Building scalable web systems, clean UI components, and
//                     real-world products that ship fast.
//                   </p>
//                   <a
//                     href="https://github.com/puneetkathpalia"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200"
//                   >
//                     Explore All 74+ Repos <IconArrowUpRight className="size-4" />
//                   </a>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Bottom Liquid Glass Tab Dock */}
//           <LiquidGlass
//             bevelDepth={10}
//             scale={28}
//             aberration={2}
//             tint={0.25}
//             className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit shadow-[0_10px_28px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.2)]"
//             contentClassName="flex p-1"
//           >
//             {TABS.map((tab, i) => (
//               <button
//                 key={tab.label}
//                 onClick={() => setActive(i)}
//                 aria-label={tab.label}
//                 aria-current={active === i ? "page" : undefined}
//                 className={cn(
//                   "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
//                   active === i ? "text-white" : "text-neutral-400 hover:text-neutral-200"
//                 )}
//               >
//                 {active === i && (
//                   <motion.span
//                     layoutId="liquid-glass-tab"
//                     className="absolute inset-0 rounded-full bg-white/15"
//                     transition={
//                       reduceMotion
//                         ? { duration: 0 }
//                         : { type: "spring", bounce: 0.2, duration: 0.4 }
//                     }
//                   />
//                 )}
//                 <tab.icon className="relative size-[17px]" stroke={1.75} />
//                 <span className="relative">{tab.label}</span>
//               </button>
//             ))}
//           </LiquidGlass>
//         </div>
//       </div>
//     </section>
//   );
// }














// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "motion/react";
// import {
//   IconTrophy,
//   IconRocket,
//   IconBrandGithub,
//   IconBrandInstagram,
//   IconUser,
//   IconHeart,
//   IconSparkles,
//   IconArrowUpRight,
//   IconFlame,
//   IconAward,
//   IconCode,
// } from "@tabler/icons-react";
// import { cn } from "@/lib/utils";
// import { LiquidGlass } from "@/components/ui/liquid-glass";

// const GITHUB_BASE = "https://github.com/PuneetKathpalia";

// const REPOS = [
//   {
//     name: "binobuzz",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Jan 8",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/binobuzz`,
//   },
//   {
//     name: "captions-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 26, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/captions-frontend`,
//   },
//   {
//     name: "captions-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/captions-backend`,
//   },
//   {
//     name: "captions-mern",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Full-Stack",
//     url: `${GITHUB_BASE}/captions-mern`,
//   },
//   {
//     name: "ecocycle-mern-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/ecocycle-mern-frontend`,
//   },
//   {
//     name: "ecocycle-mern-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/ecocycle-mern-backend`,
//   },
//   {
//     name: "smart-fleet-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/smart-fleet-frontend`,
//   },
//   {
//     name: "smart-fleet-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/smart-fleet-backend`,
//   },
//   {
//     name: "kanban-puneet",
//     visibility: "Private",
//     language: "TypeScript",
//     updated: "Updated on Nov 29, 2025",
//     category: "Full-Stack",
//     url: GITHUB_BASE,
//   },
//   {
//     name: "CRM__Frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/CRM__Frontend`,
//   },
//   {
//     name: "CRM__Backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/CRM__Backend`,
//   },
// ] as const;

// const TABS = [
//   { label: "Trophies", icon: IconTrophy },
//   { label: "Startup", icon: IconRocket },
//   { label: "81+ Repos", icon: IconBrandGithub },
//   { label: "Profile", icon: IconUser },
// ];

// const FILTERS = ["All", "Full-Stack", "Frontend", "Backend"] as const;

// export function AchievementsPhoneShowcase() {
//   const reduceMotion = useReducedMotion();
//   const [active, setActive] = useState(0);
//   const [repoFilter, setRepoFilter] = useState<(typeof FILTERS)[number]>("All");
//   const [likes, setLikes] = useState(142);
//   const [liked, setLiked] = useState(false);

//   const toggleLike = () => {
//     setLiked((prev) => !prev);
//     setLikes((prev) => (liked ? prev - 1 : prev + 1));
//   };

//   const filteredRepos =
//     repoFilter === "All"
//       ? REPOS
//       : REPOS.filter((repo) => repo.category === repoFilter);

//   return (
//     <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 lg:flex-row lg:justify-between">
//       {/* Left Narrative Column */}
//       <div className="max-w-xl space-y-5 text-center lg:text-left">
//         <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-cyan-400 uppercase">
//           <IconSparkles className="size-3.5" />
//           Interactive Milestone Pocket
//         </span>

//         <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
//           Trophies, Seed Funding &amp;{" "}
//           <span className="bg-gradient-to-r from-amber-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
//             81+ Repositories
//           </span>
//         </h2>

//         <p className="text-base leading-relaxed text-neutral-400">
//           Scroll inside the Liquid Glass device and tap the dock to explore my
//           hackathon trophy, ₹1 Lakh startup seed funding milestone, and 81+
//           repositories across MERN, Smart Fleet, CRM, and Kanban builds.
//         </p>

//         {/* Quick Highlight Pills */}
//         <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
//           <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-amber-300">Trophy &amp; Hackathons</p>
//             <p className="text-sm font-semibold text-white">🏆 Winner &amp; TenzorX</p>
//           </div>
//           <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-emerald-300">EzzGrow Startup</p>
//             <p className="text-sm font-semibold text-white">₹1 Lakh Seed Funded</p>
//           </div>
//           <div className="rounded-2xl border border-blue-400/25 bg-blue-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-blue-300">GitHub Output</p>
//             <p className="text-sm font-semibold text-white">81+ Repositories</p>
//           </div>
//         </div>
//       </div>

//       {/* Right Interactive Liquid Glass Phone */}
//       <div className="relative flex justify-center">
//         {/* Multi-Tone Ambient Backlight Glow for Liquid Glass Refraction */}
//         <div className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-amber-500/25 via-cyan-500/20 to-fuchsia-500/20 blur-3xl" />

//         <div className="relative h-[660px] w-[332px] overflow-hidden rounded-[52px] border-[6px] border-neutral-800 bg-neutral-950 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
//           {/* Top Liquid Glass Header with Your Photo on Right */}
//           <LiquidGlass
//             radius={28}
//             bevelDepth={12}
//             scale={36}
//             tint={0.22}
//             className="absolute inset-x-3 top-3 z-20 shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.18)]"
//             contentClassName="flex h-14 items-center justify-between px-4"
//           >
//             <div>
//               <p className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
//                 Puneet OS · 81+ Repos
//               </p>
//               <span className="text-sm font-semibold tracking-tight text-white">
//                 {TABS[active].label}
//               </span>
//             </div>

//             <div className="flex items-center gap-2">
//               <button
//                 onClick={toggleLike}
//                 aria-label="Send kudos"
//                 className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20"
//               >
//                 <IconHeart
//                   className={cn(
//                     "size-3.5 transition",
//                     liked ? "fill-rose-500 text-rose-500" : "text-neutral-300"
//                   )}
//                 />
//                 <span>{likes}</span>
//               </button>

//               <div className="relative">
//                 <img
//                   src="/avatar.png"
//                   alt="Puneet Kathpalia"
//                   className="size-8 rounded-full border border-white/25 object-cover"
//                 />
//                 <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-400 ring-2 ring-neutral-950" />
//               </div>
//             </div>
//           </LiquidGlass>

//           {/* Scrollable Inner Screen Content */}
//           <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             <AnimatePresence mode="wait">
//               {active === 0 && (
//                 <motion.div
//                   key="trophies"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* Signature Trophy Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/25 via-amber-950/30 to-neutral-900 p-4 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
//                     <div className="mb-3 flex items-center justify-between">
//                       <span className="flex size-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/20 text-2xl shadow-inner">
//                         🏆
//                       </span>
//                       <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-300">
//                         TROPHY UNLOCKED
//                       </span>
//                     </div>
//                     <h3 className="text-base font-bold text-white">
//                       Hackathon Trophy &amp; Wins
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-neutral-300">
//                       Won a hackathon trophy for rapid product execution and
//                       competed in high-intensity builds including TenzorX
//                       National AI Hackathon.
//                     </p>
//                   </div>

//                   {/* DSA & Problem Solving */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
//                         🥇
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           350+ DSA Problems Solved
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Data Structures, Algorithms &amp; System Logic
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* 81+ Repos Milestone */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-purple-500/15 text-xl">
//                         🎖️
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           81+ Repositories Shipped
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Full-Stack MERN, Fleet, CRM &amp; UI Systems
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 1 && (
//                 <motion.div
//                   key="startup"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* ₹1 Lakh Seed Funding Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-emerald-950/30 to-neutral-900 p-4">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
//                         SEED FUNDING SECURED
//                       </span>
//                       <IconFlame className="size-5 text-emerald-400" />
//                     </div>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       ₹1,00,000
//                     </p>
//                     <p className="text-xs font-medium text-emerald-300">
//                       ₹1 Lakh Seed Funding · EzzGrow Co-Founder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       Raised ₹1 Lakh seed funding and co-founded EzzGrow to
//                       deliver high-converting websites, e-commerce setups, and
//                       scalable web apps for businesses.
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2.5">
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-emerald-400">₹1L</p>
//                       <p className="text-[11px] text-neutral-400">Seed Funding</p>
//                     </div>
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-cyan-400">81+</p>
//                       <p className="text-[11px] text-neutral-400">Total Repos</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 2 && (
//                 <motion.div
//                   key="repos"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-2.5"
//                 >
//                   {/* 81+ Repos Summary Banner */}
//                   <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 p-3.5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-xl font-extrabold text-white">
//                           81+ Repositories
//                         </h3>
//                         <p className="text-[11px] text-neutral-300">
//                           Scroll to browse recent &amp; core builds
//                         </p>
//                       </div>
//                       <a
//                         href={GITHUB_BASE}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
//                       >
//                         GitHub <IconArrowUpRight className="size-3.5" />
//                       </a>
//                     </div>

//                     {/* Filter Pills */}
//                     <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
//                       {FILTERS.map((filter) => (
//                         <button
//                           key={filter}
//                           onClick={() => setRepoFilter(filter)}
//                           className={cn(
//                             "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition",
//                             repoFilter === filter
//                               ? "bg-cyan-400 text-neutral-950"
//                               : "bg-white/10 text-neutral-300 hover:bg-white/15"
//                           )}
//                         >
//                           {filter}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* All 11 Repos List */}
//                   {filteredRepos.map((repo) => (
//                     <a
//                       key={repo.name}
//                       href={repo.url}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="group block rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
//                     >
//                       <div className="flex items-center justify-between gap-2">
//                         <div className="flex items-center gap-1.5 overflow-hidden">
//                           <span className="truncate text-xs font-bold text-blue-400 group-hover:text-cyan-300">
//                             {repo.name}
//                           </span>
//                           <span className="shrink-0 rounded-full border border-white/15 px-1.5 py-0.2 text-[9px] font-medium text-neutral-300">
//                             {repo.visibility}
//                           </span>
//                         </div>
//                         <IconArrowUpRight className="size-3.5 shrink-0 text-neutral-400 transition group-hover:text-cyan-300" />
//                       </div>

//                       <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-400">
//                         <span className="flex items-center gap-1.5">
//                           <span
//                             className={cn(
//                               "size-2 rounded-full",
//                               repo.language === "TypeScript"
//                                 ? "bg-blue-400"
//                                 : "bg-amber-400"
//                             )}
//                           />
//                           <span className="text-neutral-300">{repo.language}</span>
//                         </span>
//                         <span>{repo.updated}</span>
//                       </div>
//                     </a>
//                   ))}
//                 </motion.div>
//               )}

//               {active === 3 && (
//                 <motion.div
//                   key="profile"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center"
//                 >
//                   <div className="relative">
//                     <img
//                       src="/avatar.png"
//                       alt="Puneet Kathpalia"
//                       className="size-20 rounded-full border-2 border-cyan-400/60 object-cover shadow-lg"
//                     />
//                     <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-amber-300/40 bg-neutral-900 text-sm shadow">
//                       🏆
//                     </span>
//                   </div>

//                   <h3 className="mt-3 text-base font-bold text-white">
//                     Puneet Kathpalia
//                   </h3>
//                   <p className="text-xs font-medium text-cyan-400">
//                     Full-Stack Engineer · ₹1L Seed Funded Builder
//                   </p>
//                   <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                     81+ repositories shipped across MERN, CRM, Smart Fleet, and
//                     modern React/Next.js UIs.
//                   </p>

//                   {/* Social & Repo Action Buttons */}
//                   <div className="mt-4 flex w-full flex-col gap-2">
//                     <a
//                       href={GITHUB_BASE}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200"
//                     >
//                       <IconBrandGithub className="size-4" />
//                       <span>81+ GitHub Repositories</span>
//                       <IconArrowUpRight className="size-3.5" />
//                     </a>

//                     <a
//                       href="https://instagram.com/puneetkathpalia"
//                       target="_blank"
//                       rel="noreferrer"
//                       className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-500/15 via-purple-500/15 to-amber-500/15 py-2.5 text-xs font-semibold text-white transition hover:border-pink-400/60 hover:bg-pink-500/20"
//                     >
//                       <IconBrandInstagram className="size-4 text-pink-400" />
//                       <span>Instagram · @puneetkathpalia</span>
//                       <IconArrowUpRight className="size-3.5 text-pink-300" />
//                     </a>
//                   </div>

//                   {/* Quick Highlight Badges */}
//                   <div className="mt-4 flex w-full items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-neutral-400">
//                     <span className="flex items-center gap-1 text-amber-300">
//                       <IconAward className="size-3.5" /> Trophy Winner
//                     </span>
//                     <span className="flex items-center gap-1 text-cyan-300">
//                       <IconCode className="size-3.5" /> 81+ Repos
//                     </span>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Bottom Liquid Glass Tab Dock */}
//           <LiquidGlass
//             bevelDepth={10}
//             scale={28}
//             aberration={2}
//             tint={0.25}
//             className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit shadow-[0_10px_28px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.2)]"
//             contentClassName="flex p-1"
//           >
//             {TABS.map((tab, i) => (
//               <button
//                 key={tab.label}
//                 onClick={() => setActive(i)}
//                 aria-label={tab.label}
//                 aria-current={active === i ? "page" : undefined}
//                 className={cn(
//                   "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
//                   active === i
//                     ? "text-white"
//                     : "text-neutral-400 hover:text-neutral-200"
//                 )}
//               >
//                 {active === i && (
//                   <motion.span
//                     layoutId="liquid-glass-tab"
//                     className="absolute inset-0 rounded-full bg-white/15"
//                     transition={
//                       reduceMotion
//                         ? { duration: 0 }
//                         : { type: "spring", bounce: 0.2, duration: 0.4 }
//                     }
//                   />
//                 )}
//                 <tab.icon className="relative size-[17px]" stroke={1.75} />
//                 <span className="relative">{tab.label}</span>
//               </button>
//             ))}
//           </LiquidGlass>
//         </div>
//       </div>
//     </section>
//   );
// }














// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "motion/react";
// import {
//   IconTrophy,
//   IconRocket,
//   IconBrandGithub,
//   IconBrandInstagram,
//   IconBrandLinkedin,
//   IconUser,
//   IconHeart,
//   IconSparkles,
//   IconArrowUpRight,
//   IconFlame,
//   IconAward,
//   IconCode,
// } from "@tabler/icons-react";
// import { cn } from "@/lib/utils";
// import { LiquidGlass } from "@/components/ui/liquid-glass";

// const GITHUB_BASE = "https://github.com/PuneetKathpalia";
// const INSTAGRAM_URL = "https://instagram.com/puneetkathpalia";
// const LINKEDIN_URL = "https://www.linkedin.com/in/puneetkathpalia/";

// const REPOS = [
//   {
//     name: "binobuzz",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Jan 8",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/binobuzz`,
//   },
//   {
//     name: "captions-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 26, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/captions-frontend`,
//   },
//   {
//     name: "captions-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/captions-backend`,
//   },
//   {
//     name: "captions-mern",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Full-Stack",
//     url: `${GITHUB_BASE}/captions-mern`,
//   },
//   {
//     name: "ecocycle-mern-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/ecocycle-mern-frontend`,
//   },
//   {
//     name: "ecocycle-mern-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/ecocycle-mern-backend`,
//   },
//   {
//     name: "smart-fleet-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/smart-fleet-frontend`,
//   },
//   {
//     name: "smart-fleet-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/smart-fleet-backend`,
//   },
//   {
//     name: "kanban-puneet",
//     visibility: "Private",
//     language: "TypeScript",
//     updated: "Updated on Nov 29, 2025",
//     category: "Full-Stack",
//     url: GITHUB_BASE,
//   },
//   {
//     name: "CRM__Frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/CRM__Frontend`,
//   },
//   {
//     name: "CRM__Backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/CRM__Backend`,
//   },
// ] as const;

// const TABS = [
//   { label: "Trophies", icon: IconTrophy },
//   { label: "Startup", icon: IconRocket },
//   { label: "81+ Repos", icon: IconBrandGithub },
//   { label: "Profile", icon: IconUser },
// ];

// const FILTERS = ["All", "Full-Stack", "Frontend", "Backend"] as const;

// function AppleSocialAppsRow() {
//   return (
//     <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-3.5">
//       <div className="mb-2.5 flex items-center justify-between px-1">
//         <span className="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
//           Quick Social Apps
//         </span>
//         <span className="text-[10px] text-cyan-400">Tap to open</span>
//       </div>

//       <div className="grid grid-cols-2 gap-2.5">
//         {/* Apple-style Instagram App Tile */}
//         <a
//           href={INSTAGRAM_URL}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Open Instagram"
//           className="group flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-neutral-900/80 p-3 transition hover:scale-[1.03] hover:border-pink-400/40 active:scale-95"
//         >
//           <div className="flex size-12 items-center justify-center rounded-[14px] bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 shadow-lg shadow-pink-500/20">
//             <IconBrandInstagram className="size-7 text-white" stroke={1.8} />
//           </div>
//           <span className="text-[11px] font-semibold text-white group-hover:text-pink-300">
//             Instagram
//           </span>
//         </a>

//         {/* Apple-style LinkedIn App Tile */}
//         <a
//           href={LINKEDIN_URL}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Open LinkedIn"
//           className="group flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-neutral-900/80 p-3 transition hover:scale-[1.03] hover:border-sky-400/40 active:scale-95"
//         >
//           <div className="flex size-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-sky-400 to-[#0A66C2] shadow-lg shadow-sky-500/20">
//             <IconBrandLinkedin className="size-7 text-white" stroke={1.8} />
//           </div>
//           <span className="text-[11px] font-semibold text-white group-hover:text-sky-300">
//             LinkedIn
//           </span>
//         </a>
//       </div>
//     </div>
//   );
// }

// export function AchievementsPhoneShowcase() {
//   const reduceMotion = useReducedMotion();
//   const [active, setActive] = useState(0);
//   const [repoFilter, setRepoFilter] = useState<(typeof FILTERS)[number]>("All");
//   const [likes, setLikes] = useState(142);
//   const [liked, setLiked] = useState(false);

//   const toggleLike = () => {
//     setLiked((prev) => !prev);
//     setLikes((prev) => (liked ? prev - 1 : prev + 1));
//   };

//   const filteredRepos =
//     repoFilter === "All"
//       ? REPOS
//       : REPOS.filter((repo) => repo.category === repoFilter);

//   return (
//     <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 lg:flex-row lg:justify-between">
//       {/* Left Narrative Column */}
//       <div className="max-w-xl space-y-5 text-center lg:text-left">
//         <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-cyan-400 uppercase">
//           <IconSparkles className="size-3.5" />
//           Interactive Milestone Pocket
//         </span>

//         <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
//           Trophies, Seed Funding &amp;{" "}
//           <span className="bg-gradient-to-r from-amber-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
//             81+ Repositories
//           </span>
//         </h2>

//         <p className="text-base leading-relaxed text-neutral-400">
//           Scroll inside the Liquid Glass phone, tap the iOS-style Instagram and
//           LinkedIn app tiles, and switch tabs to see my trophy, ₹1 Lakh seed
//           funding, and 81+ repositories.
//         </p>

//         {/* Quick Highlight Pills */}
//         <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
//           <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-amber-300">Trophy &amp; Hackathons</p>
//             <p className="text-sm font-semibold text-white">🏆 Winner &amp; TenzorX</p>
//           </div>
//           <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-emerald-300">EzzGrow Startup</p>
//             <p className="text-sm font-semibold text-white">₹1 Lakh Seed Funded</p>
//           </div>
//           <div className="rounded-2xl border border-blue-400/25 bg-blue-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-blue-300">GitHub Output</p>
//             <p className="text-sm font-semibold text-white">81+ Repositories</p>
//           </div>
//         </div>
//       </div>

//       {/* Right Interactive Liquid Glass Phone */}
//       <div className="relative flex justify-center">
//         <div className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-amber-500/25 via-cyan-500/20 to-fuchsia-500/20 blur-3xl" />

//         <div className="relative h-[660px] w-[332px] overflow-hidden rounded-[52px] border-[6px] border-neutral-800 bg-neutral-950 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
//           {/* Top Liquid Glass Header with Your Photo on Right */}
//           <LiquidGlass
//             radius={28}
//             bevelDepth={12}
//             scale={36}
//             tint={0.22}
//             className="absolute inset-x-3 top-3 z-20 shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.18)]"
//             contentClassName="flex h-14 items-center justify-between px-4"
//           >
//             <div>
//               <p className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
//                 Puneet OS · 81+ Repos
//               </p>
//               <span className="text-sm font-semibold tracking-tight text-white">
//                 {TABS[active].label}
//               </span>
//             </div>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={toggleLike}
//                 aria-label="Send kudos"
//                 className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20"
//               >
//                 <IconHeart
//                   className={cn(
//                     "size-3.5 transition",
//                     liked ? "fill-rose-500 text-rose-500" : "text-neutral-300"
//                   )}
//                 />
//                 <span>{likes}</span>
//               </button>

//               <div className="relative">
//                 <img
//                   src="/avatar.png"
//                   alt="Puneet Kathpalia"
//                   className="size-8 rounded-full border border-white/25 object-cover"
//                 />
//                 <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-400 ring-2 ring-neutral-950" />
//               </div>
//             </div>
//           </LiquidGlass>

//           {/* Scrollable Inner Screen Content */}
//           <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             <AnimatePresence mode="wait">
//               {active === 0 && (
//                 <motion.div
//                   key="trophies"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* Signature Trophy Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/25 via-amber-950/30 to-neutral-900 p-4 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
//                     <div className="mb-3 flex items-center justify-between">
//                       <span className="flex size-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/20 text-2xl shadow-inner">
//                         🏆
//                       </span>
//                       <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-300">
//                         TROPHY UNLOCKED
//                       </span>
//                     </div>
//                     <h3 className="text-base font-bold text-white">
//                       Hackathon Trophy &amp; Wins
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-neutral-300">
//                       Won a hackathon trophy for rapid product execution and
//                       competed in high-intensity builds including TenzorX
//                       National AI Hackathon.
//                     </p>
//                   </div>

//                   {/* Apple-style Clickable Instagram & LinkedIn Apps inside Phone */}
//                   <AppleSocialAppsRow />

//                   {/* DSA & Problem Solving */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
//                         🥇
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           350+ DSA Problems Solved
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Data Structures, Algorithms &amp; System Logic
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 1 && (
//                 <motion.div
//                   key="startup"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* ₹1 Lakh Seed Funding Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-emerald-950/30 to-neutral-900 p-4">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
//                         SEED FUNDING SECURED
//                       </span>
//                       <IconFlame className="size-5 text-emerald-400" />
//                     </div>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       ₹1,00,000
//                     </p>
//                     <p className="text-xs font-medium text-emerald-300">
//                       ₹1 Lakh Seed Funding · EzzGrow Co-Founder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       Raised ₹1 Lakh seed funding and co-founded EzzGrow to
//                       deliver high-converting websites, e-commerce setups, and
//                       scalable web apps for businesses.
//                     </p>
//                   </div>

//                   <AppleSocialAppsRow />

//                   <div className="grid grid-cols-2 gap-2.5">
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-emerald-400">₹1L</p>
//                       <p className="text-[11px] text-neutral-400">Seed Funding</p>
//                     </div>
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-cyan-400">81+</p>
//                       <p className="text-[11px] text-neutral-400">Total Repos</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 2 && (
//                 <motion.div
//                   key="repos"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-2.5"
//                 >
//                   {/* 81+ Repos Summary Banner */}
//                   <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 p-3.5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-xl font-extrabold text-white">
//                           81+ Repositories
//                         </h3>
//                         <p className="text-[11px] text-neutral-300">
//                           Scroll to browse recent &amp; core builds
//                         </p>
//                       </div>
//                       <a
//                         href={GITHUB_BASE}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
//                       >
//                         GitHub <IconArrowUpRight className="size-3.5" />
//                       </a>
//                     </div>

//                     {/* Filter Pills */}
//                     <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
//                       {FILTERS.map((filter) => (
//                         <button
//                           key={filter}
//                           type="button"
//                           onClick={() => setRepoFilter(filter)}
//                           className={cn(
//                             "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition",
//                             repoFilter === filter
//                               ? "bg-cyan-400 text-neutral-950"
//                               : "bg-white/10 text-neutral-300 hover:bg-white/15"
//                           )}
//                         >
//                           {filter}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* All 11 Repos List */}
//                   {filteredRepos.map((repo) => (
//                     <a
//                       key={repo.name}
//                       href={repo.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="group block rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
//                     >
//                       <div className="flex items-center justify-between gap-2">
//                         <div className="flex items-center gap-1.5 overflow-hidden">
//                           <span className="truncate text-xs font-bold text-blue-400 group-hover:text-cyan-300">
//                             {repo.name}
//                           </span>
//                           <span className="shrink-0 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] font-medium text-neutral-300">
//                             {repo.visibility}
//                           </span>
//                         </div>
//                         <IconArrowUpRight className="size-3.5 shrink-0 text-neutral-400 transition group-hover:text-cyan-300" />
//                       </div>

//                       <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-400">
//                         <span className="flex items-center gap-1.5">
//                           <span
//                             className={cn(
//                               "size-2 rounded-full",
//                               repo.language === "TypeScript"
//                                 ? "bg-blue-400"
//                                 : "bg-amber-400"
//                             )}
//                           />
//                           <span className="text-neutral-300">{repo.language}</span>
//                         </span>
//                         <span>{repo.updated}</span>
//                       </div>
//                     </a>
//                   ))}
//                 </motion.div>
//               )}

//               {active === 3 && (
//                 <motion.div
//                   key="profile"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center">
//                     <div className="relative">
//                       <img
//                         src="/avatar.png"
//                         alt="Puneet Kathpalia"
//                         className="size-20 rounded-full border-2 border-cyan-400/60 object-cover shadow-lg"
//                       />
//                       <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-amber-300/40 bg-neutral-900 text-sm shadow">
//                         🏆
//                       </span>
//                     </div>

//                     <h3 className="mt-3 text-base font-bold text-white">
//                       Puneet Kathpalia
//                     </h3>
//                     <p className="text-xs font-medium text-cyan-400">
//                       Full-Stack Engineer · ₹1L Seed Funded Builder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       81+ repositories shipped across MERN, CRM, Smart Fleet, and
//                       modern React/Next.js UIs.
//                     </p>

//                     <a
//                       href={GITHUB_BASE}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200"
//                     >
//                       <IconBrandGithub className="size-4" />
//                       <span>81+ GitHub Repositories</span>
//                       <IconArrowUpRight className="size-3.5" />
//                     </a>

//                     <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-neutral-400">
//                       <span className="flex items-center gap-1 text-amber-300">
//                         <IconAward className="size-3.5" /> Trophy Winner
//                       </span>
//                       <span className="flex items-center gap-1 text-cyan-300">
//                         <IconCode className="size-3.5" /> 81+ Repos
//                       </span>
//                     </div>
//                   </div>

//                   {/* Clickable iOS-Style Instagram & LinkedIn App Tiles */}
//                   <AppleSocialAppsRow />
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Bottom Liquid Glass Tab Dock */}
//           <LiquidGlass
//             bevelDepth={10}
//             scale={28}
//             aberration={2}
//             tint={0.25}
//             className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit shadow-[0_10px_28px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.2)]"
//             contentClassName="flex p-1"
//           >
//             {TABS.map((tab, i) => (
//               <button
//                 key={tab.label}
//                 type="button"
//                 onClick={() => setActive(i)}
//                 aria-label={tab.label}
//                 aria-current={active === i ? "page" : undefined}
//                 className={cn(
//                   "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
//                   active === i
//                     ? "text-white"
//                     : "text-neutral-400 hover:text-neutral-200"
//                 )}
//               >
//                 {active === i && (
//                   <motion.span
//                     layoutId="liquid-glass-tab"
//                     className="absolute inset-0 rounded-full bg-white/15"
//                     transition={
//                       reduceMotion
//                         ? { duration: 0 }
//                         : { type: "spring", bounce: 0.2, duration: 0.4 }
//                     }
//                   />
//                 )}
//                 <tab.icon className="relative size-[17px]" stroke={1.75} />
//                 <span className="relative">{tab.label}</span>
//               </button>
//             ))}
//           </LiquidGlass>
//         </div>
//       </div>
//     </section>
//   );
// }

















// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "motion/react";
// import {
//   IconTrophy,
//   IconRocket,
//   IconBrandGithub,
//   IconBrandInstagram,
//   IconBrandLinkedin,
//   IconUser,
//   IconHeart,
//   IconSparkles,
//   IconArrowUpRight,
//   IconFlame,
//   IconAward,
//   IconCode,
// } from "@tabler/icons-react";
// import { cn } from "@/lib/utils";
// import { LiquidGlass } from "@/components/ui/liquid-glass";

// const GITHUB_BASE = "https://github.com/PuneetKathpalia";
// const INSTAGRAM_URL = "https://instagram.com/puneetkathpalia";
// const LINKEDIN_URL = "https://www.linkedin.com/in/puneetkathpalia/";

// const REPOS = [
//   {
//     name: "binobuzz",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Jan 8",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/binobuzz`,
//   },
//   {
//     name: "captions-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 26, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/captions-frontend`,
//   },
//   {
//     name: "captions-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/captions-backend`,
//   },
//   {
//     name: "captions-mern",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Full-Stack",
//     url: `${GITHUB_BASE}/captions-mern`,
//   },
//   {
//     name: "ecocycle-mern-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/ecocycle-mern-frontend`,
//   },
//   {
//     name: "ecocycle-mern-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/ecocycle-mern-backend`,
//   },
//   {
//     name: "smart-fleet-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/smart-fleet-frontend`,
//   },
//   {
//     name: "smart-fleet-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/smart-fleet-backend`,
//   },
//   {
//     name: "kanban-puneet",
//     visibility: "Private",
//     language: "TypeScript",
//     updated: "Updated on Nov 29, 2025",
//     category: "Full-Stack",
//     url: GITHUB_BASE,
//   },
//   {
//     name: "CRM__Frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/CRM__Frontend`,
//   },
//   {
//     name: "CRM__Backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/CRM__Backend`,
//   },
// ] as const;

// const TABS = [
//   { label: "Trophies", icon: IconTrophy },
//   { label: "Startup", icon: IconRocket },
//   { label: "81+ Repos", icon: IconBrandGithub },
//   { label: "Profile", icon: IconUser },
// ];

// const FILTERS = ["All", "Full-Stack", "Frontend", "Backend"] as const;

// function RealPhoneSocialIcons() {
//   return (
//     <div className="flex items-center justify-center gap-4 pt-1">
//       {/* Real iOS-style Instagram App Icon (no text) */}
//       <a
//         href={INSTAGRAM_URL}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Instagram"
//         className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shadow-[0_10px_24px_rgba(221,42,123,0.35),inset_0_1px_1px_rgba(255,255,255,0.55)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-105 active:scale-95"
//       >
//         <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/30 to-transparent" />
//         <IconBrandInstagram className="relative size-8 text-white drop-shadow" stroke={1.85} />
//       </a>

//       {/* Real iOS-style LinkedIn App Icon (no text) */}
//       <a
//         href={LINKEDIN_URL}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="LinkedIn"
//         className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-b from-[#2989E8] to-[#0A66C2] shadow-[0_10px_24px_rgba(10,102,194,0.38),inset_0_1px_1px_rgba(255,255,255,0.55)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-105 active:scale-95"
//       >
//         <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/30 to-transparent" />
//         <IconBrandLinkedin className="relative size-8 text-white drop-shadow" stroke={1.85} />
//       </a>
//     </div>
//   );
// }

// export function AchievementsPhoneShowcase() {
//   const reduceMotion = useReducedMotion();
//   const [active, setActive] = useState(0);
//   const [repoFilter, setRepoFilter] = useState<(typeof FILTERS)[number]>("All");
//   const [likes, setLikes] = useState(142);
//   const [liked, setLiked] = useState(false);

//   const toggleLike = () => {
//     setLiked((prev) => !prev);
//     setLikes((prev) => (liked ? prev - 1 : prev + 1));
//   };

//   const filteredRepos =
//     repoFilter === "All"
//       ? REPOS
//       : REPOS.filter((repo) => repo.category === repoFilter);

//   return (
//     <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 lg:flex-row lg:justify-between">
//       {/* Left Narrative Column */}
//       <div className="max-w-xl space-y-5 text-center lg:text-left">
//         <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-cyan-400 uppercase">
//           <IconSparkles className="size-3.5" />
//           Interactive Milestone Pocket
//         </span>

//         <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
//           Trophies, Seed Funding &amp;{" "}
//           <span className="bg-gradient-to-r from-amber-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
//             81+ Repositories
//           </span>
//         </h2>

//         <p className="text-base leading-relaxed text-neutral-400">
//           Scroll inside the Liquid Glass phone and switch tabs to explore my
//           hackathon trophy, ₹1 Lakh seed funding, 350+ coding problems, and 81+
//           repositories.
//         </p>

//         {/* Quick Highlight Pills */}
//         <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
//           <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-amber-300">Trophy &amp; Hackathons</p>
//             <p className="text-sm font-semibold text-white">🏆 Winner &amp; TenzorX</p>
//           </div>
//           <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-emerald-300">EzzGrow Startup</p>
//             <p className="text-sm font-semibold text-white">₹1 Lakh Seed Funded</p>
//           </div>
//           <div className="rounded-2xl border border-blue-400/25 bg-blue-500/10 px-4 py-2.5 text-left">
//             <p className="text-xs text-blue-300">GitHub Output</p>
//             <p className="text-sm font-semibold text-white">81+ Repositories</p>
//           </div>
//         </div>
//       </div>

//       {/* Right Interactive Liquid Glass Phone */}
//       <div className="relative flex justify-center">
//         <div className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-amber-500/25 via-cyan-500/20 to-fuchsia-500/20 blur-3xl" />

//         <div className="relative h-[660px] w-[332px] overflow-hidden rounded-[52px] border-[6px] border-neutral-800 bg-neutral-950 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
//           {/* Top Liquid Glass Header with Your Photo on Right */}
//           <LiquidGlass
//             radius={28}
//             bevelDepth={12}
//             scale={36}
//             tint={0.22}
//             className="absolute inset-x-3 top-3 z-20 shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.18)]"
//             contentClassName="flex h-14 items-center justify-between px-4"
//           >
//             <div>
//               <p className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
//                 Puneet OS · 81+ Repos
//               </p>
//               <span className="text-sm font-semibold tracking-tight text-white">
//                 {TABS[active].label}
//               </span>
//             </div>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={toggleLike}
//                 aria-label="Send kudos"
//                 className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20"
//               >
//                 <IconHeart
//                   className={cn(
//                     "size-3.5 transition",
//                     liked ? "fill-rose-500 text-rose-500" : "text-neutral-300"
//                   )}
//                 />
//                 <span>{likes}</span>
//               </button>

//               <div className="relative">
//                 <img
//                   src="/avatar.png"
//                   alt="Puneet Kathpalia"
//                   className="size-8 rounded-full border border-white/25 object-cover"
//                 />
//                 <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-400 ring-2 ring-neutral-950" />
//               </div>
//             </div>
//           </LiquidGlass>

//           {/* Scrollable Inner Screen Content */}
//           <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             <AnimatePresence mode="wait">
//               {active === 0 && (
//                 <motion.div
//                   key="trophies"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* Signature Trophy Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/25 via-amber-950/30 to-neutral-900 p-4 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
//                     <div className="mb-3 flex items-center justify-between">
//                       <span className="flex size-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/20 text-2xl shadow-inner">
//                         🏆
//                       </span>
//                       <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-300">
//                         TROPHY UNLOCKED
//                       </span>
//                     </div>
//                     <h3 className="text-base font-bold text-white">
//                       Hackathon Trophy &amp; Wins
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-neutral-300">
//                       Won a hackathon trophy for rapid product execution and
//                       competed in high-intensity builds including TenzorX
//                       National AI Hackathon.
//                     </p>
//                   </div>

//                   {/* 350+ Coding / DSA Problems Card */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
//                         🥇
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           350+ Coding Problems Solved
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Data Structures, Algorithms &amp; System Logic
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Pure iOS-Style Clickable Instagram & LinkedIn Icons at Bottom of Trophies */}
//                   <RealPhoneSocialIcons />
//                 </motion.div>
//               )}

//               {active === 1 && (
//                 <motion.div
//                   key="startup"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* ₹1 Lakh Seed Funding Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-emerald-950/30 to-neutral-900 p-4">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
//                         SEED FUNDING SECURED
//                       </span>
//                       <IconFlame className="size-5 text-emerald-400" />
//                     </div>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       ₹1,00,000
//                     </p>
//                     <p className="text-xs font-medium text-emerald-300">
//                       ₹1 Lakh Seed Funding · EzzGrow Co-Founder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       Raised ₹1 Lakh seed funding and co-founded EzzGrow to
//                       deliver high-converting websites, e-commerce setups, and
//                       scalable web apps for businesses.
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2.5">
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-emerald-400">₹1L</p>
//                       <p className="text-[11px] text-neutral-400">Seed Funding</p>
//                     </div>
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-cyan-400">81+</p>
//                       <p className="text-[11px] text-neutral-400">Total Repos</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 2 && (
//                 <motion.div
//                   key="repos"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-2.5"
//                 >
//                   {/* 81+ Repos Summary Banner */}
//                   <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 p-3.5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-xl font-extrabold text-white">
//                           81+ Repositories
//                         </h3>
//                         <p className="text-[11px] text-neutral-300">
//                           Scroll to browse recent &amp; core builds
//                         </p>
//                       </div>
//                       <a
//                         href={GITHUB_BASE}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
//                       >
//                         GitHub <IconArrowUpRight className="size-3.5" />
//                       </a>
//                     </div>

//                     {/* Filter Pills */}
//                     <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
//                       {FILTERS.map((filter) => (
//                         <button
//                           key={filter}
//                           type="button"
//                           onClick={() => setRepoFilter(filter)}
//                           className={cn(
//                             "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition",
//                             repoFilter === filter
//                               ? "bg-cyan-400 text-neutral-950"
//                               : "bg-white/10 text-neutral-300 hover:bg-white/15"
//                           )}
//                         >
//                           {filter}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* All 11 Repos List */}
//                   {filteredRepos.map((repo) => (
//                     <a
//                       key={repo.name}
//                       href={repo.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="group block rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
//                     >
//                       <div className="flex items-center justify-between gap-2">
//                         <div className="flex items-center gap-1.5 overflow-hidden">
//                           <span className="truncate text-xs font-bold text-blue-400 group-hover:text-cyan-300">
//                             {repo.name}
//                           </span>
//                           <span className="shrink-0 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] font-medium text-neutral-300">
//                             {repo.visibility}
//                           </span>
//                         </div>
//                         <IconArrowUpRight className="size-3.5 shrink-0 text-neutral-400 transition group-hover:text-cyan-300" />
//                       </div>

//                       <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-400">
//                         <span className="flex items-center gap-1.5">
//                           <span
//                             className={cn(
//                               "size-2 rounded-full",
//                               repo.language === "TypeScript"
//                                 ? "bg-blue-400"
//                                 : "bg-amber-400"
//                             )}
//                           />
//                           <span className="text-neutral-300">{repo.language}</span>
//                         </span>
//                         <span>{repo.updated}</span>
//                       </div>
//                     </a>
//                   ))}
//                 </motion.div>
//               )}

//               {active === 3 && (
//                 <motion.div
//                   key="profile"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center">
//                     <div className="relative">
//                       <img
//                         src="/avatar.png"
//                         alt="Puneet Kathpalia"
//                         className="size-20 rounded-full border-2 border-cyan-400/60 object-cover shadow-lg"
//                       />
//                       <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-amber-300/40 bg-neutral-900 text-sm shadow">
//                         🏆
//                       </span>
//                     </div>

//                     <h3 className="mt-3 text-base font-bold text-white">
//                       Puneet Kathpalia
//                     </h3>
//                     <p className="text-xs font-medium text-cyan-400">
//                       Full-Stack Engineer · ₹1L Seed Funded Builder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       81+ repositories shipped across MERN, CRM, Smart Fleet, and
//                       modern React/Next.js UIs.
//                     </p>

//                     <a
//                       href={GITHUB_BASE}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200"
//                     >
//                       <IconBrandGithub className="size-4" />
//                       <span>81+ GitHub Repositories</span>
//                       <IconArrowUpRight className="size-3.5" />
//                     </a>

//                     <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-neutral-400">
//                       <span className="flex items-center gap-1 text-amber-300">
//                         <IconAward className="size-3.5" /> Trophy Winner
//                       </span>
//                       <span className="flex items-center gap-1 text-cyan-300">
//                         <IconCode className="size-3.5" /> 81+ Repos
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Bottom Liquid Glass Tab Dock */}
//           <LiquidGlass
//             bevelDepth={10}
//             scale={28}
//             aberration={2}
//             tint={0.25}
//             className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit shadow-[0_10px_28px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.2)]"
//             contentClassName="flex p-1"
//           >
//             {TABS.map((tab, i) => (
//               <button
//                 key={tab.label}
//                 type="button"
//                 onClick={() => setActive(i)}
//                 aria-label={tab.label}
//                 aria-current={active === i ? "page" : undefined}
//                 className={cn(
//                   "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
//                   active === i
//                     ? "text-white"
//                     : "text-neutral-400 hover:text-neutral-200"
//                 )}
//               >
//                 {active === i && (
//                   <motion.span
//                     layoutId="liquid-glass-tab"
//                     className="absolute inset-0 rounded-full bg-white/15"
//                     transition={
//                       reduceMotion
//                         ? { duration: 0 }
//                         : { type: "spring", bounce: 0.2, duration: 0.4 }
//                     }
//                   />
//                 )}
//                 <tab.icon className="relative size-[17px]" stroke={1.75} />
//                 <span className="relative">{tab.label}</span>
//               </button>
//             ))}
//           </LiquidGlass>
//         </div>
//       </div>
//     </section>
//   );
// }


















// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "motion/react";
// import {
//   IconTrophy,
//   IconRocket,
//   IconBrandGithub,
//   IconBrandInstagram,
//   IconBrandLinkedin,
//   IconUser,
//   IconHeart,
//   IconSparkles,
//   IconArrowUpRight,
//   IconFlame,
//   IconAward,
//   IconCode,
//   IconMedal,
// } from "@tabler/icons-react";
// import { cn } from "@/lib/utils";
// import { LiquidGlass } from "@/components/ui/liquid-glass";

// const GITHUB_BASE = "https://github.com/PuneetKathpalia";
// const INSTAGRAM_URL = "https://instagram.com/puneetkathpalia";
// const LINKEDIN_URL = "https://www.linkedin.com/in/puneetkathpalia/";

// const REPOS = [
//   {
//     name: "binobuzz",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Jan 8",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/binobuzz`,
//   },
//   {
//     name: "captions-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 26, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/captions-frontend`,
//   },
//   {
//     name: "captions-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/captions-backend`,
//   },
//   {
//     name: "captions-mern",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 25, 2025",
//     category: "Full-Stack",
//     url: `${GITHUB_BASE}/captions-mern`,
//   },
//   {
//     name: "ecocycle-mern-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/ecocycle-mern-frontend`,
//   },
//   {
//     name: "ecocycle-mern-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 15, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/ecocycle-mern-backend`,
//   },
//   {
//     name: "smart-fleet-frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/smart-fleet-frontend`,
//   },
//   {
//     name: "smart-fleet-backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Dec 11, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/smart-fleet-backend`,
//   },
//   {
//     name: "kanban-puneet",
//     visibility: "Private",
//     language: "TypeScript",
//     updated: "Updated on Nov 29, 2025",
//     category: "Full-Stack",
//     url: GITHUB_BASE,
//   },
//   {
//     name: "CRM__Frontend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Frontend",
//     url: `${GITHUB_BASE}/CRM__Frontend`,
//   },
//   {
//     name: "CRM__Backend",
//     visibility: "Public",
//     language: "JavaScript",
//     updated: "Updated on Nov 20, 2025",
//     category: "Backend",
//     url: `${GITHUB_BASE}/CRM__Backend`,
//   },
// ] as const;

// const TABS = [
//   { label: "Trophies", icon: IconTrophy },
//   { label: "Startup", icon: IconRocket },
//   { label: "81+ Repos", icon: IconBrandGithub },
//   { label: "Profile", icon: IconUser },
// ];

// const FILTERS = ["All", "Full-Stack", "Frontend", "Backend"] as const;

// function RealPhoneSocialIcons() {
//   return (
//     <div className="flex items-center justify-center gap-4 pt-1 pb-2">
//       {/* Clickable iOS-style Instagram App Icon (no text) */}
//       <a
//         href={INSTAGRAM_URL}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Instagram"
//         className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shadow-[0_10px_24px_rgba(221,42,123,0.35),inset_0_1px_1px_rgba(255,255,255,0.55)] ring-1 ring-white/25 transition-transform duration-200 hover:scale-105 active:scale-95"
//       >
//         <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/35 to-transparent" />
//         <IconBrandInstagram className="relative size-8 text-white drop-shadow" stroke={1.85} />
//       </a>

//       {/* Clickable iOS-style LinkedIn App Icon (no text) */}
//       <a
//         href={LINKEDIN_URL}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="LinkedIn"
//         className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-b from-[#2989E8] to-[#0A66C2] shadow-[0_10px_24px_rgba(10,102,194,0.38),inset_0_1px_1px_rgba(255,255,255,0.55)] ring-1 ring-white/25 transition-transform duration-200 hover:scale-105 active:scale-95"
//       >
//         <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/35 to-transparent" />
//         <IconBrandLinkedin className="relative size-8 text-white drop-shadow" stroke={1.85} />
//       </a>
//     </div>
//   );
// }

// export function AchievementsPhoneShowcase() {
//   const reduceMotion = useReducedMotion();
//   const [active, setActive] = useState(0);
//   const [repoFilter, setRepoFilter] = useState<(typeof FILTERS)[number]>("All");
//   const [likes, setLikes] = useState(142);
//   const [liked, setLiked] = useState(false);

//   const toggleLike = () => {
//     setLiked((prev) => !prev);
//     setLikes((prev) => (liked ? prev - 1 : prev + 1));
//   };

//   const filteredRepos =
//     repoFilter === "All"
//       ? REPOS
//       : REPOS.filter((repo) => repo.category === repoFilter);

//   return (
//     <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 text-neutral-900 dark:text-white lg:flex-row lg:justify-between">
//       {/* Subtle Light/Dark Backdrop Glow */}
//       <div className="pointer-events-none absolute top-10 left-10 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
//       <div className="pointer-events-none absolute right-10 bottom-10 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/15" />

//       {/* Left Narrative Column */}
//       <div className="relative z-10 max-w-xl space-y-5 text-center lg:text-left">
//         <span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-700 uppercase dark:border-cyan-500/25 dark:text-cyan-400">
//           <IconSparkles className="size-3.5" />
//           Interactive Milestone Pocket
//         </span>

//         <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
//           Trophies, Seed Funding &amp;{" "}
//           <span className="bg-gradient-to-r from-amber-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-cyan-400 dark:to-blue-500">
//             81+ Repositories
//           </span>
//         </h2>

//         <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
//           Scroll inside the Liquid Glass phone and switch tabs to explore my
//           hackathon trophy, ₹1 Lakh seed funding, 350+ coding problems, and 81+
//           repositories.
//         </p>

//         {/* Quick Highlight Pills (Light & Dark Mode Ready) */}
//         <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
//           <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-left shadow-xs dark:border-amber-400/25">
//             <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
//               Trophy &amp; Hackathons
//             </p>
//             <p className="text-sm font-semibold text-neutral-900 dark:text-white">
//               🏆 Winner &amp; TenzorX
//             </p>
//           </div>
//           <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-left shadow-xs dark:border-emerald-400/25">
//             <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
//               EzzGrow Startup
//             </p>
//             <p className="text-sm font-semibold text-neutral-900 dark:text-white">
//               ₹1 Lakh Seed Funded
//             </p>
//           </div>
//           <div className="rounded-2xl border border-blue-500/25 bg-blue-500/10 px-4 py-2.5 text-left shadow-xs dark:border-blue-400/25">
//             <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
//               GitHub Output
//             </p>
//             <p className="text-sm font-semibold text-neutral-900 dark:text-white">
//               81+ Repositories
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Right Interactive Liquid Glass Phone */}
//       <div className="relative z-10 flex justify-center">
//         <div className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-amber-500/20 via-cyan-500/20 to-fuchsia-500/20 blur-3xl dark:from-amber-500/25 dark:via-cyan-500/20 dark:to-fuchsia-500/20" />

//         <div className="relative h-[660px] w-[332px] overflow-hidden rounded-[52px] border-[6px] border-neutral-800 bg-neutral-950 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.35)] ring-1 ring-black/10 dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.95)] dark:ring-white/15">
//           {/* Top Liquid Glass Header with Your Photo on Right */}
//           <LiquidGlass
//             radius={28}
//             bevelDepth={12}
//             scale={36}
//             tint={0.22}
//             className="absolute inset-x-3 top-3 z-20 shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.18)]"
//             contentClassName="flex h-14 items-center justify-between px-4"
//           >
//             <div>
//               <p className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
//                 Puneet OS · 81+ Repos
//               </p>
//               <span className="text-sm font-semibold tracking-tight text-white">
//                 {TABS[active].label}
//               </span>
//             </div>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={toggleLike}
//                 aria-label="Send kudos"
//                 className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20"
//               >
//                 <IconHeart
//                   className={cn(
//                     "size-3.5 transition",
//                     liked ? "fill-rose-500 text-rose-500" : "text-neutral-300"
//                   )}
//                 />
//                 <span>{likes}</span>
//               </button>

//               <div className="relative">
//                 <img
//                   src="/images/pk.jpg"
//                   alt="Puneet Kathpalia"
//                   className="size-8 rounded-full border border-white/25 object-cover"
//                 />
//                 <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-400 ring-2 ring-neutral-950" />
//               </div>
//             </div>
//           </LiquidGlass>

//           {/* Scrollable Inner Screen Content */}
//           <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             <AnimatePresence mode="wait">
//               {active === 0 && (
//                 <motion.div
//                   key="trophies"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* Signature Trophy Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/25 via-amber-950/30 to-neutral-900 p-4 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
//                     <div className="mb-2.5 flex items-center justify-between">
//                       <span className="flex size-11 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/20 text-2xl shadow-inner">
//                         🏆
//                       </span>
//                       <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-300">
//                         TROPHY UNLOCKED
//                       </span>
//                     </div>
//                     <h3 className="text-base font-bold text-white">
//                       Hackathon Trophy &amp; Wins
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-neutral-300">
//                       Won a hackathon trophy for rapid product execution and
//                       competed in high-intensity builds including TenzorX
//                       National AI Hackathon.
//                     </p>
//                   </div>

//                   {/* Extra Milestone Card Above 350+ for Full Stack Feel */}
//                   <div className="rounded-3xl border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/15 via-neutral-900 to-neutral-900 p-3.5">
//                     <div className="flex items-center justify-between gap-2">
//                       <div className="flex items-center gap-2.5">
//                         <span className="flex size-9 items-center justify-center rounded-2xl bg-fuchsia-500/20 text-fuchsia-300">
//                           <IconMedal className="size-5" />
//                         </span>
//                         <div>
//                           <h4 className="text-xs font-bold text-white">
//                             TenzorX &amp; Tech Sprints
//                           </h4>
//                           <p className="text-[11px] text-neutral-400">
//                             National AI Hackathon · Live Shipped Builds
//                           </p>
//                         </div>
//                       </div>
//                       <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-fuchsia-200">
//                         CUP
//                       </span>
//                     </div>
//                   </div>

//                   {/* 350+ Coding / DSA Problems Card */}
//                   <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
//                         🥇
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-white">
//                           350+ Coding Problems Solved
//                         </h4>
//                         <p className="text-xs text-neutral-400">
//                           Data Structures, Algorithms &amp; System Logic
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Clickable iOS-Style Instagram & LinkedIn Icons Under 350+ Card */}
//                   <RealPhoneSocialIcons />
//                 </motion.div>
//               )}

//               {active === 1 && (
//                 <motion.div
//                   key="startup"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   {/* ₹1 Lakh Seed Funding Card */}
//                   <div className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-emerald-950/30 to-neutral-900 p-4">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
//                         SEED FUNDING SECURED
//                       </span>
//                       <IconFlame className="size-5 text-emerald-400" />
//                     </div>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       ₹1,00,000
//                     </p>
//                     <p className="text-xs font-medium text-emerald-300">
//                       ₹1 Lakh Seed Funding · EzzGrow Co-Founder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       Raised ₹1 Lakh seed funding and co-founded EzzGrow to
//                       deliver high-converting websites, e-commerce setups, and
//                       scalable web apps for businesses.
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2.5">
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-emerald-400">₹1L</p>
//                       <p className="text-[11px] text-neutral-400">Seed Funding</p>
//                     </div>
//                     <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
//                       <p className="text-lg font-bold text-cyan-400">81+</p>
//                       <p className="text-[11px] text-neutral-400">Total Repos</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}

//               {active === 2 && (
//                 <motion.div
//                   key="repos"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-2.5"
//                 >
//                   {/* 81+ Repos Summary Banner */}
//                   <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 p-3.5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-xl font-extrabold text-white">
//                           81+ Repositories
//                         </h3>
//                         <p className="text-[11px] text-neutral-300">
//                           Scroll to browse recent &amp; core builds
//                         </p>
//                       </div>
//                       <a
//                         href={GITHUB_BASE}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
//                       >
//                         GitHub <IconArrowUpRight className="size-3.5" />
//                       </a>
//                     </div>

//                     {/* Filter Pills */}
//                     <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
//                       {FILTERS.map((filter) => (
//                         <button
//                           key={filter}
//                           type="button"
//                           onClick={() => setRepoFilter(filter)}
//                           className={cn(
//                             "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition",
//                             repoFilter === filter
//                               ? "bg-cyan-400 text-neutral-950"
//                               : "bg-white/10 text-neutral-300 hover:bg-white/15"
//                           )}
//                         >
//                           {filter}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* All 11 Repos List */}
//                   {filteredRepos.map((repo) => (
//                     <a
//                       key={repo.name}
//                       href={repo.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="group block rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
//                     >
//                       <div className="flex items-center justify-between gap-2">
//                         <div className="flex items-center gap-1.5 overflow-hidden">
//                           <span className="truncate text-xs font-bold text-blue-400 group-hover:text-cyan-300">
//                             {repo.name}
//                           </span>
//                           <span className="shrink-0 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] font-medium text-neutral-300">
//                             {repo.visibility}
//                           </span>
//                         </div>
//                         <IconArrowUpRight className="size-3.5 shrink-0 text-neutral-400 transition group-hover:text-cyan-300" />
//                       </div>

//                       <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-400">
//                         <span className="flex items-center gap-1.5">
//                           <span
//                             className={cn(
//                               "size-2 rounded-full",
//                               repo.language === "TypeScript"
//                                 ? "bg-blue-400"
//                                 : "bg-amber-400"
//                             )}
//                           />
//                           <span className="text-neutral-300">{repo.language}</span>
//                         </span>
//                         <span>{repo.updated}</span>
//                       </div>
//                     </a>
//                   ))}
//                 </motion.div>
//               )}

//               {active === 3 && (
//                 <motion.div
//                   key="profile"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.22 }}
//                   className="flex flex-col gap-3"
//                 >
//                   <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center">
//                     <div className="relative">
//                       <img
//                         src="/images/pk.jpg"
//                         alt="Puneet Kathpalia"
//                         className="size-20 rounded-full border-2 border-cyan-400/60 object-cover shadow-lg"
//                       />
//                       <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-amber-300/40 bg-neutral-900 text-sm shadow">
//                         🏆
//                       </span>
//                     </div>

//                     <h3 className="mt-3 text-base font-bold text-white">
//                       Puneet Kathpalia
//                     </h3>
//                     <p className="text-xs font-medium text-cyan-400">
//                       Full-Stack Engineer · ₹1L Seed Funded Builder
//                     </p>
//                     <p className="mt-2 text-xs leading-relaxed text-neutral-300">
//                       81+ repositories shipped across MERN, CRM, Smart Fleet, and
//                       modern React/Next.js UIs.
//                     </p>

//                     <a
//                       href={GITHUB_BASE}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200"
//                     >
//                       <IconBrandGithub className="size-4" />
//                       <span>81+ GitHub Repositories</span>
//                       <IconArrowUpRight className="size-3.5" />
//                     </a>

//                     <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-neutral-400">
//                       <span className="flex items-center gap-1 text-amber-300">
//                         <IconAward className="size-3.5" /> Trophy Winner
//                       </span>
//                       <span className="flex items-center gap-1 text-cyan-300">
//                         <IconCode className="size-3.5" /> 81+ Repos
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Bottom Liquid Glass Tab Dock */}
//           <LiquidGlass
//             bevelDepth={10}
//             scale={28}
//             aberration={2}
//             tint={0.25}
//             className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit shadow-[0_10px_28px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.2)]"
//             contentClassName="flex p-1"
//           >
//             {TABS.map((tab, i) => (
//               <button
//                 key={tab.label}
//                 type="button"
//                 onClick={() => setActive(i)}
//                 aria-label={tab.label}
//                 aria-current={active === i ? "page" : undefined}
//                 className={cn(
//                   "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
//                   active === i
//                     ? "text-white"
//                     : "text-neutral-400 hover:text-neutral-200"
//                 )}
//               >
//                 {active === i && (
//                   <motion.span
//                     layoutId="liquid-glass-tab"
//                     className="absolute inset-0 rounded-full bg-white/15"
//                     transition={
//                       reduceMotion
//                         ? { duration: 0 }
//                         : { type: "spring", bounce: 0.2, duration: 0.4 }
//                     }
//                   />
//                 )}
//                 <tab.icon className="relative size-[17px]" stroke={1.75} />
//                 <span className="relative">{tab.label}</span>
//               </button>
//             ))}
//           </LiquidGlass>
//         </div>
//       </div>
//     </section>
//   );
// }












"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  IconTrophy,
  IconRocket,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconUser,
  IconHeart,
  IconSparkles,
  IconArrowUpRight,
  IconFlame,
  IconAward,
  IconCode,
  IconMedal,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { LiquidGlass } from "@/components/ui/liquid-glass";

const AVATAR_SRC = "/images/pk.jpg";
const GITHUB_BASE = "https://github.com/PuneetKathpalia";
const INSTAGRAM_URL = "https://instagram.com/puneetkathpalia";
const LINKEDIN_URL = "https://www.linkedin.com/in/puneetkathpalia/";

const REPOS = [
  {
    name: "binobuzz",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Jan 8",
    category: "Frontend",
    url: `${GITHUB_BASE}/binobuzz`,
  },
  {
    name: "captions-frontend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 26, 2025",
    category: "Frontend",
    url: `${GITHUB_BASE}/captions-frontend`,
  },
  {
    name: "captions-backend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 25, 2025",
    category: "Backend",
    url: `${GITHUB_BASE}/captions-backend`,
  },
  {
    name: "captions-mern",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 25, 2025",
    category: "Full-Stack",
    url: `${GITHUB_BASE}/captions-mern`,
  },
  {
    name: "ecocycle-mern-frontend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 15, 2025",
    category: "Frontend",
    url: `${GITHUB_BASE}/ecocycle-mern-frontend`,
  },
  {
    name: "ecocycle-mern-backend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 15, 2025",
    category: "Backend",
    url: `${GITHUB_BASE}/ecocycle-mern-backend`,
  },
  {
    name: "smart-fleet-frontend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 11, 2025",
    category: "Frontend",
    url: `${GITHUB_BASE}/smart-fleet-frontend`,
  },
  {
    name: "smart-fleet-backend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Dec 11, 2025",
    category: "Backend",
    url: `${GITHUB_BASE}/smart-fleet-backend`,
  },
  {
    name: "kanban-puneet",
    visibility: "Private",
    language: "TypeScript",
    updated: "Updated on Nov 29, 2025",
    category: "Full-Stack",
    url: GITHUB_BASE,
  },
  {
    name: "CRM__Frontend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Nov 20, 2025",
    category: "Frontend",
    url: `${GITHUB_BASE}/CRM__Frontend`,
  },
  {
    name: "CRM__Backend",
    visibility: "Public",
    language: "JavaScript",
    updated: "Updated on Nov 20, 2025",
    category: "Backend",
    url: `${GITHUB_BASE}/CRM__Backend`,
  },
] as const;

const TABS = [
  { label: "Trophies", icon: IconTrophy },
  { label: "Startup", icon: IconRocket },
  { label: "81+ Repos", icon: IconBrandGithub },
  { label: "Profile", icon: IconUser },
];

const FILTERS = ["All", "Full-Stack", "Frontend", "Backend"] as const;

function RealPhoneSocialIcons() {
  return (
    <div className="flex items-center justify-center gap-4 pt-1 pb-2">
      {/* Clickable iOS-style Instagram App Icon (no text) */}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shadow-[0_10px_24px_rgba(221,42,123,0.32),inset_0_1px_1px_rgba(255,255,255,0.65)] ring-1 ring-black/10 transition-transform duration-200 hover:scale-105 active:scale-95 dark:ring-white/25"
      >
        <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/35 to-transparent" />
        <IconBrandInstagram className="relative size-8 text-white drop-shadow" stroke={1.85} />
      </a>

      {/* Clickable iOS-style LinkedIn App Icon (no text) */}
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="group relative flex size-14 items-center justify-center rounded-[18px] bg-gradient-to-b from-[#2989E8] to-[#0A66C2] shadow-[0_10px_24px_rgba(10,102,194,0.35),inset_0_1px_1px_rgba(255,255,255,0.65)] ring-1 ring-black/10 transition-transform duration-200 hover:scale-105 active:scale-95 dark:ring-white/25"
      >
        <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-4 rounded-t-[14px] bg-gradient-to-b from-white/35 to-transparent" />
        <IconBrandLinkedin className="relative size-8 text-white drop-shadow" stroke={1.85} />
      </a>
    </div>
  );
}

export function AchievementsPhoneShowcase() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [repoFilter, setRepoFilter] = useState<(typeof FILTERS)[number]>("All");
  const [likes, setLikes] = useState(142);
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  const filteredRepos =
    repoFilter === "All"
      ? REPOS
      : REPOS.filter((repo) => repo.category === repoFilter);

  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 text-neutral-900 dark:text-white lg:flex-row lg:justify-between">
      {/* Soft Light/Dark Backdrop Glows */}
      <div className="pointer-events-none absolute top-10 left-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/15" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-500/15" />

      {/* Left Narrative Column */}
      <div className="relative z-10 max-w-xl space-y-5 text-center lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-700 uppercase dark:border-cyan-500/25 dark:text-cyan-400">
          <IconSparkles className="size-3.5" />
          Interactive Milestone Pocket
        </span>

        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
          Trophies, Seed Funding &amp;{" "}
          <span className="bg-gradient-to-r from-amber-500 via-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-cyan-400 dark:to-blue-500">
            81+ Repositories
          </span>
        </h2>

        <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Scroll inside the Liquid Glass phone and switch tabs to explore my
          hackathon trophy, ₹1 Lakh seed funding, 350+ coding problems, and 81+
          repositories.
        </p>

        {/* Quick Highlight Pills */}
        <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-left shadow-2xs">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              Trophy &amp; Hackathons
            </p>
            <p className="text-sm font-bold text-neutral-900 dark:text-white">
              🏆 Winner &amp; TenzorX
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-left shadow-2xs">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              EzzGrow Startup
            </p>
            <p className="text-sm font-bold text-neutral-900 dark:text-white">
              ₹1 Lakh Seed Funded
            </p>
          </div>
          <div className="rounded-2xl border border-blue-500/25 bg-blue-500/10 px-4 py-2.5 text-left shadow-2xs">
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
              GitHub Output
            </p>
            <p className="text-sm font-bold text-neutral-900 dark:text-white">
              81+ Repositories
            </p>
          </div>
        </div>
      </div>

      {/* Right Interactive Liquid Glass Phone */}
      <div className="relative z-10 flex justify-center">
        <div className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-amber-400/20 via-cyan-400/20 to-sky-400/20 blur-3xl dark:from-amber-500/25 dark:via-cyan-500/20 dark:to-fuchsia-500/20" />

        <div className="relative h-[660px] w-[332px] overflow-hidden rounded-[52px] border-[6px] border-neutral-300 bg-gradient-to-b from-slate-50 via-white to-slate-100 text-neutral-900 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.22)] ring-1 ring-black/10 dark:border-neutral-800 dark:bg-neutral-950 dark:bg-none dark:text-white dark:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.95)] dark:ring-white/15">
          {/* Top Liquid Glass Header with Your Photo on Right */}
          <LiquidGlass
            radius={28}
            bevelDepth={12}
            scale={36}
            tint={0.22}
            className="absolute inset-x-3 top-3 z-20 rounded-[28px] border border-black/10 bg-white/75 shadow-[0_8px_24px_rgb(15_23_42/0.08),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl dark:border-white/15 dark:bg-neutral-900/70 dark:shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.18)]"
            contentClassName="flex h-14 items-center justify-between px-4"
          >
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-cyan-700 uppercase dark:text-cyan-400">
                Puneet OS · 81+ Repos
              </p>
              <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
                {TABS[active].label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLike}
                aria-label="Send kudos"
                className="flex items-center gap-1 rounded-full bg-black/[0.06] px-2.5 py-1 text-xs font-semibold text-neutral-800 transition hover:bg-black/[0.1] dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <IconHeart
                  className={cn(
                    "size-3.5 transition",
                    liked
                      ? "fill-rose-500 text-rose-500"
                      : "text-neutral-600 dark:text-neutral-300"
                  )}
                />
                <span>{likes}</span>
              </button>

              <div className="relative">
                <img
                  src={AVATAR_SRC}
                  alt="Puneet Kathpalia"
                  className="size-8 rounded-full border border-black/15 object-cover dark:border-white/25"
                />
                <span className="absolute right-0 bottom-0 size-2 rounded-full bg-emerald-500 ring-2 ring-white dark:bg-emerald-400 dark:ring-neutral-950" />
              </div>
            </div>
          </LiquidGlass>

          {/* Scrollable Inner Screen Content */}
          <div className="h-full overflow-y-auto px-3.5 pt-22 pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <AnimatePresence mode="wait">
              {active === 0 && (
                <motion.div
                  key="trophies"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  className="flex flex-col gap-3"
                >
                  {/* Signature Trophy Card */}
                  <div className="relative overflow-hidden rounded-3xl border border-amber-400/50 bg-gradient-to-br from-amber-100/90 via-amber-50/70 to-white p-4 shadow-xs dark:border-amber-400/35 dark:from-amber-500/25 dark:via-amber-950/30 dark:to-neutral-900 dark:shadow-[0_0_30px_rgba(245,158,11,0.12)]">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/20 text-2xl shadow-2xs dark:border-amber-300/30">
                        🏆
                      </span>
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 dark:border-amber-300/30 dark:bg-amber-400/15 dark:text-amber-300">
                        TROPHY UNLOCKED
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                      Hackathon Trophy &amp; Wins
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                      Won a hackathon trophy for rapid product execution and
                      competed in high-intensity builds including TenzorX
                      National AI Hackathon.
                    </p>
                  </div>

                  {/* Extra Milestone Card Above 350+ */}
                  <div className="rounded-3xl border border-fuchsia-300/50 bg-gradient-to-br from-fuchsia-50 via-white to-slate-50 p-3.5 shadow-2xs dark:border-fuchsia-400/25 dark:from-fuchsia-500/15 dark:via-neutral-900 dark:to-neutral-900">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-700 dark:bg-fuchsia-500/20 dark:text-fuchsia-300">
                          <IconMedal className="size-5" />
                        </span>
                        <div>
                          <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                            TenzorX &amp; Tech Sprints
                          </h4>
                          <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                            National AI Hackathon · Live Shipped Builds
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-semibold text-fuchsia-800 dark:bg-white/10 dark:text-fuchsia-200">
                        CUP
                      </span>
                    </div>
                  </div>

                  {/* 350+ Coding / DSA Problems Card */}
                  <div className="rounded-3xl border border-neutral-200/90 bg-white p-4 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
                        🥇
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                          350+ Coding Problems Solved
                        </h4>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                          Data Structures, Algorithms &amp; System Logic
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clickable iOS-Style Instagram & LinkedIn Icons Under 350+ Card */}
                  <RealPhoneSocialIcons />
                </motion.div>
              )}

              {active === 1 && (
                <motion.div
                  key="startup"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  className="flex flex-col gap-3"
                >
                  {/* ₹1 Lakh Seed Funding Card */}
                  <div className="relative overflow-hidden rounded-3xl border border-emerald-400/50 bg-gradient-to-br from-emerald-100/85 via-emerald-50/60 to-white p-4 shadow-xs dark:border-emerald-400/35 dark:from-emerald-500/25 dark:via-emerald-950/30 dark:to-neutral-900">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300">
                        SEED FUNDING SECURED
                      </span>
                      <IconFlame className="size-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                      ₹1,00,000
                    </p>
                    <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      ₹1 Lakh Seed Funding · EzzGrow Co-Founder
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                      Raised ₹1 Lakh seed funding and co-founded EzzGrow to
                      deliver high-converting websites, e-commerce setups, and
                      scalable web apps for businesses.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl border border-neutral-200/90 bg-white p-3 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
                      <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
                        ₹1L
                      </p>
                      <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                        Seed Funding
                      </p>
                    </div>
                    <div className="rounded-2xl border border-neutral-200/90 bg-white p-3 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
                      <p className="text-lg font-bold text-cyan-700 dark:text-cyan-400">
                        81+
                      </p>
                      <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                        Total Repos
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {active === 2 && (
                <motion.div
                  key="repos"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  className="flex flex-col gap-2.5"
                >
                  {/* 81+ Repos Summary Banner */}
                  <div className="rounded-3xl border border-blue-300/60 bg-gradient-to-br from-blue-100/80 via-sky-50/60 to-white p-3.5 shadow-xs dark:border-blue-400/30 dark:from-blue-500/20 dark:via-neutral-900 dark:to-neutral-900">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">
                          81+ Repositories
                        </h3>
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-300">
                          Scroll to browse recent &amp; core builds
                        </p>
                      </div>
                      <a
                        href={GITHUB_BASE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-neutral-800 dark:bg-white/10 dark:hover:bg-white/20"
                      >
                        GitHub <IconArrowUpRight className="size-3.5" />
                      </a>
                    </div>

                    {/* Filter Pills */}
                    <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
                      {FILTERS.map((filter) => (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setRepoFilter(filter)}
                          className={cn(
                            "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold transition",
                            repoFilter === filter
                              ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-neutral-950"
                              : "bg-black/[0.06] text-neutral-700 hover:bg-black/[0.1] dark:bg-white/10 dark:text-neutral-300 dark:hover:bg-white/15"
                          )}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* All 11 Repos List */}
                  {filteredRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-2xl border border-neutral-200/90 bg-white p-3 shadow-2xs transition hover:border-cyan-500/50 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 overflow-hidden">
                          <span className="truncate text-xs font-bold text-blue-700 group-hover:text-cyan-700 dark:text-blue-400 dark:group-hover:text-cyan-300">
                            {repo.name}
                          </span>
                          <span className="shrink-0 rounded-full border border-neutral-200 px-1.5 py-0.5 text-[9px] font-medium text-neutral-600 dark:border-white/15 dark:text-neutral-300">
                            {repo.visibility}
                          </span>
                        </div>
                        <IconArrowUpRight className="size-3.5 shrink-0 text-neutral-500 transition group-hover:text-cyan-700 dark:text-neutral-400 dark:group-hover:text-cyan-300" />
                      </div>

                      <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-500 dark:text-neutral-400">
                        <span className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              "size-2 rounded-full",
                              repo.language === "TypeScript"
                                ? "bg-blue-500 dark:bg-blue-400"
                                : "bg-amber-500 dark:bg-amber-400"
                            )}
                          />
                          <span className="text-neutral-700 dark:text-neutral-300">
                            {repo.language}
                          </span>
                        </span>
                        <span>{repo.updated}</span>
                      </div>
                    </a>
                  ))}
                </motion.div>
              )}

              {active === 3 && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex flex-col items-center rounded-3xl border border-neutral-200/90 bg-white p-5 text-center shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="relative">
                      <img
                        src={AVATAR_SRC}
                        alt="Puneet Kathpalia"
                        className="size-20 rounded-full border-2 border-cyan-500/60 object-cover shadow-md dark:border-cyan-400/60"
                      />
                      <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-amber-300/60 bg-white text-sm shadow dark:border-amber-300/40 dark:bg-neutral-900">
                        🏆
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-neutral-900 dark:text-white">
                      Puneet Kathpalia
                    </h3>
                    <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                      Full-Stack Engineer · ₹1L Seed Funded Builder
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      81+ repositories shipped across MERN, CRM, Smart Fleet, and
                      modern React/Next.js UIs.
                    </p>

                    <a
                      href={GITHUB_BASE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-neutral-900 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                    >
                      <IconBrandGithub className="size-4" />
                      <span>81+ GitHub Repositories</span>
                      <IconArrowUpRight className="size-3.5" />
                    </a>

                    <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-neutral-200 pt-3 text-[10px] text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                      <span className="flex items-center gap-1 font-medium text-amber-700 dark:text-amber-300">
                        <IconAward className="size-3.5" /> Trophy Winner
                      </span>
                      <span className="flex items-center gap-1 font-medium text-cyan-700 dark:text-cyan-300">
                        <IconCode className="size-3.5" /> 81+ Repos
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Liquid Glass Tab Dock */}
          <LiquidGlass
            bevelDepth={10}
            scale={28}
            aberration={2}
            tint={0.25}
            className="absolute inset-x-0 bottom-4 z-20 mx-auto w-fit rounded-full border border-black/10 bg-white/80 shadow-[0_10px_28px_rgb(15_23_42/0.12),inset_0_1px_0_rgb(255_255_255/0.85)] backdrop-blur-xl dark:border-white/15 dark:bg-neutral-900/75 dark:shadow-[0_10px_28px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.2)]"
            contentClassName="flex p-1"
          >
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActive(i)}
                aria-label={tab.label}
                aria-current={active === i ? "page" : undefined}
                className={cn(
                  "relative flex h-11 w-16 flex-col items-center justify-center gap-0.5 rounded-full text-[9px] font-medium tracking-tight transition-colors",
                  active === i
                    ? "text-neutral-900 dark:text-white"
                    : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                )}
              >
                {active === i && (
                  <motion.span
                    layoutId="liquid-glass-tab"
                    className="absolute inset-0 rounded-full bg-black/[0.08] dark:bg-white/15"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", bounce: 0.2, duration: 0.4 }
                    }
                  />
                )}
                <tab.icon className="relative size-[17px]" stroke={1.75} />
                <span className="relative">{tab.label}</span>
              </button>
            ))}
          </LiquidGlass>
        </div>
      </div>
    </section>
  );
}

