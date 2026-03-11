import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'PC Hardware Guide — Практическая работа | ИрГУПС',
  description: 'Практическая работа: изучаем аппаратную часть компьютера — процессор, видеокарта, материнская плата, оперативная память и периферия. ИрГУПС, ФУТиИТ, группа ИС.1-24-1',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`${geist.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
