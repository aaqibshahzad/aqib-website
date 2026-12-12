import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: `${profile.role} (${profile.stackLine}) based in ${profile.location}. ${profile.availability}.`,
  keywords: [
    "Laravel developer",
    "PHP developer",
    "Full-stack developer",
    "Node.js",
    "WordPress plugin developer",
    "Karachi",
    "Remote developer Pakistan",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: `${profile.stackLine}. ${profile.availability}.`,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
