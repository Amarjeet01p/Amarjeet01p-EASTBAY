import React from 'react';
import { Button } from './ui/button';

interface HeroProps {
  backgroundImage: string;
}

export function Hero({ backgroundImage }: HeroProps) {
  return (
    <section className="relative h-[600px] flex items-center justify-center">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-[#0A1A3F] opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-8 text-center py-[120px]">
        <h1 
          className="text-white mb-6"
          style={{ 
            fontSize: '48px',
            textShadow: '0 2px 12px rgba(0,0,0,0.2)'
          }}
        >
          Welcome to the SF Bay Area Network Service Portal
        </h1>
        
        <p 
          className="text-white mb-12 opacity-95"
          style={{ fontSize: '20px' }}
        >
          Serving Sonoma State University, San Francisco State University, and CSU East Bay with unified access to IT, Procurement, Accounts Payable, and HR services.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-4">
          <Button 
            className="bg-[#CC0000] hover:bg-[#A00000] text-white px-8 py-6 h-auto shadow-lg transition-all hover:shadow-xl"
            style={{ fontSize: '16px' }}
          >
            Browse Service Catalogs
          </Button>
          
          <Button 
            variant="outline"
            className="bg-white border-2 border-[#0A1A3F] text-[#0A1A3F] hover:bg-[#F5F6F8] px-8 py-6 h-auto shadow-lg transition-all hover:shadow-xl"
            style={{ fontSize: '16px' }}
          >
            Submit a Request
          </Button>
        </div>
      </div>
    </section>
  );
}
