export default function Contact({ conference }) {
    return (
        <section id="kontak" className="bg-cream py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                {/* CTA Banner */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gold-dark via-[#2B1F0E] to-[#1A1408] px-6 py-14 text-center shadow-2xl md:px-12 md:py-16">
                    <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] opacity-10 [background-size:24px_24px]" />

                    <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest text-gold uppercase backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                            Register Now
                        </span>
                        <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl leading-tight font-extrabold text-white md:text-4xl">
                            Siap bergabung di ICEMIBS 2027?
                        </h2>
                        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-amber-100/70 md:text-base">
                            Kirim abstrak terbaik Anda dan jadi bagian dari forum internasional
                            manajemen pendidikan dan pesantren.
                        </p>

                        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                            <a
                                href={conference.register_url}
                                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-hover px-8 py-3.5 font-bold text-white shadow-lg shadow-gold/30 transition-all hover:-translate-y-0.5 sm:w-auto"
                            >
                                Daftar Sekarang
                                <ion-icon
                                    name="arrow-forward"
                                    class="transition-transform group-hover:translate-x-1"
                                ></ion-icon>
                            </a>
                            <a
                                href={conference.paper_template}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:w-auto"
                            >
                                <ion-icon name="document-text-outline"></ion-icon>
                                Template Makalah
                            </a>
                        </div>
                    </div>
                </div>

                {/* Contact persons & info */}
                <div className="mt-14 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <h3 className="font-heading text-xl font-bold text-stone-900">Narahubung</h3>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {conference.contacts.map((contact) => (
                                <a
                                    key={contact.name}
                                    href={`https://wa.me/${contact.wa}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-all hover:border-emerald-300 hover:shadow-md"
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                                        <ion-icon name="logo-whatsapp"></ion-icon>
                                    </span>
                                    <span>
                                        <span className="block text-sm font-bold text-stone-900">
                                            {contact.name}
                                        </span>
                                        <span className="block text-xs text-stone-500">
                                            {contact.phone}
                                        </span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <h3 className="font-heading text-xl font-bold text-stone-900">Informasi</h3>
                        <div className="mt-4 space-y-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
                            <p className="flex items-start gap-3 text-stone-600">
                                <ion-icon name="globe-outline" class="mt-0.5 text-gold"></ion-icon>
                                <span>
                                    <a
                                        href={conference.website_url}
                                        className="font-semibold text-stone-800 hover:text-gold"
                                    >
                                        {conference.website}
                                    </a>
                                </span>
                            </p>
                            <p className="flex items-start gap-3 text-stone-600">
                                <ion-icon name="location-outline" class="mt-0.5 text-gold"></ion-icon>
                                <span>{conference.address}</span>
                            </p>
                            <p className="flex items-start gap-3 text-stone-600">
                                <ion-icon name="calendar-outline" class="mt-0.5 text-gold"></ion-icon>
                                <span>
                                    {conference.date} · {conference.venue}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Organizer */}
                <div className="mt-14 flex flex-col items-center justify-center gap-4 rounded-3xl border border-stone-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:text-left">
                    <img src="/stit.png" alt="Logo STIT Al Wafi Bogor" className="h-14 w-14 object-contain" />
                    <div>
                        <p className="text-[10px] font-bold tracking-widest text-gold uppercase">
                            Diselenggarakan oleh
                        </p>
                        <p className="font-heading text-lg font-bold text-stone-900">
                            {conference.institution}
                        </p>
                        <p className="text-sm text-stone-500">
                            {conference.tagline} · {conference.venue}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
