import React from "react";
import { motion } from "framer-motion";
import videoSrc from "../../assets/kinetix-banner.mp4";

export default function Unique() {

  return (
    <section className="w-full bg-[#fbf9f4] py-20 border-t border-gray-200">
      <div className="w-11/12 xl:w-10/12 mx-auto max-w-[1500px]">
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
              <span className="text-gold text-xs sm:text-sm  tracking-widest uppercase mb-3 block">
                WHY CHOOSE KINETIX LEARNING?
              </span>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-[2rem] font-medium leading-[1.1] text-slate-900 tracking-tight select-none">
                A Premium Residential Experience with
                <span className="text-gold">
                  {" "}
                  Expert Mentorship & Personalized Success{" "}
                </span>
              </h2>

              {/* Description */}
              {/* <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed mt-6 mb-8 max-w-2xl">
                We combine the power of advanced technology with the wisdom of
                the region's most accomplished educators. Our uniquely
                engineered methodology ensures that student weaknesses are
                identified in real-time, while our veteran faculty guides them
                with personalized study strategies, intensive doubt-solving, and
                rank-boosting tactics.
              </p> */}

              {/* Bullet Features List */}
              <div className="flex flex-col gap-4 w-full mt-5">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">
                      Expert NEET Faculty
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Learn from India's Best Educators
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">
                      Personalized Learning Journey
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Every Student. Every Strategy.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">
                      Premium Residential Campus
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Learn in a Stress-Free Environment{" "}
                    </p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-sm sm:text-base font-semibold">
                      Holistic Mentorship & Student Support
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light mt-0.5 leading-relaxed">
                      Beyond Academics{" "}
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
              className="relative w-full aspect-[4/3] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden "
            >
              <video
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
