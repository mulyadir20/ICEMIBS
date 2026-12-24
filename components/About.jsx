export default function About({ conference, t }) {
    return (
        <section
            id="tentang"
            className="relative z-10 scroll-mt-28 px-3 pb-3 md:px-6 md:pb-4"
        >
            {/* Panel krem mengambang di atas kanvas batik */}
            <div className="relative -mt-10 rounded-[2.25rem] bg-cream py-20 shadow-[0_-24px_54px_-32px_rgba(2,10,25,0.9),inset_0_1px_0_rgba(255,255,255,0.7),0_34px_66px_-34px_rgba(2,10,25,0.95)] md:-mt-14 md:rounded-[3.5rem] md:py-24">
                {/* Garis emas halus di tepi panel */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[3px] w-[min(86%,52rem)] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent"
                />

                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
                        {/* Foto kampus */}
                        <figure className="relative mx-auto w-full max-w-xl lg:max-w-none">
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

                            <figcaption className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-gold/35 bg-navy px-4 py-3 text-amber-50 shadow-[0_16px_32px_-16px_rgba(5,15,35,0.85)] sm:right-6 sm:px-5">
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
        </section>
    );
}
