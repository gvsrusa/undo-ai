
import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col font-sans">
      <Header />
      <main className="flex-grow pt-20 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto w-full">
            {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
