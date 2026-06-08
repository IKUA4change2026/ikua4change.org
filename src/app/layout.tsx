import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Ikua4Change | Environmental Education & Youth Leadership in the Peruvian Amazon',
  description: 'Empower children, youth, and communities in the Peruvian Amazon through environmental education, sustainability, climate action, and Amazonian cultural preservation.',
  keywords: ['NGO', 'environmental education', 'Peru', 'Amazon', 'youth', 'sustainability', 'climate action', 'Montessori'],
  authors: [{ name: 'Ikua4Change' }],
  creator: 'Ikua4Change',
  publisher: 'Ikua4Change',
  openGraph: {
    title: 'Ikua4Change | Environmental Education & Youth Leadership',
    description: 'Empower communities in the Peruvian Amazon through environmental education and youth leadership.',
    url: 'https://ikua4change.org',
    siteName: 'Ikua4Change',
    type: 'website',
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
