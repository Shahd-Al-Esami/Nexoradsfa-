import { useState } from "react";
import Reveal from "../../common/Reveal";
import { ChevronDownIcon } from "../../../icons/index";

/* ─── Simplified World Map (stroke only, no fill) ─── */
function WorldMap() {
  return (
    <div className="relative w-full" style={{ maxWidth: 640 }}>
      <svg
        viewBox="0 0 900 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* North America */}
        <path
          d="M110 80 L160 65 L200 70 L230 90 L245 115 L240 140 L210 170 L195 200 L185 240 L165 260 L150 240 L130 220 L115 195 L95 180 L80 155 L85 125 L100 100 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* Central America / Caribbean */}
        <path
          d="M185 240 L200 255 L210 270 L195 275 L180 265 L175 250 Z"
          stroke="#0043FE"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.4"
        />
        {/* South America */}
        <path
          d="M200 285 L225 275 L255 285 L270 310 L275 350 L265 390 L240 410 L215 400 L200 375 L190 345 L185 315 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* Europe */}
        <path
          d="M390 70 L420 65 L445 72 L455 90 L445 105 L430 112 L415 108 L400 118 L390 108 L382 95 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* Scandinavia */}
        <path
          d="M395 45 L408 40 L415 48 L420 62 L412 65 L400 60 Z"
          stroke="#0043FE"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.4"
        />
        {/* Africa */}
        <path
          d="M390 130 L420 118 L450 125 L465 150 L468 185 L460 225 L450 265 L430 290 L410 295 L390 280 L375 255 L368 220 L370 185 L375 155 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* Middle East */}
        <path
          d="M455 110 L490 108 L505 125 L500 145 L480 150 L460 140 Z"
          stroke="#0043FE"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.4"
        />
        {/* Asia (simplified) */}
        <path
          d="M500 60 L570 50 L640 55 L690 70 L720 90 L710 120 L680 140 L640 148 L600 145 L560 135 L520 125 L500 110 L490 90 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* India */}
        <path
          d="M560 150 L585 148 L595 165 L590 195 L575 215 L560 200 L548 180 L550 160 Z"
          stroke="#0043FE"
          strokeWidth="1.1"
          strokeLinejoin="round"
          opacity="0.5"
        />
        {/* Southeast Asia */}
        <path
          d="M640 155 L675 150 L695 165 L685 185 L665 185 L648 175 Z"
          stroke="#0043FE"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.4"
        />
        {/* Australia */}
        <path
          d="M660 280 L710 265 L755 270 L775 295 L770 330 L745 350 L710 352 L680 340 L658 318 Z"
          stroke="#0043FE"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.5"
        />

        {/* ── Glowing pulse dots on 3 cities ── */}
        {/* New York */}
        <PulseDot cx={190} cy={145} />
        {/* London */}
        <PulseDot cx={408} cy={88} delay="0.6s" />
        {/* Singapore */}
        <PulseDot cx={672} cy={200} delay="1.2s" />

        {/* grid lines (subtle) */}
        {[90, 180, 270, 360].map((y) => (
          <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#0043FE" strokeWidth="0.4" opacity="0.08" strokeDasharray="4 8" />
        ))}
        {[150, 300, 450, 600, 750].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="450" stroke="#0043FE" strokeWidth="0.4" opacity="0.08" strokeDasharray="4 8" />
        ))}
      </svg>

      {/* city labels */}
      <div className="absolute inset-0 pointer-events-none">
        <CityLabel label="New York" xPct={21} yPct={31} />
        <CityLabel label="London" xPct={45} yPct={18} />
        <CityLabel label="Singapore" xPct={74} yPct={43} />
      </div>
    </div>
  );
}

function PulseDot({ cx, cy, delay = "0s" }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="10" fill="#0043FE" opacity="0.08">
        <animate attributeName="r" values="8;16;8" dur="2.4s" begin={delay} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.12;0;0.12" dur="2.4s" begin={delay} repeatCount="indefinite" />
      </circle>
      <circle cx={cx} cy={cy} r="5" fill="none" stroke="#0043FE" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="4;10;4" dur="2.4s" begin={delay} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="2.4s" begin={delay} repeatCount="indefinite" />
      </circle>
      <circle cx={cx} cy={cy} r="4" fill="#0043FE" opacity="0.9" />
      <circle cx={cx} cy={cy} r="2" fill="white" />
    </g>
  );
}

function CityLabel({ label, xPct, yPct }) {
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-full mb-1 rounded-full bg-[#0043FE] px-2 py-0.5 text-[10px] font-bold text-white whitespace-nowrap shadow"
      style={{ left: `${xPct}%`, top: `${yPct}%` }}
    >
      {label}
    </span>
  );
}

