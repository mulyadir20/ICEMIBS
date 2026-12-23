import SectionHeading from './SectionHeading';

export default function Timeline({ conference }) {
    return (
        <section id="tanggal-penting" className="bg-cream py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Call for Papers"
                    title="Tanggal Penting"
                    description="Catat jadwalnya agar tidak tertinggal."
                />

                <ol className="mx-auto max-w-3xl space-y-3">
                    {conference.important_dates.map((item, index) => (
                        <li
                            key={item.label}
                            className={`flex flex-col gap-2 rounded-2xl border p-4 shadow-sm transition-all sm:flex-row sm:items-center sm:gap-4 sm:p-5 ${
                                item.highlight
                                    ? 'border-gold/60 bg-gradient-to-r from-gold-light to-white'
                                    : 'border-stone-200 bg-white hover:border-gold/30'
                            }`}
                        >
                            <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-extrabold ${
                                    item.highlight
                                        ? 'bg-gradient-to-br from-gold to-gold-hover text-white shadow-md shadow-gold/30'
                                        : 'bg-cream-muted text-[#8C6718]'
                                }`}
                            >
                                {index + 1}
                            </span>
                            <span className="flex-1 font-semibold text-stone-900">
                                {item.label}
                            </span>
                            <span
                                className={`inline-flex items-center gap-2 text-sm font-bold ${
                                    item.highlight ? 'text-gold-hover' : 'text-stone-600'
                                }`}
                            >
                                <ion-icon name="calendar-outline" class="text-gold"></ion-icon>
                                {item.date}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
