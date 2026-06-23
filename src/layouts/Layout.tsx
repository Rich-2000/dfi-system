import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AssistantWidget from '../components/AssistantWidget';
import ScrollToTop from '../components/ScrollToTop';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfcfe] overflow-x-hidden">
      <ScrollToTop />
      <Header />
      <main key={pathname} className="flex-1 page-enter w-full overflow-x-hidden">
        {children}
      </main>
      <Footer />
      <AssistantWidget />
    </div>
  );
}
