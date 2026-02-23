"use client";

const STEPS = [
    {
        number: "01",
        title: "Obunani tanlang",
        description: "O'zingizga mos obuna paketini tanlaysiz. Har paket aniq xizmatlar to'plami va belgilangan narxdan iborat.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Klinikani tanlang",
        description: "Hamkor klinikalar ro'yxatidan eng qulay va mos klinikani tanlab, uning ixtisosligi bilan tanishasiz.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 21v-5h4v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 7v4M10 9h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Onlayn bron qiling",
        description: "Platforma orqali qulay vaqtni tanlab, tashrifni oldindan band qilasiz. Eslatmalar avtomatik yuboriladi.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 16v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Xizmatdan foydalaning",
        description: "Klinikaga tashrif buyurasiz va obunangiz doirasidagi oldindan kelishilgan xizmatlardan foydalanasiz.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21C12 21 4 15.5 4 9.5C4 7 5.79 5 8 5C9.5 5 10.82 5.82 12 7C13.18 5.82 14.5 5 16 5C18.21 5 20 7 20 9.5C20 15.5 12 21 12 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M9 11h6M12 8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap');

        .hiw-root { font-family: 'DM Sans', sans-serif; }
        .hiw-headline { font-family: 'DM Serif Display', serif; }

        .step-card {
          transition: box-shadow 0.22s ease, transform 0.22s ease, border-color 0.22s ease;
        }
        .step-card:hover {
          box-shadow: 0 10px 40px rgba(37,99,235,0.09), 0 2px 10px rgba(0,0,0,0.04);
          transform: translateY(-4px);
          border-color: rgba(147,197,253,0.5);
        }
        .step-card:hover .step-icon-wrap {
          background: rgba(219,234,254,0.9);
          border-color: rgba(147,197,253,0.5);
          color: #1d4ed8;
        }
        .step-card:hover .step-num {
          color: #2563eb;
        }
        .step-card:hover .step-bar { opacity: 1; }

        .step-icon-wrap { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
        .step-num       { transition: color 0.2s ease; }
        .step-bar       { transition: opacity 0.2s ease; }

        /* Connector line between steps on desktop */
        .connector-line {
          position: absolute;
          top: 22px;
          left: calc(50% + 22px);
          width: calc(100% - 44px);
          height: 1px;
          background: linear-gradient(90deg, #bfdbfe 0%, #e0f2fe 100%);
          z-index: 0;
        }
        .connector-line::after {
          content: '';
          position: absolute;
          right: 0;
          top: -3px;
          width: 6px;
          height: 6px;
          border-top: 1px solid #93c5fd;
          border-right: 1px solid #93c5fd;
          transform: rotate(45deg);
        }

        @keyframes fadeUpStep {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .step-appear-1 { animation: fadeUpStep 0.6s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .step-appear-2 { animation: fadeUpStep 0.6s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .step-appear-3 { animation: fadeUpStep 0.6s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
        .step-appear-4 { animation: fadeUpStep 0.6s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
      `}</style>

            <section className="hiw-root relative w-full bg-[#f8fafc]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

                <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24 sm:py-32">

                    {/* ── Header ── */}
                    <div className="max-w-[520px] mx-auto text-center mb-16 sm:mb-20">
                        <div className="inline-flex items-center gap-2 mb-5">
                            <span className="block w-6 h-px bg-blue-500" />
                            <span className="text-[0.72rem] font-[600] tracking-[0.1em] text-blue-600 uppercase">Jarayon</span>
                            <span className="block w-6 h-px bg-blue-500" />
                        </div>
                        <h2 className="hiw-headline text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-slate-900 mb-5">
                            Qanday ishlaydi?
                        </h2>
                        <p className="text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate-500 font-[300]">
                            CareOne orqali sog'liqni saqlashga kirish jarayoni{" "}
                            <span className="text-slate-700 font-[400]">oddiy</span> va{" "}
                            <span className="text-slate-700 font-[400]">tizimli</span>.
                        </p>
                    </div>

                    {/* ── Steps grid ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4">
                        {STEPS.map((step, i) => (
                            <div key={step.number} className={`step-appear-${i + 1} relative`}>

                                {/* Desktop connector arrow (not on last) */}
                                {i < STEPS.length - 1 && (
                                    <div className="connector-line hidden lg:block" aria-hidden="true" />
                                )}

                                <div
                                    className="step-card relative flex flex-col bg-white rounded-[16px] border border-slate-200/80 p-7 h-full overflow-hidden"
                                    style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.045)" }}
                                >
                                    {/* Watermark number */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute -right-1 -top-2 text-[5.5rem] font-[800] leading-none text-slate-100 select-none pointer-events-none"
                                        style={{ letterSpacing: "-0.04em" }}
                                    >
                                        {step.number}
                                    </span>

                                    {/* Bottom accent bar */}
                                    <div
                                        className="step-bar absolute bottom-0 inset-x-0 h-[2.5px] rounded-b-[16px] opacity-0"
                                        style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)" }}
                                    />

                                    {/* Icon */}
                                    <span className="step-icon-wrap relative z-10 flex items-center justify-center w-10 h-10 rounded-[10px] border border-slate-200/80 bg-slate-50 text-slate-500 mb-5 self-start">
                                        {step.icon}
                                    </span>

                                    {/* Number label */}
                                    <span className="step-num relative z-10 text-[0.68rem] font-[600] tracking-[0.1em] text-slate-300 uppercase mb-3">
                                        {step.number}
                                    </span>

                                    {/* Title */}
                                    <h3 className="relative z-10 text-[0.95rem] font-[600] text-slate-800 tracking-[-0.01em] leading-snug mb-3">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="relative z-10 text-[0.85rem] leading-[1.72] text-slate-500 font-[300]">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Bottom strip ── */}
                    <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-5 px-7 py-5 rounded-[14px] border border-slate-200/80 bg-white"
                        style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                        <div className="flex items-center gap-3">
                            {/* Step dots */}
                            {STEPS.map((s, i) => (
                                <div key={s.number} className="flex items-center gap-3">
                                    <div className="flex flex-col items-center">
                                        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white text-[0.65rem] font-[700]">
                                            {i + 1}
                                        </span>
                                    </div>
                                    {i < STEPS.length - 1 && (
                                        <svg viewBox="0 0 16 2" className="w-6 h-2 text-blue-200" fill="none">
                                            <path d="M0 1h16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
                                        </svg>
                                    )}
                                </div>
                            ))}
                        </div>
                        <p className="text-[0.82rem] text-slate-500 font-[400] text-center sm:text-right">
                            Ro'yxatdan o'tishdan <span className="text-slate-700 font-[500]">5 daqiqa</span> ichida birinchi klinikangizni tanlashingiz mumkin.
                        </p>
                    </div>

                </div>

                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            </section>
        </>
    );
}