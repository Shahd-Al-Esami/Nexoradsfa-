import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Nexora from "../../assets/logos/Nexora.svg";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "../../icons/index";
import TopPromoBar from "./TopPromoBar";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

/** طاقية التخرج المأخوذة مباشرة من لوغو Nexora */
function NexoraCap({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="28 8 184 110"
      fill="none"
      aria-hidden="true"
      className={`h-6 w-10 overflow-visible drop-shadow-[0_0_12px_rgba(0,67,254,0.45)] ${className}`}
    >
      <defs>
        <linearGradient id="navCapTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#102A56" />
          <stop offset="100%" stopColor="#0043FE" />
        </linearGradient>
        <linearGradient id="navCapBase" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#102A56" />
          <stop offset="65%" stopColor="#0043FE" />
          <stop offset="100%" stopColor="#1D5BFF" />
        </linearGradient>
      </defs>

      <path
        d="M 60,55 L 112,73 L 144,61 L 144,104 C 122,84 88,75 60,82 Z"
        fill="url(#navCapBase)"
      />
      <path d="M 112,73 L 144,61 L 144,82 L 112,73 Z" fill="#1D5BFF" opacity="0.9" />
      <polygon points="116,12 198,42 116,72 34,42" fill="url(#navCapTop)" />
      <line
        x1="42"
        y1="45"
        x2="42"
        y2="85"
        stroke="#0043FE"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="42" cy="88" r="4.5" fill="#0043FE" />
      <path d="M 38,91 L 46,91 L 50,111 C 44,114 40,114 34,111 Z" fill="#0043FE" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cap, setCap] = useState({ left: 0, width: 0, visible: false });
  const [hovered, setHovered] = useState(null);
  const listRef = useRef(null);
  const { pathname } = useLocation();

  const CAP_OFFSET_Y = -16;
  const CAP_OFFSET_X = 0;

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const move = () => {
      const target =
        (hovered !== null && list.querySelector(`[data-i="${hovered}"]`)) ||
        list.querySelector('[aria-current="page"]');
      if (!target) {
        setCap((c) => ({ ...c, visible: false }));
        return;
      }
      setCap({
        left: target.offsetLeft,
        width: target.offsetWidth,
        visible: true,
      });
    };

    move();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(move) : null;
    ro?.observe(list);
    window.addEventListener("resize", move);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", move);
    };
  }, [pathname, hovered]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <style>{`
        @keyframes nx-shine {
          0% { transform: translateX(-130%) skewX(-18deg); }
          55%, 100% { transform: translateX(230%) skewX(-18deg); }
        }
        @keyframes nx-in {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>

      {/* الشريط التسويقي المستقل مثبت أعلى الناف بار */}
      <TopPromoBar />

      {/* حاوية الناف بار: كامل العرض حتى 500px ثم يصبح مدوّراً بعد تجاوز 500px */}
      <div
        className={`transition-[padding] duration-500 ${
          scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`relative mx-auto overflow-visible bg-white/80 backdrop-blur-2xl transition-[max-width,border-radius,box-shadow] duration-500 ${
            scrolled
              ? isOpen
                ? "max-w-5xl rounded-[2rem] shadow-[0_18px_45px_-18px_rgba(16,42,86,0.4)]"
                : "max-w-5xl rounded-full shadow-[0_18px_45px_-18px_rgba(16,42,86,0.4)]"
              : isOpen
                ? "w-full max-w-none rounded-b-[2rem] shadow-[0_12px_34px_-15px_rgba(16,42,86,0.25)]"
                : "w-full max-w-none rounded-none shadow-[0_12px_34px_-15px_rgba(16,42,86,0.25)]"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-8">
            {/* Logo */}
            <Link
              to="/"
              aria-label="Nexora - Home"
              className={`group shrink-0 rounded-full transition-transform duration-300 hover:scale-[1.02] ${focusRing}`}
            >
              <img src={Nexora} alt="Nexora" className="h-10 w-auto" />
            </Link>

            {/* Desktop links with the sliding Nexora graduation cap & blue glow */}
            <ul
              ref={listRef}
              dir="ltr"
              onMouseLeave={() => setHovered(null)}
              className="relative hidden items-center rounded-full bg-[#F4F6FA]/90 px-1.5 py-1 md:flex"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 flex flex-col items-center transition-all duration-300 ease-out"
                style={{
                  transform: `translate3d(${cap.left + CAP_OFFSET_X}px, ${CAP_OFFSET_Y}px, 0)`,
                  width: `${cap.width}px`,
                  opacity: cap.visible ? 1 : 0,
                }}
              >
                <NexoraCap />
                <span className="mt-1 h-9 w-[82%] rounded-full bg-[#0043FE]/20 blur-md" />
              </div>

              {NAV_LINKS.map(({ to, label, end }, i) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    data-i={i}
                    onMouseEnter={() => setHovered(i)}
                    className={({ isActive }) => {
                      const lit = hovered === null ? isActive : hovered === i;
                      return `relative z-10 block rounded-full px-5 py-2 text-[15px] transition-all duration-300 ${focusRing} ${
                        lit
                          ? "bg-[#0043FE]/15 font-extrabold text-[#0043FE] shadow-[0_0_20px_rgba(0,67,254,0.45)]"
                          : "font-bold text-[#102A56]/75 hover:text-[#0043FE]"
                      }`;
                    }}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {/* CTA button */}
              <Link
                to="/courses"
                className={`group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#0043FE] to-[#102A56] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_25px_-10px_rgba(0,67,254,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-10px_rgba(0,67,254,0.95)] active:scale-95 sm:inline-flex ${focusRing}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent [animation:nx-shine_3.8s_ease-in-out_infinite]"
                />
                <span className="relative">Start Learning</span>
                <span className="relative grid size-6 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <ArrowRightIcon size={16} className="rtl:-scale-x-100" />
                </span>
              </Link>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className={`grid size-11 cursor-pointer place-items-center rounded-full transition-all duration-300 active:scale-90 md:hidden ${focusRing} ${
                  isOpen
                    ? "rotate-90 bg-[#0043FE] text-white shadow-[0_8px_18px_-6px_rgba(0,67,254,0.75)]"
                    : "bg-[#E6F0FF] text-[#102A56] hover:bg-[#d8e8ff]"
                }`}
              >
                {isOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <div
            id="mobile-menu"
            aria-hidden={!isOpen}
            className={`grid transition-all duration-500 md:hidden ${
              isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <ul className="flex flex-col gap-1.5 px-3 pb-3 pt-1">
                {NAV_LINKS.map(({ to, label, end }, i) => (
                  <li
                    key={to}
                    style={isOpen ? { animation: `nx-in .4s ${i * 60}ms both` } : undefined}
                  >
                    <NavLink
                      to={to}
                      end={end}
                      tabIndex={isOpen ? 0 : -1}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-2xl px-5 py-3.5 font-bold transition-all ${focusRing} ${
                          isActive
                            ? "bg-gradient-to-r from-[#0043FE] to-[#1D5BFF] text-white shadow-[0_0_20px_rgba(0,67,254,0.5)]"
                            : "bg-[#F4F6FA] text-[#102A56] hover:bg-[#E6F0FF]"
                        }`
                      }
                    >
                      <span className="flex items-center gap-2.5">{label}</span>
                      <ArrowRightIcon
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                      />
                    </NavLink>
                  </li>
                ))}
                <li
                  className="pt-1"
                  style={isOpen ? { animation: `nx-in .4s ${NAV_LINKS.length * 60}ms both` } : undefined}
                >
                  <Link
                    to="/courses"
                    tabIndex={isOpen ? 0 : -1}
                    className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0043FE] to-[#102A56] py-3.5 font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,67,254,0.8)] ${focusRing}`}
                  >
                    <span>Start Learning</span>
                    <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}