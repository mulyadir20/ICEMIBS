'use client';

import { useEffect, useState } from 'react';

const EMPTY_TIME = { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

function getTimeLeft(target) {
    const diff = new Date(target).getTime() - Date.now();

    if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    }

    return {
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff / 3_600_000) % 24),
        minutes: Math.floor((diff / 60_000) % 60),
        seconds: Math.floor((diff / 1_000) % 60),
        done: false,
    };
}

export default function Countdown({ target, labels }) {
    // Mulai dari nilai kosong agar render server dan klien sama (hindari hydration mismatch).
    const [time, setTime] = useState(EMPTY_TIME);

    useEffect(() => {
        const tick = () => setTime(getTimeLeft(target));

        tick();
        const id = setInterval(tick, 1000);

        return () => clearInterval(id);
    }, [target]);

    const items = [
        { label: labels.days, value: time.days },
        { label: labels.hours, value: time.hours },
        { label: labels.minutes, value: time.minutes },
        { label: labels.seconds, value: time.seconds },
    ];

    return (
        <div
            role="timer"
            aria-label={`${labels.remaining}: ${items
                .map((item) => `${item.value} ${item.label}`)
                .join(', ')}`}
            className="mx-auto inline-flex max-w-full flex-col items-center gap-1.5 rounded-2xl bg-cream px-5 py-3 text-navy shadow-[0_18px_36px_-20px_rgba(5,15,35,0.85)] ring-1 ring-navy/10 sm:flex-row sm:gap-3.5 sm:px-6"
        >
            <span className="text-[11px] font-bold tracking-[0.14em] text-gold-deep uppercase">
                {labels.remaining}
            </span>
            <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-navy/15 sm:block"
            />
            <span className="flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-stone-600 sm:text-sm">
                {items.map((item, index) => (
                    <span key={item.label} className="whitespace-nowrap">
                        {index > 0 && (
                            <span className="mr-1.5 text-gold">·</span>
                        )}
                        <span className="font-heading text-base font-bold text-navy tabular-nums">
                            {String(item.value).padStart(2, '0')}
                        </span>{' '}
                        {item.label}
                    </span>
                ))}
            </span>
        </div>
    );
}
