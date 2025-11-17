import React from 'react';
import sfsuLogo from 'figma:asset/0eebbb32e19ff752cc702c94682a14f7b659d887.png';
import csuebLogo from 'figma:asset/9d30e3703e763d09f839247d1aa8323e0f9b6891.png';
import sonomaLogo from 'figma:asset/0104a41869713bf659db4b2461892a260d43f542.png';

export function LogoScroller() {
  const logos = [
    { src: sfsuLogo, alt: 'San Francisco State University', width: 160 },
    { src: csuebLogo, alt: 'Cal State University East Bay', width: 160 },
    { src: sonomaLogo, alt: 'Sonoma State University', width: 160 },
  ];

  return (
    <section className="bg-white py-12 border-y border-[#E5E5E5]">
      <div className="max-w-[1400px] mx-auto px-8">
        <h3 className="text-center text-[#4A4A4A] mb-8 tracking-wide">
          PARTNER INSTITUTIONS
        </h3>
        
        <div className="flex flex-wrap items-center justify-center gap-16 md:gap-20">
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="grayscale-0 hover:grayscale-0 transition-all duration-300 opacity-90 hover:opacity-100"
            >
              <img 
                src={logo.src} 
                alt={logo.alt}
                style={{ width: `${logo.width}px`, height: 'auto' }}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
