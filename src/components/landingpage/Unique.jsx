import React from 'react';
import { motion } from 'framer-motion';

export default function Unique() {
  // Free, high-quality university lecture stock video to play by default.
  // Can be easily replaced by a local path like "/lecture.mp4" if the user has it in public/.
  const videoSrc = "https://www.pexels.com/download/video/8617069/";

  return (
    <section className="w-full bg-[#fbf9f4] py-20 border-t border-gray-200">
      <div className="w-11/12 xl:w-10/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start w-full"
            >
              {/* Gold Subheading */}
              <span className="text-gold text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-3 block">
                UNMATCHED MENTORSHIP
              </span>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold leading-[1.1] text-slate-900 tracking-tight select-none">
                A Unique Solution and <br className="hidden sm:inline" />
                <span className="text-gold">Kerala’s Best Teachers</span>
              </h2>

              {/* Description */}
              <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed mt-6 mb-8 max-w-2xl">
                We combine the power of advanced technology with the wisdom of the region's most accomplished educators. Our uniquely engineered methodology ensures that student weaknesses are identified in real-time, while our veteran faculty guides them with personalized study strategies, intensive doubt-solving, and rank-boosting tactics.
              </p>

              {/* Bullet Features List */}
              <div className="flex flex-col gap-4 w-full">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">Adaptive Tech Integration</h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Personalized learning pathways powered by AdaPT 2.0.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">Kerala's Elite Faculty</h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Mentors who have guided thousands of students to NEET and JEE success.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">Intensive Doubt Clearance</h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Dedicated 1-on-1 resolving sessions held daily to keep you moving forward.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Video Player Card */}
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
                <source src={videoSrc} type="video/mp4" />
                <source src="/lecture.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}