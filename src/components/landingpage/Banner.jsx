import React from 'react';
import { motion } from 'framer-motion';

export default function Banner() {
  // Free, high-quality university campus stock video to play by default.
  // Can be easily replaced by a local path like "/campus.mp4" if the user has it in public/.
  const videoSrc = "/public/kinetix-banner.mp4";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-start">
      {/* Background Autoplay Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster='/public/banner-thumb.webp'
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={videoSrc} type="video/mp4" />
        {/* Support local fallback if public/campus.mp4 is available */}
        <source src="/campus.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay Tint for Readability (Weighted heavily to the left for layout contrast) */}
      <div className="absolute inset-0 bg-black/5 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-black/35 to-transparent z-10"></div>

      {/* Content Container */}
      <div className="relative z-20 w-11/12 xl:w-10/12  mx-auto h-full flex items-center justify-start">
        
        {/* Left Aligned Text Content Block */}
        <div className="max-w-3xl flex flex-col items-start text-left text-white pt-16 md:pt-20">
          
          {/* Gold Tracking Tagline */}
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase mb-4 select-none"
          >
            Kinetix Residential Campus
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold capitalize leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] select-none flex flex-col"
          >
            <span>World-class facilities</span>
            <span className="text-gold mt-1">for World class</span>
          </motion.h1>

          {/* Description Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="text-slate-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl mt-6 mb-8 select-none"
          >
            Our state-of-the-art residential school integrates advanced adaptive systems, elite teachers, and stress-free wellness guidelines to prepare students for top ranks.
          </motion.p>

          {/* Star Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 w-full"
          >
            {/* Badge 1 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg shadow-black/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 select-none cursor-pointer active:scale-[0.98]">
              <span className="text-gold">★</span> NEET-JEE Repeater
            </div>

            {/* Badge 2 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg shadow-black/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 select-none cursor-pointer active:scale-[0.98]">
              <span className="text-gold">★</span> 11 & 12 Integrated School
            </div>
          </motion.div>

        </div>
      </div>

      
    </section>
  );
}
