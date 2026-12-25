'use client';

import { useState } from 'react';

import LanguageSwitch from './LanguageSwitch';

export default function Navbar({ conference, lang, t }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 -mb-[4.75rem] px-3 pt-3 md:-mb-[5.25rem] md:px-6 md:pt-4">
            <div className="glass-header mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 md:h-[4.25rem] md:px-6">
                {/* Wordmark kaca */}
                <a
                    href="#beranda"
                    className="group flex items-center gap-2 md:gap-2.5"
                    aria-label="ICEMIBS 2027"
                >
                    <img
                        src="/logo-stit-mark.png"
                        alt=""
                        width="392"
                        height="560"
                        className="h-8 w-auto shrink-0 md:h-10"
                    />
                    <span className="wordmark-glass font-heading text-xl font-extrabold tracking-tight transition-opacity duration-300 group-hover:opacity-85">
                        ICEMIBS
                    </span>
                    <span className="badge-glass-gold hidden rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] sm:inline">
                        2027
                    </span>
                </a>

                {/* Desktop Menu */}
                <nav
                    className="hidden items-center gap-1 lg:flex"
                    aria-label={t.mainAria}
                >
                    {t.links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="rounded-full px-3 py-1.5 text-sm font-medium text-amber-50/80 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 md:gap-3">
                    <LanguageSwitch lang={lang} label={t.languageLabel} />

                    <a
                        href={conference.register_url}
                        className="btn-glass btn-glass-gold hidden px-5 py-2.5 text-sm font-semibold lg:inline-flex"
                    >
                        {t.register}
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-expanded={isMenuOpen}
                        aria-label={t.menuLabel}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-amber-50 backdrop-blur-md transition-colors hover:bg-white/20 lg:hidden"
                    >
                        <ion-icon
                            name={isMenuOpen ? 'close' : 'menu'}
                            class="text-2xl"
                        ></ion-icon>
                    </button>
                </div>
            </div>

            {/* Mobile Menu kaca */}
            {isMenuOpen && (
                <div className="absolute inset-x-3 top-full mt-2 md:inset-x-6">
                    <div className="glass-menu mx-auto max-w-6xl rounded-2xl px-4 lg:hidden">
                        <nav
                            className="flex flex-col py-2"
                            aria-label={t.mobileAria}
                        >
                            {t.links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-amber-50/85 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href={conference.register_url}
                                onClick={() => setIsMenuOpen(false)}
                                className="btn-glass btn-glass-gold mt-3 mb-2 w-full px-5 py-3 text-sm font-semibold"
                            >
                                {t.register}
                            </a>
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
}
