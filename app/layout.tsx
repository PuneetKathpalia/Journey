// import "./globals.css";
// import { ThemeProvider } from "next-themes";

// import { TooltipProvider } from "@/components/ui/tooltip";

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//   <body className="antialiased">
//     <ThemeProvider
//       attribute="class"
//       defaultTheme="dark"
//       enableSystem
//       disableTransitionOnChange
//     >
//       {children}
//     </ThemeProvider>
//   </body>
// </html>
//   );
// }
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { VisitNotifier } from "@/components/visit-notifier";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
           <TooltipProvider delayDuration={100}>
            {children}
          </TooltipProvider>
        </ThemeProvider>
        <VisitNotifier />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}