import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'By Theseus | Projects & Experiments by Akash',
  description: 'A collection of applications, APIs, developer tools, cybersecurity projects, cloud platforms, and software experiments built by Akash.',
  keywords: ['developer', 'projects', 'software', 'APIs', 'cybersecurity', 'tools', 'experiments', 'Akash'],
  authors: [{ name: 'Akash' }],
  creator: 'Akash',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bytheseus.me',
    siteName: 'By Theseus',
    title: 'By Theseus | Projects & Experiments by Akash',
    description: 'A collection of applications, APIs, developer tools, cybersecurity projects, cloud platforms, and software experiments.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'By Theseus | Projects & Experiments by Akash',
    description: 'A collection of applications, APIs, developer tools, cybersecurity projects, cloud platforms, and software experiments.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0b0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
