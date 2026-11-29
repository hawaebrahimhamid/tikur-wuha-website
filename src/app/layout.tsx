import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";
import { FloatingWhatsApp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC | Grade One Water Well Contractor",
  description:
    "Grade One Water Well Drilling & Rehabilitation General Contractor (Certificate No. WWDC/1/260, Addis Ababa, Ethiopia). Precision deep water well drilling up to 750 meters, 500m deepest executed well (Birhan Goah Real Estate), ABEM SAS 1000 geophysical logging, 24/7 two-shift operations, and yield recovery rehabilitation.",
  keywords: [
    "Tikur Wuha Well Drilling",
    "Water Well Drilling Ethiopia",
    "Grade One Contractor Addis Ababa",
    "Deep Borehole 750m",
    "500m Deep Production Well",
    "Birhan Goah Real Estate Borehole",
    "Well Rehabilitation",
    "ABEM Terrameter SAS 1000",
    "Hydrogeology Ethiopia",
    "Pumping Test",
    "WWDC/1/260",
    "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ",
  ],
  authors: [{ name: "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A1F38] font-sans antialiased selection:bg-[#0E7490] selection:text-white">
        <Navbar />
        <main className="flex-1 w-full flex flex-col">{children}</main>
        <Footer />
        <FloatingWhatsApp phoneNumber="+251 91 222 1993" whatsappUrl="https://wa.me/251912221993" />
        <AIAssistant />
      </body>
    </html>
  );
}
