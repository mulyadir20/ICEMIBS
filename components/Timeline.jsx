'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import StatCounter from './StatCounter';

function getStatuses(dates, now) {
    // Indeks tahap yang sedang berjalan, atau tahap berikutnya bila tidak ada yang aktif.
    let current = dates.findIndex((item) => {
        const start = new Date(`${item.start}T00:00:00`);
        const end = new Date(`${item.end || item.start}T23:59:59`);

        return now >= start && now <= end;
    });

    if (current === -1) {
        current = dates.findIndex(
            (item) => now <= new Date(`${item.end || item.start}T23:59:59`),
        );
    }

    const allDone = current === -1;

    return {
        current: allDone ? dates.length - 1 : current,
        allDone,
        statuses: dates.map((_, index) => {
            if (allDone || index < current) return 'done';
            if (index === current) return 'now';
            return 'upcoming';
        }),
    };
}

export default function Timeline({ conference, t }) {
    const trackRef = useRef(null);

    const { statuses, current } = useMemo(
        () => getStatuses(conference.important_dates, new Date()),
        [conference.important_dates],
    );

    const progress = statuses.length > 1 ? current / (statuses.length - 1) : 1;

    // Tepi kiri/kanan lintasan melunak saat masih ada kartu di luar layar.
    const [fade, setFade] = useState({ left: false, right: false });

    const updateFade = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;

        const max = track.scrollWidth - track.clientWidth;
        const left = track.scrollLeft > 4;
        const right = max - track.scrollLeft > 4;

        setFade((prev) =>
            prev.left === left && prev.right === right ? prev : { left, right },
        );
    }, []);

    // Geser lintasan agar tahap aktif terlihat, lalu pantau posisi tepi.
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const active = track.querySelector('[data-current="true"]');

        if (active && track.scrollWidth > track.clientWidth) {
            track.scrollLeft = Math.max(
                0,
                active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2,
            );
        }

        updateFade();
        track.addEventListener('scroll', updateFade, { passive: true });

        const observer = new ResizeObserver(updateFade);
        observer.observe(track);

        return () => {
            track.removeEventListener('scroll', updateFade);
            observer.disconnect();
        };
    }, [updateFade]);

    const countries = new Set(
        conference.speakers.map((speaker) => speaker.flag || speaker.country),
    ).size;

    const stats = [
        { value: conference.topics.length, label: t.stats.topics },
        { value: countries, label: t.stats.countries },
        { value: conference.speakers.length, label: t.stats.speakers },
    ];

    return (
        <section
            id="tanggal-penting"
            className="relative z-10 -mt-10 scroll-mt-28 rounded-t-[2.5rem] bg-cream-muted py-20 shadow-[0_-26px_60px_-30px_rgba(5,15,35,0.95)] md:-mt-14 md:rounded-t-[4rem] md:py-24"
        >
            {/* Garis emas halus di tepi lembar section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[3px] w-[min(86%,52rem)] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent"
            />

            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow={t.eyebrow}
                    title={t.title}
                    description={t.description}
                />

                <div
                    ref={trackRef}
                    className={`timeline-scroll ${
                        fade.left ? 'timeline-fade-left' : ''
                    } ${fade.right ? 'timeline-fade-right' : ''}`}
                >
                    <ol
                        className="tl-track"
                        style={{ '--n': statuses.length, '--p': progress }}
                    >
                        {conference.important_dates.map((item, index) => {
                            const status = statuses[index];
                            const isNow = status === 'now';
                            const isDone = status === 'done';

                            return (
                                <li
                                    key={item.label}
                                    data-current={isNow ? 'true' : undefined}
                                    className={`relative z-[1] rounded-2xl px-4 pt-16 pb-5 text-center transition-shadow duration-300 ${
                                        isNow
                                            ? 'bg-gold-light shadow-[0_0_0_2px_rgba(197,160,89,0.9),0_18px_34px_-20px_rgba(140,103,24,0.65)]'
                                            : isDone
                                              ? 'bg-white opacity-60 shadow-[0_10px_26px_-20px_rgba(10,33,64,0.4)]'
                                              : 'bg-stone-200/70 opacity-70 shadow-[0_8px_20px_-22px_rgba(10,33,64,0.35)]'
                                    }`}
                                >
                                    {/* Nomor tahap pada garis waktu */}
                                    <i
                                        aria-hidden="true"
                                        className={`absolute top-0 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-[5px] border-white font-heading text-lg font-extrabold not-italic shadow-[0_6px_14px_-6px_rgba(10,33,64,0.55)] ${
                                            isNow
                                                ? 'tl-pulse bg-gold text-navy'
                                                : isDone
                                                  ? 'bg-stone-400 text-white'
                                                  : 'bg-stone-300 text-stone-500'
                                        }`}
                                    >
                                        {index + 1}
                                    </i>

                                    {isNow && (
                                        <em className="mb-1.5 inline-flex items-center rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-navy uppercase not-italic">
                                            {t.nowLabel}
                                        </em>
                                    )}

                                    <b
                                        className={`block text-[13px] leading-snug font-bold sm:text-sm ${
                                            isNow ? 'text-gold-deep' : 'text-stone-500'
                                        }`}
                                    >
                                        {item.date}
                                    </b>
                                    <span
                                        className={`mt-1 block text-sm leading-snug font-semibold ${
                                            isNow ? 'text-stone-800' : 'text-stone-500'
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <StatCounter items={stats} />

                {/* Penanda konferensi utama */}
                <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-br from-navy via-navy-soft to-navy px-6 py-5 text-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_44px_-28px_rgba(5,15,35,0.85)] md:gap-6 md:px-8">
                    <b className="font-heading text-xl font-extrabold text-gold md:text-2xl">
                        {conference.date}
                    </b>
                    <div className="min-w-0 flex-1">
                        <p className="font-heading text-base font-bold md:text-lg">
                            {conference.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-amber-50/75 md:text-sm">
                            {conference.format} · {conference.venue}
                        </p>
                    </div>
                    <a
                        href={conference.register_url}
                        className="btn-glass btn-glass-gold w-full px-6 py-3 text-xs sm:w-auto"
                    >
                        {t.finalCta}
                    </a>
                </div>

                <div className="mt-6 text-center">
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass btn-glass-ghost-warm gap-2 px-6 py-3"
                    >
                        <ion-icon name="download-outline"></ion-icon>
                        {t.template}
                    </a>
                </div>
            </div>
        </section>
    );
}
