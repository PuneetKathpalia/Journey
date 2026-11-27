"use client";

import * as React from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileDown,
  Home,
  Mail,
  RotateCcw,
} from "lucide-react";

import {
  AnimatedDock,
  type DockItemData,
} from "@/components/ui/animated-dock";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { ThermalPrinter } from "@/components/ui/thermal-printer";

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandInstagram,
} from "@tabler/icons-react";

interface ContactTicket {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  topic: string;
  lines: string[];
}

const STARTER_RECEIPT_LINES = [
  "# PUNEET KATHPALIA",
  "^LS-58 CONTACT DISPATCH",
  "=",
  "Status | AWAITING INPUT",
  "-",
  "^Please contact to get a receipt",
  "^Enter your details and send a",
  "^message to print your ticket.",
  "-",
  "^Press FEED for tips or TEAR",
  "# READY",
];

function buildTicketLines(
  id: string,
  timestamp: string,
  name: string,
  email: string,
  topic: string
): string[] {
  const clip = (value: string, max: number) =>
    value.length > max ? `${value.slice(0, max - 1)}…` : value;

  return [
    "# PUNEET KATHPALIA",
    "^CONTACT DISPATCH RECEIPT",
    "=",
    `Ticket | ${id}`,
    `Time | ${timestamp}`,
    "-",
    `From | ${clip(name, 20)}`,
    `Email | ${clip(email, 20)}`,
    `Topic | ${clip(topic, 20)}`,
    "-",
    "* Status | DISPATCHED",
    "=",
    "^Thanks for reaching out!",
    "^Expect a reply within 24h.",
    "# THANK YOU",
  ];
}

