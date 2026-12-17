import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDownIcon, MailIcon, GraduationCapIcon } from "../../icons/index";
import logo from "../../assets/logos/Nexora.svg";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// Category names must match those used in courses.js
const CATEGORIES = ["Programming", "Design", "Marketing"];

function AccordionSection({ title, id, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-white/10 md:border-b-0">
      {/* زر الأورديون يظهر على الموبايل فقط */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between py-3 text-left text-sm font-bold text-surface md:hidden"
      >
        <span className="flex items-center gap-2 before:h-[2px] before:w-[14px] before:bg-sky before:content-['']">
          {title}
        </span>
        <ChevronDownIcon
          size={16}
          className={`text-white/75 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* العنوان الثابت يظهر على الديسكتوب فقط */}
      <h3 className="mb-3.5 hidden items-center gap-2 text-sm font-bold text-surface md:flex before:h-[2px] before:w-[16px] before:bg-sky before:content-['']">
        {title}
      </h3>

      {/* المحتوى: قابل للطي على الموبايل ومفتوح دائماً على الديسكتوب */}
      <div
        id={id}
        className={`grid transition-all duration-300 md:grid-rows-[1fr] md:opacity-100 ${
          isOpen ? "grid-rows-[1fr] pb-3.5 opacity-100" : "grid-rows-[0fr] opacity-0 md:pb-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <footer
      dir="ltr"
      className="mt-10 px-3 pb-3 font-sans sm:mt-14 sm:px-5 sm:pb-5"
    >
      <div className="nx-footer-shell relative isolate mx-auto max-w-[1200px] overflow-hidden rounded-[24px] bg-navy text-white shadow-[0_24px_60px_-35px_#102a56] sm:rounded-[30px]">
        <div className="px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-4 md:px-10 md:pt-8 md:pb-5">
          {/* الجزء العلوي (أكثر تكثيفاً لتقليل الارتفاع) */}
          <div className="grid grid-cols-1 items-center gap-4 border-b border-white/15 pb-5 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="mb-1.5 inline-flex items-center gap-2 text-xs text-white/80">
                <span
                  className="nx-footer-dot h-[6px] w-[6px] rounded-full bg-sky motion-reduce:transition-none"
                  aria-hidden="true"
                />
                Your next step starts here
              </p>
              <h2 className="m-0 text-[clamp(22px,2.8vw,34px)] leading-[1.2] font-extrabold tracking-[-0.03em]">
                <span className="text-sky">
                  New skills... Horizons without limits.
                </span>
              </h2>
            </div>

            <Link
              to="/courses"
              className="group inline-flex w-fit items-center gap-3.5 rounded-full bg-primary py-2 ps-4 pe-2 text-sm font-bold whitespace-nowrap text-white no-underline transition duration-200 hover:-translate-y-[2px] hover:bg-primary-dark hover:shadow-[0_10px_28px_-12px_#0043fe] focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky motion-reduce:transition-none"
            >
              Explore Courses
              <span
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-primary"
                aria-hidden="true"
              >
                <ChevronDownIcon size={16} className="block -rotate-90" />
              </span>
            </Link>
          </div>

          {/* المحتوى الأوسط مع أكورديون على الموبايل */}
          <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-7">
            <div className="pb-2 md:pb-0">
              <Link
                to="/"
                aria-label="Nexora - Home"
                className="inline-flex rounded-xl bg-white px-3.5 py-2 no-underline focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky"
              >
                <img src={logo} alt="Nexora" className="block h-[36px] w-auto max-w-full" />
              </Link>

              <p className="my-3.5 max-w-[380px] text-[13px] leading-[1.7] text-white/80">
                Nexora is a modern learning platform that helps you master programming, design, and marketing through high-quality courses and experienced instructors.
              </p>

              <a
                href="mailto:info@nexora.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white no-underline transition duration-200 hover:bg-primary focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky motion-reduce:transition-none"
              >
                <MailIcon size={15} />
                <span dir="ltr">info@nexora.com</span>
              </a>
            </div>

            <nav aria-label="Useful links">
              <AccordionSection
                title="Useful Links"
                id="footer-useful-links"
                isOpen={openSection === "links"}
                onToggle={() => toggleSection("links")}
              >
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {QUICK_LINKS.map(({ to, label }) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="inline-flex items-center gap-2 rounded text-[13px] text-white/80 no-underline transition duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky motion-reduce:transition-none before:h-[4px] before:w-[4px] before:rounded-full before:border before:border-current before:content-['']"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionSection>
            </nav>

            <nav aria-label="Course categories">
              <AccordionSection
                title="Course Categories"
                id="footer-categories"
                isOpen={openSection === "categories"}
                onToggle={() => toggleSection("categories")}
              >
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {CATEGORIES.map((category) => (
                    <li key={category}>
                      <Link
                        to={`/courses?category=${encodeURIComponent(category)}`}
                        className="hover:nx-footer-category-hover inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-[13px] text-white/80 no-underline transition duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky motion-reduce:transition-none before:h-[4px] before:w-[4px] before:rounded-full before:border before:border-current before:content-['']"
                      >
                        {category} Courses
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionSection>
            </nav>
          </div>

          {/* الشريط السفلي */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/80 md:flex-nowrap">
            <p className="m-0 w-full sm:w-auto">© {year} Nexora. All rights reserved.</p>

            <p className="m-0 inline-flex items-center gap-1.5">
              <GraduationCapIcon size={16} />
              Learn Beyond Limits
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group ms-auto inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent p-0 font-inherit text-white focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-sky sm:ms-0"
            >
              <span>Back to top</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition duration-200 group-hover:-translate-y-[2px] group-hover:bg-primary motion-reduce:transition-none">
                <ChevronDownIcon size={16} className="block rotate-180" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}