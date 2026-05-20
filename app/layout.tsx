import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import Navigation from "@/components/ui/Navigation";
import CustomCursor from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Nischal Mohan — Business Leader. Builder. Lifelong Athlete.",
  description:
    "Personal website of Nischal Mohan — Category Manager at Amazon India, founder's office veteran, builder of AI-powered products.",
  openGraph: {
    title: "Nischal Mohan",
    description: "Business leader. Builder. Lifelong athlete.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary font-body antialiased">
        <CustomCursor />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
