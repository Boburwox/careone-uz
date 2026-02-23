"use client";

import Link from "next/link";

const TRUST_BADGES = [
    {
        icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2C10 2 4 4.5 4 10.5C4 14.09 6.91 17 10 18C13.09 17 16 14.09 16 10.5C16 4.5 10 2 10 2Z" stroke="#2563eb" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M7.5 10.5L9.5 12.5L13 8.5" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        label: "Xususiy klinikalar",
    },
    {
        icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="5" width="14" height="11" rx="2" stroke="#2563eb" strokeWidth="1.4" />
                <path d="M7 5V4C7 3.44772 7.44772 3 8 3H12C12.5523 3 13 3.44772 13 4V5" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M7 10H13M7 13H10.5" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
        ),
        label: "Oldindan belgilangan narx",
    },
    {
        icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="7" stroke="#2563eb" strokeWidth="1.4" />
                <path d="M10 7V10.5L12.5 12" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        label: "Profilaktik yondashuv",
    },
];

export default function Hero() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        .hero-root {
          font-family: 'DM Sans', sans-serif;
        }
        .hero-headline {
          font-family: 'DM Serif Display', serif;
        }

        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes badgeFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes orbFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-18px) scale(1.03); }
        }
        @keyframes orbFloatB {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(14px) scale(0.97); }
        }

        .anim-1 { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .anim-2 { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.18s both; }
        .anim-3 { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.30s both; }
        .anim-4 { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.42s both; }

        .badge-1 { animation: badgeFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.55s both; }
        .badge-2 { animation: badgeFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.65s both; }
        .badge-3 { animation: badgeFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.75s both; }

        .orb-a { animation: orbFloat 9s ease-in-out infinite; }
        .orb-b { animation: orbFloatB 12s ease-in-out infinite; }

        .cta-primary {
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.22s ease, transform 0.15s ease;
        }
        .cta-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .cta-primary:hover { box-shadow: 0 8px 32px rgba(37,99,235,0.42); transform: translateY(-1px); }
        .cta-primary:hover::after { opacity: 1; }
        .cta-primary:active { transform: translateY(0); box-shadow: 0 2px 12px rgba(37,99,235,0.28); }

        .cta-secondary {
          transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
        }
        .cta-secondary:hover {
          background: rgba(37,99,235,0.06);
          border-color: rgba(37,99,235,0.4);
          color: #1d4ed8;
        }

        .trust-chip {
          transition: box-shadow 0.18s ease, transform 0.18s ease;
        }
        .trust-chip:hover {
          box-shadow: 0 4px 18px rgba(37,99,235,0.1);
          transform: translateY(-2px);
        }

        .pill-badge {
          background: linear-gradient(90deg, rgba(219,234,254,0.9) 0%, rgba(239,246,255,0.9) 100%);
        }
      `}</style>

            <section className="hero-root relative w-full overflow-hidden bg-white">

                {/* ── Ambient orbs ── */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    {/* Primary blue orb */}
                    <div className="orb-a absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[640px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(37,99,235,0.11) 0%, rgba(147,197,253,0.06) 55%, transparent 75%)",
                            filter: "blur(1px)",
                        }}
                    />
                    {/* Secondary accent orb */}
                    <div className="orb-b absolute top-32 -right-32 w-[380px] h-[380px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(96,165,250,0.09) 0%, transparent 70%)",
                        }}
                    />
                    {/* Bottom left whisper */}
                    <div className="absolute -bottom-20 -left-20 w-[320px] h-[320px] rounded-full"
                        style={{
                            background: "radial-gradient(ellipse at center, rgba(186,230,255,0.08) 0%, transparent 70%)",
                        }}
                    />

                    {/* Subtle dot grid */}
                    <svg className="absolute inset-0 w-full h-full opacity-[0.028]" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                                <circle cx="1.5" cy="1.5" r="1.5" fill="#1e40af" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#dots)" />
                    </svg>
                </div>

                {/* ── Content ── */}
                <div className="relative z-10 max-w-[760px] mx-auto px-6 sm:px-10 pt-24 pb-28 sm:pt-32 sm:pb-36 flex flex-col items-center text-center">

                    {/* Pill badge */}
                    <div className="anim-1 pill-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200/70 mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-[0.75rem] font-[500] tracking-[0.04em] text-blue-600 uppercase">
                            Sog'liqni saqlash platformasi
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="hero-headline anim-2 text-[2.6rem] sm:text-[3.5rem] lg:text-[4.1rem] leading-[1.08] tracking-[-0.02em] text-slate-900 mb-6">
                        Bitta obuna.{" "}
                        <span className="relative inline-block">
                            <span className="relative z-10" style={{ color: "#1d4ed8" }}>Ko'plab</span>
                        </span>{" "}
                        klinikalar.
                    </h1>

                    {/* Subheadline */}
                    <p className="anim-3 text-[1.05rem] sm:text-[1.15rem] leading-[1.7] text-slate-500 font-[300] max-w-[520px] mb-10">
                        Sog'liqni saqlashni{" "}
                        <span className="text-slate-700 font-[400]">tizimli</span> va{" "}
                        <span className="text-slate-700 font-[400]">oldindan rejalashtiriladigan</span> qiling.
                    </p>

                    {/* CTA row */}
                    <div className="anim-4 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-12">
                        <Link
                            href="/subscribe"
                            className="cta-primary flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-[12px] text-[0.9rem] font-[600] text-white"
                            style={{
                                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e40af 100%)",
                                boxShadow: "0 4px 20px rgba(37,99,235,0.32)",
                            }}
                        >
                            Obuna bo'lish
                            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 opacity-90">
                                <path d="M3 8h10M9.5 4.5L13 8l-3.5 3.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>

                        <Link
                            href="/how-it-works"
                            className="cta-secondary flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-[12px] text-[0.9rem] font-[500] text-slate-600 border border-slate-200/90 bg-white/60"
                        >
                            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Qanday ishlaydi
                        </Link>
                    </div>

                    {/* Divider */}
                    <div className="anim-4 flex items-center gap-3 w-full max-w-[340px] mb-8">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-200" />
                        <span className="text-[0.72rem] font-[500] tracking-[0.06em] text-slate-400 uppercase">Nima taklif qilamiz</span>
                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-200" />
                    </div>

                    {/* Trust badges */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                        {TRUST_BADGES.map((badge, i) => (
                            <div
                                key={badge.label}
                                className={`trust-chip badge-${i + 1} flex items-center gap-2.5 px-4 py-2.5 rounded-[10px] bg-white border border-slate-200/80`}
                                style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}
                            >
                                <span className="flex items-center justify-center w-7 h-7 rounded-[8px] bg-blue-50">
                                    {badge.icon}
                                </span>
                                <span className="text-[0.82rem] font-[500] text-slate-700 whitespace-nowrap">
                                    {badge.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Bottom fade ── */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 h-24"
                    style={{
                        background: "linear-gradient(to bottom, transparent, rgba(248,250,252,0.6))",
                    }}
                />
            </section>
        </>
    );
}