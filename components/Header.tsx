import React from 'react';
import type { TranslationContent } from '../types';
import { WingIcon } from './icons';

interface HeaderProps {
    content: TranslationContent['header'];
}

const Header: React.FC<HeaderProps> = ({ content }) => {
  const nameParts = content.logoText.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return (
    <header className="relative h-[60vh] min-h-[400px] max-h-[600px] w-full overflow-hidden flex flex-col items-center justify-center text-center text-white">
      {/* Background Image */}
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center filter grayscale blur-sm"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1920&auto=format&fit=crop')" }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
      </div>

      {/* Geometric Overlay */}
      <div 
        className="absolute bottom-0 left-0 w-full h-full bg-amber-500/80" 
        style={{ clipPath: 'polygon(0 45%, 100% 25%, 100% 100%, 0% 100%)' }}
      ></div>
      <div 
        className="absolute bottom-0 left-0 w-full h-full bg-stone-800/95 backdrop-blur-sm"
        style={{ clipPath: 'polygon(0 50%, 100% 30%, 100% 100%, 0% 100%)' }}
      ></div>

      <div className="relative z-10 flex flex-col items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
              <WingIcon className="w-12 h-12 text-white transform scale-x-[-1]" />
              <div className="flex flex-col items-center border-2 border-white p-2">
                <span className="text-xl font-bold tracking-wider uppercase">{firstName}</span>
                <span className="text-sm tracking-widest uppercase">{lastName}</span>
              </div>
              <WingIcon className="w-12 h-12 text-white" />
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-[0.2em] uppercase">
            {content.title}
          </h1>
          <p className="text-2xl sm:text-3xl tracking-[0.4em] uppercase text-amber-400">
            {content.subtitle}
          </p>
      </div>
    </header>
  );
};

export default Header;