export default function Speakers({ conference }) {
    return (
        <section id="pembicara" className="scroll-mt-20 bg-white py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="max-w-2xl">
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
                        Pembicara
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone-500 md:text-base">
                        Akademisi dan pimpinan lembaga pendidikan Islam dari berbagai negara.
                    </p>
                </div>

                <div className="mt-10 border-t border-stone-200">
                    {conference.speakers.map((speaker) => (
                        <article
                            key={speaker.name}
                            className="grid gap-1 border-b border-stone-200 py-5 sm:grid-cols-[9rem_1fr_6rem] sm:items-baseline sm:gap-6"
                        >
                            <span className="text-sm font-semibold text-gold-deep">
                                {speaker.role}
                            </span>
                            <div>
                                <h3 className="font-heading text-base font-bold text-stone-900">
                                    {speaker.name}
                                </h3>
                                <p className="mt-0.5 text-sm text-stone-500">
                                    {speaker.affiliation}
                                </p>
                            </div>
                            <span className="text-sm text-stone-400 sm:text-right">
                                {speaker.flag} {speaker.country}
                            </span>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
