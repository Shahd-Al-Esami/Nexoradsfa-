import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../../lib/gsap";

const SKILLS = [
  { name: "JavaScript", icon: "js" },
  { name: "React", icon: "react" },
  { name: "UI/UX Design", icon: "design" },
  { name: "Python", icon: "python" },
  { name: "SEO", icon: "seo" },
  { name: "Figma", icon: "figma" },
  { name: "Brand Identity", icon: "brand" },
  { name: "Data Structures", icon: "data" },
  { name: "Content Marketing", icon: "marketing" },
  { name: "Tailwind CSS", icon: "tailwind" },
];

const PROMO_ITEMS = [
  { id: "certs", label: "Certified Certificates", icon: "cert" },
  { id: "courses", label: "High-Quality Courses", icon: "quality" },
  { id: "flex", label: "Flexible Learning", icon: "flex" },
  { id: "community", label: "Supportive Learning Community", icon: "community" },
];

function SkillIcon({ type }) {
  const cls = "size-4 shrink-0";
  switch (type) {
    case "js":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-amber-300`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-sky-300`} fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-[#f2d084]`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-emerald-300`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 9h10M7 13h6M7 17h8" />
        </svg>
      );
    case "seo":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-cyan-300`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m21 21-4.35-4.35" />
          <path d="M11 8v6M8 11h6" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-rose-300`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="3" width="12" height="18" rx="3" />
          <path d="M6 12h12" />
        </svg>
      );
    case "brand":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-amber-200`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "data":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-indigo-300`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case "marketing":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-teal-300`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case "tailwind":
    default:
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-sky-400`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12c1.5-3 4-4.5 7-4.5 4.5 0 5 3.5 9 3.5 1.5 0 2.5-.5 3-1" />
          <path d="M1 17c1.5-3 4-4.5 7-4.5 4.5 0 5 3.5 9 3.5 1.5 0 2.5-.5 3-1" />
        </svg>
      );
  }
}

function PromoIcon({ type }) {
  const cls = "size-4 shrink-0 text-[#f2d084]";
  switch (type) {
    case "cert":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="5" />
          <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12" />
        </svg>
      );
    case "quality":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "flex":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "community":
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}

/**
 * شريطان متحركان متعاكسان: شريط المزايا التسويقية يتحرك يساراً وشريط المهارات يتحرك يميناً.
 */
export default function MarqueeStrip() {
  const root = useRef(null);
  const skillsTrack = useRef(null);
  const promoTrack = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const promoTween = gsap.fromTo(
        promoTrack.current,
        { xPercent: 0 },
        {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        }
      );

      const skillsTween = gsap.fromTo(
        skillsTrack.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 34,
          ease: "none",
          repeat: -1,
        }
      );

      const el = root.current;
      if (!el) return;

      const slowDown = () => {
        gsap.to([promoTween, skillsTween], {
          timeScale: 0.2,
          duration: 0.4,
          ease: "power2.out",
        });
      };
      const speedUp = () => {
        gsap.to([promoTween, skillsTween], {
          timeScale: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      };

      el.addEventListener("mouseenter", slowDown);
      el.addEventListener("mouseleave", speedUp);

      return () => {
        el.removeEventListener("mouseenter", slowDown);
        el.removeEventListener("mouseleave", speedUp);
        promoTween.kill();
        skillsTween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="flex w-full flex-col gap-3 overflow-x-clip py-6" aria-hidden="true">
      {/* 1) شريط المعلومات التسويقية (يتحرك يساراً) */}
      <div
        dir="ltr"
        className="relative w-full rotate-0 scale-100 overflow-hidden border-y border-[#f2d084]/25 bg-gradient-to-r from-[#102A56] via-[#b8893a] to-[#102A56] py-3.5 shadow-[0_12px_34px_-12px_rgba(16,42,86,0.65)]"
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d084]/80 to-transparent" />

        <div ref={promoTrack} className="flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {PROMO_ITEMS.map((item) => (
                <div key={`${copy}-${item.id}`} className="flex shrink-0 items-center">
                  <span className="inline-flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#f2d084]/35 bg-[#070d1f]/50 px-4 text-sm font-bold text-slate-100 transition-colors duration-300 hover:border-[#f2d084] hover:bg-[#070d1f]/75 hover:text-[#f2d084] sm:px-5">
                    <PromoIcon type={item.icon} />
                    <span>{item.label}</span>
                  </span>
                  <span className="mx-4 size-2 shrink-0 rotate-45 bg-[#f2d084] sm:mx-5" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2) شريط المهارات (يتحرك يميناً عكس الشريط الأول) */}
      <div
        dir="ltr"
        className="relative w-full rotate-0 scale-100 overflow-hidden border-y border-white/15 bg-gradient-to-r from-[#070d1f] via-[#102A56] to-[#070d1f] py-4 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.65)]"
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0043FE]/70 to-transparent" />

        <div ref={skillsTrack} className="flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {SKILLS.map((skill, idx) => (
                <div key={`${copy}-${skill.name}`} className="flex shrink-0 items-center">
                  <span className="inline-flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.06] px-4 text-sm font-bold text-slate-100 transition-colors duration-300 hover:border-[#f2d084]/45 hover:bg-white/10 hover:text-white sm:h-11 sm:px-5 sm:text-base">
                    <SkillIcon type={skill.icon} />
                    <span>{skill.name}</span>
                  </span>
                  <span
                    className={`mx-4 size-2 shrink-0 rotate-45 sm:mx-5 ${
                      idx % 3 === 0 ? "bg-[#f2d084]/80" : "bg-[#0043FE]/70"
                    }`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}