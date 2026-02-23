"use client";

const CLINICS = [
    {
        name: "Samarqand Med Center",
        description: "Umumiy terapiya, laboratoriya va profilaktik tekshiruvlar bo'yicha ixtisoslashgan.",
        location: "Samarqand shahri, Registon ko'chasi 12",
        specialty: "Umumiy terapiya",
    },
    {
        name: "Capital Health Clinic",
        description: "Yuqori texnologiyali diagnostika va kengaytirilgan tibbiy xizmatlar markazi.",
        location: "Toshkent shahri, Mirzo Ulug'bek tumani",
        specialty: "Diagnostika",
    },
    {
        name: "Andijan Family Clinic",
        description: "Oilaviy tibbiyot va profilaktik sog'liqni saqlashga ixtisoslashgan xususiy klinika.",
        location: "Andijon shahri, Mustaqillik xiyoboni 5",
        specialty: "Oilaviy tibbiyot",
    },
    {
        name: "Novomed Bukhara",
        description: "Zamonaviy jihozlangan laboratoriya va kardiyologiya bo'limi mavjud klinika.",
        location: "Buxoro shahri, Sharq ko'chasi 8",
        specialty: "Kardiyologiya",
    },
];

const LocationIcon = () => (
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 1.5C5.79 1.5 4 3.29 4 5.5C4 8.5 8 14.5 8 14.5C8 14.5 12 8.5 12 5.5C12 3.29 10.21 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="8" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
);

const BuildingIcon = () => (
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="12" height="13" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 15V10h4v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 5.5h1.5M5 8h1.5M9.5 5.5H11M9.5 8H11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
);

