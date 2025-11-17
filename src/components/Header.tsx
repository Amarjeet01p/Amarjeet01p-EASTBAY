import React from 'react';

interface HeaderProps {
  onNavigate?: (page: 'home' | 'about') => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="bg-white border-b border-[#E5E5E5] h-[60px] flex items-center px-8">
      <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between">
        {/* Left side - Logo and text */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate?.('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-[#0A1A3F] rounded flex items-center justify-center">
              <span className="text-white">CSU</span>
            </div>
            <div className="text-[#0A1A3F] text-sm">
              SF Bay Area Network · Sonoma State University · San Francisco State University · California State University East Bay
            </div>
          </button>
        </div>

        {/* Right side - Navigation */}
        <nav className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate?.('about')}
            className="text-[#0A1A3F] hover:text-[#CC0000] transition-colors text-sm"
          >
            About Us
          </button>
          <a 
            href="#login" 
            className="text-[#0A1A3F] hover:text-[#CC0000] transition-colors text-sm"
          >
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}
