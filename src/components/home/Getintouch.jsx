import React from 'react';
import { motion } from 'framer-motion';

export default function Getintouch() {
  return (
    <section className="w-full bg-white relative z-20 pb-20">
    
      <div className="w-11/12 lg:w-10/12 max-w-[1500px] mx-auto relative z-10 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: CTA Content */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start"
            >
              {/* Dynamic Heading */}
              <h2 className="text-2xl sm:text-[2.6rem] font-semibold tracking-tight leading-[1.08] text-slate-900 uppercase text-left">
                YOUR JOURNEY <br />
                <span>STARTS HERE</span>
              </h2>

              {/* Subtitle */}
              <h3 className="text-[#dc3228] text-base sm:text-lg lg:text-[1rem] font-bold tracking-[0.05em] uppercase mt-6 md:mt-8 mb-4 select-none">
                DISCOVERY. DIRECTION. DESTINATION.
              </h3>

              {/* Description */}
              <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                At Kinetix Learning, we believe every dream deserves the right guidance. Our integrated residential campus, expert faculty, dedicated mentors, and student-first approach create an environment where learning goes beyond the classroom. Every experience is designed to inspire confidence, nurture potential, and empower students to achieve their fullest aspirations.
              </p>

              {/* Call-to-action Button */}
              <a
                href="/scholarship#contact-form"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#ff4d42] to-[#dc3228] text-white font-bold text-xs sm:text-sm tracking-widest uppercase px-8 py-3.5 rounded-full mt-8 transition-all duration-300 shadow-[0_20px_45px_rgba(220,50,40,0.4)] hover:shadow-[0_25px_55px_rgba(220,50,40,0.55)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                ENROLL NOW
              </a>
            </motion.div>
          </div>

          {/* Right Column: Student Photo overlapping the blue band */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center z-10 pb-8 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full aspect-[1/1] rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-2xl border border-slate-100/50 bg-slate-50"
            >
              <img 
                src="/getintouch.webp" 
                alt="Medical student looking to the horizon on building roof with Kinetix logo" 
                className="absolute inset-0 w-full h-full object-cover select-none"
                loading="lazy"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}