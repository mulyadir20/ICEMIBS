import { useEffect, useState } from 'react';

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

export default function Countdown({ target }) {
    const [time, setTime] = useState(() => getTimeLeft(target));

    useEffect(() => {
        const id = setInterval(() => setTime(getTimeLeft(target)), 1000);

        return () => clearInterval(id);
    }, [target]);

    const items = [
        { label: 'hari', value: time.days },
        { label: 'jam', value: time.hours },
        { label: 'menit', value: time.minutes },
        { label: 'detik', value: time.seconds },
    ];

    return (
        <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-sm text-stone-500">
            {items.map((item, index) => (
                <span key={item.label} className="whitespace-nowrap">
                    {index > 0 && <span className="mr-2 text-terracotta">·</span>}
                    <span className="font-heading text-xl font-bold text-stone-900 sm:text-2xl">
                        {item.value}
                    </span>{' '}
                    {item.label}
                </span>
            ))}
        </p>
    );
}
