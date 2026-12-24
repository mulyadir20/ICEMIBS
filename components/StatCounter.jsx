'use client';

import { useEffect, useRef, useState } from 'react';

export default function StatCounter({ items }) {
    const ref = useRef(null);
    const [values, setValues] = useState(() => items.map(() => 0));

    useEffect(() => {
        const el = ref.current;
        const targets = items.map((item) => item.value);

        if (!el || !('IntersectionObserver' in window)) {
            setValues(targets);
            return;
        }

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            setValues(targets);
            return;
        }

        let raf = 0;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    observer.unobserve(entry.target);

                    const startedAt = performance.now();
                    const duration = 900;

                    const tick = (time) => {
                        const t = Math.min(1, (time - startedAt) / duration);
                        setValues(targets.map((target) => Math.round(target * t)));
                        if (t < 1) raf = requestAnimationFrame(tick);
                    };

                    raf = requestAnimationFrame(tick);
                });
            },
            { threshold: 0.4 },
        );

        observer.observe(el);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(raf);
        };
        // items hanya berubah saat data konferensi berubah
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div ref={ref} className="relative mx-auto mt-10 max-w-2xl">
            {/* Pendar lembut di balik kaca agar efek transparan terlihat */}
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-4 -inset-y-5">
                <div className="absolute top-1/2 left-[4%] h-24 w-24 -translate-y-1/2 rounded-full bg-gold/40 blur-2xl sm:h-32 sm:w-32" />
                <div className="absolute top-1/2 right-[4%] h-24 w-24 -translate-y-1/2 rounded-full bg-navy/15 blur-2xl sm:h-32 sm:w-32" />
                <div className="absolute top-1/2 left-1/2 h-20 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta/15 blur-2xl" />
            </div>

            <div className="relative grid grid-cols-3 gap-2 sm:gap-4">
                {items.map((item, index) => (
                    <div
                        key={item.label}
                        className="relative overflow-hidden rounded-2xl border border-white/75 bg-gradient-to-b from-white/70 to-white/30 px-2 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.4),0_18px_36px_-24px_rgba(10,33,64,0.5)] backdrop-blur-md sm:px-4 sm:py-5"
                    >
                        {/* Kilau emas tipis di tepi atas kaca */}
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
                        />
                        <p className="font-heading text-2xl font-extrabold text-gold-deep tabular-nums [text-shadow:0_1px_0_rgba(255,255,255,0.7)] sm:text-4xl">
                            {values[index]}
                        </p>
                        <p className="mt-1 text-[10px] font-semibold tracking-[0.08em] text-stone-600 uppercase sm:mt-1.5 sm:text-xs">
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
