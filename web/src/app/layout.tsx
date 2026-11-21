import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { AuthBanner } from "@/components/auth/AuthBanner";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Remote Radar",
  description:
    "Remote developer vacancy monitor powered by Supabase and public ATS endpoints.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>
          <div className="app-shell">
            <AppSidebar />
            <div className="app-main">
              <TopHeader />
              <div className="viewport-content">
                <AuthBanner />
                <main>{children}</main>
              </div>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
