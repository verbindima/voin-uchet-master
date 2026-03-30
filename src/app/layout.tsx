import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'ВоинУчётМастер — Воинский учёт для организаций без кадровика',
  description:
    'Бесплатный чеклист воинского учёта + готовые документы: Форма 18, приказ, план работы, уведомления в военкомат. Штрафы до 500 000 ₽ за нарушения — проверьте свою организацию за 2 минуты.',
  keywords: [
    'воинский учёт',
    'форма 18',
    'военкомат документы',
    'штрафы воинский учёт',
    'кадровый учёт',
    'ООО документы военкомат',
  ],
  openGraph: {
    title: 'ВоинУчётМастер — Воинский учёт без кадровика',
    description: 'Проверьте воинский учёт за 2 минуты. Штрафы до 500 000 ₽.',
    type: 'website',
    locale: 'ru_RU',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
