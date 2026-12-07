import React from 'react';
import { motion } from 'framer-motion';

export default function Banner() {
  return (
    <section className="relative w-full min-h-screen lg:h-screen flex items-center bg-[#dc3228] overflow-hidden pt-24 pb-12 lg:py-0 select-none">
      <img src="/banbuild.webp" alt="banner" className='absolute w-full h-full object-cover object-bottom-right z-0' />
      <div className='absolute md:hidden inset-0 w-full h-full bg-black/20 z-10'></div>
      {/* Content Container */}
      <div className="relative z-20 w-11/12 xl:w-10/12 max-w-[1500px] mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Headline and CTA */}
        <div className="lg:col-span-7 flex flex-col items-start text-left text-white pr-4 pt-5 md:pt-0">
          
          {/* Subheading/Tagline info */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/90 text-xs sm:text-sm font-light tracking-[0.2em] capitalize mb-4 sm:mb-5 leading-normal max-w-xl"
          >
            Your Opportunity to Study NEET at India's<br className="hidden sm:inline" />
            <span className="text-white font-medium">Premium Residential Campus</span>
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="text-3xl sm:text-5xl xl:text-6xl font-medium capitalize tracking-tight leading-[1.08] text-white flex flex-col drop-shadow-sm"
          >
            <span>Crash Course</span>
            <span className="text-white mt-1.5 sm:mt-2.5">A Future-Ready Approach</span>
          </motion.h1>

          {/* Apply Now Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="mt-8 sm:mt-10"
          >
            <button 
              onClick={() => {
                const formEl = document.getElementById('contact-form');
                if (formEl) {
                  formEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white hover:bg-slate-50 text-[#dc3228] uppercase font-bold tracking-widest text-xs sm:text-sm px-10 py-4.5 rounded-full shadow-xl shadow-black/15 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              Apply Now
            </button>
          </motion.div>

        </div>

      

      </div>

    </section>
  );
}
