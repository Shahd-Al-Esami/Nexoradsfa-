import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../../lib/gsap";
import Button from "../../common/Button";
import { ArrowRightIcon, AwardIcon, CodeIcon, PlayCircleIcon, StarIcon, UsersIcon } from "../../../icons/index";

/** أفاتارات المتعلمين (زخرفية) */
const AVATARS = ["AS", "LM", "KH", "NR"];

/** بطاقات عائمة حول بطاقة الدورة */
const CHIPS = [
  { Icon: AwardIcon, label: "Certificate included", position: "-end-2 top-2 sm:-end-8 sm:top-4", depth: 40 },
  { Icon: UsersIcon, label: "10k+ learners", position: "start-0 -top-1 sm:-start-4 sm:top-1", depth: 55 },
  { Icon: PlayCircleIcon, label: "Video lessons", position: "-start-1 bottom-2 sm:-start-6 sm:bottom-6", depth: 30 },
  { Icon: StarIcon, label: "4.9 rating", position: "-end-1 bottom-10 sm:-end-6 sm:bottom-16", depth: 45, filled: true },
];

/** بطاقة الدورة التجريبية في الـ Hero */
function HeroCourseCard() {
  return (
    <div data-card className="absolute inset-x-3 top-14 rounded-[1.75rem] bg-white p-4 shadow-card-hover ring-1 ring-line sm:inset-x-6">
      <div className="relative grid h-32 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-navy sm:h-36">
        <span aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
        <span className="relative grid size-14 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur">
          <CodeIcon size={28} />
        </span>
        <span className="absolute start-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary">Programming</span>
      </div>

      <h3 className="mt-4 text-base leading-snug sm:text-lg">React &amp; Tailwind: Build Real Interfaces</h3>

      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="inline-flex items-center gap-2 text-muted">
          <span className="grid size-6 place-items-center rounded-full bg-sky text-[10px] font-bold text-primary">LS</span>
          Lina Saad
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-navy">
          <StarIcon filled size={14} className="text-star" /> 4.9
        </span>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs font-medium text-muted">
          <span>Your progress</span>
          <span className="font-bold text-primary">68%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-sky">
          <div data-progress className="h-full w-[68%] rounded-full bg-gradient-to-r from-primary to-navy" />
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const mm = gsap.matchMedia();

    // 1) حركة الدخول + حركات عائمة مستمرة
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-badge]", { y: 20, opacity: 0, duration: 0.6 })
        .from("[data-hero-line]", { yPercent: 115, duration: 0.9, stagger: 0.12 }, "-=0.3")
        .from("[data-hero-text]", { y: 24, opacity: 0, duration: 0.7 }, "-=0.5")
        .from("[data-hero-cta] > *", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4")
        .from("[data-hero-proof]", { y: 16, opacity: 0, duration: 0.6 }, "-=0.3")
        .from("[data-card]", { y: 90, opacity: 0, scale: 0.9, duration: 1, stagger: 0.15, ease: "power4.out" }, 0.25)
        .from("[data-chip]", { scale: 0, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(2.2)" }, "-=0.5")
        .from("[data-progress]", { width: 0, duration: 1.4, ease: "power2.out" }, "-=0.8");

      gsap.utils.toArray("[data-float]", scope).forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, duration: 2.4 + i * 0.35, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
      gsap.to("[data-ring]", { rotation: 360, duration: 70, ease: "none", repeat: -1 });
    });

    // 2) بارالاكس مع حركة الماوس (فقط للأجهزة اللي فيها ماوس)
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const setters = gsap.utils.toArray("[data-depth]", scope).map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" }),
        depth: parseFloat(el.dataset.depth),
      }));
      const onMove = (e) => {
        const r = scope.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setters.forEach((s) => {
          s.x(-nx * s.depth);
          s.y(-ny * s.depth);
        });
      };
      scope.addEventListener("mousemove", onMove);
      return () => scope.removeEventListener("mousemove", onMove);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative isolate overflow-hidden">
      {/* الخلفية */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div data-depth="60" className="absolute -start-24 -top-24 size-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div data-depth="80" className="absolute -bottom-32 -end-24 size-[30rem] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--color-line)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]" />
      </div>

      <div className="container-page grid items-center gap-14 py-12 md:py-16 lg:min-h-[44rem] lg:grid-cols-2 lg:py-20">
        {/* النص */}
        <div>
          <span data-hero-badge className="badge gap-2 px-4 py-1.5 font-bold">
            <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-current" />
            Learn Beyond Limits
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="block overflow-hidden pb-1.5">
              <span data-hero-line className="block">
                Learn <span className="text-gradient whitespace-nowrap">beyond limits.</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5">
              <span data-hero-line className="block">Build the career</span>
            </span>
            <span className="block overflow-hidden pb-1.5">
              <span data-hero-line className="block">you deserve.</span>
            </span>
          </h1>

          <p data-hero-text className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Expert-led courses in programming, design, and marketing, with flexible learning, real projects, and certificates that count.
          </p>

          <div data-hero-cta className="mt-9 flex flex-wrap gap-3">
            <div>
              <Button to="/courses" size="lg" icon={<ArrowRightIcon size={16} />}>
                Explore Courses
              </Button>
            </div>
            <div>
              <Button to="/about" size="lg" variant="outline">
                About Nexora
              </Button>
            </div>
          </div>

          <div data-hero-proof className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {AVATARS.map((initials, i) => (
                <span
                  key={initials}
                  className={`grid size-10 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${
                    i % 2 ? "bg-gradient-to-br from-navy to-primary" : "bg-gradient-to-br from-primary to-primary-light"
                  }`}
                >
                  {initials}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-star">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} filled size={16} />
                ))}
              </div>
              <p className="text-sm text-muted">
                Trusted by <strong className="text-navy">10,000+</strong> learners
              </p>
            </div>
          </div>
        </div>

        {/* الرسمة */}
        <div className="relative mx-auto h-[27rem] w-full max-w-lg sm:h-[31rem]" aria-hidden="true">
          <div data-ring className="absolute inset-0 m-auto size-[92%] rounded-full border border-dashed border-primary/30" />
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/25 to-navy/15 blur-3xl" />

          <div data-depth="14" className="absolute inset-0">
            <div data-card className="absolute inset-x-1 top-9 h-72 -rotate-4 rounded-[1.75rem] bg-gradient-to-br from-navy to-primary opacity-90 shadow-card sm:inset-x-2" />
            <div data-card className="absolute inset-x-2 top-11 h-72 rotate-3 rounded-[1.75rem] bg-white/70 ring-1 ring-line backdrop-blur sm:inset-x-4" />
            <HeroCourseCard />
          </div>

          {CHIPS.map(({ Icon, label, position, depth, filled }, i) => (
            <div key={label} data-depth={depth} className={`absolute ${position}`}>
              <div
                data-chip
                data-float
                className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-bold shadow-card-hover sm:text-sm ${
                  i % 2 ? "bg-gradient-to-r from-primary to-navy text-white" : "bg-white text-navy ring-1 ring-line"
                }`}
              >
                <span className={`grid size-7 place-items-center rounded-xl ${i % 2 ? "bg-white/20" : "bg-sky text-primary"}`}>
                  <Icon size={16} filled={filled} />
                </span>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}