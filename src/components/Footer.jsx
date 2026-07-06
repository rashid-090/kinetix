import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import Logo from '../assets/kinetix-logo-whitefull.png';

// Resolve CJS/ESM double default wrapping issue (common in some bundler environments)
const getMarqueeComponent = (mod) => {
  if (!mod) return null;
  if (typeof mod === "function" || (typeof mod === "object" && mod.$$typeof)) {
    return mod;
  }
  if (mod.default) {
    return getMarqueeComponent(mod.default);
  }
  return mod;
};

const SafeMarquee = getMarqueeComponent(Marquee);

// Custom Lucide-styled social icons (since brand icons were removed in Lucide v1.x)
function Facebook({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Linkedin({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Instagram({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Youtube({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
      <polygon points="10 15 15 12 10 9" />
    </svg>
  );
}

export default function Footer() {
  const socialLinks = [
    {
      icon: <Facebook className="w-4 h-4" />,
      href: "#facebook",
      label: "Facebook",
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      href: "#linkedin",
      label: "LinkedIn",
    },
    {
      icon: <Instagram className="w-4 h-4" />,
      href: "#instagram",
      label: "Instagram",
    },
    {
      icon: <Youtube className="w-4 h-4" />,
      href: "#youtube",
      label: "YouTube",
    },
  ];

  return (
    <footer className="bg-secondary text-white/90 border-t border-white/5 relative overflow-hidden z-10 pt-10 pb-8">
      <div className="w-11/12 xl:w-10/12 max-w-[1500px] mx-auto">
        {/* Top Footer Section: Logo & Quick Links */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 pb-12">
          {/* Logo & Branding */}
          <div className="flex items-center">
            <div className="flex flex-col leading-tight">
              <img className="h-16 object-contain" src={Logo} alt="" />
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-3 max-w-xl lg:text-right">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              QUICK LINKS
            </span>
            <div className="flex flex-wrap lg:justify-end items-center gap-x-3 gap-y-2 text-sm font-medium">
              <Link to="#" className="hover:text-gold transition-colors">
                About Us
              </Link>
   
              <span className="text-white/20 select-none">|</span>
              <Link
                to="#"
                className="hover:text-gold transition-colors"
              >
                Life At Kinetix
              </Link>
            </div>
            <div className="flex flex-wrap lg:justify-end items-center gap-x-3 gap-y-2 text-sm font-medium">
              <Link
                to="#"
                className="hover:text-gold transition-colors"
              >
                Outcomes
              </Link>
              <span className="text-white/20 select-none">|</span>
              <Link to="#" className="hover:text-gold transition-colors">
                Campus
              </Link>
              <span className="text-white/20 select-none">|</span>
              <Link to="#" className="hover:text-gold transition-colors">
                Careers
              </Link>
              <span className="text-white/20 select-none">|</span>
              <Link
                to="#"
                className="hover:text-gold transition-colors"
              >
                For Corporates
              </Link>
              <span className="text-white/20 select-none">|</span>
              <Link to="#" className="hover:text-gold transition-colors">
                Events
              </Link>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <hr className="border-white/10" />

        {/* Mid Section: Grid of Addresses / Contacts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 pb-8 text-sm">
          {/* Address Column */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-white/50">
              ADDRESS
            </span>
            <p className="text-white/70 leading-relaxed font-light">
              Kinetix School, Markaz Knowledge
              <br />
              City, Calicut, Kerala, India – 673 580
            </p>
          </div>

          {/* Admission Officer Column */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-white/50">
              ADMISSION OFFICER
            </span>
            <div className="text-white/70 leading-relaxed font-light flex flex-col">
              <span>Phone: +91 63 35 100 400</span>
              <span>Phone: +91 63 35 100 600</span>
              
            </div>
          </div>

          {/* Corporate Enquiries Column */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-white/50">
              CORPORATE ENQUIRIES
            </span>
            <div className="text-white/70 leading-relaxed font-light flex flex-col">
             
              <span>
                Email:{" "}
                <a
                  href="mailto:info@kinetixlearning.com"
                  className="hover:text-gold transition-colors underline decoration-white/10"
                >
                 info@kinetixlearning.com
                </a>
              </span>
              <span>
                Email:{" "}
                <a
                  href="mailto:kinetixlearning@gmail.com"
                  className="hover:text-gold transition-colors underline decoration-white/10"
                >
                 kinetixlearning@gmail.com
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Outline Typography Graphic with Marquee Animation */}
        {/* <div className="relative w-full  pointer-events-none select-none leading-none">
          {SafeMarquee && (
            <SafeMarquee speed={65} gradient={false}>
              <span
                className="block text-[6rem] sm:text-[9rem] md:text-[12rem] lg:text-[14rem] font-bold uppercase tracking-wider text-transparent opacity-20 whitespace-nowrap mr-24 leading-none"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.15)" }}
              >
                Kinetics
              </span>

              <span
                className="block text-[6rem] sm:text-[9rem] md:text-[12rem] lg:text-[14rem] font-bold uppercase tracking-wider text-transparent opacity-20 whitespace-nowrap mr-24 leading-none"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.15)" }}
              >
                Kinetics
              </span>

              <span
                className="block text-[6rem] sm:text-[9rem] md:text-[12rem] lg:text-[14rem] font-bold uppercase tracking-wider text-transparent opacity-20 whitespace-nowrap mr-24 leading-none"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.15)" }}
              >
                Kinetics
              </span>
            </SafeMarquee>
          )}
        </div> */}

        {/* Bottom copyright & credits section */}
        <div className="border-t border-white/10 pt-4 mt-4 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-gold hover:text-gold transition-all duration-300 flex items-center justify-center text-white/75"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Copyright Text */}
          <span className="text-xs text-white/50 tracking-wider text-center md:text-left">
            © {new Date().getFullYear()} Kinetix Learning. All rights
            reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
