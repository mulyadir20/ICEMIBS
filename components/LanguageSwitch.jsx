'use client';

import Link from 'next/link';
import { useEffect } from 'react';

const options = [
    { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
    { code: 'en', label: 'EN', name: 'English' },
];

export default function LanguageSwitch({ lang, label }) {
    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    return (
        <div
            role="group"
            aria-label={label}
            className="flex items-center gap-0.5 rounded-full border border-white/20 bg-white/10 p-0.5 backdrop-blur-md"
        >
            {options.map((option) => {
                const active = option.code === lang;

                return (
                    <Link
                        key={option.code}
                        href={`/?lang=${option.code}`}
                        hrefLang={option.code}
                        lang={option.code}
                        scroll={false}
                        aria-current={active ? 'true' : undefined}
                        aria-label={option.name}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                            active
                                ? 'bg-gradient-to-b from-[#E5C78C]/90 via-gold/85 to-gold-hover/85 text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_6px_14px_-8px_rgba(197,160,89,0.8)]'
                                : 'text-amber-50/70 hover:bg-white/10 hover:text-white'
                        }`}
                    >
                        {option.label}
                    </Link>
                );
            })}
        </div>
    );
}
