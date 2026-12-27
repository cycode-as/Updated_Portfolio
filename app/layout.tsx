import type { Metadata } from "next";
import { Inter, DM_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ananya Sharma — Portfolio",
  description:
    "Computer Science Engineering student specialising in Cyber Security at Acropolis Institute of Technology and Research, Indore. Building practical technology projects in backend engineering, security, and cloud.",
  keywords: [
    "Ananya Sharma",
    "CSE student",
    "Cyber Security",
    "AITR Indore",
    "portfolio",
    "FastAPI",
    "React",
    "backend developer",
  ],
  authors: [{ name: "Ananya Sharma" }],
  creator: "Ananya Sharma",
  openGraph: {
    title: "Ananya Sharma — Portfolio",
    description:
      "CS Engineering student specialising in Cyber Security. Building systems to understand how they work, connect, and fail.",
    type: "website",
    locale: "en_IN",
    siteName: "Ananya Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananya Sharma — Portfolio",
    description:
      "CS Engineering student specialising in Cyber Security. Building systems to understand how they work, connect, and fail.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmMono.variable} ${playfair.variable}`}
    >
      <body className="noise">{children}</body>
    </html>
  );
}
