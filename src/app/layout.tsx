import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ChatBot } from "@/components/ui/ChatBot";
import { SkipLink } from "@/components/ui/Accessibility";
import { generateOrganizationSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXE STORE | 2025 프리미엄 쇼핑몰",
  description: "2025 트렌드를 선도하는 프리미엄 라이프스타일 쇼핑몰. 엄선된 상품과 특별한 경험을 제공합니다.",
  keywords: ["쇼핑몰", "프리미엄", "패션", "라이프스타일", "온라인 쇼핑"],
  openGraph: {
    title: "LUXE STORE | 2025 프리미엄 쇼핑몰",
    description: "2025 트렌드를 선도하는 프리미엄 라이프스타일 쇼핑몰",
    type: "website",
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
  const organizationSchema = generateOrganizationSchema();

  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* Skip Link for Accessibility */}
        <SkipLink />

        <Header />
        <main id="main-content" className="flex-1" role="main">
          {children}
        </main>
        <div className="hidden md:block">
          <Footer />
        </div>
        <CartDrawer />
        <ChatBot />
      </body>
    </html>
  );
}

