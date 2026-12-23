import Countdown from './Countdown';

export default function Hero({ conference }) {
    return (
        <section
            id="beranda"
            className="relative flex min-h-[92vh] items-center overflow-hidden bg-cream pt-32 pb-20 md:pt-40"
        >
            {/* Background Architecture & Atmospheric Overlay */}
            <div className="pointer-events-none absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-[0.07] mix-blend-multiply"
                    style={{ backgroundImage: "url('/photos/hero-kampus.jpg')" }}
                />

                {/* Gradient Masks */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#F5EFE6]/90 via-[#FAF8F5]/95 to-[#FAF8F5]" />

                {/* Ambient Golden Light Orbs */}
                <div className="absolute -top-24 left-1/4 h-[500px] w-[500px] rounded-full bg-[#C5A059]/15 blur-[120px]" />
                <div className="absolute top-1/2 -right-24 h-[450px] w-[450px] rounded-full bg-amber-200/25 blur-[100px]" />
                <div className="absolute bottom-0 left-10 h-[350px] w-[350px] rounded-full bg-gold/10 blur-[90px]" />

                {/* Delicate Grid Texture */}
                <div className="absolute inset-0 bg-[radial-gradient(#3A2B14_1px,transparent_1px)] opacity-[0.03] [background-size:24px_24px]" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
                    {/* Left Column: Headlines & Call-to-Actions */}
                    <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#8C6718] shadow-sm shadow-gold/10 backdrop-blur-md md:text-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75"></span>
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold"></span>
                            </span>
                            <span>Call for Papers · {conference.edition}</span>
                        </div>

                        {/* Main Title */}
                        <h1 className="font-heading text-4xl leading-[1.15] font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
                            The 1st{' '}
                            <span className="bg-gradient-to-r from-[#9E7A27] via-gold to-[#B8860B] bg-clip-text font-serif text-transparent italic">
                                ICEMIBS
                            </span>{' '}
                            2027
                        </h1>

                        <p className="mx-auto max-w-2xl text-base leading-relaxed font-medium text-stone-700 md:text-lg lg:mx-0 lg:text-xl">
                            {conference.full_name}
                        </p>

                        {/* Theme Card */}
                        <div className="mx-auto max-w-2xl rounded-r-2xl border-l-4 border-gold bg-white/70 p-4 text-left shadow-sm backdrop-blur-sm lg:mx-0">
                            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">
                                Conference Theme
                            </span>
                            <p className="mt-1 text-sm leading-relaxed text-stone-700 italic md:text-base">
                                &ldquo;{conference.theme}&rdquo;
                            </p>
                        </div>

                        {/* Event Meta */}
                        <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold text-stone-700 sm:gap-3 sm:text-sm lg:justify-start">
                            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
                                <ion-icon name="calendar" class="text-base text-gold"></ion-icon>
                                {conference.date}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
                                <ion-icon name="location" class="text-base text-gold"></ion-icon>
                                {conference.venue}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
                                <ion-icon name="videocam" class="text-base text-gold"></ion-icon>
                                {conference.format_detail}
                            </span>
                        </div>

                        {/* CTA Action Buttons */}
                        <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
                            <a
                                href={conference.register_url}
                                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold via-[#C5A059] to-gold-hover px-8 py-4 text-base font-bold text-white shadow-lg shadow-gold/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/50"
                            >
                                <span>Daftar Sekarang</span>
                                <ion-icon
                                    name="arrow-forward-outline"
                                    class="text-lg transition-transform group-hover:translate-x-1.5"
                                ></ion-icon>
                            </a>

                            <a
                                href={conference.paper_template}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white/90 px-8 py-4 text-base font-semibold text-stone-800 shadow-sm backdrop-blur-md transition-all hover:border-gold hover:bg-white hover:text-[#9E7A27]"
                            >
                                <ion-icon name="document-text-outline" class="text-xl text-gold"></ion-icon>
                                <span>Unduh Template</span>
                            </a>
                        </div>

                        {/* Countdown */}
                        <div className="mx-auto max-w-xl border-t border-stone-200/80 pt-8 text-left lg:mx-0">
                            <Countdown target={conference.conference_start} />
                        </div>
                    </div>

                    {/* Right Column: Visual Showcase Card */}
                    <div className="relative px-2 pt-6 pb-8 sm:px-4 lg:col-span-5">
                        {/* Glow Behind Card */}
                        <div className="pointer-events-none absolute inset-0 scale-95 rotate-1 rounded-3xl bg-gradient-to-tr from-gold/30 to-amber-200/40 blur-2xl"></div>

                        <div className="relative rounded-3xl border border-stone-200/80 bg-white p-3 shadow-2xl sm:p-4">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100 shadow-inner sm:aspect-[16/11]">
                                <img
                                    src="/photos/hero-kampus.jpg"
                                    alt="Kampus STIT Al Wafi Bogor"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent"></div>

                                <div className="absolute right-4 bottom-4 left-4 z-10 text-white">
                                    <span className="mb-1.5 inline-block rounded-lg bg-gold px-3 py-1 text-xs font-bold tracking-wider text-stone-950 uppercase shadow-sm">
                                        {conference.organizer}
                                    </span>
                                    <p className="font-heading text-lg leading-snug font-bold text-white drop-shadow-md sm:text-xl">
                                        {conference.institution}
                                    </p>
                                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-stone-300">
                                        <ion-icon name="location" class="text-sm text-gold"></ion-icon>
                                        <span>{conference.venue}</span>
                                    </p>
                                </div>
                            </div>

                            {/* Floating Badge: Date */}
                            <div className="animate-float absolute -top-5 -left-2 z-20 flex items-center gap-3 rounded-2xl border-2 border-gold/40 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:-top-6 sm:-left-6 sm:gap-3.5 sm:px-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/15 text-2xl text-gold shadow-inner sm:h-12 sm:w-12 sm:text-3xl">
                                    <ion-icon name="calendar"></ion-icon>
                                </div>
                                <div>
                                    <span className="block text-[10px] font-bold tracking-wider text-[#8C6718] uppercase sm:text-[11px]">
                                        Tanggal
                                    </span>
                                    <span className="block text-xs leading-tight font-extrabold text-stone-900 sm:text-sm md:text-base">
                                        {conference.date}
                                    </span>
                                </div>
                            </div>

                            {/* Floating Badge: Hybrid */}
                            <div className="animate-float-delayed absolute -right-2 -bottom-5 z-20 flex items-center gap-3 rounded-2xl border-2 border-emerald-500/40 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:-right-6 sm:-bottom-6 sm:gap-3.5 sm:px-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50 text-2xl text-emerald-600 shadow-inner sm:h-12 sm:w-12 sm:text-3xl">
                                    <ion-icon name="globe"></ion-icon>
                                </div>
                                <div>
                                    <span className="block text-[10px] font-bold tracking-wider text-emerald-700 uppercase sm:text-[11px]">
                                        Format
                                    </span>
                                    <span className="block text-xs leading-tight font-extrabold text-stone-900 sm:text-sm md:text-base">
                                        Hibrida · Offline & Online
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
