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

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <footer
      dir="ltr"
      className="mt-14 px-3 pb-3 font-sans sm:mt-20 sm:px-5 sm:pb-5"
    >
      <div className="nx-footer-shell relative isolate mx-auto max-w-[1200px] overflow-hidden rounded-[26px] bg-navy text-white shadow-[0_24px_60px_-35px_#102a56] sm:rounded-[36px]">
        <div className="px-[22px] pt-7 pb-5 sm:px-7 sm:pt-8 sm:pb-[22px] md:px-[52px] md:pt-12 md:pb-6">
          <div className="grid grid-cols-1 items-center gap-6 border-b border-white/15 pb-9 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-[13px] text-white/80">
                <span
                  className="nx-footer-dot h-[7px] w-[7px] rounded-full bg-sky motion-reduce:transition-none"
                  aria-hidden="true"
                />
                Your next step starts here
              </p>
              <h2 className="m-0 text-[clamp(28px,3.5vw,44px)] leading-[1.3] font-extrabold tracking-[-0.035em]">
                <span className="text-sky">
                  New skills... Horizons without limits.
                </span>
              </h2>
            </div>

            <Link
              to="/courses"
              className="group inline-flex w-fit items-center gap-5 rounded-full bg-primary py-2.5 ps-5 pe-2.5 text-[15px] font-bold whitespace-nowrap text-white no-underline transition duration-200 hover:-translate-y-[3px] hover:bg-primary-dark hover:shadow-[0_10px_32px_-12px_#0043fe] focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky motion-reduce:transition-none"
            >
              Explore Courses
              <span
                className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white text-primary"
                aria-hidden="true"
              >
        {/* -rotate-90 makes the arrow point right in LTR direction */}
                <ChevronDownIcon size={18} className="block -rotate-90" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 py-10 sm:gap-8 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-14">
            <div className="col-span-2 md:col-span-1">
              <Link
                to="/"
                aria-label="Nexora - Home"
                className="inline-flex rounded-2xl bg-white px-[18px] py-3 no-underline focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky"
              >
                <img src={logo} alt="Nexora" className="block h-[46px] w-auto max-w-full" />
              </Link>

              <p className="my-5 max-w-[390px] text-sm leading-[2] text-white/80">
                Nexora is a modern learning platform that helps you master programming, design, and marketing through high-quality courses and experienced instructors, so you can learn beyond limits.
              </p>

              <a
                href="mailto:info@nexora.com"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-2.5 text-[13px] text-white no-underline transition duration-200 hover:bg-primary focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky motion-reduce:transition-none"
              >
                <MailIcon size={17} />
                <span dir="ltr">info@nexora.com</span>
              </a>
            </div>

            <nav aria-label="Useful links">
              <h3 className="mt-2 mb-[22px] text-surface flex items-center gap-2.5 text-[13px] font-bold sm:text-[15px] before:h-[2px] before:w-[18px] before:bg-sky before:content-['']">
                Useful Links
              </h3>
              <ul className="m-0 grid list-none gap-4 p-0">
                {QUICK_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-flex items-center gap-2.5 rounded text-[13px] text-white/80 no-underline transition duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky sm:text-sm motion-reduce:transition-none before:h-[5px] before:w-[5px] before:rounded-full before:border before:border-current before:content-['']"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Course categories">
              <h3 className="mt-2 text-surface mb-[22px] flex items-center gap-2.5 text-[13px] font-bold sm:text-[15px] before:h-[2px] before:w-[18px] before:bg-sky before:content-['']">
                Course Categories
              </h3>
              <ul className="m-0 grid list-none gap-4 p-0">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      to={`/courses?category=${encodeURIComponent(category)}`}
                      className="hover:nx-footer-category-hover inline-flex items-center gap-2.5 rounded-xl border border-white/15 px-3.5 py-[9px] text-[13px] text-white/80 no-underline transition duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky sm:text-sm motion-reduce:transition-none before:h-[5px] before:w-[5px] before:rounded-full before:border before:border-current before:content-['']"
                    >
                      {category} Courses
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-[22px] text-xs text-white/80 md:flex-nowrap">
            <p className="m-0 w-full leading-[1.8] sm:w-auto sm:leading-normal">
              © {year} Nexora. All rights reserved.
            </p>

            <p className="m-0 inline-flex items-center gap-2">
              <GraduationCapIcon size={18} />
              Learn Beyond Limits
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group ms-auto inline-flex cursor-pointer items-center gap-2.5 rounded-full border-0 bg-transparent p-0 font-inherit text-white focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-sky sm:ms-0"
            >
              <span>Back to top</span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition duration-200 group-hover:-translate-y-[3px] group-hover:bg-primary motion-reduce:transition-none">
                <ChevronDownIcon size={18} className="block rotate-180" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}