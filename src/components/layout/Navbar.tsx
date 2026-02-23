"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
    { label: "Bosh sahifa", href: "/" },
    { label: "Qanday ishlaydi", href: "/how-it-works" },
    { label: "Narxlar", href: "/pricing" },
    { label: "Hamkorlik", href: "/partnership" },
    { label: "Biz haqimizda", href: "/about" },
    { label: "Aloqa", href: "/contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [active, setActive] = useState("/");
    const drawerRef = useRef<HTMLDivElement>(null);

    /* ── scroll detection ── */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* ── lock body scroll when mobile menu open ── */
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    /* ── close on outside click ── */
    useEffect(() => {
        if (!mobileOpen) return;
        const handler = (e: MouseEvent) => {
            if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
                setMobileOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [mobileOpen]);

    const close = (href: string) => {
        setActive(href);
        setMobileOpen(false);
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');

        .nav-root { font-family: 'DM Sans', sans-serif; }

        /* ── link underline ── */
        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: -1px;
          width: 0;
          height: 1.5px;
          background: #2563eb;
          border-radius: 99px;
          transform: translateX(-50%);
          transition: width 0.22s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link:hover::after,
        .nav-link.is-active::after { width: calc(100% - 24px); }

        /* ── CTA ── */
        .nav-cta {
          position: relative;
          overflow: hidden;
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }
        .nav-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(37,99,235,0.4); }
        .nav-cta:hover::before { opacity: 1; }
        .nav-cta:active { transform: translateY(0); }

        /* ── mobile drawer ── */
        @keyframes drawerIn  { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes linkFade  { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }

        .drawer-panel { animation: drawerIn 0.25s cubic-bezier(0.22,1,0.36,1) both; }
        .drawer-link  { animation: linkFade 0.3s cubic-bezier(0.22,1,0.36,1) both; }

        /* ── hamburger morphing lines ── */
        .ham-line { display: block; width: 18px; height: 1.6px; border-radius: 99px; background: #334155; transition: transform 0.22s ease, opacity 0.18s ease; }
        .ham-open .ham-line:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .ham-open .ham-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .ham-open .ham-line:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
      `}</style>

            {/* ══════════════════════════════════ HEADER ══════════════════════════════════ */}
            <header
                className={`nav-root fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white shadow-[0_1px_28px_-2px_rgba(30,64,175,0.09)] border-b border-slate-200/60"
                    : "bg-white border-b border-slate-100"
                    }`}
            >
                <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex items-center justify-between h-[66px]">

                    {/* ── Logo ── */}
                    <Link
                        href="/"
                        onClick={() => setActive("/")}
                        className="flex items-center gap-2.5 shrink-0 group"
                    >
                        <span
                            className="relative flex items-center justify-center w-[34px] h-[34px] rounded-[9px] transition-shadow duration-200"
                            style={{
                                background: "linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)",
                                boxShadow: "0 2px 10px rgba(37,99,235,0.32)",
                            }}
                        >
                            <Image
                                src="/logo.svg"
                                alt="CareOne"
                                width={19}
                                height={19}
                                priority
                                className="object-contain brightness-0 invert"
                            />
                        </span>
                        <span className="text-[1.18rem] font-[700] tracking-[-0.03em] text-slate-900 leading-none select-none">
                            Care<span className="text-blue-600">One</span>
                        </span>
                    </Link>

                    {/* ── Desktop nav ── */}
                    <nav className="hidden lg:flex items-center" aria-label="Primary navigation">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setActive(link.href)}
                                className={`nav-link px-[14px] py-2 text-[0.84rem] font-[500] transition-colors duration-150 ${active === link.href ? "text-blue-600 is-active" : "text-slate-600 hover:text-slate-900"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* ── Right: CTA + hamburger ── */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/subscribe"
                            className="nav-cta hidden sm:inline-flex items-center gap-1.5 px-[18px] py-[8.5px] rounded-[10px] text-[0.84rem] font-[600] text-white"
                            style={{
                                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                                boxShadow: "0 3px 14px rgba(37,99,235,0.30)",
                            }}
                        >
                            Obuna bo'lish
                            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 opacity-80">
                                <path d="M2.5 7h9M8 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>

                        {/* Hamburger */}
                        <button
                            aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen((v) => !v)}
                            className={`lg:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-lg hover:bg-slate-100 transition-colors ${mobileOpen ? "ham-open" : ""}`}
                        >
                            <span className="ham-line" />
                            <span className="ham-line" />
                            <span className="ham-line" />
                        </button>
                    </div>
                </div>

                {/* ── Mobile drawer ── */}
                {mobileOpen && (
                    <div
                        ref={drawerRef}
                        className="drawer-panel lg:hidden border-t border-slate-200/60 bg-white/[0.98] backdrop-blur-2xl"
                    >
                        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-3 pb-5">
                            <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
                                {NAV_LINKS.map((link, i) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => close(link.href)}
                                        className="drawer-link flex items-center gap-3 px-4 py-3 rounded-xl text-[0.9rem] font-[500] transition-colors duration-150 hover:bg-slate-50"
                                        style={{ animationDelay: `${i * 38}ms` }}
                                    >
                                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${active === link.href ? "bg-blue-500" : "bg-slate-300"
                                            }`} />
                                        <span className={active === link.href ? "text-blue-600" : "text-slate-700"}>
                                            {link.label}
                                        </span>
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <Link
                                    href="/subscribe"
                                    onClick={() => setMobileOpen(false)}
                                    className="nav-cta flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-[0.9rem] font-[600] text-white"
                                    style={{
                                        background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                                        boxShadow: "0 3px 16px rgba(37,99,235,0.30)",
                                    }}
                                >
                                    Obuna bo'lish
                                    <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 opacity-80">
                                        <path d="M2.5 7h9M8 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                                <p className="text-center text-[0.72rem] text-slate-400 mt-3">
                                    © {new Date().getFullYear()} CareOne. Barcha huquqlar himoyalangan. <br /> Founder: Bobur Xudayberdiyev
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Spacer so content starts below fixed header */}
            <div className="h-[66px]" aria-hidden="true" />
        </>
    );
}