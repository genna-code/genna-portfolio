import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Technical Project Manager specializing in AI implementation, CRM architecture and automation. Case studies in conversational AI, Salesforce CRM and agentic systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gennabz-portfolio.torussolutions.io"),
  title: {
    default: "Genna Barbara Zimmel | Technical Project Manager, AI Implementation",
    template: "%s | Genna Barbara Zimmel",
  },
  description: siteDescription,
  openGraph: {
    title: "Genna Barbara Zimmel | Technical Project Manager, AI Implementation",
    description: siteDescription,
    url: "/",
    siteName: "Genna Barbara Zimmel",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Genna Barbara Zimmel | Technical Project Manager, AI Implementation",
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
