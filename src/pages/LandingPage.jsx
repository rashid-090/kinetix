import React from 'react';
import Banner from '../components/landingpage/Banner';
import IndiaFisrt from '../components/landingpage/IndiaFisrt';
import Unique from '../components/landingpage/Unique';
import Amenities from '../components/landingpage/Amenities';
import GetinTouch from '../components/landingpage/GetinTouch';
import Contact from '../components/landingpage/Contact';

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen bg-[#0c1017] text-white">
      {/* Autoplay Video Banner */}
      <Banner />
      
      {/* India's First Section */}
      <IndiaFisrt />

      {/* Unique Solution Section */}
      <Unique />

      {/* Contact Section */}
      <Contact />
      
      {/* Amenities Section */}
      <Amenities />

      {/* Get in Touch Section */}
      <GetinTouch />
      
    </div>
  );
}