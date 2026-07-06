import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Kinetix Advantage Data matching the reference designs
const ADVANTAGE_DATA = [
  {
    id: "campus",
    title: "Learn in India's Premium Stress-Free Residential Campus",
    subTitle: "A Campus Designed for Success",
    description:
      "Experience a peaceful, fully residential campus at Markaz Knowledge City, thoughtfully designed to inspire focused learning, personal growth, and overall well-being.",
    image: "/pp1.webp",
    bgColor: "bg-[#dc3228]", // Red
    titleColor: "text-[#014aad]", // Blue
  },
  {
    id: "mentors",
    title: "Learn from Mentors of Top Rankers",
    subTitle: "Guidance from Proven Experts",
    description:
      "Learn from experienced faculty and mentors who have guided top performers through a structured, studentfocused approach to learning.",
    image: "/pp3.png",
    bgColor: "bg-[#014aad]", // Blue
    titleColor: "text-[#dc3228]", // Red
  },
  {
    id: "wellness",
    title: "Personal Mentors & Wellness Support",
    subTitle: "Every Student Matters",
    description:
      "Dedicated mentors and mental wellness professionals provide continuous academic guidance, personal support, and a positive learning experience.",
    image: "/pp2.png",
    bgColor: "bg-[#dc3228]", // Red
    titleColor: "text-[#014aad]", // Blue
  },
];

export default function ScrollSection() {
  return (
    <div className="bg-[#fbf9f4] text-slate-800 min-h-screen  py-16 sm:py-24">
      {/* Header Section */}
      <header className="pb-5 text-center w-11/12 md:w-10/12 max-w-[1500px] mx-auto">
        <h3 className="text-2xl md:text-[2.5rem] text-center font-medium uppercase tracking-wide text-slate-800">
          THE <span className="text-gold">KINETIX</span> ADVANTAGE
        </h3>
        <p className="text-slate-600 text-sm sm:text-base font-light mt-6 leading-relaxed max-w-2xl mx-auto">
          Our residential program combines a stress-free environment,
          personalized elite mentorship, and robust mental wellness support to
          guide competitive exam aspirants towards their goals.
        </p>
      </header>

      {/* Animated Cards Container */}
      <main className=" pb-20 flex flex-col gap-24 md:gap-32">
        {ADVANTAGE_DATA.map((card, index) => (
          <Card key={card.id} card={card} index={index} />
        ))}
      </main>
    </div>
  );
}

// Individual Card Component with Scroll Animations and Overlapping Image
function Card({ card, index }) {
  const containerRef = useRef(null);

  // Tracks scroll progress of the specific element within the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Dynamic transformations based on scroll position to create high-end stack parallax
  const scale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 0.9],
    [0.92, 1, 1, 0.92],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.72, 0.9],
    [0.6, 1, 1, 0],
  );
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <motion.div
      ref={containerRef}
      style={{  zIndex: (index + 1) * 10 }}
      className="sticky top-20 md:top-52 px-5 md:px-32 xl:px-40 max-w-[1600px] mx-auto py-12 bg-[#fbf9f4] overflow-visible"
    >
      {/* Step Title above the Box */}
      <h3
        className={`text-2xl sm:text-4xl md:text-[2rem] max-w-lg mb-10 ${card.titleColor} select-none`}
      >
        {card.title}
      </h3>

      {/* Colored Banner Container */}
      <div
        className={`relative w-full ${card.bgColor} rounded-[2rem] p-5 lg:p-16 flex flex-col md:flex-row items-center justify-between overflow-visible min-h-[300px] md:h-[340px]`}
      >
        {/* Left Content Side */}
        <div className="w-full md:w-[58%] z-10 flex flex-col justify-center h-full pb-36 md:pb-0">
          <h4 className="text-2xl sm:text-4xl md:text-[2rem] font-medium text-white leading-tight mb-4 select-none">
            {card.subTitle}
          </h4>
          <p className="text-white/90 text-sm sm:text-base leading-relaxed font-light">
            {card.description}
          </p>
        </div>

        {/* Right Overlapping Image Side */}
        <div className="absolute bottom-0 right-0 w-full h-full pointer-events-none overflow-visible  flex items-end justify-end">
          <img
            src={card.image}
            alt={card.subTitle}
            className="h-[180px] mb-[5.5px] rounded-[2rem] md:rounded-l-none  md:rounded-r-[2rem]  md:h-[115%] lg:h-[110%] w-auto object-contain origin-bottom select-none z-20 translate-y-[6px]"
          />
        </div>
      </div>
    </motion.div>
  );
}
