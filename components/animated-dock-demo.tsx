"use client";

import { Home, Mail } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
} from "@tabler/icons-react";
import { AnimatedDock, type DockItemData } from "@/components/ui/animated-dock";

const items: DockItemData[] = [
  {
    label: "Home",
    link: "/",
    target: "_self",
    Icon: <Home className="h-[18px] w-[18px]" />,
  },
  {
    label: "Email",
    link: "mailto:puneetkathpalia99@gmail.com",
    Icon: <Mail className="h-[18px] w-[18px]" />,
  },
  {
    label: "LinkedIn",
    link: "https://linkedin.com/in/puneetkathpalia",
    target: "_blank",
    Icon: <IconBrandLinkedin size={18} stroke={1.8} />,
  },
  {
    label: "Instagram",
    link: "https://instagram.com/puneetkathpalia",
    target: "_blank",
    Icon: <IconBrandInstagram size={18} stroke={1.8} />,
  },
  {
    label: "GitHub",
    link: "https://github.com/puneetkathpalia",
    target: "_blank",
    Icon: <IconBrandGithub size={18} stroke={1.8} />,
  },
];

export default function AnimatedDockDemo() {
  return (
    <div className="flex w-full items-center justify-center py-8">
      <AnimatedDock items={items} />
    </div>
  );
}
