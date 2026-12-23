import SectionHeading from './SectionHeading';

export default function Topics({ conference }) {
    return (
        <section id="tema" className="border-y border-stone-200/60 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Call for Papers"
                    title="Tema & Sub-tema"
                    description="Abstrak dan makalah dapat diajukan pada salah satu sub-tema berikut."
                />

                <blockquote className="mx-auto max-w-3xl rounded-2xl border border-gold/30 bg-white p-6 text-center md:p-8">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                        Main Theme
                    </p>
                    <p className="mt-3 font-heading text-base leading-snug font-semibold text-stone-900 md:text-lg">
                        {conference.theme}
                    </p>
                    <p className="mt-2 text-sm text-stone-500 italic">{conference.theme_id}</p>
                </blockquote>

                <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
                    {conference.topics.map((topic, index) => (
                        <div
                            key={topic}
                            className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3"
                        >
                            <span className="mt-0.5 font-heading text-xs font-bold text-gold">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className="text-sm leading-relaxed text-stone-600">{topic}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
