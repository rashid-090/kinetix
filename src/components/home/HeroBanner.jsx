export default function HeroBanner() {
  return (
    <section 
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-cover bg-center text-white"
      style={{ backgroundImage: `url('/banner11.webp')` }}
    >
      {/* Background Dark & Tint Gradient Overlay */}
      <div className="absolute inset-0 bg-slate-950/40 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/20 to-transparent z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-slate-950/40 z-0"></div>

      {/* Main Content Area - padded to clear the sticky header */}
      <div className="relative z-10 w-11/12 md:w-10/12 max-w-[1500px] mx-auto  flex-grow flex flex-col justify-between pt-28 md:pt-36 pb-16">
        
        {/* Middle: Title and Subtitle */}
        <div className="flex-grow flex flex-col justify-center max-w-4xl mt-6 lg:mt-0">
          <h1 className="text-[2rem] sm:text-[2.5rem] md:text-[3.5rem]  uppercase leading-[1.2] tracking-tight select-none">
            India's Premium Residential
            <br />
             Programs for 
            <br />
            Competitive Exams
          </h1>
          
          <p className="text-white/90 text-xs sm:text-base max-w-xl mt-6 md:mt-8 font-light leading-relaxed border-l border-gold pl-4">
Every student has a unique way of learning. At Kinetix Learning, we recognize each student's strengths, identify
areas for improvement, and provide personalized academic guidance, expert mentorship, and a structured learning
experience that empowers them to achieve their full potential.
          </p>
        </div>

        {/* Bottom Panel: Metrics & Brochure Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mt-5">
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl w-full border-collapse">
            
            {/* Metric 1 */}
            <div className="flex items-center gap-5 pb-6 sm:pb-6  border-b border-white/10 sm:border-r">
              <span className="text-4xl sm:text-5xl font-medium text-white tracking-wide ">
                400+
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/90 leading-tight">
             Premium Residential Seats
              </span>
            </div>

            {/* Metric 2 */}
            <div className="flex items-center gap-5 py-6 sm:py-0 sm:pb-6 sm:pl-8 border-b border-white/10">
              <span className="text-4xl sm:text-5xl font-medium text-white tracking-wide ">
                24×7 
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/90 leading-tight">
                Academic Supervision
              </span>
            </div>

            {/* Metric 3 */}
            <div className="flex items-center gap-5 py-6 sm:py-6 sm:pr-8 sm:border-r border-b border-white/10 sm:border-b-0">
              <span className="text-4xl sm:text-5xl font-medium text-white tracking-wide ">
                100%
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/90 leading-tight">
                Personalized Mentorship
              </span>
            </div>

            {/* Metric 4 */}
            <div className="flex items-center gap-5 pt-6 sm:pt-6 sm:pl-8">
             
              <span className="text-xs sm:text-sm font-medium text-white/90 leading-tight">
                India's Best Faculty & Subject Experts
              </span>
            </div>

          </div>

          {/* Download Brochure Button */}
          <div className="flex lg:justify-end">
            <a
              href="#brochure"
              className="group  inline-flex items-center justify-center gap-3 bg-gold hover:bg-gold-hover text-white font-medium text-xs sm:text-sm tracking-widest uppercase px-8  py-4 sm:py-4 rounded-full transition-all duration-300 shadow-xl shadow-gold/25 hover:scale-[1.03] active:scale-[0.98]"
            >
              DOWNLOAD BROCHURE
              {/* Arrow Down SVG with hover micro-animation */}
              <svg 
                className="w-4 h-4 animate-pulse transition-transform duration-300 -rotate-90" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
