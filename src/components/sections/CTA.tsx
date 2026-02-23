"use client";

import Link from "next/link";

export default function CTA() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        .cta-root { font-family: 'DM Sans', sans-serif; }
        .cta-headline { font-family: 'DM Serif Display', serif; }

        @keyframes ctaFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cta-a1 { animation: ctaFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .cta-a2 { animation: ctaFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.17s both; }
        .cta-a3 { animation: ctaFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.28s both; }
        .cta-a4 { animation: ctaFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.38s both; }

        @keyframes orbDrift {
          0%, 100% { transform: translateY(0) scale(1); }
          50%       { transform: translateY(-14px) scale(1.04); }
        }
        @keyframes orbDriftB {
          0%, 100% { transform: translateY(0) scale(1); }
          50%       { transform: translateY(10px) scale(0.97); }
        }
        .orb-a { animation: orbDrift 10s ease-in-out infinite; }
        .orb-b { animation: orbDriftB 13s ease-in-out infinite; }

        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.22s ease, transform 0.16s ease;
        }
        .btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .btn-primary:hover { box-shadow: 0 10px 36px rgba(37,99,235,0.44); transform: translateY(-2px); }
        .btn-primary:hover::after { opacity: 1; }
        .btn-primary:active { transform: translateY(0); box-shadow: 0 3px 14px rgba(37,99,235,0.3); }

        .btn-secondary {
          transition: color 0.16s ease, opacity 0.16s ease;
        }
        .btn-secondary:hover { color: #1d4ed8; opacity: 1; }

        .trust-chip {
          transition: border-color 0.18s ease, background 0.18s ease;
        }
        .trust-chip:hover {
          border-color: rgba(147,197,253,0.5);
          background: rgba(239,246,255,0.8);
        }
      `}</style>

            <section className="cta-root relative w-full overflow-hidden bg-white">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

                {/* ── Ambient background ── */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    {/* Main blue orb */}
                    <div
                        className="orb-a absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(37,99,235,0.07) 0%, rgba(147,197,253,0.04) 50%, transparent 70%)",
                        }}
                    />
                    {/* Top-right accent */}
                    <div
                        className="orb-b absolute -top-16 right-0 w-[360px] h-[360px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(96,165,250,0.07) 0%, transparent 68%)",
                        }}
                    />
                    {/* Bottom-left accent */}
                    <div
                        className="absolute -bottom-20 -left-10 w-[300px] h-[300px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(186,230,255,0.07) 0%, transparent 70%)",
                        }}
                    />

                    {/* Dot grid */}
                    <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="cta-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                                <circle cx="1.5" cy="1.5" r="1.5" fill="#1e40af" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#cta-dots)" />
                    </svg>

                    {/* Horizontal rule accents */}
                    <div
                        className="absolute inset-x-0 top-0 h-[1px]"
                        style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.12), transparent)" }}
                    />
                    <div
                        className="absolute inset-x-0 bottom-0 h-[1px]"
                        style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.08), transparent)" }}
                    />
                </div>

                <div className="relative z-10 max-w-[680px] mx-auto px-6 sm:px-10 py-28 sm:py-36 flex flex-col items-center text-center">

                    {/* Eyebrow */}
                    <div className="cta-a1 inline-flex items-center gap-2 mb-7 px-4 py-1.5 rounded-full border border-blue-200/70 bg-blue-50/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-[0.72rem] font-[600] tracking-[0.08em] text-blue-600 uppercase">Boshlashga tayyor</span>
                    </div>

                    {/* Headline */}
                    <h2 className="cta-headline cta-a2 text-[2.6rem] sm:text-[3.6rem] leading-[1.08] tracking-[-0.025em] text-slate-900 mb-6">
                        Sog'liqni{" "}
                        <span
                            className="relative inline-block"
                            style={{ color: "#1d4ed8" }}
                        >
                            rejalashtiring
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full opacity-40"
                                style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)" }}
                            />
                        </span>
                        .
                    </h2>

                    {/* Sub-headline */}
                    <p className="cta-a3 text-[1rem] sm:text-[1.1rem] leading-[1.75] text-slate-500 font-[300] max-w-[500px] mb-10">
                        CareOne orqali sog'liqni saqlashni{" "}
                        <span className="text-slate-700 font-[400]">oldindan boshqariladigan tizimga</span> aylantiring.
                    </p>

                    {/* CTA cluster */}
                    <div className="cta-a3 flex flex-col items-center gap-4 w-full mb-10">
                        <Link
                            href="/subscribe"
                            className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 rounded-[12px] text-[0.9rem] font-[600] text-white w-full sm:w-auto justify-center"
                            style={{
                                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e40af 100%)",
                                boxShadow: "0 4px 22px rgba(37,99,235,0.34)",
                            }}
                        >
                            Obuna bo'lish
                            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 opacity-85">
                                <path d="M3 8h10M9 4.5L13 8l-4 3.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>

                        <Link
                            href="/how-it-works"
                            className="btn-secondary inline-flex items-center gap-1.5 text-[0.85rem] font-[500] text-slate-500 opacity-80"
                        >
                            Batafsil ma'lumot
                            <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3">
                                <path d="M2.5 7h9M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>

                    {/* Divider */}
                    <div className="cta-a4 flex items-center gap-3 w-full max-w-[300px] mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-200" />
                        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 text-slate-300 shrink-0">
                            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" />
                            <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-200" />
                    </div>

                    {/* Trust line */}
                    <div className="cta-a4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                        {[
                            "Sug'urta emas",
                            "Klinikaga muqobil emas",
                            "Infratuzilma platformasi",
                        ].map((item, i) => (
                            <div key={item} className="flex items-center gap-3">
                                <span className="trust-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200/80 bg-slate-50 text-[0.72rem] font-[500] text-slate-500">
                                    <span className="w-1 h-1 rounded-full bg-blue-400" />
                                    {item}
                                </span>
                                {i < 2 && (
                                    <span aria-hidden="true" className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}