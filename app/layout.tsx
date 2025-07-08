import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kanzariya Mayur - Cybersecurity Expert & Full Stack Developer",
  description:
    "Cybersecurity Expert specializing in penetration testing, Kali Linux, network security, and full-stack development. Experienced in machine learning, AI, and security consultation.",
  keywords: "cybersecurity, penetration testing, Kali Linux, full stack developer, network security, machine learning",
  authors: [{ name: "Kanzariya Mayur" }],
  openGraph: {
    title: "Kanzariya Mayur - Cybersecurity Expert & Full Stack Developer",
    description:
      "Cybersecurity Expert specializing in penetration testing, Kali Linux, network security, and full-stack development.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
