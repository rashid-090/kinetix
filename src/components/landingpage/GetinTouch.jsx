import React from 'react';
import { motion } from 'framer-motion';

export default function GetinTouch() {
  return (
    <section className="w-full bg-[#fbf9f4] py-20 relative z-10 overflow-hidden">
      {/* Centered Rounded Banner Box */}
      <div className="w-11/12 xl:w-10/12 mx-auto max-w-[1500px] bg-[#fffbf6] rounded-[2rem] md:rounded-[2.5rem] border border-orange-100/50 shadow-xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 sm:p-10 md:p-12 lg:p-14">
          
          {/* Left Column: Heading and Details */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start w-full"
            >
              {/* Title with neobrutalist Today sticker */}
              <h2 className="text-3xl sm:text-4xl font-medium text-slate-800 leading-tight select-none relative inline-block pr-10">
                Join the <span className="text-gold">Kinetix Community</span>
                
              
              </h2>

              {/* Sub-description */}
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed mt-4">
                Start Your NEET, JEE, CUET, Foundation and Tuition Preparation with Top Instructors. <br className="hidden sm:inline" />
                Learn from Kerala's Best Teachers and Achieve Your Dreams.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Connect Us Button */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <motion.a
              href="#contact"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onClick={(e) => {
                e.preventDefault();
                // Smooth scroll to the contact form section
                const contactEl = document.getElementById('contact-form');
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gold hover:bg-gold/80 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2.5 shadow-lg shadow-orange-500/10 transition-all cursor-pointer active:scale-[0.98] select-none text-sm md:text-base"
            >
              <span>Connect Us</span>
              {/* Telephone SVG Icon */}
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.01-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
            </motion.a>
          </div>

        </div>
      </div>
    </section>
  );
}