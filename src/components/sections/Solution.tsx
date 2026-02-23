"use client";

import Link from "next/link";

const SOLUTIONS = [
    {
        number: "01",
        title: "Bitta obuna",
        description:
            "Har oy oldindan belgilangan narx orqali sog'liqni saqlash xizmatlariga to'liq kirish. Kutilmagan xarajatlar yo'q — faqat aniq, shaffof moliyaviy rejalashtirish.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7 15h4M15 15h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        highlight: "Belgilangan narx",
    },
    {
        number: "02",
        title: "Ko'plab hamkor klinikalar",
        description:
            "Bir platforma orqali bir nechta xususiy klinikaga murojaat qilish imkoniyati. Tanlash erkinligi, birlashgan tibbiy tarix va muvofiqlashtirilgan xizmat.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <circle cx="5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="19" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="19" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7.5 12H12m3 0h-3m0 0l4-5m-4 5l4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        highlight: "Yagona kirish nuqtasi",
    },
    {
        number: "03",
        title: "Oldindan rejalashtirilgan xizmatlar",
        description:
            "Profilaktik tekshiruvlar va aniq xizmat paketlari yil davomida belgilab qo'yiladi. Sog'liqni saqlash reaktiv emas — strategik jarayonga aylanadi.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7 13.5l2.5 2.5L17 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        highlight: "Profilaktik yondashuv",
    },
];

