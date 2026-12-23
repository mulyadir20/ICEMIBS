import SectionHeading from './SectionHeading';

export default function Activities({ conference }) {
    return (
        <section id="agenda" className="scroll-mt-20 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    title="Rangkaian Kegiatan Akademik"
                    description="ICEMIBS bukan sekadar konferensi — rangkaian kegiatan akademik internasional turut diselenggarakan."
                />

                <ol className="mx-auto max-w-4xl divide-y divide-stone-100 border-y border-stone-200">
                    {conference.activities.map((activity) => (
                        <li key={activity.title} className="py-5">
                            <h3 className="font-heading text-sm font-bold text-stone-900 md:text-base">
                                {activity.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-stone-500">
                                {activity.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
