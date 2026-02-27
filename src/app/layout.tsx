'use client';

import './globals.css';
import { AppProviders } from './providers';
import { useTranslation } from 'react-i18next';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { i18n, t } = useTranslation();

  return (
    <html lang={i18n.language} suppressHydrationWarning>
      <head>
        <title>{t('app_title')}</title>
        <meta name="description" content={t('app_description')} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
