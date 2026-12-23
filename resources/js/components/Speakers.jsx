import SectionHeading from './SectionHeading';

function initialsOf(name) {
    return name
        .replace(
            /^(Prof\.|Dr\.|Assoc\.|Hj\.|H\.|Lc\.|LL\.M\.|M\.A\.|M\.Ag\.|S\.Ag\.|M\.Si\.|M\.Hum\.)\s*/g,
            '',
        )
        .split(/\s+/)
        .filter((word) => /^[A-Z]/.test(word))
        .slice(0, 2)
        .map((word) => word[0])
        .join('');
}

export default function Speakers({ conference }) {
    return (
        <section id="pembicara" className="bg-cream py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Speakers"
                    title="Pembicara ICEMIBS 2027"
                    description="Pertemuan akademisi dan pimpinan lembaga pendidikan Islam dari berbagai negara."
                />

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {conference.speakers.map((speaker) => (
                        <article
                            key={speaker.name}
                            className="group rounded-3xl border border-stone-200/80 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl"
                        >
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-hover font-heading text-2xl font-bold text-white shadow-lg shadow-gold/30">
                                {initialsOf(speaker.name)}
                            </div>

                            <span className="mt-4 block text-[10px] font-bold tracking-widest text-gold uppercase">
                                {speaker.role}
                            </span>
                            <h3 className="mt-1 font-heading text-sm leading-snug font-bold text-stone-900">
                                {speaker.name}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-stone-500">
                                {speaker.affiliation}
                            </p>
                            <p className="mt-3 text-xs font-semibold text-stone-400">
                                {speaker.flag} {speaker.country}
                            </p>

                            {!speaker.confirmed && (
                                <span className="mt-3 inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-semibold text-amber-700">
                                    Konfirmasi menyusul
                                </span>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
