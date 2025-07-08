import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kanzariya Mayur - Cybersecurity Expert & Full Stack Developer",
  description:
    "Portfolio of Kanzariya Mayur, a Cybersecurity Expert and Full Stack Developer specializing in penetration testing, network security, and secure application development.",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
