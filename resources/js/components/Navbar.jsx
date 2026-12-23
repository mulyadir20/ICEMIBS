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
        <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-cream/90 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20 md:px-8">
                {/* Wordmark */}
                <a href="#beranda" className="flex items-center gap-2">
                    <span className="font-heading text-xl font-extrabold tracking-tight text-stone-900">
                        ICEMIBS
                    </span>
                    <span className="hidden rounded-md bg-gold px-2 py-0.5 text-[10px] font-bold tracking-wider text-gold-dark sm:inline">
                        2027
                    </span>
                </a>

                {/* Desktop Menu */}
                <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-stone-600 transition-colors hover:text-gold"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div className="hidden lg:block">
                    <a
                        href={conference.register_url}
                        className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-gold-dark transition-colors hover:bg-gold-dark hover:text-white"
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
                    className="flex h-10 w-10 items-center justify-center text-stone-800 lg:hidden"
                >
                    <ion-icon
                        name={isMenuOpen ? 'close' : 'menu'}
                        class="text-2xl"
                    ></ion-icon>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="border-t border-stone-200 bg-white lg:hidden">
                    <nav
                        className="container mx-auto flex flex-col px-4 py-3"
                        aria-label="Navigasi mobile"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="border-b border-stone-100 py-3 text-sm font-medium text-stone-700 transition-colors hover:text-gold"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href={conference.register_url}
                            onClick={() => setIsMenuOpen(false)}
                            className="mt-4 mb-2 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-gold-dark transition-colors hover:bg-gold-dark hover:text-white"
                        >
                            Registrasi
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
