import React from 'react';
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { QueryProvider } from '@/components/ui/QueryProvider';
import type { Locale } from '@/i18n/config';

import { AntdRegistry } from '@ant-design/nextjs-registry';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: Locale };
}

export default function LocaleLayout({ children, params: { locale } }: LocaleLayoutProps) {
  const messages = useMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AntdRegistry>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <QueryProvider>
              <ThemeProvider locale={locale}>{children}</ThemeProvider>
            </QueryProvider>
          </NextIntlClientProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
