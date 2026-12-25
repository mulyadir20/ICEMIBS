'use client';

import { useEffect, useRef } from 'react';

const MAX_TILT_X = 1.1;
const MAX_TILT_Y = 1.4;
const PANEL_LIFT = 6;

export default function About({ conference, t }) {
    const sceneRef = useRef(null);
    const motionRef = useRef({
        raf: 0,
        lastTime: 0,
        currentX: 0,
        currentY: 0,
        currentHover: 0,
        targetX: 0,
        targetY: 0,
        targetHover: 0,
    });

    useEffect(() => {
        const motion = motionRef.current;

        return () => {
            if (motion.raf) cancelAnimationFrame(motion.raf);
            motion.raf = 0;
        };
    }, []);

    const canAnimate = () =>
        typeof window !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const paint = () => {
        const scene = sceneRef.current;
        if (!scene) return;

        const m = motionRef.current;

        scene.style.setProperty('--about-px', m.currentX.toFixed(4));
        scene.style.setProperty('--about-py', m.currentY.toFixed(4));
        scene.style.setProperty(
            '--about-tilt-x',
            `${(m.currentY * MAX_TILT_X * m.currentHover).toFixed(3)}deg`,
        );
        scene.style.setProperty(
            '--about-tilt-y',
            `${(-m.currentX * MAX_TILT_Y * m.currentHover).toFixed(3)}deg`,
        );
        scene.style.setProperty(
            '--about-lift',
            `${(-PANEL_LIFT * m.currentHover).toFixed(2)}px`,
        );
        scene.style.setProperty(
            '--about-glow-x',
            `${((m.currentX + 0.5) * 100).toFixed(2)}%`,
        );
        scene.style.setProperty(
            '--about-glow-y',
            `${((m.currentY + 0.5) * 100).toFixed(2)}%`,
        );
        scene.style.setProperty('--about-glow', (0.6 * m.currentHover).toFixed(3));
    };

    const tick = (now) => {
        const scene = sceneRef.current;
        const m = motionRef.current;

        if (!scene) {
            m.raf = 0;
            return;
        }

        const dt = Math.min(Math.max(now - m.lastTime, 0), 34);
        m.lastTime = now;
        const ease = 1 - Math.exp(-dt / 90);

        m.currentX += (m.targetX - m.currentX) * ease;
        m.currentY += (m.targetY - m.currentY) * ease;
        m.currentHover += (m.targetHover - m.currentHover) * ease;
        paint();

        const settled =
            Math.abs(m.targetX - m.currentX) < 0.001 &&
            Math.abs(m.targetY - m.currentY) < 0.001 &&
            Math.abs(m.targetHover - m.currentHover) < 0.001;

        if (settled) {
            m.currentX = m.targetX;
            m.currentY = m.targetY;
            m.currentHover = m.targetHover;
            paint();
            m.raf = 0;
            if (m.targetHover === 0) scene.removeAttribute('data-active');
            return;
        }

        m.raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
        const m = motionRef.current;
        if (m.raf) return;

        m.lastTime = performance.now();
        m.raf = requestAnimationFrame(tick);
    };

    const handlePointerEnter = (event) => {
        if (event.pointerType === 'touch' || !canAnimate()) return;

        const scene = sceneRef.current;
        const m = motionRef.current;
        if (!scene) return;

        m.targetHover = 1;
        scene.setAttribute('data-active', 'true');
        schedule();
    };

    const handlePointerMove = (event) => {
        if (event.pointerType === 'touch' || !canAnimate()) return;

        const scene = sceneRef.current;
        const m = motionRef.current;
        if (!scene) return;

        const rect = scene.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = Math.max(
            -0.5,
            Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5),
        );
        const y = Math.max(
            -0.5,
            Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5),
        );

        m.targetX = x;
        m.targetY = y;
        m.targetHover = 1;
        scene.setAttribute('data-active', 'true');
        schedule();
    };

    const handlePointerLeave = (event) => {
        if (event.pointerType === 'touch' || !canAnimate()) return;

        const scene = sceneRef.current;
        const m = motionRef.current;
        if (!scene) return;

        m.targetX = 0;
        m.targetY = 0;
        m.targetHover = 0;
        scene.removeAttribute('data-active');
        schedule();
    };

    return (
        <section
            id="tentang"
            className="relative z-10 scroll-mt-28 px-3 pb-3 md:px-6 md:pb-4"
        >
            {/* Panel krem mengambang di atas kanvas batik */}
            <div
                ref={sceneRef}
                className="about-float-scene relative -mt-10 md:-mt-14"
                onPointerEnter={handlePointerEnter}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onPointerCancel={handlePointerLeave}
            >
                <div className="about-float-panel relative rounded-[2.25rem] bg-cream py-20 md:rounded-[3.5rem] md:py-24">
                    {/* Kilau lembut yang mengikuti posisi pointer */}
                    <div
                        aria-hidden="true"
                        className="about-float-sheen pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
                    />

                    {/* Garis emas halus di tepi panel */}
                    <div
                        aria-hidden="true"
                        className="about-float-hairline pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto h-[3px] w-[min(86%,52rem)] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent"
                    />

                    <div className="container relative z-10 mx-auto px-4 md:px-8">
                        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
                            {/* Foto kampus */}
                            <figure className="about-float-photo relative mx-auto w-full max-w-xl lg:max-w-none">
                                <div className="rounded-[1.9rem] border border-gold/45 bg-white p-2 shadow-[0_28px_56px_-28px_rgba(10,33,64,0.6)]">
                                    <img
                                        src="/STIT.png"
                                        alt={t.imageAlt}
                                        width="1448"
                                        height="1086"
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[4/3] w-full rounded-[1.4rem] object-cover"
                                    />
                                </div>

                                <figcaption className="about-float-badge absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-gold/35 bg-navy px-4 py-3 text-amber-50 sm:right-6 sm:px-5">
                                    <b className="font-heading text-4xl leading-none font-extrabold text-gold">
                                        {t.badgeNumber}
                                    </b>
                                    <span className="text-[11px] leading-tight font-bold tracking-wide uppercase">
                                        {t.badgeLine1}
                                        <br />
                                        {t.badgeLine2}
                                    </span>
                                </figcaption>
                            </figure>

                            {/* Teks */}
                            <div className="min-w-0">
                                <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 md:text-3xl lg:text-4xl">
                                    {t.title}
                                </h2>

                                <div className="mt-6 space-y-3.5 break-words text-justify">
                                    <p className="text-base leading-[1.65] font-semibold text-navy md:text-lg md:leading-[1.65]">
                                        <strong className="font-heading font-bold">
                                            ICEMIBS 2027
                                        </strong>{' '}
                                        {t.lead[0]}
                                        <strong className="font-bold">
                                            {conference.institution}
                                        </strong>
                                        {t.lead[1]}
                                    </p>
                                    <p className="text-[15px] leading-7 font-medium text-stone-800 md:text-base md:leading-7">
                                        {t.body}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
