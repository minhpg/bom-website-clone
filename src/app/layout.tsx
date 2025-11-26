import "~/styles/globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { Footer } from "./_components/home/footer";
import Header from "./_components/home/header";
import { SearchModalProvider } from "./_context/search-modal-context";

export const metadata: Metadata = {
  title: "The Bureau of Meteorology",
  description:
    "The Bureau of Meteorology web homepage provides the Australian community with access to weather forecasts, severe weather warnings, observations, flood information, marine and high seas forecasts and climate information. Products include weather charts, satellite photos, radar pictures and climate maps.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${inter.variable}`} lang="en">
      <body>
        <TRPCReactProvider>
          <SearchModalProvider>
            <main>
              <Header />
              {children}
              <Footer />
            </main>
          </SearchModalProvider>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
