import React from 'react';
import { motion } from 'framer-motion';

export default function IndiaFisrt() {
  return (
    <section className="w-full bg-[#fbf9f4] py-12 md:py-20  relative z-10 overflow-hidden">
      {/* Centered Rounded Card Box */}
      <div className="w-11/12 xl:w-10/12 mx-auto max-w-[1500px] bg-[#f1f1f1]  overflow-hidden">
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
              <h2 className="text-3xl xl:text-4xl font-medium leading-[1.05] tracking-tight capitalize flex flex-col select-none">
                <span className="text-gold">SAF Future Doctors<br/>
Scholarship Examination</span>
                <span className="text-gold text-xl md:text-2xl font-light mt-2 normal-case">
Unlock Your Medical Dream with Up
to 100% Scholarship                </span>
                <span className="text-[#1f2937] text-3xl mt-3">11 July 2026 (Sunday)</span>
              </h2>

              {/* Description Paragraph with Orange Indicator Line */}
              <div className="flex items-stretch mt-8 gap-6 max-w-xl">
                <div className="w-1 bg-gold rounded-full flex-shrink-0"></div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                  The SAF Future Doctors Scholarship Examination, an initiative by
the Sheikh Abubakr Foundation, offers deserving NEET aspirants
the opportunity to earn up to 100% scholarship for the Kinetix
Learning Premium Residential NEET Repeater Program.
Prepare for NEET in a world-class academic environment at
Markaz Knowledge City, guided by expert faculty, personalized
mentors, and a structured residential learning experience
designed for success.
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
                         className="relative w-full aspect-square rounded-[2rem] md:rounded-[2.5rem] overflow-hidden "
                       >
                         <video
                           autoPlay
                           loop
                           muted
                           playsInline
                           controls
                           className="absolute inset-0 w-full h-full object-cover select-none"
                         >
                           <source src='sir-talk.mp4' type="video/mp4" />
                           <source src="/sir-talk.mp4" type="video/mp4" />
                         </video>
                       </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}