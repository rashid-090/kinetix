import React from 'react';
import { motion } from 'framer-motion';

export default function IndiaFisrt() {
  return (
    <section className="w-full bg-[#fbf9f4] py-12 md:py-20  relative z-10 overflow-hidden">
      {/* Centered Rounded Card Box */}
      <div className="w-11/12 xl:w-10/12 mx-auto bg-[#f1f1f1]  overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center p-8 md:p-10">
          
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start w-full"
            >
             

              {/* Main Heading Hierarchy */}
              <h2 className="text-4xl sm:text-5xl lg:text-[3rem] font-semibold leading-[1.05] tracking-tight capitalize flex flex-col select-none">
                <span className="text-gold">INDIA'S FIRST</span>
                <span className="text-gold text-2xl sm:text-3xl lg:text-[2] font-semibold mt-2 normal-case">
                  Adaptive Learning Enabled
                </span>
                <span className="text-[#1f2937] mt-3">Repeaters Campus</span>
              </h2>

              {/* Description Paragraph with Orange Indicator Line */}
              <div className="flex items-stretch mt-8 gap-6 max-w-xl">
                <div className="w-1 bg-gold rounded-full flex-shrink-0"></div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                  Immerse yourself in an unparalleled educational environment designed to foster academic excellence. Our residential campus is not just a place to stay; it's a hub of inspiration, collaboration, and growth. Our campus is complemented by world-class facilities and personalised mentoring, fostering an environment dedicated to your growth and success.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Mockup Image */}
          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <img 
                src="https://images.unsplash.com/photo-1624622461787-06020fa06a79?q=80&w=1480&auto=format&fit=crop" 
                alt="Adaptive learning dashboard mockup display" 
                className="w-full max-w-lg lg:max-w-xl h-auto object-contain rounded-[2rem] mx-auto select-none"
                loading="lazy"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}