import React from 'react';
import { motion } from 'framer-motion';

export default function Amenities() {
  const amenitiesList = [
    {
      title: "AC Study Halls",
      image: "/amenities/AC Study Halls.webp"
    },
    {
      title: "Campus Park",
      image: "/amenities/Campus Park.webp"
    },
    {
      title: "Mentor Support",
      image: "/amenities/Mentor Support.webp"
    },
    {
      title: "Nutritious Food",
      image: "/amenities/Nutritious Food.webp"
    },
    {
      title: "On Campus Hostel",
      image: "/amenities/On Campus Hostel.webp"
    },
    {
      title: "Residential Programme",
      image: "/amenities/Residential Programme.webp"
    },
    {
      title: "Smart AC Classrooms",
      image: "/amenities/Smart AC Classrooms.webp"
    },
    {
      title: "Sports Arena & Playground",
      image: "/amenities/Sports Arena & Playground.webp"
    },
    {
      title: "Fully Equipped Library",
      image: "/amenities/fully equiped library.webp"
    },
    {
      title: "Stress Free Learning Environment",
      image: "/amenities/stress free learning environment.webp"
    }
  ];

  return (
    <section className="w-full bg-[#fbf9f4] pb-16">
      <div className="w-11/12 xl:w-10/12 mx-auto max-w-[1500px]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-8 select-none">
          <span className="text-3xl sm:text-4xl md:text-[2.6rem] font-medium leading-[1.1] text-slate-900 tracking-tight select-none">
            World-Class <span className="text-gold">Amenities</span>
          </span>
        </div>

        {/* Flat Grid Layout with Same Aspect Ratio */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 w-full">
          {amenitiesList.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem] group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200/20 bg-slate-50 aspect-[1/1]"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-[1.25rem] sm:rounded-[1.5rem]"
                loading="lazy"
              />

              {/* Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>

              {/* Title Overlay */}
              <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 text-white">
                <p className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide uppercase leading-tight select-none">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}