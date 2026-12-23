const quickLinks = [
    { name: 'Tentang', href: '#tentang' },
    { name: 'Pembicara', href: '#pembicara' },
    { name: 'Tanggal Penting', href: '#tanggal-penting' },
    { name: 'Topik', href: '#tema' },
    { name: 'Biaya Registrasi', href: '#biaya' },
    { name: 'Kontak', href: '#kontak' },
];

export default function Footer({ conference }) {
    const callCenter = conference.contacts.at(-1);

    return (
        <footer id="footer" className="border-t border-amber-900/30 bg-[#1A1408] pt-20 pb-10 text-stone-300">
            <div className="container mx-auto px-4">
                <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="relative h-14 w-14">
                                <img
                                    src="/stit.png"
                                    alt="Logo STIT Al Wafi Bogor"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading text-xl font-bold text-white">
                                    ICEMIBS 2027
                                </span>
                                <span className="text-xs font-semibold tracking-wider text-gold">
                                    STIT AL WAFI BOGOR
                                </span>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed text-stone-300">
                            {conference.full_name}. Mengangkat{" "}
                            <em className="text-amber-200/80">{conference.theme_id}</em>.
                        </p>
                        <p className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-amber-200/80">
                            {conference.date} · {conference.venue}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="relative mb-6 inline-block font-bold text-lg text-white after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-10 after:bg-gold after:content-['']">
                            Tautan Cepat
                        </h4>
                        <ul className="space-y-3 text-stone-300">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 transition-colors hover:text-gold"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-gold/50 transition-all group-hover:w-3 group-hover:bg-gold" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="relative mb-6 inline-block font-bold text-lg text-white after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-10 after:bg-gold after:content-['']">
                            Kontak
                        </h4>
                        <ul className="space-y-4 text-stone-300">
                            {conference.contacts.map((contact) => (
                                <li key={contact.name} className="flex items-start gap-3">
                                    <ion-icon
                                        name="logo-whatsapp"
                                        class="mt-1 text-xl text-emerald-400"
                                    ></ion-icon>
                                    <div>
                                        <p className="text-xs font-medium text-amber-200/80">
                                            {contact.name}
                                        </p>
                                        <a
                                            href={`https://wa.me/${contact.wa}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block font-medium text-white transition-colors hover:text-gold"
                                        >
                                            {contact.phone}
                                        </a>
                                    </div>
                                </li>
                            ))}
                            <li className="flex items-start gap-3">
                                <ion-icon name="globe" class="mt-1 text-xl text-gold"></ion-icon>
                                <div>
                                    <p className="text-xs text-stone-400">Website Resmi</p>
                                    <a
                                        href={conference.website_url}
                                        className="transition-colors hover:text-gold"
                                    >
                                        {conference.website}
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Address */}
                    <div>
                        <h4 className="relative mb-6 inline-block font-bold text-lg text-white after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-10 after:bg-gold after:content-['']">
                            Sekretariat
                        </h4>
                        <div className="flex items-start gap-3 text-stone-300">
                            <ion-icon
                                name="business"
                                class="mt-1 flex-shrink-0 text-xl text-gold"
                            ></ion-icon>
                            <div>
                                <p className="mb-1 font-bold text-white">
                                    {conference.organizer}
                                </p>
                                <p className="text-sm leading-relaxed">{conference.address}</p>
                            </div>
                        </div>
                        <a
                            href={conference.paper_template}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-amber-200/90 transition-colors hover:border-gold/50 hover:text-gold"
                        >
                            <ion-icon name="document-text-outline"></ion-icon>
                            Template Makalah
                        </a>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-sm text-stone-400">
                    <p>
                        © {new Date().getFullYear()} {conference.organizer}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
