export default function Topics({ conference, t }) {
    return (
        <section
            id="tema"
            className="page-batik relative z-10 -mt-10 scroll-mt-28 overflow-hidden rounded-t-[2.5rem] py-20 text-amber-50 shadow-[0_-26px_60px_-30px_rgba(5,15,35,0.95)] md:-mt-14 md:rounded-t-[4rem] md:py-24"
        >
            {/* Garis emas halus di tepi lembar section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto h-[3px] w-[min(86%,52rem)] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent"
            />

            <div className="container relative mx-auto px-4 md:px-8">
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
                        {t.description.replace('{count}', conference.topics.length)}
                    </p>
                </div>

                <ol className="relative mx-auto mt-12 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {conference.topics.map((topic, index) => (
                        <li
                            key={topic}
                            className="flex items-start gap-3 rounded-2xl border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.05] px-4 py-3.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_18px_32px_-24px_rgba(2,10,25,0.9)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 hover:border-gold/45 motion-safe:hover:-translate-y-0.5"
                        >
                            <span
                                aria-hidden="true"
                                className="mt-px w-5 shrink-0 font-heading text-xs font-bold tracking-wider whitespace-nowrap text-gold tabular-nums"
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm leading-snug font-medium text-amber-50/90">
                                {topic}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
