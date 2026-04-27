import type { Metadata } from 'next'
import { Playfair_Display, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' })

const siteName = process.env.NEXT_PUBLIC_TOPIC_NAME || 's-news'
const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

export const metadata: Metadata = {
  title: siteName,
  description: `Noticias de ${siteName} organizadas por relevancia`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        {/* Silence errors injected by browser extensions (e.g. crxemulator) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function (e) {
                if (e.message && e.message.indexOf("reading 'addListener'") !== -1) {
                  e.preventDefault();
                  e.stopImmediatePropagation();
                  return false;
                }
              }, true);
              window.addEventListener('unhandledrejection', function (e) {
                if (e.reason && String(e.reason).indexOf("addListener") !== -1) {
                  e.preventDefault();
                }
              });
            `,
          }}
        />
      </head>
      <body className="bg-[#f8f6f1] text-gray-900 min-h-screen antialiased font-serif">

        {/* Masthead */}
        <header className="border-b-4 border-gray-900 bg-[#f8f6f1]">
          <div className="max-w-6xl mx-auto px-4">

            {/* Top bar */}
            <div className="flex items-center justify-between py-1.5 border-b border-gray-300 text-[11px] text-gray-500 uppercase tracking-widest">
              <span className="capitalize">{today}</span>
              <span>Noticias · Relevancia · Actualidad</span>
            </div>

            {/* Publication name */}
            <div className="py-4 text-center border-b border-gray-300">
              <a href="/" className="font-playfair text-5xl font-black tracking-tight text-gray-900 hover:text-gray-700 transition-colors">
                {siteName}
              </a>
            </div>

          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>

        <footer className="border-t border-gray-300 mt-12 py-4 text-center text-xs text-gray-400">
          {siteName} · Todos los derechos reservados
        </footer>
      </body>
    </html>
  )
}
