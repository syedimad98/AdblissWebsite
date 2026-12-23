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
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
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
