import SectionHeading from './SectionHeading';

export default function Topics({ conference }) {
    return (
        <section id="tema" className="relative overflow-hidden bg-white py-20 md:py-28">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="container relative mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Call for Papers"
                    title="Topik Konferensi"
                    description="Abstrak dan makalah dapat diajukan pada salah satu topik berikut."
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {conference.topics.map((topic, index) => (
                        <div
                            key={topic}
                            className="group flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-cream/60 p-5 transition-all duration-300 hover:border-gold/50 hover:bg-gold-light"
                        >
                            <span className="font-heading text-sm font-extrabold text-gold/70 transition-colors group-hover:text-gold">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className="text-sm leading-relaxed font-medium text-stone-700 group-hover:text-stone-900">
                                {topic}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
