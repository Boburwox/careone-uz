"use client";

import Link from "next/link";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: "299 000",
    unit: "so'm / oy",
    description: "Yakka holda foydalanuvchilar uchun asosiy profilaktik paket.",
    features: [
      "1 ta umumiy ko'rik",
      "1 ta laboratoriya paketi",
      "Hamkor klinikalarga kirish",
      "Onlayn bron",
    ],
    cta: "Tanlash",
    href: "/subscribe?plan=basic",
    highlighted: false,
  },
  {
    id: "family",
    name: "Family",
    price: "599 000",
    unit: "so'm / oy",
    description: "Oila a'zolari uchun kengaytirilgan hamkorlik paketi.",
    features: [
      "3 ta umumiy ko'rik",
      "2 ta laboratoriya paketi",
      "Oilaviy foydalanish",
      "Prioritet bron",
    ],
    cta: "Tanlash",
    href: "/subscribe?plan=family",
    highlighted: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "899 000",
    unit: "so'm / oy",
    description: "Eng to'liq profilaktik monitoring va ustuvor xizmat.",
    features: [
      "Cheksiz umumiy konsultatsiya",
      "Kengaytirilgan tekshiruvlar",
      "Profilaktik monitoring",
      "Prioritet xizmat",
    ],
    cta: "Tanlash",
    href: "/subscribe?plan=premium",
    highlighted: true,
    badge: "Eng mashhur",
  },
];

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0 mt-[1px]" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.5 8.5l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Pricing() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        .pricing-root { font-family: 'DM Sans', sans-serif; }
        .pricing-headline { font-family: 'DM Serif Display', serif; }

        .plan-card {
          transition: box-shadow 0.22s ease, transform 0.22s ease, border-color 0.22s ease;
        }
        .plan-card:not(.plan-highlighted):hover {
          box-shadow: 0 10px 40px rgba(37,99,235,0.08), 0 2px 10px rgba(0,0,0,0.04);
          transform: translateY(-3px);
          border-color: rgba(147,197,253,0.45);
        }
        .plan-highlighted {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(37,99,235,0.18), 0 4px 16px rgba(37,99,235,0.1);
        }
        .plan-highlighted:hover {
          transform: translateY(-9px);
          box-shadow: 0 20px 56px rgba(37,99,235,0.22), 0 6px 20px rgba(37,99,235,0.12);
        }

        .cta-default {
          transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
        }
        .cta-default:hover {
          background: rgba(37,99,235,0.06);
          border-color: rgba(37,99,235,0.35);
          color: #1d4ed8;
        }

        .cta-highlighted {
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.2s ease, transform 0.15s ease;
        }
        .cta-highlighted::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .cta-highlighted:hover { box-shadow: 0 6px 24px rgba(37,99,235,0.38); transform: translateY(-1px); }
        .cta-highlighted:hover::after { opacity: 1; }
        .cta-highlighted:active { transform: translateY(0); }

        @keyframes priceFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .plan-1 { animation: priceFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .plan-2 { animation: priceFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .plan-3 { animation: priceFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
      `}</style>

      <section className="pricing-root relative w-full bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

        <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24 sm:py-32">

          {/* ── Header ── */}
          <div className="max-w-[520px] mx-auto text-center mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="block w-6 h-px bg-blue-500" />
              <span className="text-[0.72rem] font-[600] tracking-[0.1em] text-blue-600 uppercase">Narxlar</span>
              <span className="block w-6 h-px bg-blue-500" />
            </div>
            <h2 className="pricing-headline text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-slate-900 mb-5">
              Obuna paketlari
            </h2>
            <p className="text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate-500 font-[300]">
              CareOne orqali sog'liqni saqlash xizmatlariga{" "}
              <span className="text-slate-700 font-[400]">oldindan belgilangan narx</span> asosida kirish imkoniyati.
            </p>
          </div>

          {/* ── Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 items-end">
            {PLANS.map((plan, i) => (
              <div
                key={plan.id}
                className={`plan-${i + 1} plan-card flex flex-col rounded-[16px] border overflow-hidden ${
                  plan.highlighted
                    ? "plan-highlighted border-blue-300/80 bg-white"
                    : "border-slate-200/80 bg-white"
                }`}
                style={
                  plan.highlighted
                    ? { boxShadow: "0 16px 48px rgba(37,99,235,0.18), 0 4px 16px rgba(37,99,235,0.1)" }
                    : { boxShadow: "0 1px 8px rgba(0,0,0,0.045)" }
                }
              >
                {/* Top accent strip */}
                <div
                  className={`h-[3px] w-full ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-blue-600 to-blue-400"
                      : "bg-slate-100"
                  }`}
                />

                <div className="flex flex-col flex-1 p-7 sm:p-8 gap-7">

                  {/* Plan name + badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <span className={`text-[0.72rem] font-[600] tracking-[0.08em] uppercase ${
                        plan.highlighted ? "text-blue-600" : "text-slate-400"
                      }`}>
                        {plan.name}
                      </span>
                      <p className="text-[0.82rem] text-slate-500 font-[300] leading-snug max-w-[180px]">
                        {plan.description}
                      </p>
                    </div>
                    {plan.badge && (
                      <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full bg-blue-600 text-white text-[0.68rem] font-[600] tracking-[0.04em] leading-none">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <div className={`h-px ${plan.highlighted ? "bg-blue-100" : "bg-slate-100"}`} />

                  {/* Price */}
                  <div className="flex items-end gap-1.5">
                    <span className={`text-[2rem] sm:text-[2.2rem] font-[700] tracking-[-0.04em] leading-none ${
                      plan.highlighted ? "text-blue-700" : "text-slate-800"
                    }`}>
                      {plan.price}
                    </span>
                    <span className="text-[0.8rem] text-slate-400 font-[400] mb-[3px]">{plan.unit}</span>
                  </div>

                  {/* Features */}
                  <ul className="flex flex-col gap-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className={plan.highlighted ? "text-blue-500" : "text-slate-400"}>
                          <CheckIcon />
                        </span>
                        <span className="text-[0.85rem] text-slate-600 font-[400] leading-snug">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  {plan.highlighted ? (
                    <Link
                      href={plan.href}
                      className="cta-highlighted flex items-center justify-center gap-2 w-full py-3 rounded-[10px] text-[0.875rem] font-[600] text-white bg-blue-600"
                      style={{ boxShadow: "0 3px 14px rgba(37,99,235,0.32)" }}
                    >
                      {plan.cta}
                      <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 opacity-80">
                        <path d="M3 8h10M9 4.5L13 8l-4 3.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  ) : (
                    <Link
                      href={plan.href}
                      className="cta-default flex items-center justify-center gap-2 w-full py-3 rounded-[10px] text-[0.875rem] font-[500] text-slate-600 border border-slate-200 bg-white"
                    >
                      {plan.cta}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ── Footer note ── */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
            <div className="flex items-center gap-2 text-[0.8rem] text-slate-400">
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0 text-slate-400">
                <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M5 7.5h6M5 10h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Shartnoma majburiyati yo'q
            </div>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />
            <div className="flex items-center gap-2 text-[0.8rem] text-slate-400">
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0 text-slate-400">
                <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Istalgan vaqt bekor qilish mumkin
            </div>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />
            <div className="flex items-center gap-2 text-[0.8rem] text-slate-400">
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0 text-slate-400">
                <path d="M8 2C8 2 4 3.5 4 7C4 9.5 5.79 11.5 8 12C10.21 11.5 12 9.5 12 7C12 3.5 8 2 8 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                <path d="M6 7l1.5 1.5L10 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Barcha narxlarga QQS kiritilgan
            </div>
          </div>

        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </section>
    </>
  );
}