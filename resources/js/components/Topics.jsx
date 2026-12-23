import SectionHeading from './SectionHeading';

export default function Topics({ conference }) {
    return (
        <section id="tema" className="scroll-mt-20 border-y border-stone-200/60 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    title="Tema & Sub-tema"
                    description="Abstrak dan makalah dapat diajukan pada salah satu sub-tema berikut."
                />

                <blockquote className="mx-auto max-w-3xl rounded-2xl border border-gold/30 bg-white p-6 text-center md:p-8">
                    <p className="text-sm font-semibold text-gold-deep">Tema Utama</p>
                    <p className="mt-2 font-heading text-base leading-snug font-semibold text-stone-900 md:text-lg">
                        {conference.theme}
                    </p>
                    <p className="mt-2 text-sm text-stone-500">{conference.theme_id}</p>
                </blockquote>

                <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
                    {conference.topics.map((topic) => (
                        <div
                            key={topic}
                            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-stone-200 bg-white px-4 py-3"
                        >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            <p className="min-w-0 text-sm leading-relaxed text-stone-600 [overflow-wrap:anywhere]">
                                {topic}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
