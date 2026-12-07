export default function Upcomingevents() {
  return (
    <section className="bg-white py-16 sm:py-20 w-full text-slate-800 relative z-10">
      
      {/* Title Header with Logo Icon */}
      <div className="w-11/12 md:w-10/12 max-w-[1500px] mx-auto pb-5 flex items-center gap-3.5">
        
        <h2 className="text-2xl md:text-[2.5rem] text-center font-medium uppercase tracking-wide">
          SCHOLARSHIP EXAMINATION
        </h2>
      </div>

      {/* Main Card Container */}
      <div className="w-11/12 md:w-10/12 max-w-[1500px] mx-auto bg-white border border-slate-100 shadow-xl shadow-slate-200/50 rounded-3xl sm:rounded-[2.2rem] p-5 md:p-12 relative overflow-hidden">
        
        {/* Decorative Brand Circles in Background (Bottom Right) */}
        <div className="absolute right-0 bottom-0 pointer-events-none select-none opacity-[0.03] translate-x-12 translate-y-12">
          <svg className="w-80 h-80 text-slate-900" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="50" cy="50" r="45" />
            <circle cx="50" cy="50" r="35" />
            <circle cx="50" cy="50" r="25" />
            <circle cx="50" cy="50" r="15" />
          </svg>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Left Column: Event Information */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Main Heading */}
            <h3 className="text-2xl sm:text-[2rem] leading-[1.05] tracking-tight text-slate-900 uppercase">
              SAF FUTURE DOCTORS <span className="text-gold"> Scholarship</span>
            </h3>
            
            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base font-light mt-6 leading-relaxed max-w-xl">
Compete for up to 100% Scholarship and secure your place in our Premium Residential NEET Repeater Program 2027.            </p>

            {/* Date and Audience Row */}
            <div className="flex items-center gap-6 mt-8 sm:mt-10">
              
              {/* Date Box */}
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-semibold text-nowrap text-gold tracking-tight leading-none">
                  11 
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-700 uppercase leading-none block">
                  July<br/> 2026
                </span>
              </div>

              {/* Separator line */}
              <div className="w-[1px] h-10 bg-slate-200"></div>

              {/* Target Audience */}
              <span className="text-xs sm:text-sm font-medium text-slate-600 tracking-wide">
                For NEET Repeaters
              </span>

            </div>

            {/* Action Register Button */}
            <a
              href="#register"
              className="inline-flex items-center justify-center border border-gold hover:bg-gold text-slate-900 hover:text-white font-semibold text-xs tracking-widest uppercase px-9 py-4 rounded-full mt-10 transition-all duration-300 shadow-sm active:scale-[0.98]"
            >
              Register for KITE Exam
            </a>

          </div>

          {/* Right Column: Visual Video/Image Banner */}
          <div className="lg:col-span-5 w-full">
            <div className="relative aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-100 group cursor-pointer bg-slate-100">
              
              {/* Thumbnail Image */}
              <img 
                src="/upcoming-event.png" 
                alt="Young CEO 2026 conference" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Dark Overlay tint */}
              <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/20 transition-all duration-300"></div>
              
              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* <div className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                 
                  <svg 
                    className="w-5 h-5 text-[#0a8ea0] fill-current translate-x-0.5" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div> */}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
