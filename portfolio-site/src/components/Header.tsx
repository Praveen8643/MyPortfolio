import React from 'react';
import { PERSONAL_INFO, NAV_ITEMS } from '../constants';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          {PERSONAL_INFO.name}
        </div>
        <div className="hidden md:flex gap-8">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} className="text-slate-300 hover:text-orange-500 transition-colors">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;