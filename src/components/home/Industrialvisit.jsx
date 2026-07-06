import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export default function Industrialvisit() {
  const cards = [
    {
      title: "One Integrated Campus",
      subtitle: "Everything in One Place",
      desc: "Classrooms, hostels, dining, study spaces, and student amenities seamlessly connected within a single campus.",
      image: "/visit-exposure.png",
      gradientClass: "from-[#0c2e5c]/95 via-[#0c2e5c]/50 to-transparent"
    },
    {
      title: "Premium AC Hostels",
       subtitle: "Comfortable Residential Living",
      desc: "Fully air-conditioned hostels for boys and girls, offering modern amenities, safety, comfort, and a home-like environment.",
      image: "https://images.unsplash.com/photo-1535827841776-24afc1e255ac?q=80&w=1035&auto=format&fit=crop",
     gradientClass: "from-[#0c2e5c]/95 via-[#0c2e5c]/50 to-transparent"
    },
    {
      title: "Complete Learning Support",
       subtitle: "Always Within Reach",
      desc: "Libraries, study halls, expert faculty, dedicated mentors, and wellness professionals—all available within the campus.",
      image: "https://plus.unsplash.com/premium_photo-1683121693735-df6b63dc5b8b?q=80&w=987&auto=format&fit=crop",
      gradientClass: "from-[#0c2e5c]/95 via-[#0c2e5c]/50 to-transparent"
    },
    {
      title: "Wellness & Recreation",
       subtitle: "Healthy Mind. Active Life.",
      desc: "Swimming pool, sports facilities, activity zones, and recreational spaces that encourage physical fitness, mental well-being, and a balanced student life.",
      image: "https://images.unsplash.com/photo-1751278018187-89e2b6a84384?q=80&w=1036&auto=format&fit=crop",
       gradientClass: "from-[#0c2e5c]/95 via-[#0c2e5c]/50 to-transparent"
    }
  ];

  return (
    <section className="bg-white border-t border-slate-100 py-16 sm:py-20 w-full text-slate-800 relative z-10 overflow-hidden">
      
      <div className="w-11/12 md:w-10/12 max-w-[1500px] mx-auto relative z-10">
        
        {/* Header: Two-column layout on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start mb-5 md:mb-10">
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-2xl sm:text-[2.6rem] font-medium tracking-tight leading-[1.08] text-slate-900 uppercase text-left">
              RESIDENTIAL CAMPUS
              <br />
              <span className="text-gold">& STUDENT LIFE</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed lg:mt-2 text-left lg:text-right mb-6">
              An integrated residential campus at Markaz Knowledge City, thoughtfully designed to inspire learning, well-being, and personal growth in a peaceful environment.
            </p>
            
            {/* Custom Navigation Group */}
            <div className="hidden md:flex items-center gap-3">
              <button className="swiper-button-prev-custom w-10 h-10 rounded-full border border-slate-300 hover:border-gold hover:bg-gold text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer">
                <svg className="w-5 h-5 -rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <button className="swiper-button-next-custom w-10 h-10 rounded-full border border-slate-300 hover:border-gold hover:bg-gold text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Card Carousel: Desktop Layout (md and up) */}
        <div className="hidden md:block w-full relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            spaceBetween={20}
            slidesPerView={3}
            className="w-full select-none"
          >
            {cards.map((card, idx) => (
              <SwiperSlide key={idx}>
                <div 
                  className="relative w-full aspect-[4/5.2] rounded-[2rem] overflow-hidden shadow-lg border border-slate-100/50 bg-slate-50 group cursor-pointer"
                >
                  {/* Background Image */}
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay tint */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${card.gradientClass} transition-all duration-300 opacity-95 group-hover:opacity-100`}></div>
                  
                  {/* Overlaid Card text content */}
                  <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col gap-3 justify-between items-start text-left z-10">
                    <div >
                      <h3 className="text-white text-lg xl:text-2xl font-medium uppercase tracking-tight leading-tight">
                      {card.title}
                    </h3>
                    <h4 className="text-white mt-2 text-sm md:text-lg capitalize tracking-tight leading-tight">
                      {card.subtitle}
                    </h4>
                    </div>
                    <p className="text-white/80 text-xs md:text-sm font-light mt-2 leading-relaxed w-[95%]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Card Carousel: Mobile Layout (below md) */}
        <div className="md:hidden w-full relative">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            spaceBetween={16}
            slidesPerView={1.2}
            className="w-full select-none"
          >
            {cards.map((card, idx) => (
              <SwiperSlide key={idx}>
                <div 
                  className="relative w-full aspect-[4/5.2] rounded-[2rem] overflow-hidden shadow-lg border border-slate-100/50 bg-slate-50 cursor-pointer"
                >
                  {/* Background Image */}
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay tint */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${card.gradientClass} opacity-95`}></div >
                  
                  {/* Overlaid Card text content */}
                  <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end items-start text-left z-10">
                    <h3 className="text-white text-lg font-bold uppercase tracking-tight leading-tight">
                      {card.title}
                    </h3>
                    <h4 className="text-white mt-2 text-sm font-medium uppercase tracking-tight leading-tight">
                      {card.subtitle}
                    </h4>
                    <p className="text-white/80 text-xs font-light mt-2 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}