import SectionHeading from './SectionHeading';

export default function Timeline({ conference }) {
    return (
        <section id="tanggal-penting" className="scroll-mt-20 bg-cream-muted py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    title="Tanggal Penting"
                    description="Catat jadwalnya agar tidak tertinggal."
                />

                <ol className="mx-auto max-w-3xl divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200">
                    {conference.important_dates.map((item) => (
                        <li
                            key={item.label}
                            className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 ${
                                item.highlight ? 'bg-gold-light' : 'bg-white'
                            }`}
                        >
                            <span
                                className={`text-sm font-semibold sm:w-44 sm:shrink-0 ${
                                    item.highlight ? 'text-gold-deep' : 'text-stone-500'
                                }`}
                            >
                                {item.date}
                            </span>
                            <span
                                className={`text-sm ${
                                    item.highlight
                                        ? 'font-bold text-stone-900'
                                        : 'font-medium text-stone-800'
                                }`}
                            >
                                {item.label}
                            </span>
                        </li>
                    ))}
                </ol>

                <div className="mt-8 text-center">
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-light px-6 py-3 text-sm font-bold text-gold-dark transition-colors hover:bg-gold hover:text-white"
                    >
                        <ion-icon name="download-outline"></ion-icon>
                        Unduh Template Makalah
                    </a>
                </div>
            </div>
        </section>
    );
}
