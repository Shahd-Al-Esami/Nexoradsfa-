import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../../lib/gsap";

const SKILLS = [
  "JavaScript", "React", "UI/UX Design", "Python", "SEO", "Figma",
  "Brand Identity", "Data Structures", "Content Marketing", "Tailwind CSS",
];

/**
 * شريط كلمات متحرك (Marquee) بدورة لا نهائية.
 * المسار مكرر مرتين، فنحرّكه -50% ثم يعيد من البداية بدون قفزة.
 * يتوقف عند مرور الماوس. وبدون حركة لمن يفعّل "تقليل الحركة".
 */
export default function MarqueeStrip() {
  const root = useRef(null);
  const track = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(track.current, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
      const el = root.current;
      const pause = () => tween.pause();
      const play = () => tween.play();
      el.addEventListener("mouseenter", pause);
      el.addEventListener("mouseleave", play);
      return () => {
        el.removeEventListener("mouseenter", pause);
        el.removeEventListener("mouseleave", play);
      };
    });
    return () => mm.revert();
  }, []);

  const items = [...SKILLS, ...SKILLS];

  return (
    <div className="overflow-x-clip py-6" aria-hidden="true">
      <div
        ref={root}
        dir="ltr"
        className="-rotate-1 scale-[1.03] overflow-hidden bg-gradient-to-r from-primary to-navy py-4 shadow-glow"
      >
        <div ref={track} className="flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {SKILLS.map((skill) => (
                <span key={`${copy}-${skill}`} className="flex items-center">
                  <span className="px-6 text-lg font-bold text-white sm:px-8 sm:text-xl">{skill}</span>
                  <span className="size-2 rotate-45 bg-white/40" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}