export default function Solution() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap');

        .solution-root { font-family: 'DM Sans', sans-serif; }
        .solution-headline { font-family: 'DM Serif Display', serif; }

        .solution-card {
          transition: box-shadow 0.22s ease, transform 0.22s ease, border-color 0.22s ease;
        }
        .solution-card:hover {
          box-shadow: 0 12px 40px rgba(37,99,235,0.10), 0 2px 10px rgba(0,0,0,0.04);
          transform: translateY(-4px);
          border-color: rgba(147,197,253,0.55);
        }
        .solution-card:hover .sol-icon-wrap {
          background: rgba(219,234,254,0.95);
          border-color: rgba(147,197,253,0.55);
          color: #1d4ed8;
        }
        .solution-card:hover .sol-number {
          color: #2563eb;
        }
        .solution-card:hover .sol-bar {
          opacity: 1;
        }

        .sol-icon-wrap { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
        .sol-number    { transition: color 0.2s ease; }
        .sol-bar       { transition: opacity 0.2s ease; }

        @keyframes connectorPulse {
          0%, 100% { opacity: 0.3; }
          50%       { opacity: 0.7; }
        }
        .connector-dot { animation: connectorPulse 2.5s ease-in-out infinite; }
        .connector-dot:nth-child(2) { animation-delay: 0.4s; }
        .connector-dot:nth-child(3) { animation-delay: 0.8s; }
      `}</style>

            <section className="solution-root relative w-full bg-white">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

                <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24 sm:py-32">

                    {/* ── Header ── */}
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16 sm:mb-20">
                        <div className="max-w-[520px]">
                            <div className="inline-flex items-center gap-2 mb-5">
                                <span className="block w-6 h-px bg-blue-500" />
                                <span className="text-[0.72rem] font-[600] tracking-[0.1em] text-blue-600 uppercase">Yechim</span>
                            </div>
                            <h2 className="solution-headline text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-slate-900 mb-5">
                                Tizimli yondashuv.<br />
                                <span className="text-blue-600">Oldindan rejalashtirilgan.</span>
                            </h2>
                            <p className="text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate-500 font-[300]">
                                CareOne sog'liqni saqlashga obuna asosida{" "}
                                <span className="text-slate-700 font-[400]">tizimli kirish</span> imkonini beradi.
                            </p>
                        </div>

                        {/* Stats pill */}
                        <div className="flex items-center gap-6 px-6 py-4 rounded-[12px] border border-slate-200/80 bg-slate-50 self-start sm:self-auto shrink-0"
                            style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                            <div className="flex flex-col">
                                <span className="text-[1.6rem] font-[700] text-slate-900 leading-none tracking-tight">3x</span>
                                <span className="text-[0.75rem] font-[400] text-slate-500 mt-1 leading-tight">ko'proq<br />profilaktika</span>
                            </div>
                            <div className="w-px h-10 bg-slate-200" />
                            <div className="flex flex-col">
                                <span className="text-[1.6rem] font-[700] text-blue-600 leading-none tracking-tight">100%</span>
                                <span className="text-[0.75rem] font-[400] text-slate-500 mt-1 leading-tight">shaffof<br />narxlar</span>
                            </div>
                        </div>
                    </div>

                    {/* ── Cards grid ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {SOLUTIONS.map((sol, i) => (
                            <div
                                key={sol.number}
                                className="solution-card group relative flex flex-col bg-white rounded-[16px] border border-slate-200/80 p-7 sm:p-8 overflow-hidden"
                                style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.045)" }}
                            >
                                {/* Background number watermark */}
                                <span
                                    aria-hidden="true"
                                    className="absolute -right-2 -top-3 text-[5rem] font-[800] leading-none text-slate-100 select-none pointer-events-none"
                                    style={{ letterSpacing: "-0.04em" }}
                                >
                                    {sol.number}
                                </span>

                                {/* Bottom gradient bar */}
                                <div className="sol-bar absolute bottom-0 inset-x-0 h-[2.5px] rounded-b-[16px] opacity-0"
                                    style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)" }} />

                                {/* Icon */}
                                <span className="sol-icon-wrap relative z-10 flex items-center justify-center w-10 h-10 rounded-[10px] border border-slate-200/80 bg-slate-50 text-slate-500 mb-6 self-start">
                                    {sol.icon}
                                </span>

                                {/* Number label */}
                                <span className="sol-number relative z-10 text-[0.68rem] font-[600] tracking-[0.1em] text-slate-300 uppercase mb-3">
                                    {sol.number}
                                </span>

                                {/* Title */}
                                <h3 className="relative z-10 text-[1rem] sm:text-[1.05rem] font-[600] text-slate-800 tracking-[-0.01em] leading-snug mb-3">
                                    {sol.title}
                                </h3>

                                {/* Description */}
                                <p className="relative z-10 text-[0.875rem] leading-[1.72] text-slate-500 font-[300] flex-1">
                                    {sol.description}
                                </p>

                                {/* Highlight tag */}
                                <div className="relative z-10 mt-6 self-start">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[0.72rem] font-[500] text-blue-600 tracking-[0.02em]">
                                        <span className="w-1 h-1 rounded-full bg-blue-400" />
                                        {sol.highlight}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Connector row ── */}
                    <div className="mt-14 flex flex-col sm:flex-row items-stretch gap-4">
                        {/* How it connects summary */}
                        <div className="flex-1 flex items-center gap-5 px-7 py-5 rounded-[14px] bg-gradient-to-br from-blue-600 to-blue-700"
                            style={{ boxShadow: "0 4px 24px rgba(37,99,235,0.28)" }}>
                            <div className="flex flex-col gap-1 flex-1">
                                <p className="text-[0.82rem] font-[600] text-blue-200 tracking-[0.04em] uppercase">Qanday ishlaydi</p>
                                <p className="text-[0.9rem] sm:text-[0.95rem] font-[400] text-white leading-[1.6]">
                                    Bir marta obuna bo'ling — hamkor klinikalarga cheksiz kirish huquqini qo'lga kiriting.
                                </p>
                            </div>
                            <div className="flex flex-col gap-1.5 shrink-0" aria-hidden="true">
                                <span className="connector-dot block w-1.5 h-1.5 rounded-full bg-white/60" />
                                <span className="connector-dot block w-1.5 h-1.5 rounded-full bg-white/60" />
                                <span className="connector-dot block w-1.5 h-1.5 rounded-full bg-white/60" />
                            </div>
                        </div>

                        {/* CTA tile */}
                        <Link
                            href="/subscribe"
                            className="group flex items-center justify-between gap-4 px-7 py-5 rounded-[14px] border border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/40 transition-all duration-200"
                            style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-[0.82rem] font-[600] text-slate-400 tracking-[0.04em] uppercase">Boshlash</p>
                                <p className="text-[0.95rem] font-[600] text-slate-800 group-hover:text-blue-700 transition-colors">
                                    Obuna bo'lish
                                </p>
                            </div>
                            <span className="flex items-center justify-center w-9 h-9 rounded-[10px] bg-blue-600 group-hover:bg-blue-700 transition-colors shrink-0"
                                style={{ boxShadow: "0 2px 10px rgba(37,99,235,0.32)" }}>
                                <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                                    <path d="M3 8h10M9 4.5L13 8l-4 3.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </Link>
                    </div>

                </div>

                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            </section>
        </>
    );
}