"use client";

import Link from "next/link";

const PROBLEMS = [
    {
        number: "01",
        title: "Noaniq narxlar",
        description: "Har tashrif alohida to'lov talab qiladi va xarajat oldindan aniq bo'lmaydi. Bu moliyaviy noaniqlikni keltirib chiqaradi.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 7v1m0 8v1M9.5 9.5C9.5 8.12 10.62 7 12 7s2.5 1.12 2.5 2.5c0 1.5-2.5 2.5-2.5 4m0 1h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Fragmentatsiya",
        description: "Har bir klinika alohida, izolyatsiya qilingan tizimda ishlaydi. Tibbiy ma'lumotlar va tarix o'rtasida aloqa yo'q.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1 2" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Profilaktika yetishmasligi",
        description: "Bemorlar faqat kasal bo'lganda murojaat qiladi. Muntazam profilaktik tekshiruvlar madaniyati shakllanmagan.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21C12 21 4 15.5 4 9.5C4 7 5.79 5 8 5C9.5 5 10.82 5.82 11.5 7C11.5 7 11.5 5 14 5C16.21 5 18 7 18 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 14l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Ishonch muammosi",
        description: "Qaysi klinika sifatli xizmat ko'rsatishini aniqlash qiyin. Mustaqil, ishonchli baholash tizimi mavjud emas.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3l2.09 4.26L19 8.27l-3.5 3.41.83 4.82L12 14.27l-4.33 2.23.83-4.82L5 8.27l4.91-.01L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M12 17v4M9 21h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
];

export default function Problem() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap');

        .problem-root { font-family: 'DM Sans', sans-serif; }
        .problem-headline { font-family: 'DM Serif Display', serif; }

        @keyframes sectionFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .problem-card {
          transition: box-shadow 0.22s ease, transform 0.22s ease, border-color 0.22s ease;
        }
        .problem-card:hover {
          box-shadow: 0 8px 36px rgba(37,99,235,0.09), 0 2px 10px rgba(0,0,0,0.05);
          transform: translateY(-3px);
          border-color: rgba(147,197,253,0.6);
        }
        .problem-card:hover .card-number {
          color: #2563eb;
        }
        .problem-card:hover .card-icon-wrap {
          background: rgba(219,234,254,0.9);
          border-color: rgba(147,197,253,0.5);
        }
        .problem-card:hover .card-icon-wrap svg {
          color: #1d4ed8;
        }

        .card-icon-wrap {
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .card-number {
          transition: color 0.2s ease;
        }

        .underline-accent {
          display: inline-block;
          position: relative;
        }
        .underline-accent::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          border-radius: 99px;
          opacity: 0.6;
        }
      `}</style>

            <section className="problem-root relative w-full bg-[#f8fafc] border-t border-slate-200/70">

                {/* ── Subtle top grid line decoration ── */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/60 to-transparent" />

                <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24 sm:py-32">

                    {/* ── Section header ── */}
                    <div className="max-w-[580px] mb-16 sm:mb-20">

                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 mb-5">
                            <span className="block w-6 h-px bg-blue-500" />
                            <span className="text-[0.72rem] font-[600] tracking-[0.1em] text-blue-600 uppercase">
                                Muammo
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="problem-headline text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-slate-900 mb-5">
                            Mavjud tizimdagi{" "}
                            <span className="underline-accent text-slate-900">muammo</span>
                        </h2>

                        {/* Intro */}
                        <p className="text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate-500 font-[300]">
                            O'zbekistonda xususiy sog'liqni saqlash tizimi{" "}
                            <span className="text-slate-700 font-[400]">tartibsiz</span> va{" "}
                            <span className="text-slate-700 font-[400]">oldindan rejalashtirilmaydi</span>.
                        </p>
                    </div>

                    {/* ── Problem cards grid ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        {PROBLEMS.map((problem, i) => (
                            <div
                                key={problem.number}
                                className="problem-card group relative flex flex-col gap-5 bg-white rounded-[14px] border border-slate-200/80 p-7 sm:p-8"
                                style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}
                            >
                                {/* Top row: icon + number */}
                                <div className="flex items-start justify-between">
                                    <span
                                        className="card-icon-wrap flex items-center justify-center w-10 h-10 rounded-[10px] border border-slate-200/80 bg-slate-50 text-slate-500"
                                    >
                                        {problem.icon}
                                    </span>
                                    <span className="card-number text-[0.75rem] font-[600] tracking-[0.06em] text-slate-300 tabular-nums">
                                        {problem.number}
                                    </span>
                                </div>

                                {/* Text */}
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-[1rem] font-[600] text-slate-800 tracking-[-0.01em] leading-snug">
                                        {problem.title}
                                    </h3>
                                    <p className="text-[0.875rem] leading-[1.7] text-slate-500 font-[300]">
                                        {problem.description}
                                    </p>
                                </div>

                                {/* Bottom accent line — appears on hover via group */}
                                <div className="absolute bottom-0 inset-x-0 h-[2px] rounded-b-[14px] bg-gradient-to-r from-blue-500 to-blue-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                            </div>
                        ))}
                    </div>

                    {/* ── Bottom callout ── */}
                    <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 sm:p-7 rounded-[14px] border border-blue-100 bg-blue-50/60">
                        <div className="flex items-center justify-center w-10 h-10 rounded-[10px] bg-white border border-blue-200/80 shrink-0">
                            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 3l2.09 6.26H21l-5.47 3.97 2.09 6.26L12 15.52l-5.62 3.97 2.09-6.26L3 9.26h6.91L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <p className="text-[0.875rem] font-[500] text-slate-700 leading-[1.65]">
                                CareOne ushbu to'rtta muammoni yagona, tizimli yondashuv orqali hal qiladi —
                                bir obuna, ko'plab klinikalar, oldindan belgilangan narxlar.
                            </p>
                        </div>
                        <Link
                            href="/how-it-works"
                            className="flex items-center gap-1.5 text-[0.82rem] font-[600] text-blue-600 hover:text-blue-700 whitespace-nowrap transition-colors duration-150"
                        >
                            Yechimni ko'rish
                            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                                <path d="M3 8h10M9 4.5L13 8l-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>

                </div>

                {/* ── Bottom fade into next section ── */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
                />
            </section>
        </>
    );
}