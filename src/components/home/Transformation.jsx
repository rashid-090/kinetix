import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Transformation() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const steps = [
    {
      id: 1,
      title: "Admission",
      desc: "Every\nStudent is\nUnique",
      titleColor: "text-[#014aad]",
      lineColor: "bg-[#dc3228]",
      isPointing: false
    },
    {
      id: 2,
      title: "Discovery",
      desc: "Understand\nYour\nPotential",
      titleColor: "text-[#dc3228]",
      lineColor: "bg-[#014aad]",
      isPointing: false
    },
    {
      id: 3,
      title: "Direction",
      desc: "Personalized\nGuidance",
      titleColor: "text-[#014aad]",
      lineColor: "bg-[#dc3228]",
      isPointing: false
    },
    {
      id: 4,
      title: "Destination",
      desc: "Achieve\nYour Full\nPotential",
      titleColor: "text-[#dc3228]",
      lineColor: "bg-[#014aad]",
      isPointing: true
    }
  ];

  return (
    <section className="bg-[#fbf9f4] py-16 xl:py-20 w-full text-slate-800 relative z-10 overflow-hidden border-t border-slate-100">
      <div className="w-11/12 xl:w-10/12 max-w-[1500px] mx-auto">
        
        {/* Title Header */}
        <div className="mb-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-[2.5rem] text-center font-medium uppercase tracking-wide text-slate-800"
          >
            THE <span className='text-gold'>KINETIX</span> JOURNEY
          </motion.h2>
        </div>

        {isMobile ? (
          /* Mobile Vertical Timeline View */
          <div className="relative pl-8 py-8 flex flex-col gap-16 max-w-xl mx-auto">
            {/* Vertical Red Arrow Line */}
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute left-3 top-0 bottom-4 w-1.5 bg-[#dc3228] rounded-t-full flex flex-col justify-end items-center"
            >
              {/* Arrowhead at the bottom */}
              <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-[#dc3228] translate-y-3"></div>
            </motion.div>

            {steps.map((step, idx) => (
              <motion.div 
                key={step.id} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative flex flex-row items-center justify-between gap-4"
              >
                {/* Text Block */}
                <div className="flex flex-col items-start flex-1 pr-4">
                  <h3 className={`text-xl font-bold tracking-wide mb-1.5 ${step.titleColor}`}>
                    {step.title}
                  </h3>
                  <div className="flex items-stretch gap-2.5">
                    <div className={`w-[2px] ${step.lineColor}`}></div>
                    <p className="text-slate-800 text-sm font-medium leading-snug whitespace-pre-line py-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Silhouette */}
                <div className="flex-shrink-0">
                  <img 
                    src={step.isPointing ? "/pointing_man_silhouette.png" : "/walking_man_silhouette.png"} 
                    alt={step.title}
                    className="h-28 w-auto object-contain select-none drop-shadow-[6px_6px_4px_rgba(0,0,0,0.35)]"
                    style={{
                      mixBlendMode: 'multiply'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Desktop Horizontal Timeline View */
          <div className="relative w-full pt-10">
            
            {/* Steps Columns */}
            <div className="grid grid-cols-4 gap-8 relative z-10">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex flex-col justify-between h-[300px] relative">
                  
                  {/* Text Block (Top) */}
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="flex flex-col items-start pl-2"
                  >
                    {/* Title */}
                    <h3 className={`text-2xl font-medium tracking-wide mb-3.5 ${step.titleColor}`}>
                      {step.title}
                    </h3>
                    {/* Vertical Line + Description */}
                    <div className="flex items-stretch gap-3.5">
                      <div className={`w-[2px]  ${step.lineColor}`}></div>
                      <p className="text-slate-800 text-[0.95rem] font-medium leading-snug whitespace-pre-line py-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>

                  {/* Silhouette Block (Bottom, aligned to arrow) */}
                  <div className="flex justify-end pr-4 overflow-visible">
                    <motion.img 
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, type: "spring", stiffness: 50, delay: idx * 0.15 }}
                      src={step.isPointing ? "/pointing_man_silhouette.png" : "/walking_man_silhouette.png"} 
                      alt={step.title}
                      className="h-44 object-contain select-none drop-shadow-[6px_6px_4px_rgba(0,0,0,0.35)]"
                      style={{
                        mixBlendMode: 'multiply'
                      }}
                    />
                  </div>

                </div>
              ))}
            </div>

            {/* Main Central Arrow Line (Horizontal) */}
            <div className="relative w-full h-[60px] -mt-9">
              <motion.svg 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewBox="0 0 1200 60" 
                className="w-full h-full  origin-left"
                preserveAspectRatio="none"
              >
                <path 
                  d="M 0 20 L 1120 20 L 1120 5 L 1200 30 L 1120 55 L 1120 40 L 0 40 Z" 
                  fill="#dc3228"
                />
              </motion.svg>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}