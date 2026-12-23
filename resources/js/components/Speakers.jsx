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
        <section id="pembicara" className="border-y border-stone-200/60 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Pembicara"
                    title="Meet the Speakers"
                    description="Akademisi dan pimpinan lembaga pendidikan Islam dari berbagai negara."
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {conference.speakers.map((speaker) => (
                        <article
                            key={speaker.name}
                            className="rounded-2xl border border-stone-200 bg-white p-6 text-center"
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-light font-heading text-xl font-bold text-gold-hover">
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
                            <p className="mt-3 text-xs font-medium text-stone-400">
                                {speaker.flag} {speaker.country}
                            </p>

                            {!speaker.confirmed && (
                                <span className="mt-3 inline-block text-[10px] font-medium text-amber-600">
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
