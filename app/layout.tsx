import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gofly.ba'),
  title: {
    default: 'GoFly – Avanturistička Putovanja Širom Svijeta',
    template: '%s | GoFly',
  },
  description: 'Odabrana avanturistička putovanja u 150+ destinacija širom svijeta. Fly More. Pay Less.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'bs_BA',
    siteName: 'GoFly',
    title: 'GoFly – Avanturistička Putovanja Širom Svijeta',
    description: 'Odabrana avanturistička putovanja u 150+ destinacija širom svijeta. Fly More. Pay Less.',
    url: 'https://gofly.ba',
    images: ['/images/logo.png'],
  },
  twitter: {
    card: 'summary',
    title: 'GoFly – Avanturistička Putovanja Širom Svijeta',
    description: 'Odabrana avanturistička putovanja u 150+ destinacija širom svijeta. Fly More. Pay Less.',
    images: ['/images/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        {/* Arriving on a #hash (reload / link from another page): hide the page
            until SmoothScrollProvider has jumped to the section. */}
        <script dangerouslySetInnerHTML={{ __html: `if (location.hash.length > 1) document.documentElement.classList.add('hash-jump');` }} />

        {/* Intro loading screen */}
        <div
          id="intro-screen"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]"
          style={{ animation: 'introFade 2.8s ease forwards' }}
        >
          <div className="flex flex-col items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="GoFly" className="h-28 w-auto object-contain" />

            <div className="w-28 h-px bg-white/8 relative overflow-hidden mt-3">
              <div
                className="absolute inset-y-0 left-0 bg-[#c8a96e]"
                style={{ animation: 'progressLine 2.2s ease forwards' }}
              />
            </div>
          </div>
        </div>

        {/* Intro control */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var intro = document.getElementById('intro-screen');
            if (!intro) return;

            function hide() {
              intro.style.animation = 'none';
              intro.style.display = 'none';
            }

            // sessionStorage can throw (private mode, some in-app browsers
            // like Viber/Instagram) — never let that leave the intro
            // overlay stuck on screen blocking every click on the page.
            var seen = false;
            try { seen = !!sessionStorage.getItem('gofly-intro-seen'); } catch (e) {}

            if (seen || window.location.pathname !== '/') {
              hide();
              return;
            }

            setTimeout(function() {
              try { sessionStorage.setItem('gofly-intro-seen', '1'); } catch (e) {}
              hide();
            }, 2900);

            // Unconditional safety net in case anything above misbehaves.
            setTimeout(hide, 4000);
          })();
        `}} />

        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
