import Phone from './Phone';

export default function Footer({ conference, t }) {
    return (
        <footer
            id="kontak"
            className="scroll-mt-28 bg-navy text-amber-100/70"
        >
            <div className="border-t border-white/10">
                <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
                    {/* Brand */}
                    <div>
                        <img
                            src="/logo-stit-al-wafi.png"
                            alt="Logo Sekolah Tinggi Ilmu Tarbiyah Al Wafi Bogor"
                            width="905"
                            height="874"
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-44"
                        />
                        <div className="mt-5 flex items-center gap-2">
                            <span className="font-heading text-lg font-extrabold text-white">
                                ICEMIBS
                            </span>
                            <span className="rounded-md bg-gold px-2 py-0.5 text-[10px] font-bold text-navy">
                                2027
                            </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed">{conference.full_name}</p>
                        <p className="mt-3 text-xs">
                            {conference.date} · {conference.venue}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-gold">
                            {t.quickLinks}
                        </h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            {t.links.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="transition-colors hover:text-gold"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-semibold text-gold">
                            {t.contact}
                        </h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            {conference.contacts.map((contact) => (
                                <li key={contact.name}>
                                    <a
                                        href={`https://wa.me/${contact.wa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transition-colors hover:text-gold"
                                    >
                                        {contact.name} · <Phone value={contact.phone} />
                                    </a>
                                </li>
                            ))}
                            <li className="pt-2 text-xs leading-relaxed">{conference.address}</li>
                            <li>
                                <a
                                    href={conference.website_url}
                                    className="text-xs transition-colors hover:text-gold"
                                >
                                    {conference.website}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 py-6 text-center text-xs">
                    © {new Date().getFullYear()} {conference.organizer}. {t.copyright}
                </div>
            </div>
        </footer>
    );
}
