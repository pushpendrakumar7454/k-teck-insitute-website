
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Bootcamp", href: "#bootcamp" },
  { name: "Classroom", href: "#classroom" },
  { name: "Career", href: "#career" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const handleNavigation = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808] px-3 py-3 sm:px-5">

      {/* MAIN NAVBAR */}
      <div className="relative mt-3 mx-auto flex min-h-[72px] max-w-[1450px] items-center justify-between gap-3 rounded-xl border border-teal-400/15 bg-black/90 px-3 shadow-[0_4px_25px_rgba(0,181,160,0.07)] backdrop-blur-2xl sm:px-5 lg:px-6">

        {/* LOGO + BRAND TEXT */}
        <a
          href="#home"
          onClick={() => handleNavigation("Home")}
          className="group relative flex shrink-0 items-center gap-3"
        >
          {/* BIG LOGO */}
          <div className="relative flex h-[60px] w-[75px] shrink-0 items-center justify-center sm:h-[64px] sm:w-[85px]">

            <img
              src="/image1.png"
              alt="K-TEC Institute Logo"
              className="absolute left-1/2 top-[80%] h-[100px] w-[100px] max-w-none -translate-x-1/2 -translate-y-1/2 bg-transparent object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[115px] sm:w-[115px] lg:h-[140px] lg:w-[140px]"
            />

          </div>

          {/* TEXT BESIDE LOGO */}
          <div className="flex pl-5 flex-col justify-center leading-tight">
            <h1 className=" text-base font-bold  text-teal-300 sm:text-[23px]">
              K-TEC INSTITUTE
            </h1>

            <p className="mt-1 whitespace-nowrap text-[9px] lg:text-[12px] font-semibold  text-gray-300 sm:text-[10px]">
              MULTIMEDIA | ANIMATION
            </p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-0.5 rounded-xl border border-white/10 bg-[#101010]/90 p-1 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => handleNavigation(item.name)}
              className={`group relative flex h-10 items-center justify-center overflow-hidden rounded-lg px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 hover:bg-white/[0.06] ${
                active === item.name
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  {item.name}
                </span>

                <span className="absolute left-0 top-0 block translate-y-full text-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  {item.name}
                </span>
              </span>

              <span
                className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-teal-400 transition-all duration-300 ${
                  active === item.name
                    ? "w-1/2"
                    : "w-0 group-hover:w-1/2"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* RIGHT ACTION */}
        <div className="flex shrink-0 items-center gap-2">

          {/* REQUEST CALL */}
          <a
            href="#request-call"
            className="group hidden items-center gap-2 rounded-full border border-teal-500/40 bg-white/[0.03] px-3 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-teal-400/70 hover:bg-teal-500/[0.07] hover:shadow-[0_0_14px_rgba(20,184,166,0.10)] sm:flex sm:px-4"
          >
            <svg
              className="h-4 w-4 text-teal-400 transition-transform duration-300 group-hover:-rotate-12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.72 2.79a2 2 0 0 1-.45 2.11L9.07 10.9a16 16 0 0 0 4 4l1.27-1.27a2 2 0 0 1 2.11-.45c.89.36 1.83.6 2.79.72A2 2 0 0 1 22 16.92Z"
              />
            </svg>

            Request Call
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] transition hover:border-teal-400/50 hover:shadow-[0_0_10px_rgba(45,212,191,0.08)] lg:hidden"
          >
            <span
              className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />

            <span
              className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`mx-auto mt-2 max-w-[1450px] overflow-hidden rounded-xl border border-teal-400/10 bg-[#101514] shadow-[0_5px_22px_rgba(0,181,160,0.06)] transition-all duration-500 ease-in-out lg:hidden ${
          menuOpen
            ? "max-h-[480px] p-3 opacity-100"
            : "max-h-0 border-transparent p-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-0.5">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => handleNavigation(item.name)}
              className={`group flex min-h-10 items-center overflow-hidden rounded-lg px-4 text-sm font-medium transition-colors duration-300 hover:bg-white/[0.06] ${
                active === item.name
                  ? "bg-white/[0.04] text-teal-400"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  {item.name}
                </span>

                <span className="absolute left-0 top-0 block translate-y-full text-teal-400 transition-transform duration-300 group-hover:translate-y-0">
                  {item.name}
                </span>
              </span>
            </a>
          ))}
        </nav>

        {/* MOBILE REQUEST CALL */}
        <a
          href="#request-call"
          onClick={() => setMenuOpen(false)}
          className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-teal-500/30 bg-teal-500/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500/[0.12]"
        >
          <svg
            className="h-4 w-4 text-teal-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.72 2.79a2 2 0 0 1-.45 2.11L9.07 10.9a16 16 0 0 0 4 4l1.27-1.27a2 2 0 0 1 2.11-.45c.89.36 1.83.6 2.79.72A2 2 0 0 1 22 16.92Z"
            />
          </svg>

          Request Call
        </a>
      </div>
    </header>
  );
}

export default Header;