export default function Contact() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [formError, setFormError] = React.useState<string | null>(null);
  const [ticket, setTicket] = React.useState<ContactTicket | null>(null);
  const [printKey, setPrintKey] = React.useState(0);
  const [isPrinted, setIsPrinted] = React.useState(false);
  const [feedCount, setFeedCount] = React.useState(0);
  const [tornText, setTornText] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const activeLines = ticket ? ticket.lines : STARTER_RECEIPT_LINES;

  const feedHint = React.useMemo(() => {
    if (feedCount === 0) return null;
    if (ticket) {
      const postHints = [
        `Confirmation: ${ticket.id} queued for Puneet's inbox · Typical reply < 24h.`,
        `Sender: ${ticket.name} (${ticket.email}) · Press TEAR to detach & save.`,
      ];
      return postHints[(feedCount - 1) % postHints.length];
    }
    const preHints = [
      "Hint: Fill in Your Name, Your Email, and project details, then click Send Message.",
      "Direct email: puneetkathpalia99@gmail.com · Or press TEAR to clear the starter slip.",
    ];
    return preHints[(feedCount - 1) % preHints.length];
  }, [feedCount, ticket]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError("Please fill in your name, email, and project details.");
      return;
    }

    setFormError(null);
    setTornText(null);
    setCopied(false);
    setIsPrinted(false);
    setFeedCount(0);

    const id = `#PK-${Math.floor(1000 + Math.random() * 9000)}`;
    const timestamp = new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const topicSummary = trimmedMessage.replace(/\s+/g, " ");
    const lines = buildTicketLines(
      id,
      timestamp,
      trimmedName,
      trimmedEmail,
      topicSummary
    );

    setTicket({
      id,
      timestamp,
      name: trimmedName,
      email: trimmedEmail,
      topic: topicSummary,
      lines,
    });
    setPrintKey((k) => k + 1);
  };

  const handleFeed = React.useCallback(() => {
    setFeedCount((c) => c + 1);
  }, []);

  const handleTear = React.useCallback(
    (tornLines: string[]) => {
      const source = tornLines.length ? tornLines : activeLines;
      setTornText(source.join("\n"));
      setCopied(false);
    },
    [activeLines]
  );

  const handleCopyTicket = async () => {
    const textToCopy = tornText ?? activeLines.join("\n");
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSaveTicket = () => {
    const textToSave = tornText ?? activeLines.join("\n");
    const fileLabel = ticket ? ticket.id.replace("#", "") : "starter";
    const blob = new Blob([textToSave], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contact-receipt-${fileLabel}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleResetPrinter = () => {
    setTicket(null);
    setTornText(null);
    setCopied(false);
    setFeedCount(0);
    setIsPrinted(false);
    setFormError(null);
    setName("");
    setEmail("");
    setMessage("");
    setPrintKey((k) => k + 1);
  };
  const socialLinks = [
    {
      icon: <IconBrandGithub size={19} />,
      label: "GitHub",
      link: "https://github.com/PuneetKathpalia",
    },
    {
      icon: <IconBrandLinkedin size={19} />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/puneetkathpalia/",
    },
    {
      icon: <IconBrandInstagram size={19} />,
      label: "Instagram",
      link: "https://instagram.com/puneetkathpalia",
    },
    {
      icon: <Mail size={19} />,
      label: "Email",
      link: "mailto:puneetkathpalia99@gmail.com",
    },
  ];

  const dockItems: DockItemData[] = [
    {
      Icon: <Home className="h-[18px] w-[18px]" />,
      label: "Home",
      link: "/",
      target: "_self",
    },
    {
      Icon: <Mail className="h-[18px] w-[18px]" />,
      label: "Email",
      link: "mailto:puneetkathpalia99@gmail.com",
    },
    {
      Icon: <IconBrandLinkedin size={18} stroke={1.8} />,
      label: "LinkedIn",
      link: "https://linkedin.com/in/puneetkathpalia",
      target: "_blank",
    },
    {
      Icon: <IconBrandInstagram size={18} stroke={1.8} />,
      label: "Instagram",
      link: "https://instagram.com/puneetkathpalia",
      target: "_blank",
    },
    {
      Icon: <IconBrandGithub size={18} stroke={1.8} />,
      label: "GitHub",
      link: "https://github.com/puneetkathpalia",
      target: "_blank",
    },
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-16
        text-black
        dark:bg-black
        dark:text-white
        md:py-20
      "
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[380px]
            w-[380px]
            -translate-x-1/2
            rounded-full
            bg-cyan-400/[0.018]
            blur-[120px]
            dark:bg-cyan-400/[0.025]
          "
        />

        <div
          className="
            absolute
            bottom-0
            right-0
            h-[280px]
            w-[280px]
            rounded-full
            bg-blue-500/[0.015]
            blur-[110px]
            dark:bg-blue-500/[0.02]
          "
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">

        {/* =========================================================
            HEADER
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p
            className="
              mb-3
              text-xs
              font-medium
              uppercase
              tracking-[0.36em]
              text-neutral-500
              dark:text-neutral-400
            "
          >
            CONTACT
          </p>

          <h2
            className="
              text-4xl
              font-extrabold
              leading-tight
              tracking-tight
              md:text-6xl
            "
          >
            Let&apos;s Build{" "}
            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-indigo-500
                bg-clip-text
                text-transparent
              "
            >
              Something
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-sm
              leading-7
              text-neutral-600
              dark:text-neutral-400
              md:text-base
            "
          >
            Open to software engineering, fullstack, AI-focused opportunities
            and futuristic product building.
          </p>
        </motion.div>

        {/* =========================================================
            MAIN CARD
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            relative
            mt-10
            overflow-hidden
            rounded-[36px]
            border
            border-neutral-200/80
            bg-white/70
            p-6
            shadow-[0_20px_70px_rgba(0,0,0,0.05)]
            backdrop-blur-xl
            dark:border-white/[0.08]
            dark:bg-white/[0.025]
            dark:shadow-none
            md:p-10
          "
        >
          {/* TOP ACCENT */}

          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-0
              h-px
              w-2/3
              -translate-x-1/2
              bg-gradient-to-r
              from-transparent
              via-neutral-300
              to-transparent
              dark:via-white/20
            "
          />

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">

            {/* =====================================================
                LEFT
            ===================================================== */}

            <div>
              <p
                className="
                  text-xs
                  font-medium
                  uppercase
                  tracking-[0.2em]
                  text-neutral-500
                  dark:text-neutral-500
                "
              >
                Start a conversation
              </p>

              <h3
                className="
                  mt-3
                  text-3xl
                  font-extrabold
                  leading-tight
                  tracking-tight
                  md:text-4xl
                "
              >
                Have a project idea?
              </h3>

              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm
                  leading-7
                  text-neutral-600
                  dark:text-neutral-400
                  md:text-base
                "
              >
                Let&apos;s create scalable products with premium UI,
                immersive experiences and modern engineering.
              </p>

              {/* ===================================================
                  ACTION BUTTONS
              =================================================== */}

              <div className="mt-8 flex flex-wrap items-center gap-4">

    






<HoverBorderGradient
  as="a"
  href="mailto:puneetkathpalia99@gmail.com"
  duration={2}
  clockwise={true}
  containerClassName="
    rounded-full
    bg-neutral-200
    dark:bg-white/10
  "
  className="
    gap-2
    px-5
    py-3
    text-sm
    font-semibold
    whitespace-nowrap
  "
>
  <Mail className="h-4 w-4" />
  Email Me
</HoverBorderGradient>

<HoverBorderGradient
  as="a"
  href="/Puneet.pdf"
  target="_blank"
  rel="noopener noreferrer"
  duration={2}
  clockwise={true}
  containerClassName="
    rounded-full
    bg-neutral-200
    dark:bg-white/10
  "
  className="
    gap-2
    px-5
    py-3
    text-sm
    font-semibold
    whitespace-nowrap
  "
>
  <Download className="h-4 w-4" />
  Download Resume
</HoverBorderGradient>









              </div>

              {/* ===================================================
                  SOCIALS
              =================================================== */}

              <div className="mt-9">
                <p
                  className="
                    mb-3
                    text-xs
                    font-medium
                    uppercase
                    tracking-[0.18em]
                    text-neutral-500
                  "
                >
                  Find me online
                </p>

                <div className="flex items-center gap-2">
                  {socialLinks.map((item) => (
                    <motion.a
                      key={item.label}
                      href={item.link}
                      target={
                        item.link.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        item.link.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={item.label}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-neutral-200
                        bg-white
                        text-neutral-700
                        shadow-sm
                        transition-all
                        duration-200
                        hover:border-neutral-300
                        hover:text-black
                        dark:border-white/[0.08]
                        dark:bg-white/[0.025]
                        dark:text-neutral-300
                        dark:hover:border-white/20
                        dark:hover:text-white
                      "
                    >
                      {item.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* =====================================================
                RIGHT — FORM
            ===================================================== */}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">

              {/* NAME */}

              <div>
                <label
                  htmlFor="contact-name"
                  className="sr-only"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name ?? ""}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="
                    h-14
                    w-full
                    rounded-2xl
                    border
                    border-neutral-200
                    bg-white
                    px-5
                    text-sm
                    text-black
                    outline-none
                    transition-all
                    placeholder:text-neutral-400
                    focus:border-neutral-400
                    focus:ring-2
                    focus:ring-neutral-200
                    dark:border-white/[0.08]
                    dark:bg-black/40
                    dark:text-white
                    dark:placeholder:text-neutral-600
                    dark:focus:border-white/20
                    dark:focus:ring-white/[0.04]
                  "
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="contact-email"
                  className="sr-only"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email ?? ""}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="
                    h-14
                    w-full
                    rounded-2xl
                    border
                    border-neutral-200
                    bg-white
                    px-5
                    text-sm
                    text-black
                    outline-none
                    transition-all
                    placeholder:text-neutral-400
                    focus:border-neutral-400
                    focus:ring-2
                    focus:ring-neutral-200
                    dark:border-white/[0.08]
                    dark:bg-black/40
                    dark:text-white
                    dark:placeholder:text-neutral-600
                    dark:focus:border-white/20
                    dark:focus:ring-white/[0.04]
                  "
                />
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="contact-message"
                  className="sr-only"
                >
                  Tell me about your project
                </label>

                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message ?? ""}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-neutral-200
                    bg-white
                    px-5
                    py-4
                    text-sm
                    leading-6
                    text-black
                    outline-none
                    transition-all
                    placeholder:text-neutral-400
                    focus:border-neutral-400
                    focus:ring-2
                    focus:ring-neutral-200
                    dark:border-white/[0.08]
                    dark:bg-black/40
                    dark:text-white
                    dark:placeholder:text-neutral-600
                    dark:focus:border-white/20
                    dark:focus:ring-white/[0.04]
                  "
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-500 dark:text-rose-400"
                >
                  {formError}
                </p>
              )}

<HoverBorderGradient
  type="submit"
  duration={2.5}
  clockwise={true}
  containerClassName="
    w-full
    rounded-2xl
    bg-neutral-200
    dark:bg-white/10
  "
  className="
    h-12
    w-full
    gap-2
    rounded-[calc(1rem-1.5px)]
    text-sm
    font-semibold
  "
>
  <span className="flex items-center justify-center gap-2">
    Send Message
    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
  </span>
</HoverBorderGradient>

            </form>
          </div>

          {/* =====================================================
              LS-58 THERMAL RECEIPT PRINTER
          ===================================================== */}

          <div className="mt-10 border-t border-neutral-200/80 pt-10 dark:border-white/[0.08]">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_460px] lg:gap-12">

              {/* PRINTER STATUS & ACTIONS */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    LS-58 Dispatch Printer
                  </span>
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {ticket
                      ? `Ticket ${ticket.id} · DISPATCHED`
                      : "Waiting for your message"}
                  </span>
                </div>

                <h4 className="text-2xl font-bold tracking-tight text-black dark:text-white">
                  {ticket
                    ? "Your contact receipt is printing"
                    : "Get an instant contact receipt"}
                </h4>

                <p className="max-w-lg text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {ticket
                    ? `Dispatched for ${ticket.name} at ${ticket.timestamp}. Press FEED for confirmation details or TEAR on the printer to detach, copy, or save your ticket.`
                    : "Submit the form above to print a personalized dispatch ticket on the LS-58. Use FEED for quick tips or TEAR to rip off the slip."}
                </p>

                {feedHint && (
                  <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/90 px-4 py-3 text-xs leading-5 text-neutral-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-neutral-300">
                    {feedHint}
                  </div>
                )}

                {(tornText || (ticket && isPrinted)) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyTicket}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 shadow-sm transition-colors hover:border-neutral-300 hover:bg-neutral-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-500" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Ticket
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveTicket}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 shadow-sm transition-colors hover:border-neutral-300 hover:bg-neutral-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      Save .txt
                    </button>

                    <button
                      type="button"
                      onClick={handleResetPrinter}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/15 dark:border-cyan-400/25 dark:text-cyan-300 dark:hover:bg-cyan-400/15"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset / New Message
                    </button>
                  </div>
                )}

                {tornText && (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Slip detached. Copy or save your receipt above, or click Reset to print a fresh slip.
                  </p>
                )}
              </div>

              {/* LS-58 HARDWARE PRINTER */}
              <div className="relative flex h-[540px] w-full items-center justify-center rounded-3xl border border-neutral-200/80 bg-neutral-950/[0.03] dark:border-white/[0.08] dark:bg-black/40">
                <ThermalPrinter
                  lines={activeLines}
                  model="LS-58"
                  caption="CONTACT DISPATCH"
                  printOnMount={true}
                  autoTear={0}
                  reprint={false}
                  printKey={printKey}
                  speed={12}
                  width={420}
                  background="transparent"
                  onFeed={handleFeed}
                  onTear={handleTear}
                  onPrinted={() => setIsPrinted(true)}
                  ariaLabel="LS-58 Contact Receipt Printer"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================================
            FLOATING DOCK
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <AnimatedDock items={dockItems} />
        </motion.div>

      </div>
    </section>
  );
}