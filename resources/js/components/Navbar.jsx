import { useState } from 'react';

const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Pembicara', href: '#pembicara' },
    { name: 'Tanggal Penting', href: '#tanggal-penting' },
    { name: 'Tema', href: '#tema' },
    { name: 'Agenda', href: '#agenda' },
    { name: 'Registrasi', href: '#biaya' },
    { name: 'Kontak', href: '#kontak' },
];

export default function Navbar({ conference }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20 md:px-8">
                {/* Wordmark */}
                <a href="#beranda" className="flex items-center gap-2">
                    <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                        ICEMIBS
                    </span>
                    <span className="hidden rounded-md bg-gold px-2 py-0.5 text-[10px] font-bold tracking-wider text-navy sm:inline">
                        2027
                    </span>
                </a>

                {/* Desktop Menu */}
                <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-amber-50/80 transition-colors hover:text-gold"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div className="hidden lg:block">
                    <a
                        href={conference.register_url}
                        className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
                    >
                        Registrasi
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-expanded={isMenuOpen}
                    aria-label="Buka atau tutup menu navigasi"
                    className="flex h-10 w-10 items-center justify-center text-amber-50 lg:hidden"
                >
                    <ion-icon
                        name={isMenuOpen ? 'close' : 'menu'}
                        class="text-2xl"
                    ></ion-icon>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="border-t border-white/10 bg-navy lg:hidden">
                    <nav
                        className="container mx-auto flex flex-col px-4 py-3"
                        aria-label="Navigasi mobile"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="border-b border-white/10 py-3 text-sm font-medium text-amber-50/80 transition-colors hover:text-gold"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href={conference.register_url}
                            onClick={() => setIsMenuOpen(false)}
                            className="mt-4 mb-2 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-white"
                        >
                            Registrasi
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
