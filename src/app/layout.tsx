import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/italiana";
import "@fontsource-variable/jost";
import "lenis/dist/lenis.css";
import "./globals.css";
import Providers from "@/component/layout/Providers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: "Clothing, footwear, bags, watches and accessories.",
};
export const viewport: Viewport = { themeColor: "#2b1e18" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
