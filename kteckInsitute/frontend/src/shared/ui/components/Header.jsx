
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
      <div className="relative mx-auto flex max-w-[1450px] min-h-[72px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/85 px-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:px-5 lg:px-6">

        {/* LOGO */}
        <a
          href="#home"
          onClick={() => handleNavigation("Home")}
          className="group flex shrink-0 items-center gap-2.5"
        >

          <div className="relative flex h-[52px] w-[52px] items-center justify-center sm:h-[58px] sm:w-[58px]">

            {/* OUTER ROTATING RING */}
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-teal-400 group-hover:[animation-play-state:paused]" />

            {/* INNER ROTATING RING */}
            <div className="absolute inset-[5px] animate-[spin_9s_linear_infinite_reverse] rounded-full border border-white/40 group-hover:[animation-play-state:paused]" />

            {/* LOGO IMAGE */}
            <img
              src="/image.png"
              alt="K-TEC Institute"
              className="relative z-10 h-[44px] w-[44px] rounded-full object-contain transition duration-500 group-hover:scale-110 sm:h-[49px] sm:w-[49px]"
            />

          </div>

          {/* BRAND TEXT */}
          <div className="leading-tight">
            <h1 className="text-lg font-bold text-teal-300 tracking-wide sm:text-xl">
              <span className="">K</span>-TEC
            </h1>

            <p className="mt-1 text-[8px] font-semibold tracking-[1.5px] text-gray-300 sm:text-[9px]">
              INSTITUTE OF
            </p>

            <p className="text-[8px] font-bold tracking-[1px] text-gray-400 sm:text-[9px]">
              MULTIMEDIA & ANIMATION
            </p>
          </div>

        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-0.5 rounded-xl border border-white/15 bg-[#101010]/90 p-1 lg:flex">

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

              {/* TEXT COMES FROM BELOW, OLD TEXT GOES ABOVE */}
              <span className="relative block overflow-hidden">

                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  {item.name}
                </span>

                <span className="absolute left-0 top-0 block translate-y-full text-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  {item.name}
                </span>

              </span>

              {/* ACTIVE UNDERLINE */}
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
            className="group hidden items-center gap-2 rounded-full border border-teal-500/60 bg-white/[0.03] px-3 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-teal-400 hover:bg-teal-500/10 hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] sm:flex sm:px-4"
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
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.05] transition hover:border-teal-400 lg:hidden"
          >

            <span className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />

            <span className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />

            <span className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />

          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`mx-auto mt-2 max-w-[1450px] overflow-hidden rounded-xl border border-white/10 bg-[#111111] transition-all duration-500 ease-in-out lg:hidden ${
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
                  ? "bg-white/[0.05] text-teal-400"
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
          className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-teal-500/50 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500/20"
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
