import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageContext";
import { TourTypeProvider } from "@/components/TourTypeContext";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import ScrollToTop from "@/components/ScrollToTop";
import AmbientBackground from "@/components/AmbientBackground";

export const metadata: Metadata = {
  title: "Travel Quest | Premium Wildlife Tours in Sri Lanka",
  description: "Experience the extraordinary biodiversity of Sri Lanka with expert-guided wildlife safaris. Discover leopards, elephants, and endemic species in their natural habitat.",
  keywords: "Sri Lanka wildlife tours, Travel Quest safari, leopard tracking, elephant gathering, bird watching Sri Lanka, luxury wildlife tours",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-[#522367] text-white">
        {/* TourTypeProvider must be outermost so CSS vars are injected before children render */}
        <TourTypeProvider>
          <LanguageProvider>
            {/* <AmbientBackground /> */}
            <SmoothScroll />
            <div className="relative" style={{ zIndex: 2 }}>
              <Navbar />
              <WhatsAppFAB />
              <ScrollToTop />
              <main>{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </TourTypeProvider>
      </body>
    </html>
  );
}
