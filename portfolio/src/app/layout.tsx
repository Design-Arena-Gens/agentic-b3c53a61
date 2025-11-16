import type { Metadata } from "next";
import { Manrope, Space_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veerendra Kumar | Data Analyst & AI Automation Developer",
  description:
    "The portfolio of Veerendra Kumar (Veeru) – Data Analyst, AI Developer, and Automation Builder.",
  openGraph: {
    title: "Veerendra Kumar | Data Analyst & AI Automation Developer",
    description:
      "Explore the work, skills, and projects of Veerendra Kumar (Veeru), specializing in data analysis and AI-powered automations.",
    url: "https://agentic-b3c53a61.vercel.app",
    siteName: "Veerendra Kumar Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veerendra Kumar | Data Analyst & AI Automation Developer",
    description:
      "Explore the work, skills, and projects of Veerendra Kumar (Veeru), specializing in data analysis and AI-powered automations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${spaceMono.variable} antialiased`}> 
        {children}
      </body>
    </html>
  );
}
