import React from 'react';
import Marquee from 'react-fast-marquee';

// Resolve CJS/ESM double default wrapping issue (common in some bundler environments)
const getMarqueeComponent = (mod) => {
  if (!mod) return null;
  if (typeof mod === 'function' || (typeof mod === 'object' && mod.$$typeof)) {
    return mod;
  }
  if (mod.default) {
    return getMarqueeComponent(mod.default);
  }
  return mod;
};

const SafeMarquee = getMarqueeComponent(Marquee);

export default function Clients() {
  const logos = [
    // BBP (Neon lime green text logo matching reference)
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="bbp">
        <svg className="h-9 w-auto fill-[#a5ff00]" viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 5h18c8.3 0 15 5.7 15 12.8 0 5.2-3.6 9.7-9 11.7 6.4 1.8 10.5 6.6 10.5 12.7 0 7.1-6.7 12.8-15 12.8H10V5zm12.5 17h5.5c4.1 0 7.5-2.2 7.5-5s-3.4-5-7.5-5h-5.5v10zm0 21.5h6c4.1 0 7.5-2.2 7.5-5s-3.4-5-7.5-5h-6v10z"/>
          <path d="M60 5h18c8.3 0 15 5.7 15 12.8 0 5.2-3.6 9.7-9 11.7 6.4 1.8 10.5 6.6 10.5 12.7 0 7.1-6.7 12.8-15 12.8H60V5zm12.5 17h5.5c4.1 0 7.5-2.2 7.5-5s-3.4-5-7.5-5h-5.5v10zm0 21.5h6c4.1 0 7.5-2.2 7.5-5s-3.4-5-7.5-5h-6v10z"/>
          <path d="M110 5h18c8.3 0 15 5.7 15 12.8 0 7.1-6.7 12.8-15 12.8h-5.5V55h-12.5V5zm12.5 17h5.5c4.1 0 7.5-2.2 7.5-5s-3.4-5-7.5-5h-5.5v10z"/>
        </svg>
      </div>
    ),
    // Klarity Partners (Dark blue monogram & clean corporate sans-serif text)
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="klarity">
        <svg className="h-9 w-auto" viewBox="0 0 220 50" xmlns="http://www.w3.org/2000/svg">
          <g fill="#0e2a47">
            <rect x="5" y="8" width="6" height="34" rx="1.5" />
            <rect x="14" y="8" width="6" height="34" rx="1.5" />
            <path d="M20 8h10c4 0 7 3 7 7s-3 7-7 7H20V8z" />
            <path d="M20 22h6l8 20h-7.5l-6.5-16H20v16h-6V22z" />
          </g>
          <text x="45" y="24" font-family="Outfit, sans-serif" font-weight="700" font-size="18" fill="#0e2a47">Klarity</text>
          <text x="45" y="38" font-family="Outfit, sans-serif" font-weight="400" font-size="12" fill="#0e2a47" letter-spacing="1.5">PARTNERS</text>
        </svg>
      </div>
    ),
    // acodez (Cyan blue custom loop with tagline)
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="acodez">
        <svg className="h-9 w-auto" viewBox="0 0 180 50" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 10c-6.6 0-12 5.4-12 12s5.4 12 12 12c4 0 7.5-2 9.6-5H24c-1.2 1.2-2.9 2-4.8 2-3.8 0-7-3.1-7-7s3.1-7 7-7c1.9 0 3.6.8 4.8 2h5.6c-2.1-3-5.6-5-9.6-5zm12 5v14l6-7-6-7z" fill="#009fe3"/>
          <text x="45" y="26" font-family="Outfit, sans-serif" font-weight="700" font-size="20" fill="#111827">acodez</text>
          <text x="45" y="37" font-family="Outfit, sans-serif" font-weight="500" font-size="7" fill="#6b7280" letter-spacing="1.8">ADS  CODES  DESIGNS</text>
        </svg>
      </div>
    ),
    // KIMSHEALTH (Crimson 8-petal starburst flower and clean type)
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="kims">
        <svg className="h-9 w-auto" viewBox="0 0 220 50" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(22, 25)">
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(0)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(45)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(90)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(135)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(180)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(225)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(270)" />
            <path d="M0 -4 L4 -12 L0 -16 L-4 -12 Z" fill="#ac1f2d" transform="rotate(315)" />
            <circle cx="0" cy="0" r="3" fill="#ac1f2d" />
          </g>
          <text x="50" y="32" font-family="Outfit, sans-serif" font-weight="700" font-size="18" fill="#111827" letter-spacing="0.5">KIMS<tspan font-weight="300" fill="#4b5563">HEALTH</tspan></text>
        </svg>
      </div>
    ),
    // UST
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="ust">
        <svg className="h-8 w-auto" viewBox="0 0 160 50" xmlns="http://www.w3.org/2000/svg">
          <text x="10" y="33" font-family="Outfit, sans-serif" font-weight="800" font-size="28" fill="#000000" letter-spacing="1">UST</text>
          <circle cx="85" cy="23" r="6" fill="#dda33e" />
          <circle cx="102" cy="23" r="4" fill="#dda33e" opacity="0.6" />
          <circle cx="115" cy="23" r="3" fill="#dda33e" opacity="0.3" />
        </svg>
      </div>
    ),
    // Infosys
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="infosys">
        <svg className="h-7 w-auto" viewBox="0 0 150 50" xmlns="http://www.w3.org/2000/svg">
          <text x="5" y="35" font-family="Outfit, sans-serif" font-weight="800" font-size="26" fill="#007cc3" style={{ fontStyle: 'italic' }}>Infosys</text>
        </svg>
      </div>
    ),
    // Wipro
    (
      <div className="mx-5 md:mx-12 flex items-center justify-center h-12" key="wipro">
        <svg className="h-9 w-auto" viewBox="0 0 150 50" xmlns="http://www.w3.org/2000/svg">
          <circle cx="25" cy="25" r="14" fill="none" stroke="#e01a22" strokeWidth="2.5" />
          <circle cx="25" cy="25" r="10" fill="none" stroke="#f68b1f" strokeWidth="2" />
          <circle cx="25" cy="25" r="6" fill="none" stroke="#2e3192" strokeWidth="1.5" />
          <circle cx="25" cy="25" r="3" fill="#00a651" />
          <text x="50" y="33" font-family="Outfit, sans-serif" font-weight="700" font-size="22" fill="#1f2937">wipro</text>
        </svg>
      </div>
    ),
    
  ];

  return (
    <section className="bg-white border-y border-slate-100 py-12 w-full relative z-20 overflow-hidden">
      <div className="w-11/12 md:w-10/12 mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-16">
        
        {/* Left Side: Fixed text block */}
        <div className="flex flex-col shrink-0 text-left border-l-2 border-gold pl-5 py-1">
          <span className="text-4xl md:text-5xl font-medium text-gold leading-none tracking-tight">
            70+
          </span>
          <span className="text-xs md:text-sm font-medium text-slate-800 uppercase tracking-widest mt-2 block whitespace-nowrap">
            Corporate Partners
          </span>
        </div>
        
        {/* Right Side: Seamless infinite marquee wrapper */}
        <div className="w-full overflow-hidden flex-grow relative">
          {SafeMarquee && (
            <SafeMarquee 
              speed={50} 
              gradient={true} 
              gradientColor="white" 
              gradientWidth={60}
              pauseOnHover={true}
            >
              {logos.map((logo, idx) => (
                <div 
                  key={idx} 
                  className="transition-all duration-300 transform hover:scale-[1.06] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100"
                >
                  {logo}
                </div>
              ))}
              {/* Duplicate set for dense scrolling sequence */}
              {logos.map((logo, idx) => (
                <div 
                  key={`dup-${idx}`} 
                  className="transition-all duration-300 transform hover:scale-[1.06] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100"
                >
                  {logo}
                </div>
              ))}
            </SafeMarquee>
          )}
        </div>

      </div>
    </section>
  );
}