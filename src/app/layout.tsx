import type { Metadata } from "next";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { QueryProvider } from '@/providers/QueryProvider';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://elaries-digital-studio.vercel.app",
  ),
  title: {
    default: "N T HRUTIKKUMAR | Deep Ocean Portfolio",
    template: "%s | N T HRUTIKKUMAR",
  },
  description:
    "Full-Stack Developer & Freelance Web Developer building modern, responsive, high-performing digital experiences with React, Next.js, TypeScript, and Supabase.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Elaries Digital Studio",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${playfair.variable} dark scroll-smooth`}
    >
      <body className="bg-ocean-bg text-[#F9FAFB] font-sans selection:bg-accent-cyan/30 selection:text-white">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
