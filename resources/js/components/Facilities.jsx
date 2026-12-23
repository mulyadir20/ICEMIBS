import SectionHeading from './SectionHeading';

export default function Facilities({ conference }) {
    return (
        <section id="fasilitas" className="bg-cream-muted/60 py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Benefits"
                    title="Fasilitas & Peluang Publikasi"
                    description="Yang peserta dapatkan dengan bergabung di ICEMIBS 2027."
                />

                <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
                    {/* Fasilitas */}
                    <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-xl text-gold">
                                <ion-icon name="ribbon-outline"></ion-icon>
                            </span>
                            <h3 className="font-heading text-lg font-bold text-stone-900">
                                Fasilitas Peserta
                            </h3>
                        </div>
                        <ul className="mt-5 space-y-3">
                            {conference.facilities.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-stone-600">
                                    <ion-icon
                                        name="checkmark-circle"
                                        class="mt-0.5 text-base text-emerald-600"
                                    ></ion-icon>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Publikasi */}
                    <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-xl text-gold">
                                <ion-icon name="journal-outline"></ion-icon>
                            </span>
                            <h3 className="font-heading text-lg font-bold text-stone-900">
                                Peluang Publikasi
                            </h3>
                        </div>
                        <ul className="mt-5 space-y-3">
                            {conference.publication_opportunities.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-stone-600">
                                    <ion-icon
                                        name="document-text"
                                        class="mt-0.5 text-base text-gold"
                                    ></ion-icon>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <a
                            href={conference.paper_template}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-light px-5 py-2.5 text-sm font-bold text-[#8C6718] transition-colors hover:bg-gold hover:text-white"
                        >
                            <ion-icon name="download-outline"></ion-icon>
                            Unduh Template Makalah
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
