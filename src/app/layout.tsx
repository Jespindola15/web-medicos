import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from '@/components/layout/scroll-to-top';

export const metadata: Metadata = {
  title: 'Dr. Juan Pérez | Traumatología y Medicina del Deporte',
  description: 'Atención médica basada en evidencia científica, enfocada en la recuperación y el rendimiento del paciente. Especialista en traumatología y lesiones deportivas.',
  keywords: ['traumatología', 'medicina del deporte', 'cirugía de rodilla', 'artroscopia', 'Dr. Juan Pérez', 'rehabilitación deportiva'],
  authors: [{ name: 'Dr. Juan Pérez' }],
  openGraph: {
    title: 'Dr. Juan Pérez | Traumatología y Medicina del Deporte',
    description: 'Atención médica basada en evidencia científica, enfocada en la recuperación y el rendimiento del paciente.',
    url: 'https://drjuanperez.com',
    siteName: 'Dr. Juan Pérez',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Juan Pérez | Traumatología y Medicina del Deporte',
    description: 'Atención médica basada en evidencia científica, enfocada en la recuperación y el rendimiento del paciente.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
        <ScrollToTop />
        <Toaster />
      </body>
    </html>
  );
}
