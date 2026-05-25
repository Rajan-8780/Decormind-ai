import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata = {
  title: 'DecorMind AI - Elite AI Interior Designer & Room Planner',
  description: 'Redesign your home intelligently. Upload room photos for deep professional analysis, color palettes, INR budget planning, interactive before/after concepts, and shopping items completely for free.',
  keywords: 'interior design AI, smart nest, room makeover, modular kitchen design, cheap home renovation, budget decorator, free space planner, Indian middle class renovation',
  authors: [{ name: 'DecorMind Team' }],
  metadataBase: new URL('https://decormind.vercel.app'),
  openGraph: {
    title: 'DecorMind AI - Elite AI Interior Designer & Room Planner',
    description: 'Professional AI-driven interior architect. Get instant Indian house budget lists, custom layouts, design style visualizations, and shopping guides for free.',
    type: 'website',
    images: [{ url: '/og-image.jpg' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
      <body className="font-sans antialiased bg-dark-950 text-slate-200 selection:bg-gold-500 selection:text-dark-950 min-h-screen flex flex-col">
        {/* Glow Effects */}
        <div className="absolute top-[-100px] left-1/4 glow-orb-gold z-0"></div>
        <div className="absolute top-[400px] right-1/4 glow-orb-purple z-0"></div>
        
        <Navbar />
        <div className="flex-grow relative z-10">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
