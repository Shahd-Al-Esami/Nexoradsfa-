const PROMO_ITEMS = [
  { id: "certs", label: "Certified Certificates", icon: "cert" },
  { id: "courses", label: "High-Quality Courses", icon: "quality" },
  { id: "flex", label: "Flexible Learning", icon: "flex" },
  { id: "community", label: "Supportive Learning Community", icon: "community" },
];

function PromoIcon({ type }) {
  const cls = "size-3.5 shrink-0 text-[#f2d084]";
  switch (type) {
    case "cert":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="5" />
          <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12" />
        </svg>
      );
    case "quality":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "flex":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "community":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}

/** شريط تسويقي علوي بتدرج ذهبي وكحلي ثابت فوق الناف بار */
export default function TopPromoBar() {
  return (
    <div
      role="region"
      aria-label="Platform highlights"
      className="w-full bg-gradient-to-r from-[#102A56] via-primary to-[#102A56] text-white shadow-[0_6px_24px_-8px_rgba(16,42,86,0.55)]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max items-center justify-center gap-2 sm:gap-4">
          {PROMO_ITEMS.map((item, idx) => (
            <div key={item.id} className="flex shrink-0 items-center gap-2 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#070d1f]/45 px-3 py-1 text-xs font-bold tracking-wide text-slate-100 transition-colors duration-200 hover:bg-[#070d1f]/65 sm:text-[13px]">
                <PromoIcon type={item.icon} />
                <span>{item.label}</span>
              </span>
              {idx < PROMO_ITEMS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rotate-45 bg-[#f2d084]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}