/* ─── Social icons ─── */
const SOCIALS = [
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
      </svg>
    ),
  },
];

/* ─── Info cards ─── */
function InfoCard({ icon, title, children }) {
  return (
    <div className="card card-hover p-6">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
        {icon}
      </div>
      <h3 className="font-bold text-[#102A56]">{title}</h3>
      <div className="mt-2 text-sm text-[#5B6B86]">{children}</div>
    </div>
  );
}

/* ─── FAQ Accordion ─── */
const FAQ_ITEMS = [
  {
    q: "How do I enroll in a course?",
    a: "Browse our course catalog, select the course you want, and click Enroll. If you don't have an account yet, you'll be prompted to create one — it only takes a minute.",
  },
  {
    q: "Are certificates recognized by employers?",
    a: "Yes. Nexora certificates are issued upon course completion and are recognized by a growing network of partner companies. Each certificate includes a unique verification link employers can use to confirm authenticity.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Absolutely. All Nexora courses are self-paced with lifetime access. You can pause, rewind, and revisit any lesson whenever it suits your schedule.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and selected regional payment methods. All transactions are secured with SSL encryption.",
  },
];

function FAQItem({ question, answer, open, onToggle }) {
  return (
    <div className="border-b border-[#dce4f2] last:border-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-[#102A56] transition-colors duration-200 hover:text-[#0043FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]"
        aria-expanded={open}
      >
        <span className="text-sm sm:text-base">{question}</span>
        <span
          className="shrink-0 text-[#0043FE] transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden
        >
          <ChevronDownIcon size={20} />
        </span>
      </button>
      <div
        className="overflow-hidden text-[#5B6B86] transition-all duration-300 ease-in-out"
        style={{
          maxHeight: open ? "300px" : "0px",
          opacity: open ? 1 : 0,
          paddingBottom: open ? "1.25rem" : "0",
        }}
      >
        <p className="text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  return (
    <section className="section bg-white">
      <div className="container-page">

        {/* ── section header ── */}
        <Reveal>
          <div className="mb-12 text-center">
            <span className="badge mb-3">Find Us</span>
            <h2 className="text-3xl font-extrabold text-[#102A56] md:text-4xl">
              Connect with Nexora
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[#5B6B86]">
              We serve learners and partners worldwide. Wherever you are, Nexora is within reach.
            </p>
          </div>
        </Reveal>

        {/* ── map + cards grid ── */}
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start xl:gap-14">

          {/* world map */}
          <Reveal>
            <div className="rounded-[1rem] border border-[#dce4f2] bg-[#F4F6FA] p-6 shadow-[0_2px_12px_rgb(16_42_86/0.07)]">
              <WorldMap />
            </div>
          </Reveal>

          {/* stacked info cards */}
          <div className="flex flex-col gap-4">
            <Reveal delay={80}>
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="#0043FE" strokeWidth="1.8"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10A15.3 15.3 0 018 12 15.3 15.3 0 0112 2z" stroke="#0043FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                }
                title="Global Platform"
              >
                Serving learners worldwide with no geographic limits — access every course from any country, any device.
              </InfoCard>
            </Reveal>

            <Reveal delay={160}>
              <div className="card p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="#0043FE" strokeWidth="1.8"/>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" stroke="#0043FE" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3 className="font-bold text-[#102A56]">Social Media</h3>
                <p className="mt-1 mb-4 text-sm text-[#5B6B86]">Follow us for updates, tips, and new course announcements.</p>
                <div className="flex gap-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE] transition hover:bg-[#0043FE] hover:text-white"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#0043FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="9" cy="7" r="4" stroke="#0043FE" strokeWidth="1.8"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#0043FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                }
                title="Partnerships"
              >
                Interested in partnering with us?{" "}
                <a
                  href="mailto:partnerships@nexora.com"
                  className="font-semibold text-[#0043FE] hover:underline"
                >
                  partnerships@nexora.com
                </a>
              </InfoCard>
            </Reveal>
          </div>
        </div>

        {/* ── FAQ strip ── */}
        <Reveal delay={100}>
          <div className="mt-16 rounded-[1rem] border border-[#dce4f2] bg-[#F4F6FA] p-8 shadow-[0_2px_12px_rgb(16_42_86/0.07)]">
            <div className="mb-6">
              <span className="badge mb-2">FAQ</span>
              <h3 className="text-xl font-extrabold text-[#102A56]">Frequently Asked Questions</h3>
            </div>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem
                key={item.q}
                question={item.q}
                answer={item.a}
                open={openFaq === i}
                onToggle={() => toggleFaq(i)}
              />
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
