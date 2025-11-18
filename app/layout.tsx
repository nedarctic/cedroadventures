import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
// import { ApolloProvider } from "@apollo/client";
// import apolloClient from "./lib/apollo";
import type { Metadata } from "next";
import { AppProviders } from "./providers";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Define global metadata
export const metadata: Metadata = {
  title: "Cedro Adventures | Authentic Safari Experiences",
  description:
    "Cedro Adventures is a safari company founded by a passionate African woman, crafting unforgettable journeys inspired by Africa’s breathtaking landscapes and rich wildlife.",
  icons: {
    icon: "/cedroadventureslogo.svg",
  },
  openGraph: {
    title: "Cedro Adventures | Authentic Safari Experiences",
    description:
      "Explore Africa’s stunning landscapes and wildlife with Cedro Adventures—where every journey is an adventure in comfort and authenticity.",
    images: [
      {
        url: "/cedroadventureslogo.svg",
        width: 800,
        height: 600,
        alt: "Cedro Adventures Logo",
      },
    ],
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <ApolloProvider client={apolloClient}> */}
        <AppProviders>
          <div className="flex flex-col justify-center">
            {/* Google Analytics */}
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-0D9S1QS8S3"
              strategy="afterInteractive"
            />

            <Script id="ga-analytics" strategy="afterInteractive">
              {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0D9S1QS8S3');
          `}
            </Script>
            <Header />
            {children}
            <Footer />
          </div>
        </AppProviders>
        {/* </ApolloProvider> */}
      </body>
    </html>
  );
}
