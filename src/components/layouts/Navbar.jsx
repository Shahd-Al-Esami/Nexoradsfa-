import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Nexora from "../../assets/logos/Nexora.svg";
import { ArrowLeftIcon, CloseIcon, MenuIcon } from "../../icons/index";

/**
 * Navbar حديث بهوية Nexora:
 * - كبسولة زجاجية عائمة بتصغر شوي عند التمرير
 * - مؤشر أزرق بينزلق تحت الرابط النشط (أو يلي عليه الماوس)
 * - زر "ابدأ التعلّم" بتدرّج ألوان الهوية مع لمعة
 * - قائمة موبايل بتنفتح جوّا نفس الكبسولة مع ظهور متتابع للروابط
 * ألوان الهوية: #0043FE  #102A56  #E6F0FF  #F4F6FA
 */
const NAV_LINKS = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/courses", label: "الدورات" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const [hovered, setHovered] = useState(null);
  const listRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  // تحريك المؤشر للرابط النشط أو يلي عليه الماوس
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const move = () => {
      const target =
        (hovered !== null && list.querySelector(`[data-i="${hovered}"]`)) ||
        list.querySelector('[aria-current="page"]');
      if (!target) return setPill((p) => ({ ...p, visible: false }));
      setPill({ left: target.offsetLeft, width: target.offsetWidth, visible: true });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [pathname, hovered]);

  return (
    <header className="sticky top-4 z-50 px-3 sm:px-6">
      <style>{`
        @keyframes nx-shine{0%{transform:translateX(120%)}60%,100%{transform:translateX(-120%)}}
        @keyframes nx-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
      `}</style>

      <nav
        aria-label="التنقل الرئيسي"
        className={`relative mx-auto max-w-6xl overflow-hidden border border-white/70 bg-white/75 backdrop-blur-xl transition-all duration-500 ${
          isOpen ? "rounded-[2rem]" : "rounded-full"
        } ${
          scrolled
            ? "max-w-5xl shadow-[0_18px_45px_-18px_rgba(16,42,86,0.35)]"
            : "shadow-[0_10px_30px_-15px_rgba(16,42,86,0.2)]"
        }`}
      >
        {/* خط تدرّج رفيع أعلى الكبسولة */}
        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-l from-transparent via-[#0043FE]/60 to-transparent" />

        <div className={`flex items-center justify-between gap-4 px-3 sm:px-5 transition-all duration-500 ${scrolled ? "py-1.5" : "py-2.5"}`}>
          {/* الشعار */}
          <Link to="/" aria-label="Nexora - الصفحة الرئيسية" className={`shrink-0 rounded-full ${focusRing}`}>
            <img src={Nexora} alt="Nexora" className={`w-auto transition-all duration-500 ${scrolled ? "h-9" : "h-11"}`} />
          </Link>

          {/* روابط سطح المكتب مع المؤشر المنزلق */}
          <ul
            ref={listRef}
            dir="rtl"
            onMouseLeave={() => setHovered(null)}
            className="relative hidden items-center rounded-full bg-[#F4F6FA] p-1 md:flex"
          >
            <span
              aria-hidden
              className="absolute top-1 bottom-1 rounded-full bg-[#0043FE] shadow-[0_8px_20px_-8px_rgba(0,67,254,0.7)] transition-all duration-300 ease-out"
              style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
            />
            {NAV_LINKS.map(({ to, label, end }, i) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  data-i={i}
                  onMouseEnter={() => setHovered(i)}
                  className={({ isActive }) => {
                    const lit = hovered === null ? isActive : hovered === i;
                    return `relative z-10 block rounded-full px-5 py-2 text-[15px] font-bold transition-colors duration-300 ${focusRing} ${
                      lit ? "text-white" : "text-[#102A56]/80 hover:text-[#0043FE]"
                    }`;
                  }}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {/* زر الدعوة */}
            <Link
              to="/courses"
              className={`group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-[#0043FE] to-[#102A56] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_25px_-10px_rgba(0,67,254,0.8)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95 sm:inline-flex ${focusRing}`}
            >
              <span aria-hidden className="absolute inset-0 bg-gradient-to-l from-transparent via-white/35 to-transparent [animation:nx-shine_3.5s_ease-in-out_infinite]" />
              <span className="relative">ابدأ التعلّم</span>
              <span className="relative grid size-6 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:-translate-x-1">
                <ArrowLeftIcon size={16} />
              </span>
            </Link>

            {/* زر قائمة الموبايل */}
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
              className={`grid size-11 cursor-pointer place-items-center rounded-full transition-all duration-300 active:scale-90 md:hidden ${focusRing} ${
                isOpen ? "rotate-90 bg-[#0043FE] text-white" : "bg-[#E6F0FF] text-[#102A56]"
              }`}
            >
              {isOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {/* قائمة الموبايل */}
        <div
          id="mobile-menu"
          aria-hidden={!isOpen}
          className={`grid transition-all duration-500 md:hidden ${
            isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul dir="rtl" className="flex flex-col gap-1.5 px-3 pb-3 pt-1">
              {NAV_LINKS.map(({ to, label, end }, i) => (
                <li key={to} style={isOpen ? { animation: `nx-in .4s ${i * 60}ms both` } : undefined}>
                  <NavLink
                    to={to}
                    end={end}
                    tabIndex={isOpen ? 0 : -1}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-5 py-3.5 font-bold transition-colors ${focusRing} ${
                        isActive ? "bg-[#0043FE] text-white" : "bg-[#F4F6FA] text-[#102A56] hover:bg-[#E6F0FF]"
                      }`
                    }
                  >
                    {label}
                    <ArrowLeftIcon size={16} />
                  </NavLink>
                </li>
              ))}
              <li className="pt-1" style={isOpen ? { animation: `nx-in .4s ${NAV_LINKS.length * 60}ms both` } : undefined}>
                <Link
                  to="/courses"
                  tabIndex={isOpen ? 0 : -1}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#0043FE] to-[#102A56] py-3.5 font-bold text-white ${focusRing}`}
                >
                  ابدأ التعلّم <ArrowLeftIcon size={18} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}