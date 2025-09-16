import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Checkify – Fast, Reliable Information Checker Powered by AI",
  description:
    "Verify facts and check information accuracy with our advanced AI-powered platform. Get instant, reliable verification results with detailed source citations.",
  keywords: "fact checking, AI verification, information accuracy, source validation, misinformation detection",
  authors: [{ name: "Checkify" }],
  creator: "Checkify",
  publisher: "Checkify",
  robots: "index, follow",
  openGraph: {
    title: "Checkify – Fast, Reliable Information Checker Powered by AI",
    description: "Verify facts and check information accuracy with our advanced AI-powered platform.",
    url: "https://checkify.net",
    siteName: "Checkify",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Checkify – Fast, Reliable Information Checker Powered by AI",
    description: "Verify facts and check information accuracy with our advanced AI-powered platform.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
