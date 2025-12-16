import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkProvider } from '@clerk/nextjs';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LifeForge - Your Life Operating System",
  description: "The ultimate fusion of Notion, Obsidian, and Solo Leveling. Build your second brain, track your entire life, and level up with AI-powered insights.",
  keywords: ["productivity", "life OS", "second brain", "knowledge management", "gamification", "AI assistant"],
  authors: [{ name: "LifeForge Team" }],
  openGraph: {
    title: "LifeForge - Your Life Operating System",
    description: "The ultimate fusion of Notion, Obsidian, and Solo Leveling. Build your second brain, track your entire life, and level up with AI-powered insights.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LifeForge - Your Life Operating System",
    description: "The ultimate fusion of Notion, Obsidian, and Solo Leveling. Build your second brain, track your entire life, and level up with AI-powered insights.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider defaultTheme="dark" storageKey="lifeforge-theme">
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
