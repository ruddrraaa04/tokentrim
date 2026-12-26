import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TokenTrim — LLM API Cost Optimizer and Savings Calculator',
  description: 'Analyze multi-provider LLM workloads, eliminate double-counted discounts, and uncover caching, batching, and routing savings.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en'>
      <body className='bg-[#FAF9F6] text-[#111315] antialiased selection:bg-emerald-200 selection:text-emerald-950'>
        {children}
      </body>
    </html>
  );
}
