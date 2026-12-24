function getInitials(name) {
    return name
        .split(' ')
        .filter((word) => /^[A-ZÀ-Ý]/.test(word) && !word.includes('.'))
        .slice(0, 2)
        .map((word) => word[0])
        .join('');
}

export default function Speakers({ conference, t }) {
    return (
        <section
            id="pembicara"
            className="relative scroll-mt-28 px-4 pt-16 pb-24 text-amber-50 md:px-8 md:pt-20 md:pb-28"
        >
            <div className="container relative mx-auto">
                {/* Selubung gelap lembut di belakang judul agar teks terbaca di atas batik */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-6 mx-auto h-80 max-w-4xl bg-[radial-gradient(closest-side,rgba(5,15,35,0.62),transparent)]"
                />
                <div className="relative mx-auto max-w-2xl text-center">
                    <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase [text-shadow:0_1px_8px_rgba(5,15,35,0.85)]">
                        {t.eyebrow}
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white [text-shadow:0_1px_2px_rgba(5,15,35,0.75),0_2px_18px_rgba(5,15,35,0.85)] md:text-3xl lg:text-4xl">
                        {t.title}
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed font-medium text-amber-50 [text-shadow:0_1px_2px_rgba(5,15,35,0.9),0_2px_14px_rgba(5,15,35,0.9)] md:text-lg">
                        {t.description}
                    </p>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-6">
                    {conference.speakers.map((speaker) => (
                        <article
                            key={speaker.name}
                            className="group flex w-full flex-col items-center rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.05] px-6 pt-7 pb-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_26px_50px_-28px_rgba(2,10,25,0.9)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 hover:border-gold/45 motion-safe:hover:-translate-y-1 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                        >
                            {/* Foto bulat dengan cincin emas */}
                            <div className="rounded-full bg-gradient-to-b from-[#EAD3A5] via-gold to-gold-hover p-[3px] shadow-[0_14px_28px_-14px_rgba(197,160,89,0.8)]">
                                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-navy-soft ring-2 ring-navy/50 md:h-32 md:w-32">
                                    {speaker.photo ? (
                                        <img
                                            src={speaker.photo}
                                            alt={speaker.name}
                                            width="128"
                                            height="128"
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.05]"
                                        />
                                    ) : (
                                        <span
                                            aria-hidden="true"
                                            className="font-heading text-3xl font-bold text-gold"
                                        >
                                            {getInitials(speaker.name)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <span className="mt-4 inline-flex items-center rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#EAD3A5] uppercase backdrop-blur-sm">
                                {speaker.role}
                            </span>

                            <h3 className="mt-3 font-heading text-base leading-snug font-bold text-white [text-shadow:0_1px_2px_rgba(5,15,35,0.55)]">
                                {speaker.name}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-amber-50/75">
                                {speaker.affiliation}
                            </p>

                            <div className="mt-auto w-full pt-4">
                                <div className="flex w-full items-center justify-center gap-1.5 border-t border-white/10 pt-3 text-xs font-medium text-amber-100/70">
                                    <span aria-hidden="true">{speaker.flag}</span>
                                    <span>{speaker.country}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {t.photoNote && (
                    <p className="mt-7 text-center text-[11px] tracking-wide text-amber-50/45">
                        {t.photoNote}
                    </p>
                )}
            </div>
        </section>
    );
}
