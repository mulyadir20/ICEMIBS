import Countdown from './Countdown';

export default function Hero({ conference, t, countdown }) {
    return (
        <section
            id="beranda"
            className="hero-batik flex min-h-[calc(100svh-4rem)] scroll-mt-28 items-center text-amber-50 md:min-h-[calc(100svh-5rem)]"
        >
            <div className="container mx-auto w-full px-4 pt-24 pb-20 text-center md:px-8 md:pt-24 md:pb-24">
                <h1 className="font-heading text-[clamp(1.5rem,14vw,4.5rem)] font-extrabold tracking-tight text-white">
                    ICEMIBS{' '}
                    <span className="inline-block rounded-lg bg-gold px-2 py-0.5 align-middle text-navy sm:rounded-xl sm:px-3">
                        2027
                    </span>
                </h1>

                <p className="mx-auto mt-5 max-w-3xl text-lg leading-snug font-semibold tracking-[-0.01em] text-balance text-amber-50 [text-shadow:0_1px_2px_rgba(10,33,64,0.9),0_8px_24px_rgba(10,33,64,0.75),0_2px_40px_rgba(10,33,64,0.5)] md:text-2xl">
                    {conference.full_name}
                </p>

                {/* Event Meta */}
                <dl className="mx-auto mt-6 grid max-w-2xl gap-3 text-center sm:grid-cols-2">
                    <div className="flex flex-col justify-center rounded-2xl border border-white/25 bg-gradient-to-b from-white/15 to-white/5 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_16px_32px_-20px_rgba(10,33,64,0.85)] backdrop-blur-md">
                        <dt className="text-sm font-bold tracking-[0.16em] text-[#E9CE9B] uppercase">
                            {t.date}
                        </dt>
                        <dd className="mt-1.5 font-heading text-base font-bold text-white [text-shadow:0_1px_2px_rgba(10,33,64,0.7)] md:text-lg">
                            {conference.date}
                        </dd>
                    </div>
                    <div className="flex flex-col justify-center rounded-2xl border border-white/25 bg-gradient-to-b from-white/15 to-white/5 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_16px_32px_-20px_rgba(10,33,64,0.85)] backdrop-blur-md">
                        <dt className="text-sm font-bold tracking-[0.16em] text-[#E9CE9B] uppercase">
                            {t.venue}
                        </dt>
                        <dd className="mt-1.5 font-heading text-base font-bold text-white [text-shadow:0_1px_2px_rgba(10,33,64,0.7)] md:text-lg">
                            {conference.venue} · {t.mode} ({conference.format_detail})
                        </dd>
                    </div>
                </dl>

                <div className="mt-6">
                    <Countdown target={conference.conference_start} labels={countdown} />
                </div>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href={conference.register_url}
                        className="btn-glass btn-glass-gold w-full px-8 py-3.5 font-bold sm:w-auto"
                    >
                        {t.register}
                    </a>
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass btn-glass-ghost-light w-full px-8 py-3.5 font-semibold sm:w-auto"
                    >
                        {t.template}
                    </a>
                </div>
            </div>
        </section>
    );
}
