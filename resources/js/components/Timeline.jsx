import SectionHeading from './SectionHeading';

export default function Timeline({ conference }) {
    return (
        <section id="tanggal-penting" className="bg-white py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Call for Papers"
                    title="Tanggal Penting"
                    description="Catat jadwalnya agar tidak tertinggal."
                />

                <ol className="mx-auto max-w-3xl divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200">
                    {conference.important_dates.map((item, index) => (
                        <li
                            key={item.label}
                            className={`flex items-center gap-4 px-5 py-4 ${
                                item.highlight ? 'bg-gold-light' : 'bg-white'
                            }`}
                        >
                            <span className="w-7 shrink-0 font-heading text-sm font-bold text-gold">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="flex-1 text-sm font-medium text-stone-800">
                                {item.label}
                            </span>
                            <span
                                className={`text-sm ${
                                    item.highlight ? 'font-bold text-gold-hover' : 'text-stone-500'
                                }`}
                            >
                                {item.date}
                            </span>
                        </li>
                    ))}
                </ol>

                <div className="mt-8 text-center">
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-light px-6 py-3 text-sm font-bold text-[#8C6718] transition-colors hover:bg-gold hover:text-white"
                    >
                        <ion-icon name="download-outline"></ion-icon>
                        Unduh Template Makalah
                    </a>
                </div>
            </div>
        </section>
    );
}
