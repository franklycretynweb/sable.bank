import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sable — The fastest, most premium path to financial freedom",
  description: "No hidden fees. No credit checks. Get a bank account & debit card in five minutes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ overflowX: "hidden" }}>
      <body
        className={`${poppins.variable} font-sans antialiased`}
        style={{ overflowX: "hidden", width: "100%", maxWidth: "100%" }}
      >
        {children}
      </body>
    </html>
  );
}
