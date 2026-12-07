import { motion } from "framer-motion";
import {
  Calendar,
  GraduationCap,
  Check,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const COURSES = [
  {
    id: "neet-2027-crash",
    tag: "26-Day Intensive",
    title: "NEET 2027 Crash Course",
    schedule: "29 March – 29 April 2027",
    scheduleIcon: Calendar,
    image: "/course-neet-crash.jpg",
    imageAlt: "NEET 2027 Crash Course classroom session with expert faculty",
    accent: "red",
    description:
      "A focused 26-day preparation programme for NEET 2027, featuring expert-led Physics, Chemistry and Biology classes, daily practice questions, regular assessments and full-length mock tests.",
    highlights: [
      "156 Hours of Learning",
      "2,340 Practice Questions",
      "Daily & Weekly Tests",
      "3 Full-Length Mock Tests",
      "Performance Tracking & Analysis",
      "Online, Day Scholar & Residential Options",
    ],
    fees: [
      { mode: "Online", price: "₹5,000", tax: "+ GST" },
      { mode: "Offline Day Scholar", price: "₹15,000", tax: "+ GST" },
      { mode: "Offline Residential", price: "₹25,000", tax: "+ GST" },
    ],
    ctaLabel: "Enquire Now",
    ctaHref: "/scholarship#contact-form",
  },
  {
    id: "kinetix-beyond",
    tag: "In-School Integrated",
    title: "In-School JEE & NEET Integrated Programme",
    schedule: "Grades 11 & 12",
    scheduleIcon: GraduationCap,
    image: "/course-kinetix-beyond.jpg",
    imageAlt:
      "Students in Grades 11 and 12 collaborating with a mentor in an integrated school classroom",
    accent: "blue",
    description:
      "An integrated programme combining school education with competitive exam preparation. Students receive expert coaching for board exams, JEE Main, JEE Advanced and NEET. All within their existing school environment.",
    highlights: [
      "Integrated Board & Competitive Exam Preparation",
      "Expert Faculty & Academic Mentorship",
      "Structured Study Materials & Question Banks",
      "Daily Practice Problems (DPPs)",
      "Weekly Tests & All-India Mock Tests",
      "Performance Analytics & Progress Reports",
      "Parent Communication & Career Guidance",
      "Customised Academic Timetable",
    ],
    examTracks: ["Board Exams", "JEE Main", "JEE Advanced", "NEET"],
    ctaLabel: "Partner With Us",
    ctaHref: "/scholarship#contact-form",
  },
];

export default function Courses() {
  return (
    <section
      id="courses"
      className="w-full bg-white py-16 sm:py-24 text-slate-800 relative z-10 border-t border-slate-100"
    >
      <div className="w-11/12 md:w-10/12 max-w-[1500px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16"
        >
          <div className="lg:col-span-7">
            <span className="text-gold text-xs sm:text-sm font-medium tracking-[0.2em] uppercase block mb-3">
              Academic Programmes
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-medium uppercase tracking-wide text-slate-900 leading-[1.12]">
              Our <span className="text-gold">Courses</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed lg:text-right">
              Structured, mentor-led programmes engineered for NEET and JEE
              aspirants — combining rigorous academic depth with personalised
              performance tracking.
            </p>
          </div>
        </motion.div>

        {/* 2-Column Course Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {COURSES.map((course, idx) => {
            const ScheduleIcon = course.scheduleIcon;
            const isRed = course.accent === "red";

            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group bg-[#fbf9f4] border border-slate-200/80 rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/60 transition-all duration-500 flex flex-col"
              >
                {/* Card Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient scrim for crisp badge contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />

                  {/* Top-left programme tag */}
                  <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full text-white shadow-md ${
                        isRed ? "bg-[#dc3228]" : "bg-[#014aad]"
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {course.tag}
                    </span>
                  </div>

                  {/* Bottom-left schedule / grade pill */}
                  {/* <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                    <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-slate-900 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full shadow-md">
                      <ScheduleIcon
                        className={`w-4 h-4 ${
                          isRed ? "text-[#dc3228]" : "text-[#014aad]"
                        }`}
                      />
                      {course.schedule}
                    </span>
                  </div> */}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 lg:p-9 flex flex-col flex-grow">
                  {/* Course Title */}
                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight leading-snug">
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-[15px] font-light leading-relaxed mt-3.5">
                    {course.description}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-slate-200/80 my-6" />

                  {/* Key Highlights */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 mb-4">
                      Key Highlights
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">
                      {course.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm leading-snug"
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isRed
                                ? "bg-[#dc3228]/10 text-[#dc3228]"
                                : "bg-[#014aad]/10 text-[#014aad]"
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Course Fees (Card 1) OR Exam Tracks Callout (Card 2) */}
                  <div className="mt-auto pt-7">
                    {course.fees ? (
                      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 mb-3.5">
                          Course Fees
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {course.fees.map((tier) => (
                            <div
                              key={tier.mode}
                              className="rounded-xl bg-[#fbf9f4] border border-slate-200/70 px-3.5 py-3 flex flex-col justify-between"
                            >
                              <span className="text-[11px] font-medium text-slate-500 leading-tight">
                                {tier.mode}
                              </span>
                              <div className="mt-1.5 flex items-baseline gap-1 flex-wrap">
                                <span className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight">
                                  {tier.price}
                                </span>
                                <span className="text-[11px] font-medium text-slate-500">
                                  {tier.tax}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 mb-3">
                          Streams Covered On-Campus
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {course.examTracks.map((track) => (
                            <span
                              key={track}
                              className="text-xs font-medium text-[#014aad] bg-[#014aad]/8 border border-[#014aad]/15 px-3.5 py-1.5 rounded-full"
                            >
                              {track}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* CTA Button */}
                    <div className="mt-6">
                      <a
                        href={course.ctaHref}
                        className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto font-semibold text-xs tracking-widest uppercase px-7 py-3.5 rounded-full transition-all duration-300 shadow-sm active:scale-[0.98] ${
                          isRed
                            ? "bg-[#dc3228] hover:bg-[#cc170c] text-white shadow-[#dc3228]/20 hover:shadow-lg hover:shadow-[#dc3228]/30"
                            : "bg-[#014aad] hover:bg-[#013b8a] text-white shadow-[#014aad]/20 hover:shadow-lg hover:shadow-[#014aad]/30"
                        }`}
                      >
                        {course.ctaLabel}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
