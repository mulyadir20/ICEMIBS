import Countdown from './Countdown';

export default function Hero({ conference }) {
    return (
        <section
            id="beranda"
            className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 items-center border-b border-stone-200/70 bg-cream md:min-h-[calc(100svh-5rem)]"
        >
            <div className="container mx-auto w-full px-4 py-16 text-center md:px-8 md:py-24">
                <h1 className="font-heading text-[clamp(1.5rem,14vw,4.5rem)] font-extrabold tracking-tight text-stone-900">
                    ICEMIBS{' '}
                    <span className="inline-block rounded-lg bg-gold px-2 py-0.5 align-middle text-gold-dark sm:rounded-xl sm:px-3">
                        2027
                    </span>
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed font-medium text-stone-700 md:text-lg">
                    {conference.full_name}
                </p>

                {/* Event Meta */}
                <p className="mt-6 text-sm font-medium text-stone-600 md:text-base">
                    {conference.date} · {conference.venue} · Hibrida ({conference.format_detail})
                </p>

                <div className="mt-10">
                    <Countdown target={conference.conference_start} />
                </div>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href={conference.register_url}
                        className="w-full rounded-full bg-gold px-8 py-3.5 text-sm font-bold text-gold-dark transition-colors hover:bg-gold-dark hover:text-white sm:w-auto"
                    >
                        Registrasi Sekarang
                    </a>
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-full border border-stone-300 bg-white px-8 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:border-gold hover:text-gold sm:w-auto"
                    >
                        Unduh Template Makalah
                    </a>
                </div>
            </div>
        </section>
    );
}
