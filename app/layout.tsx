import './globals.css'
import ClientThemeProvider from './components/ThemeProvider'
import StudioCursor from './components/StudioCursor'
import GlobalMarketingScene3D from './components/GlobalMarketingScene3D'

export const metadata = {
  title: 'AdBliss Digital Media | Creative & Performance Marketing Studio',
  description:
    'AdBliss Digital Media LLP — AI-backed data, creative strategy, programmatic media, and performance marketing.',
  icons: {
    icon: '/logo.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('adbliss-theme');var m=t==='light'?'light':'dark';document.documentElement.setAttribute('data-scroll-theme',m);document.documentElement.style.colorScheme=m;}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <ClientThemeProvider>
          <GlobalMarketingScene3D />
          <StudioCursor />
          <div className="relative z-10">{children}</div>
        </ClientThemeProvider>
      </body>
    </html>
  )
}
