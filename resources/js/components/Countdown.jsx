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
        { label: 'Hari', value: time.days },
        { label: 'Jam', value: time.hours },
        { label: 'Menit', value: time.minutes },
        { label: 'Detik', value: time.seconds },
    ];

    return (
        <div>
            <p className="mb-2 text-xs font-bold tracking-widest text-stone-500 uppercase">
                {time.done ? 'Konferensi sedang berlangsung' : 'Menuju pelaksanaan konferensi'}
            </p>
            <div className="grid max-w-md grid-cols-4 gap-2 sm:gap-3">
                {items.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-stone-200/80 bg-white/80 px-1 py-3 text-center shadow-sm backdrop-blur-sm"
                    >
                        <span className="block font-heading text-xl font-extrabold text-stone-900 sm:text-2xl">
                            {String(item.value).padStart(2, '0')}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-semibold tracking-wider text-stone-500 uppercase">
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
