
const footerLinks = {
  explore: [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Courses", href: "#courses" },
    { name: "E-Courses", href: "#ecourses" },
    { name: "Bootcamp", href: "#bootcamp" },
  ],

  learning: [
    { name: "Classroom", href: "#classroom" },
    { name: "Student Gallery", href: "#student-gallery" },
    { name: "Career", href: "#career" },
    { name: "Our Approach", href: "#about" },
    { name: "Contact Us", href: "#contact" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.4 3H3.6C3.3 3 3 3.3 3 3.7v16.6c0 .4.3.7.6.7h16.8c.3 0 .6-.3.6-.7V3.7c0-.4-.3-.7-.6-.7ZM8.3 18H5.4V9.1h2.9V18ZM6.8 7.9a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18h-2.9v-4.3c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18h-2.9V9.1H13v1.2c.4-.7 1.2-1.4 2.6-1.4 2.9 0 3.4 1.9 3.4 4.3V18Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden bg-[#050505] text-white">

      {/* SUBTLE BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[240px] w-[500px] -translate-x-1/2 rounded-full bg-teal-400/[0.025] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-7 lg:px-8">

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:gap-9 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12 lg:py-14">

          {/* BRAND */}
          <div>
            <a href="#home" className="group inline-flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center overflow-hidden">
                <img
                  src="/image1.png"
                  alt="K-TEC Institute Logo"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-wide text-teal-300">
                  K-TEC INSTITUTE
                </h3>

                <p className="text-[9px] font-semibold tracking-[1.5px] text-gray-400">
                  MULTIMEDIA | ANIMATION
                </p>
              </div>

            </a>

            <p className="mt-5 max-w-[310px] text-sm leading-7 text-gray-400">
              Empowering learners with practical skills, creative
              thinking and industry-focused education to build
              a brighter future.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-teal-400/[0.06] hover:text-teal-300 hover:shadow-[0_0_15px_rgba(20,184,166,0.08)]"
                >
                  <span className="h-[17px] w-[17px]">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>

            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-teal-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-teal-400/40 transition-all duration-300 group-hover:scale-150 group-hover:bg-teal-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* LEARNING */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide text-white">
              Learning
            </h3>

            <ul className="space-y-3">
              {footerLinks.learning.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-teal-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-teal-400/40 transition-all duration-300 group-hover:scale-150 group-hover:bg-teal-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-wide text-white">
              Let's Connect
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-400">
              Have a question about our courses or programs?
              Our team is ready to help you.
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-teal-300 transition-colors duration-300 hover:text-teal-200"
            >
              Talk to our team

              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </a>

            {/* SMALL MESSAGE CARD */}
            <div className="mt-7 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all duration-500 hover:border-teal-400/20 hover:shadow-[0_0_20px_rgba(20,184,166,0.06)]">
              <p className="text-[10px] font-semibold tracking-[2px] text-gray-500">
                KEEP LEARNING
              </p>

              <p className="mt-2 text-sm font-medium text-white">
                Keep Growing. Keep Creating.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Your journey with K-TEC starts here.
              </p>
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-gray-300">
              K-TEC Institute
            </span>
            . All rights reserved.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs text-gray-400 transition-colors duration-300 hover:text-teal-300"
          >
            Back to top

            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 19V5m-6 6 6-6 6 6"
              />
            </svg>
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
