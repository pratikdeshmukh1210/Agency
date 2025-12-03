
import { useState, useEffect } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { SiTailwindcss } from "react-icons/si";
import { LuSunMoon } from "react-icons/lu";
import { WiDaySunny } from "react-icons/wi";

const Navigation = ({ light, setLight }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (light) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [light]);

  return (
    <header
  className={`transition-colors duration-300 
  ${light ? "bg-white text-black" : "bg-black text-white"}`}
>
  <div className="max-w-6xl mx-auto px-4">
    <div className="flex justify-between items-center h-16">

      {/* LEFT LOGO */}
      <div className="flex items-center gap-2 font-bold">
        <img src="/assets/logo.svg" alt="Logo" className="w-32 object-contain" />
      </div>

      {/* DESKTOP MENU */}
      <nav className="hidden md:flex justify-center">
        <ul className="flex gap-10 font-light">
          <li><a href="/" className="hover:text-blue-600">Home</a></li>
          <li><a href="/services" className="hover:text-blue-600">Service</a></li>
          <li><a href="/work" className="hover:text-blue-600">Work</a></li>
          <li><a href="/contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
      </nav>

      {/* RIGHT SIDE BUTTONS */}
      <div className="flex items-center gap-3">
        {/* THEME TOGGLE */}
        <button
          onClick={() => setLight(!light)}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-900 transition"
        >
          {light ? <LuSunMoon size={26} /> : <WiDaySunny size={28} />}
        </button>

        {/* CONNECT BUTTON — Desktop only */}
        <a
          href="/connect"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
        >
          <span>Connect</span>
          <FaArrowRightLong size={12} />
        </a>

        {/* HAMBURGER — Mobile */}
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden p-2"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24">
            <path
              d={
                open
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>

    {/* MOBILE MENU */}
    {open && (
      <div className="md:hidden mt-1 pb-4 border-t border-gray-700">
        <ul className="flex flex-col gap-2 text-lg font-light">
          <li><a href="/" className="block px-3 py-2">Home</a></li>
          <li><a href="/services" className="block px-3 py-2">Service</a></li>
          <li><a href="/work" className="block px-3 py-2">Our Work</a></li>
          <li><a href="/contact" className="block px-3 py-2">Contact Us</a></li>
          <li>
            <a
              href="/connect"
              className="block px-3 py-2 bg-blue-600 text-white text-center rounded-md mt-1"
            >
              Connect
            </a>
          </li>
        </ul>
      </div>
    )}
  </div>
</header>
  );
};

export default Navigation;


