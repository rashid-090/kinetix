import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/logo1.webp';
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

   const hideMenuRoutes = [
    "/scholarship",
  ];

   const hideMenuFullRoutes = [
    "/launch-event"
  ];


  const hideMenu = hideMenuRoutes.includes(location.pathname);
  const hideMenuFull = hideMenuFullRoutes.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const mainNavLinks = [
    { label: 'HOME', to: '/' },
    { label: 'SCHOLARSHIP', to: '/scholarship' },

  ];

  const topNavLinks = [
    { label: 'Home', to: '/' },
    { label: 'Events', to: '#' },
    { label: 'Careers', to: '#' },
    { label: 'Contact us', to: '#' }
  ];

  return (
    <>
     {!hideMenuFull && (
    <header 
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-full  z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a191f]/90 backdrop-blur-md  shadow-xl shadow-black/10' 
          : 'bg-transparent py-4'
      }`}
    >
      {/* Top Thin Bar */}
       {!hideMenu && (
      <div 
        className={`hidden lg:flex  justify-end items-center gap-3 text-sm text-white/80  px-6 lg:px-12 border-b border-white/10 max-w-[1500px] mx-auto transition-all duration-300 ${
          isScrolled ? 'h-0 opacity-0 overflow-hidden pb-0 border-b-0 ' : 'opacity-100 pb-2.5'
        }`}
      >
         
        {topNavLinks.map((link, idx) => (
          <div key={link.label} className="flex items-center gap-3">
            <Link 
              to={link.to} 
              className={`hover:text-gold transition-colors duration-200 tracking-wide font-light ${
                location.pathname === link.to ? 'text-gold font-medium' : ''
              }`}
            >
              {link.label}
            </Link>
            {idx < topNavLinks.length - 1 && (
              <span className="text-white/20 select-none">|</span>
            )}
          </div>
        ))}
      </div>
      )}

      {/* Main Navigation Bar */}
      <div className="w-11/12 xl:w-10/12 max-w-[1500px] mx-auto  py-3 flex items-center justify-between">
        {/* Logo */}
       <div className='flex items-center  gap-16'>
         <Link to="/" className="flex items-center group">
          <img className='h-10 md:h-16 object-contain' src={Logo} alt="" />
        </Link>

        {/* Desktop Navigation Links */}
        {!hideMenu && (
        <nav className="hidden lg:flex items-center gap-8">
          {mainNavLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`text-xs font-bold tracking-widest hover:text-white relative py-2 transition-colors ${
                location.pathname === link.to 
                  ? 'text-white after:w-full' 
                  : 'text-white/70 after:w-0'
              } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-gold hover:after:w-full after:transition-all after:duration-300`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        )}
       </div>

        {/* Right Actions: Search + Enroll Now */}
        <div className="hidden lg:flex items-center gap-6">
        
          
          <a
            href="/scholarship#contact-form"
            className="inline-flex items-center justify-center bg-secondary hover:bg-blue-700 text-white font-bold text-xs tracking-widest uppercase px-7 py-3 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-md shadow-secondary/20"
          >
            ENROLL NOW
          </a>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile Search Button */}
          

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="text-white hover:text-gold focus:outline-none p-2"
          >
            {isOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 w-screen h-screen bg-[#0a191f]/98 backdrop-blur-3xl z-[100] lg:hidden flex flex-col justify-between p-6 sm:p-8 transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        {/* Top Header Row in Overlay */}
        <div className="flex items-center justify-between">
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center">
          <img className='h-10 md:h-16 object-contain' src={Logo} alt="" />
          </Link>
          
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="text-white hover:text-gold p-2 transition-colors duration-200"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Center Navigation Links (Staggered Entrance) */}
        <nav className="flex flex-col gap-6 my-auto">
          {mainNavLinks.map((link, idx) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: isOpen ? `${idx * 75}ms` : '0ms' }}
              className={`text-xl font-medium tracking-wide uppercase transition-all duration-500 transform ${
                isOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
              } ${
                location.pathname === link.to ? 'text-gold' : 'text-white/90 hover:text-gold'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Section (Secondary links and primary CTA) */}
        <div 
          className={`flex flex-col gap-6 transition-all duration-500 delay-300 transform ${
            isOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
          }`}
        >
          <hr className="border-white/10" />
          
          {/* Secondary Links Grid */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            {topNavLinks.map((link) => (
              <Link 
                key={link.label} 
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`hover:text-white transition-colors uppercase tracking-wider text-xs font-semibold ${
                  location.pathname === link.to ? 'text-white' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Call To Action */}
          <Link
            to="/enroll"
            onClick={() => setIsOpen(false)}
            className="w-full text-center bg-gold hover:bg-gold-hover text-white font-bold text-sm tracking-widest uppercase py-4 rounded-full transition-colors duration-300 shadow-xl shadow-gold/20"
          >
            ENROLL NOW
          </Link>
        </div>
      </div>
    </header>
        )}
    </>
  );
}
