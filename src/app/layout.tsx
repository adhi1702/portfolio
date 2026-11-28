import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adhithyaa Sabareeswaran — ML Engineer & Data Scientist',
  description: 'Portfolio of Adhithyaa Sabareeswaran, Machine Learning Engineer and Data Scientist specializing in VLMs, RAG systems, computer vision, and health AI.',
  keywords: ['machine learning', 'data science', 'AI', 'deep learning', 'NLP', 'portfolio'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
