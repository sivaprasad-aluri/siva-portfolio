"use client"; // ← must be at the top

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter, Roboto } from "next/font/google";
import { Fira_Code } from "next/font/google";
import { lightTheme } from "./styles/theme";
import { ThemeProvider } from "@mui/material";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// Body
export const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Monospace (Code)
export const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${roboto.variable} ${firaCode.variable}`}
      >
        <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
