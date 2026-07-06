import { motion } from 'framer-motion';

export default function Leadership() {
  return (
    <section className="bg-[#0c1017] w-full text-white relative z-10 overflow-hidden border-t border-slate-900">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[550px] lg:h-[600px] items-stretch w-11/12 xl:w-10/12 max-w-[1500px] mx-auto">
          
          {/* Left Column: Title and Details */}
          <div className="lg:col-span-7 flex flex-col justify-center  py-16 lg:py-0 z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start"
            >
              <h2 className="text-2xl md:text-[2.5rem] font-medium uppercase tracking-wide text-gold">
                LEADERSHIP <br />
                <span className="font-light text-white/95">WITH PURPOSE</span>
              </h2>
              
              <p className="text-white/80 text-sm sm:text-[0.95rem] md:text-base font-light mt-6 md:mt-8 leading-relaxed max-w-2xl">
                Kinetix Learning was founded on a simple belief: every student deserves access to national-level education in a nurturing, stress-free environment. Our vision is to combine exceptional faculty, personalized mentorship, and holistic support to help every learner discover their potential, find the right direction, and confidently pursue their dreams.
              </p>
              <p className="text-white/80 text-sm sm:text-[0.95rem] md:text-base font-medium mt-6 md:mt-8 leading-relaxed max-w-2xl">
"Our mission is to inspire every student with the right guidance, the right environment, and the confidence to
transform their aspirations into achievements."              </p>
              
             

              <h3 className="text-xl sm:text-3xl lg:text-[2.25rem] font-normal text-white mt-8 md:mt-10 tracking-wide select-none">
                Dr. Hakim Al Azhari
              </h3>
              
              <p className="text-white/60 text-sm sm:text-base lg:text-lg font-light tracking-wide mt-1 select-none">
                Chairman Kinetix Learning
              </p>
            </motion.div>
          </div>

          {/* Right Column: Visual Photo (Hakim Al Azhari) */}
          <div className="lg:col-span-5 relative w-full h-60 md:h-full overflow-hidden z-10">
           
            <motion.img 
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src="/leader.webp" 
              alt="Hakim Al Azhari - Chairman Kinetix Learning" 
              className="absolute bottom-0 right-0 h-full md:h-[450px] object-contain object-bottom select-none"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
}