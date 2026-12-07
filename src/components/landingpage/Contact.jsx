import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    district: '',
    phone: '',
    board: '',
    className: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, district, phone, board, className } = formData;
    const message = `Hello Kinetix, I would like to apply for the Scholarship. Here are my details:\n\n` +
      `*Name:* ${name}\n` +
      `*District:* ${district}\n` +
      `*Mobile Number:* +91 ${phone}\n` +
      `*Board:* ${board}\n` +
      `*Class:* ${className}`;
    
    const whatsappUrl = `https://wa.me/916235100377?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setFormData({
        name: '',
        district: '',
        phone: '',
        board: '',
        className: ''
      });
    }, 5000);
  };

  return (
    <section id="contact-form" className="w-full bg-[#fbf9f4] py-16 md:py-24">
      <div className="w-11/12 xl:w-10/12 mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Campus Details Card */}
          <div className="lg:col-span-6 h-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#f2f2f2] rounded-[2rem] md:rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-orange-100/50 flex flex-col justify-center h-full"
            >
              {/* Title Section */}
              <h2 className="text-4xl sm:text-5xl font-medium tracking-tight leading-none select-none flex flex-col">
                <span className="text-gold">Scholarship </span>
                <span className="text-slate-800 mt-1">Benefits</span>
              </h2>

              {/* Campus Feature Bullet Items */}
              <div className="mt-8 flex flex-col gap-5">
                {/* Bullet 1 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-base sm:text-lg font-medium leading-snug">
               Up to 100% Scholarship based on merit
                    </h4>
                    {/* <p className="text-slate-500 text-sm font-light mt-1.5 leading-relaxed">
                      Take a tour of our center and immerse yourself in our modern, interactive learning environment.
                    </p> */}
                  </div>
                </div>

                {/* Bullet 2 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-base sm:text-lg font-medium leading-snug">
                      Learn from expert NEET faculty who have
mentored top rankers
                    </h4>
                    
                  </div>
                </div>

                {/* Bullet 3 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-800 text-base sm:text-lg font-medium leading-snug">
                    Premium AC residential campus with
world-class facilities
                    </h4>
                  
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Callback Request Form Card */}
          <div className="lg:col-span-6 h-full">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/40 h-full flex flex-col justify-center"
            >
              {/* Form Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 select-none">
                Apply For Scholarship
              </h3>

              {/* Form Input fields */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Name */}
                <div className="flex flex-col items-start w-full">
                  <label className="text-xs font-bold text-slate-500 tracking-wider mb-2 uppercase">
                    Name <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-sm transition-all"
                  />
                </div>

                {/* District */}
                <div className="flex flex-col items-start w-full relative">
                  <label className="text-xs font-bold text-slate-500 tracking-wider mb-2 uppercase">
                    District <span className="text-gold">*</span>
                  </label>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-slate-700 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select District</option>
                    <option value="Kozhikode">Kozhikode</option>
                    <option value="Malappuram">Malappuram</option>
                    <option value="Wayanad">Wayanad</option>
                    <option value="Kannur">Kannur</option>
                    <option value="Palakkad">Palakkad</option>
                    <option value="Thrissur">Thrissur</option>
                    <option value="Ernakulam">Ernakulam</option>
                    <option value="Trivandrum">Trivandrum</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute right-4 bottom-4.5 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col items-start w-full">
                  <label className="text-xs font-bold text-slate-500 tracking-wider mb-2 uppercase">
                    Mobile Number <span className="text-gold">*</span>
                  </label>
                  <div className="flex items-center w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus-within:ring-2 focus-within:ring-gold/30 focus-within:border-gold transition-all">
                    {/* Indian Flag indicator +91 */}
                    <div className="flex items-center gap-1.5 border-r border-slate-200 pr-3 mr-3 select-none flex-shrink-0 text-sm">
                      <span className="text-base leading-none">🇮🇳</span>
                      <span className="font-semibold text-slate-700 leading-none">+91</span>
                      <svg className="w-3 h-3 text-slate-400 ml-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="8023456789"
                      required
                      pattern="[0-9]{10}"
                      className="w-full bg-transparent text-slate-700 placeholder-slate-400 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Board select dropdown */}
                <div className="flex flex-col items-start w-full relative">
                  <label className="text-xs font-bold text-slate-500 tracking-wider mb-2 uppercase">
                    Board <span className="text-gold">*</span>
                  </label>
                  <select
                    name="board"
                    value={formData.board}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-slate-700 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select Board</option>
                    <option value="State Board">State Board (SCERT)</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE / ISC</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute right-4 bottom-4.5 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                </div>

                {/* Class select dropdown */}
                <div className="flex flex-col items-start w-full relative">
                  <label className="text-xs font-bold text-slate-500 tracking-wider mb-2 uppercase">
                    Class <span className="text-gold">*</span>
                  </label>
                  <select
                    name="className"
                    value={formData.className}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-slate-700 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select Class</option>
                    <option value="Class 11">Class 11 (Plus One)</option>
                    <option value="Class 12">Class 12 (Plus Two)</option>
                    <option value="Repeater">Repeater (NEET / JEE)</option>
                  </select>
                  <div className="absolute right-4 bottom-4.5 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-[#e64a19] text-white font-bold tracking-widest text-sm py-4 rounded-xl uppercase transition-all shadow-lg shadow-orange-500/10 active:scale-[0.99] mt-3"
                >
                  Submit
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}