const VerifiedIcon = () => (
    <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 1l1.5 1.5L11 2l.5 2.5L14 6l-1.5 1.5L14 9l-2.5.5L11 12l-2.5-.5L7 13l-1.5-1.5L3 12l-.5-2.5L0 8l1.5-1.5L0 5l2.5-.5L3 2l2.5.5L7 1Z" fill="#2563eb" opacity="0.15" />
        <path d="M7 1.5C7 1.5 1.5 3.5 1.5 7.5C1.5 10.5 4 13 7 13C10 13 12.5 10.5 12.5 7.5C12.5 3.5 7 1.5 7 1.5Z" stroke="#2563eb" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M4.5 7.5l2 2 3-3" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function Partners() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap');

        .partners-root { font-family: 'DM Sans', sans-serif; }
        .partners-headline { font-family: 'DM Serif Display', serif; }

        .clinic-card {
          transition: box-shadow 0.22s ease, transform 0.22s ease, border-color 0.22s ease;
        }
        .clinic-card:hover {
          box-shadow: 0 10px 38px rgba(37,99,235,0.09), 0 2px 10px rgba(0,0,0,0.04);
          transform: translateY(-3px);
          border-color: rgba(147,197,253,0.5);
        }
        .clinic-card:hover .clinic-bar { opacity: 1; }
        .clinic-card:hover .clinic-icon-wrap {
          background: rgba(219,234,254,0.9);
          border-color: rgba(147,197,253,0.5);
          color: #1d4ed8;
        }

        .clinic-bar { transition: opacity 0.2s ease; }
        .clinic-icon-wrap { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }

        @keyframes cardFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .card-1 { animation: cardFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .card-2 { animation: cardFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.13s both; }
        .card-3 { animation: cardFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.21s both; }
        .card-4 { animation: cardFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.29s both; }
      `}</style>

            <section className="partners-root relative w-full bg-[#f8fafc]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

                <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24 sm:py-32">

                    {/* ── Header ── */}
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16 sm:mb-20">
                        <div className="max-w-[480px]">
                            <div className="inline-flex items-center gap-2 mb-5">
                                <span className="block w-6 h-px bg-blue-500" />
                                <span className="text-[0.72rem] font-[600] tracking-[0.1em] text-blue-600 uppercase">Hamkorlar</span>
                            </div>
                            <h2 className="partners-headline text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-slate-900 mb-5">
                                Hamkor klinikalar
                            </h2>
                            <p className="text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate-500 font-[300]">
                                CareOne orqali{" "}
                                <span className="text-slate-700 font-[400]">ishonchli xususiy klinikalar</span> bilan ishlaymiz.
                            </p>
                        </div>

                        {/* Count chip */}
                        <div className="flex items-center gap-4 px-6 py-4 rounded-[12px] border border-slate-200/80 bg-white self-start sm:self-auto shrink-0"
                            style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                            <div className="flex flex-col">
                                <span className="text-[1.7rem] font-[700] text-slate-900 leading-none tracking-[-0.04em]">12+</span>
                                <span className="text-[0.75rem] text-slate-500 font-[400] mt-1">hamkor<br />klinika</span>
                            </div>
                            <div className="w-px h-10 bg-slate-200" />
                            <div className="flex flex-col">
                                <span className="text-[1.7rem] font-[700] text-blue-600 leading-none tracking-[-0.04em]">5+</span>
                                <span className="text-[0.75rem] text-slate-500 font-[400] mt-1">shahar<br />bo'yicha</span>
                            </div>
                        </div>
                    </div>

                    {/* ── Cards grid ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        {CLINICS.map((clinic, i) => (
                            <div
                                key={clinic.name}
                                className={`card-${i + 1} clinic-card relative flex flex-col bg-white rounded-[16px] border border-slate-200/80 p-7 sm:p-8 overflow-hidden`}
                                style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.045)" }}
                            >
                                {/* Bottom accent bar */}
                                <div
                                    className="clinic-bar absolute bottom-0 inset-x-0 h-[2.5px] rounded-b-[16px] opacity-0"
                                    style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)" }}
                                />

                                {/* Top row: icon + badge */}
                                <div className="flex items-start justify-between mb-5">
                                    <span className="clinic-icon-wrap flex items-center justify-center w-10 h-10 rounded-[10px] border border-slate-200/80 bg-slate-50 text-slate-500">
                                        <BuildingIcon />
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-blue-100 bg-blue-50 text-[0.68rem] font-[600] text-blue-600 tracking-[0.04em]">
                                        <VerifiedIcon />
                                        Hamkor
                                    </span>
                                </div>

                                {/* Clinic name */}
                                <h3 className="text-[1rem] sm:text-[1.05rem] font-[600] text-slate-800 tracking-[-0.01em] leading-snug mb-2">
                                    {clinic.name}
                                </h3>

                                {/* Description */}
                                <p className="text-[0.85rem] leading-[1.7] text-slate-500 font-[300] mb-5 flex-1">
                                    {clinic.description}
                                </p>

                                {/* Divider */}
                                <div className="h-px bg-slate-100 mb-4" />

                                {/* Footer meta */}
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-1.5 text-slate-400 min-w-0">
                                        <LocationIcon />
                                        <span className="text-[0.78rem] font-[400] truncate">{clinic.location}</span>
                                    </div>
                                    <span className="shrink-0 text-[0.72rem] font-[500] text-slate-400 px-2.5 py-1 rounded-full bg-slate-100 whitespace-nowrap">
                                        {clinic.specialty}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Credibility line ── */}
                    <div className="mt-14 flex flex-col sm:flex-row items-center gap-5 px-7 py-6 rounded-[14px] border border-slate-200/80 bg-white"
                        style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>

                        {/* Left icon */}
                        <div className="flex items-center justify-center w-11 h-11 rounded-[12px] border border-blue-100 bg-blue-50 shrink-0">
                            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="5" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="15" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="15" cy="15" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M7.5 10H10m2 0h-2m0 0l3.5-5m-3.5 5l3.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>

                        {/* Text */}
                        <div className="flex-1 text-center sm:text-left">
                            <p className="text-[0.9rem] sm:text-[0.95rem] font-[500] text-slate-700 leading-[1.6]">
                                Biz klinika emasmiz.{" "}
                                <span className="text-blue-600 font-[600]">Biz sog'liqni saqlash infratuzilmasini birlashtiramiz.</span>
                            </p>
                        </div>

                        {/* Right stat */}
                        <div className="flex items-center gap-1.5 shrink-0 text-[0.8rem] text-slate-400 border border-slate-200 rounded-full px-4 py-1.5 bg-slate-50">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Faol hamkorlik
                        </div>
                    </div>

                </div>

                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            </section>
        </>
    );
}