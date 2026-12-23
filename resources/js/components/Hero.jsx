import Countdown from './Countdown';

export default function Hero({ conference }) {
    return (
        <section id="beranda" className="border-b border-stone-200/70 bg-cream">
            <div className="container mx-auto px-4 py-16 text-center md:px-8 md:py-24">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-light px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#8C6718] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Call for Papers
                </span>

                <p className="mt-8 text-xs font-semibold tracking-[0.25em] text-stone-500 uppercase md:text-sm">
                    The 1st International Conference
                </p>

                <h1 className="mt-3 font-heading text-5xl font-extrabold tracking-tight text-stone-900 sm:text-6xl md:text-7xl">
                    ICEMIBS <span className="text-gold">2027</span>
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed font-medium text-stone-700 md:text-lg">
                    {conference.full_name}
                </p>

                {/* Event Meta */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm">
                    <p>
                        <span className="font-bold tracking-wide text-stone-900 uppercase">Tanggal </span>
                        <span className="text-stone-600">{conference.date}</span>
                    </p>
                    <p>
                        <span className="font-bold tracking-wide text-stone-900 uppercase">Tempat </span>
                        <span className="text-stone-600">{conference.venue}</span>
                    </p>
                    <p>
                        <span className="font-bold tracking-wide text-stone-900 uppercase">Format </span>
                        <span className="text-stone-600">
                            Hibrida ({conference.format_detail})
                        </span>
                    </p>
                </div>

                <div className="mt-10">
                    <Countdown target={conference.conference_start} />
                </div>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href={conference.register_url}
                        className="w-full rounded-full bg-gold px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-gold-hover sm:w-auto"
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
