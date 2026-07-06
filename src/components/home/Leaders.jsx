import { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight, GraduationCap, Award, School, Briefcase } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';

export default function Leaders() {
  const [activeTab, setActiveTab] = useState(0);
  const desktopSwiperRef = useRef(null);
  const mobileSwipersRef = useRef({});

  // Reset desktop slider on tab change
  useEffect(() => {
    if (desktopSwiperRef.current) {
      desktopSwiperRef.current.slideTo(0);
    }
  }, [activeTab]);

  const tabs = [
    { label: "Faculty", percent: "60%" },
    { label: "Visiting Faculty", percent: "20%" },
    { label: "Industry Experts", percent: "20%" }
  ];

  // Affiliation badges using Lucide
  const logos = {
    directorCrest: <GraduationCap className="w-5 h-5 text-white/40" />,
    asbStamp: <Award className="w-5 h-5 text-white/40" />,
    uniEmblem: <School className="w-5 h-5 text-white/40" />,
    wiproCircle: <Briefcase className="w-5 h-5 text-white/40" />,
    corpCrest: <Briefcase className="w-5 h-5 text-white/40" />
  };

  const leadersData = [
    // Tab 0: Faculty
    [
      { name: "Shiju Philipos", title: "Academic Director", image: "/faculty-shiju.png", logo: logos.directorCrest },
      { name: "Anitha C", title: "AVP-Experiential Learning", image: "/faculty-anitha.png", logo: logos.asbStamp },
      { name: "Ranjith KR", title: "Assistant Professor", image: "/faculty-ranjith.png", logo: logos.uniEmblem },
      { name: "Jeeja", title: "Assistant Professor", image: "/faculty-jeeja.png", logo: logos.uniEmblem },
      { name: "Mirza Zeshan", title: "Assistant Professor", image: "/faculty-mirza.png", logo: logos.wiproCircle }
    ],
    // Tab 1: Visiting Faculty
    [
      { name: "Dr. Amit Roy", title: "Visiting Professor (IIT/IIM)", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.uniEmblem },
      { name: "Prof. Sarah Jones", title: "International Lecturer (Harvard)", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.uniEmblem },
      { name: "Dr. S. K. Nair", title: "Guest Lecturer - Operations", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.directorCrest }
    ],
    // Tab 2: Industry Experts
    [
      { name: "Rajesh Kumar", title: "VP of Product, Google", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.corpCrest },
      { name: "Priya Sharma", title: "Director of Finance, GS", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.corpCrest },
      { name: "Vikram Malhotra", title: "Senior Partner, McKinsey", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80", logo: logos.corpCrest }
    ]
  ];

  // Helper to map index to exact top coordinate of indicator dot
  const getDotOffset = () => {
    switch (activeTab) {
      case 0: return 'top-[22px]';
      case 1: return 'top-[122px]';
      case 2: return 'top-[222px]';
      default: return 'top-[22px]';
    }
  };

  return (
    <section className="bg-gradient-to-br from-[#05181b] via-[#062024] to-[#041517] py-16 sm:py-24 w-full text-white relative z-10 overflow-hidden">
      
      {/* Title Header */}
      <div className="w-11/12 md:w-10/12 mx-auto mb-10 md:mb-16 flex flex-col md:flex-row items-start md:items-start gap-3 md:gap-10">
        <h2 className="text-3xl sm:text-[2.5rem] text-center font-bold uppercase tracking-wide text-gold">
          FACULTY
        </h2>
        <p className="text-white md:text-4xl">
          Meet the leading minds shaping<br/> future business leaders.
        </p>
      </div>

      {/* 1. Desktop Layout (lg screens and up) */}
      <div className="hidden lg:grid w-11/12 md:w-10/12 mx-auto grid-cols-12 gap-16 items-start">
        {/* Left Column: Alternating Filter Tabs */}
        <div className="col-span-3 flex flex-col gap-10 border-r border-slate-700/50 relative min-h-[300px]">
          {/* Active Indicator sliding Dot */}
          <div className={`absolute right-0 w-2.5 h-2.5 rounded-full bg-gold -mr-[5.5px] transition-all duration-300 ease-out ${getDotOffset()}`}></div>

          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(idx)}
              className={`flex flex-col items-start gap-2.5 text-left transition-all duration-300 relative ${
                activeTab === idx ? 'opacity-100 scale-100' : 'opacity-40 hover:opacity-60 hover:scale-[0.98]'
              }`}
            >
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-white/90">
                {tab.label}
              </span>
              <span className={`text-4xl sm:text-5xl font-medium tracking-tight transition-colors leading-none ${
                activeTab === idx ? 'text-gold' : 'text-white'
              }`}>
                {tab.percent}
              </span>
            </button>
          ))}
        </div>

        {/* Right Column: Swiper Carousel */}
        <div className="col-span-9 w-full relative">
          <Swiper
            onBeforeInit={(swiper) => {
              desktopSwiperRef.current = swiper;
            }}
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={4}
            className="w-full select-none"
          >
            {leadersData[activeTab].map((leader) => (
              <SwiperSlide key={leader.name}>
                {cardView(leader)}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Slider controls (hidden when below 4 items) */}
          {leadersData[activeTab].length >= 4 && (
            <div className="w-full border-t border-slate-700/50 mt-12 pt-6 flex justify-end gap-4 animate-fade-in">
              <button
                onClick={() => desktopSwiperRef.current?.slidePrev()}
                aria-label="Previous Slide"
                className="w-10 h-10 rounded-full border border-slate-700 hover:border-gold text-slate-400 hover:text-gold flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                onClick={() => desktopSwiperRef.current?.slideNext()}
                aria-label="Next Slide"
                className="w-10 h-10 rounded-full border border-slate-700 hover:border-gold text-slate-400 hover:text-gold flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Mobile Layout (stacked viewports below lg) */}
      <div className="lg:hidden w-11/12 mx-auto flex flex-col gap-12">
        {tabs.map((tab, idx) => (
          <div key={tab.label} className="w-full flex flex-col">
            {/* Header section (e.g. 60% Faculty) */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl sm:text-5xl font-semibold text-gold leading-none">
                {tab.percent}
              </span>
              <span className="text-lg sm:text-xl font-bold uppercase tracking-wider text-white">
                {tab.label}
              </span>
            </div>

            {/* Slider carousel showing 2 items side by side */}
            <div className="w-full relative">
              <Swiper
                onBeforeInit={(swiper) => {
                  mobileSwipersRef.current[idx] = swiper;
                }}
                modules={[Navigation]}
                spaceBetween={16}
                slidesPerView={2}
                className="w-full select-none"
              >
                {leadersData[idx].map((leader) => (
                  <SwiperSlide key={leader.name}>
                    {cardView(leader)}
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Centered Controls (hidden if items fit in viewport) */}
              {leadersData[idx].length > 2 && (
                <div className="flex justify-center gap-4 mt-6">
                  <button
                    onClick={() => mobileSwipersRef.current[idx]?.slidePrev()}
                    aria-label="Previous Slide"
                    className="w-10 h-10 rounded-full border border-slate-700 hover:border-gold text-slate-400 hover:text-gold flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
                  </button>
                  <button
                    onClick={() => mobileSwipersRef.current[idx]?.slideNext()}
                    aria-label="Next Slide"
                    className="w-10 h-10 rounded-full border border-slate-700 hover:border-gold text-slate-400 hover:text-gold flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                  </button>
                </div>
              )}
            </div>

            {/* Section Divider Line (only between categories) */}
            {idx < tabs.length - 1 && (
              <div className="border-t border-slate-700/30 mt-10"></div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}

// Sub-component card rendering structure
function cardView(leader) {
  return (
    <div className="flex flex-col bg-transparent group">
      {/* Portrait photo block */}
      <div className="w-full aspect-[4/5] rounded-[1.8rem] overflow-hidden bg-slate-900 border border-slate-800/80 relative shadow-lg">
        <img 
          src={leader.image} 
          alt={leader.name}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Shadow overlay tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-60"></div>
      </div>
      
      {/* Portrait details below */}
      <div className="flex items-start justify-between gap-3 mt-4 px-1">
        <div>
          <h4 className="font-semibold text-white text-sm sm:text-base tracking-wide leading-tight">
            {leader.name}
          </h4>
          <p className="text-slate-400 text-[10px] sm:text-[11px] font-medium tracking-wide mt-1.5 uppercase leading-none">
            {leader.title}
          </p>
        </div>
        
        {/* Corporate emblem badge */}
        <div className="w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
          {leader.logo}
        </div>
      </div>
    </div>
  );
}