import SectionHeading from './SectionHeading';

export default function Activities({ conference }) {
    return (
        <section id="agenda" className="bg-cream-muted/60 py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Agenda"
                    title="Konferensi & Kegiatan Akademik Kolaboratif"
                    description="ICEMIBS bukan sekadar konferensi — rangkaian kegiatan akademik internasional turut diselenggarakan."
                />

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {conference.activities.map((activity, index) => (
                        <article
                            key={activity.title}
                            className="group relative overflow-hidden rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-hover font-heading text-lg font-extrabold text-white shadow-md shadow-gold/30">
                                    {index + 1}
                                </span>
                                <span className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
                            </div>
                            <h3 className="font-heading text-base leading-snug font-bold text-stone-900">
                                {activity.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-stone-500">
                                {activity.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
