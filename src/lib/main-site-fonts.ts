// The typefaces of the group's own main website, used only by the notice on its
// spare domain (src/components/home-page/MainSiteNotice). They are kept apart
// from src/lib/fonts.ts, which the layout loads on every page, so the policy
// pages do not download them. Self-hosted like the rest: the latin woff2 files
// come from @fontsource-variable, each with its SIL Open Font License.
import localFont from 'next/font/local'

export const playfairDisplay = localFont({
  src: [
    {
      path: '../fonts/playfair-display/playfair-display-latin-wght-normal.woff2',
      weight: '400 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-playfair-display',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const inter = localFont({
  src: [
    {
      path: '../fonts/inter/inter-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-inter',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})
