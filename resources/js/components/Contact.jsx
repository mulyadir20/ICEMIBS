import Phone from './Phone';
import SectionHeading from './SectionHeading';

export default function Contact({ conference }) {
    return (
        <section id="kontak" className="scroll-mt-20 bg-cream-muted py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    title="Narahubung"
                    description="Hubungi panitia untuk informasi seputar konferensi dan registrasi."
                />

                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                    {/* Contact persons */}
                    <div className="rounded-2xl border border-stone-200 bg-white p-6">
                        <h3 className="text-sm font-semibold text-gold-deep">
                            Contact Person
                        </h3>
                        <ul className="mt-4 divide-y divide-stone-100">
                            {conference.contacts.map((contact) => (
                                <li key={contact.name}>
                                    <a
                                        href={`https://wa.me/${contact.wa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
                                    >
                                        <span className="text-sm font-medium text-stone-700 group-hover:text-gold">
                                            {contact.name}
                                        </span>
                                        <span className="text-sm text-stone-500 group-hover:text-gold">
                                            <Phone value={contact.phone} />
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Information */}
                    <div className="rounded-2xl border border-stone-200 bg-white p-6">
                        <h3 className="text-sm font-semibold text-gold-deep">
                            Informasi
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-stone-600">
                            <li className="flex items-start gap-3">
                                <ion-icon name="globe-outline" class="mt-0.5 text-gold"></ion-icon>
                                <a
                                    href={conference.website_url}
                                    className="font-medium text-stone-800 hover:text-gold"
                                >
                                    {conference.website}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <ion-icon name="location-outline" class="mt-0.5 text-gold"></ion-icon>
                                <span>{conference.address}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <ion-icon name="calendar-outline" class="mt-0.5 text-gold"></ion-icon>
                                <span>
                                    {conference.date} · {conference.venue}
                                </span>
                            </li>
                        </ul>

                        <div className="mt-6 border-t border-stone-100 pt-4">
                            <p className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
                                Diselenggarakan oleh
                            </p>
                            <p className="mt-1 text-sm font-bold text-stone-900">
                                {conference.institution}
                            </p>
                            <p className="text-xs text-stone-500">{conference.tagline}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href={conference.register_url}
                        className="w-full rounded-full bg-gold px-8 py-3.5 text-center text-sm font-bold text-gold-dark transition-colors hover:bg-gold-dark hover:text-white sm:w-auto"
                    >
                        Registrasi Sekarang
                    </a>
                    <a
                        href={conference.paper_template}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-full border border-stone-300 bg-white px-8 py-3.5 text-center text-sm font-semibold text-stone-700 transition-colors hover:border-gold hover:text-gold sm:w-auto"
                    >
                        Template Makalah
                    </a>
                </div>
            </div>
        </section>
    );
}
