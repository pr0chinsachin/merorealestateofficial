import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "./footer/footer";
import Header from "./header/header";
import ContactToggle from "./contactToggle/page";
import { Suspense } from "react";
import { jsonLd, siteDescription, siteName, siteUrl } from "./seo";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  description: siteDescription,
  metadataBase: siteUrl,
  title: { default: "Mero Real Estate | South Australia", template: "%s | Mero Real Estate" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          "@id": new URL("/#agency", siteUrl).href,
          name: siteName,
          url: siteUrl.href,
          logo: new URL("/logo.png", siteUrl).href,
          description: siteDescription,
          telephone: "+61 415 765 234",
          email: "info@merorealestate.com.au",
          areaServed: { "@type": "AdministrativeArea", name: "South Australia" },
        }) }} />
        <div className="flex flex-col min-h-screen">
          <Header />
          <Suspense>
            <main className="flex flex-1 flex-col">{children}</main>
          </Suspense>
          <ContactToggle />
          <Footer />
        </div>
      </body>
    </html>
  );
}
