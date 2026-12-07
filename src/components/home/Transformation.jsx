import React from 'react';
import { motion } from 'framer-motion';

export default function Transformation() {
  const steps = [
    {
      id: "01",
      title: "Admission",
      subtitle: "Every Student is Unique",
      desc: "Every student is different. We begin by understanding each learner's aspirations, abilities, and potential.",
      icon: '/admission.svg'
    },
    {
      id: "02",
      title: "Discovery",
      subtitle: "Understand Your Potential",
      desc: "Using our proprietary GAPX Assessment Method, we identify every student's strengths, weaknesses, and learning gaps.",
           icon: '/discovery.svg'
    },
    {
      id: "03",
      title: "Direction",
      subtitle: "Personalized Guidance",
      desc: "Based on the GAPX assessment, our mentors and subject experts create a customized learning roadmap with continuous support and guidance.",
          icon: '/direction.svg'
    },
    {
      id: "04",
      title: "Destination",
      subtitle: "Achieve Your Full Potential",
      desc: "With expert faculty, a structured curriculum, and a premium residential learning environment, we empower every student to achieve their goals with confidence.",
           icon: '/destination.svg'
    }
  ];

  return (
    <section className="bg-[#f2f2f2] py-20 w-full relative z-10 overflow-hidden border-t border-slate-200/50">
      <div className="w-11/12 xl:w-10/12 max-w-[1500px] mx-auto">
        
        {/* Left Aligned Title Header */}
        <div className="mb-16 text-left relative select-none">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="ttext-2xl md:text-[2.5rem]  font-medium uppercase tracking-wide text-slate-800"
          >
            The <span className="text-[#dc3228]">Kinetix</span> Journey
          </motion.h2>
  
        </div>

        {/* Desktop View Layout */}
        <div className="hidden lg:block relative w-full pt-6">
          
          {/* 4 Steps Row Grid (Zero gap + padding to guarantee math centers align exactly with 12.5%, 37.5%, etc.) */}
          <div className="grid grid-cols-4 gap-0 relative z-30">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center relative px-6 group"
              >
                {/* SVG Icon */}
                <div className="mb-5">
                  <img src={step.icon} className='w-10 h-10' alt="" />
                </div>

                {/* Milestone Title & Number */}
                <span className="text-[#dc3228] font-bold text-sm sm:text-base tracking-wider block">
                  {step.id}. {step.title}
                </span>

                {/* Subtitle */}
                <h4 className="text-slate-800 font-extrabold text-sm sm:text-base mt-2 select-none">
                  {step.subtitle}
                </h4>

                {/* Paragraph Desc */}
                <p className="text-slate-500 text-xs sm:text-sm font-light mt-3.5 leading-relaxed max-w-[260px] select-none">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Wavy Red Vector Timeline Path */}
          <div className="relative w-full h-[120px] mt-16 overflow-visible select-none z-20">
            {/* Bezier Wavy Line */}
            <svg 
              className="w-full h-full"
              viewBox="0 0 1200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <motion.path 
                d="M 50 100 C 100 100, 120 60, 150 60 C 180 60, 220 100, 300 100 C 380 100, 420 60, 450 60 C 480 60, 520 100, 600 100 C 680 100, 720 60, 750 60 C 780 60, 820 100, 900 100 C 980 100, 1020 60, 1050 60 C 1080 60, 1120 40, 1150 30"
                stroke="#dc3228"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </svg>

            {/* Red Start Flag */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              className="absolute left-[4.16%] top-[100px] -translate-y-1/2 z-30"
            >
              <div className="w-[1px] h-10 bg-slate-800 absolute left-0 bottom-0"></div>
              <svg className="w-8 h-8 text-[#dc3228] absolute -left-[7px] -top-14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z" />
              </svg>
              <div className="w-2.5 h-2.5 rounded-full bg-[#dc3228] border-2 border-white absolute -left-1 -bottom-1 shadow-sm"></div>
            </motion.div>

            {/* Red End Flag */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 1.2 }}
              className="absolute right-[4.16%] top-[30px] -translate-y-1/2 z-30"
            >
              <div className="w-[1px] h-10 bg-slate-800 absolute left-0 bottom-0"></div>
              <svg className="w-8 h-8 text-[#dc3228] absolute -left-[7px] -top-14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z" />
              </svg>
              <div className="w-2.5 h-2.5 rounded-full bg-[#dc3228] border-2 border-white absolute -left-1 -bottom-1 shadow-sm"></div>
            </motion.div>

            {/* Location pin 1 (Aligned with 12.5%) */}
            <div className="absolute left-[12.5%] top-[60px] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#dc3228] border-2 border-white shadow-md relative">
                {/* Vertical Dashed Line extending UP from center of dot, immune to card height changes */}
                <div className="absolute bottom-[7px] w-[1px] h-[190px] border-l border-dashed border-[#dc3228]/35 left-1/2 -translate-x-1/2 pointer-events-none"></div>
              </div>
              <div className="w-4 h-4 rounded-full border border-[#dc3228]/45 absolute animate-ping pointer-events-none"></div>
            </div>

            {/* Location pin 2 (Aligned with 37.5%) */}
            <div className="absolute left-[37.5%] top-[60px] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#dc3228] border-2 border-white shadow-md relative">
                <div className="absolute bottom-[7px] w-[1px] h-[190px] border-l border-dashed border-[#dc3228]/35 left-1/2 -translate-x-1/2 pointer-events-none"></div>
              </div>
              <div className="w-4 h-4 rounded-full border border-[#dc3228]/45 absolute animate-ping pointer-events-none"></div>
            </div>

            {/* Location pin 3 (Aligned with 62.5%) */}
            <div className="absolute left-[62.5%] top-[60px] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#dc3228] border-2 border-white shadow-md relative">
                <div className="absolute bottom-[7px] w-[1px] h-[190px] border-l border-dashed border-[#dc3228]/35 left-1/2 -translate-x-1/2 pointer-events-none"></div>
              </div>
              <div className="w-4 h-4 rounded-full border border-[#dc3228]/45 absolute animate-ping pointer-events-none"></div>
            </div>

            {/* Location pin 4 (Aligned with 87.5%) */}
            <div className="absolute left-[87.5%] top-[60px] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#dc3228] border-2 border-white shadow-md relative">
                <div className="absolute bottom-[7px] w-[1px] h-[190px] border-l border-dashed border-[#dc3228]/35 left-1/2 -translate-x-1/2 pointer-events-none"></div>
              </div>
              <div className="w-4 h-4 rounded-full border border-[#dc3228]/45 absolute animate-ping pointer-events-none"></div>
            </div>

            {/* Silhouette 1: Walking between 1 and 2 at Valley 1 (25.0%) */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute left-[25%] top-[100px] -translate-x-1/2 -translate-y-[80%] z-20 flex flex-col items-center"
            >
              <img 
                src="/walking_man_silhouette.png" 
                alt="Walking silhouette" 
                className="h-32 w-auto object-contain relative z-10"
                style={{ mixBlendMode: 'multiply' }}
              />
         
            </motion.div>

            {/* Silhouette 2: Walking between 2 and 3 at Valley 2 (50.0%) */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute left-[50%] top-[100px] -translate-x-1/2 -translate-y-[80%] z-20 flex flex-col items-center"
            >
              <img 
                src="/walking_man_silhouette.png" 
                alt="Walking silhouette" 
                className="h-32 w-auto object-contain relative z-10"
                style={{ mixBlendMode: 'multiply' }}
              />
           
            </motion.div>

            {/* Silhouette 3: Walking between 3 and 4 at Valley 3 (75.0%) */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="absolute left-[75%] top-[100px] -translate-x-1/2 -translate-y-[80%] z-20 flex flex-col items-center"
            >
              <img 
                src="/walking_man_silhouette.png" 
                alt="Walking silhouette" 
                className="h-32 w-auto object-contain relative z-10"
                style={{ mixBlendMode: 'multiply' }}
              />
           
            </motion.div>

          </div>
        </div>

        {/* Mobile View Layout (Vertical timeline stack) */}
        <div className="lg:hidden relative pl-8 py-4 flex flex-col gap-12 max-w-xl mx-auto">
          {/* Vertical Red Wavy Line (Centered precisely on 17px) */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-[10px] -translate-x-1/2 top-0 bottom-4 w-[2px] bg-gradient-to-b from-[#dc3228] to-[#dc3228]/50 flex flex-col justify-between items-center"
          >
            {/* Small flags at start/end of vertical timeline */}
            <div className="w-2.5 h-2.5 rounded-full bg-[#dc3228] border-2 border-white -translate-y-1"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#dc3228]/50 border-2 border-white translate-y-1"></div>
          </motion.div>

          {steps.map((step, idx) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col items-start text-left"
            >
              {/* Floating location marker pin icon (Offset by exactly -23px to center dot center at 17px) */}
              <div className="absolute -left-[23px] top-[26px] -translate-x-1/2 -translate-y-1/2 z-20 w-4 h-4 rounded-full bg-[#dc3228] border-2 border-white shadow-sm flex items-center justify-center"></div>

              {/* Step Card Content */}
              <div className="bg-white/40 border border-slate-200/50 rounded-2xl p-5 w-full shadow-sm">
                <div className="flex items-center gap-3">
                    <img src={step.icon} className='w-7 h-7' alt="" />
                  <div>
                    <span className="text-[#dc3228] font-bold text-xs tracking-wider block">
                      {step.id}. {step.title}
                    </span>
                    <h4 className="text-slate-800 font-extrabold text-sm mt-0.5 select-none">
                      {step.subtitle}
                    </h4>
                  </div>
                </div>
                <p className="text-slate-500 text-xs font-light mt-3 leading-relaxed select-none">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
