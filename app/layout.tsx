// app/layout.tsx
import './globals.css'
import { Inter, Lexend_Deca } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'

const inter = Inter({ subsets: ['latin'] })
const lexendDeca = Lexend_Deca({ subsets: ['latin'] })

export const metadata = {
  title: 'Joe Dollar-Smirnov',
  description: 'Animator & Digital Product Designer moving into D&T and Art',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${lexendDeca.className}`}>
        <main className="page-shell relative overflow-hidden">
          {/* background texture */}
          <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen">
            <div className="bg-grid bg-gradient-fade w-full h-full" />
          </div>

          {/* single shared container for header + page content */}
          <div className="page-inner relative">
            <header className="border-b border-neutral-800 bg-neutral-950">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">
                  Joe Dollar-Smirnov
                </div>
                <nav className="flex gap-4 text-sm text-neutral-300">
                  <Link href="/">Home</Link>
                  <Link href="/about">About</Link>
                  <Link href="/projects">Projects</Link>
                  <Link href="/writing">Writing</Link>
                  <Link href="/experiments">Experiments</Link>
                  <Link href="/art">Art</Link>
                  <Link href="/contact">Contact</Link>
                </nav>
              </div>
            </header>

            {/* your page.tsx content */}
            <div className="mt-8">
              {children}
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
