import { useEffect, useState } from 'react';

const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Pembicara', href: '#pembicara' },
    { name: 'Tanggal Penting', href: '#tanggal-penting' },
    { name: 'Tema', href: '#tema' },
    { name: 'Biaya', href: '#biaya' },
    { name: 'Kontak', href: '#kontak' },
];

export default function Navbar({ conference }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const callCenter = conference.contacts.at(-1);

    return (
        <header className="fixed z-50 w-full transition-all duration-300">
            {/* Top Contact Bar */}
            <div className="hidden border-b border-amber-900/30 bg-gold-dark px-4 py-1.5 text-xs text-amber-100/90 md:block">
                <div className="container mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <a
                            href={`https://wa.me/${callCenter.wa}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 font-medium transition-colors hover:text-gold"
                        >
                            <ion-icon name="logo-whatsapp" class="text-sm text-emerald-400"></ion-icon>
                            <span>Call Center: {callCenter.phone}</span>
                        </a>
                        <span className="flex items-center gap-1.5">
                            <ion-icon name="link" class="text-gold"></ion-icon>
                            <span>{conference.website}</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-amber-200/70">
                            <ion-icon name="location" class="text-gold"></ion-icon>
                            <span>{conference.venue}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium">
                        <ion-icon name="calendar" class="text-gold"></ion-icon>
                        <span className="font-semibold text-gold">{conference.date}</span>
                        <span className="text-amber-200/60">•</span>
                        <span>{conference.format}</span>
                    </div>
                </div>
            </div>

            <nav
                className={`relative z-40 w-full transition-all duration-300 ${
                    isScrolled
                        ? 'border-b border-stone-200/80 bg-white/95 shadow-md backdrop-blur-md'
                        : 'border-b border-stone-200/60 bg-cream/90 backdrop-blur-sm'
                }`}
            >
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex h-16 items-center justify-between md:h-20">
                        {/* Logo */}
                        <a href="#beranda" className="group flex items-center gap-3">
                            <div className="relative h-10 w-10 overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-105 md:h-12 md:w-12">
                                <img
                                    src="/stit.png"
                                    alt="Logo STIT Al Wafi Bogor"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading text-base leading-tight font-bold tracking-wide text-stone-900 md:text-lg">
                                    ICEMIBS 2027
                                </span>
                                <span className="text-[10px] font-semibold tracking-widest text-gold uppercase md:text-xs">
                                    STIT Al Wafi Bogor
                                </span>
                            </div>
                        </a>

                        {/* Desktop Menu */}
                        <div className="hidden items-center gap-1 lg:flex">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="group relative rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-all duration-200 hover:bg-stone-100/80 hover:text-gold"
                                >
                                    <span className="relative z-10">{link.name}</span>
                                </a>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="hidden lg:block">
                            <a
                                href={conference.register_url}
                                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold to-gold-hover px-6 py-2.5 font-semibold text-white shadow-md shadow-gold/25 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gold/40"
                            >
                                <span className="relative z-10 text-sm font-bold">Daftar Sekarang</span>
                                <ion-icon
                                    name="arrow-forward"
                                    class="relative z-10 text-sm transition-transform group-hover:translate-x-1"
                                ></ion-icon>
                            </a>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-expanded={isMenuOpen}
                            aria-label="Buka atau tutup menu navigasi"
                            className="relative flex h-10 w-10 items-center justify-center text-stone-800 transition-colors hover:text-gold lg:hidden"
                        >
                            <div className="relative h-5 w-6">
                                <span
                                    className={`absolute top-0 left-0 h-0.5 w-full bg-current transition-all duration-300 ${isMenuOpen ? 'top-2.5 rotate-45' : ''}`}
                                />
                                <span
                                    className={`absolute top-2.5 left-0 h-0.5 w-full bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
                                />
                                <span
                                    className={`absolute top-5 left-0 h-0.5 w-full bg-current transition-all duration-300 ${isMenuOpen ? 'top-2.5 -rotate-45' : ''}`}
                                />
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-x-0 top-16 bottom-0 z-30 bg-white/98 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
                    isMenuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
                }`}
                aria-hidden={!isMenuOpen}
            >
                <div className="h-full overflow-y-auto">
                    <div className="container mx-auto px-6 py-8">
                        <div className="space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block border-b border-stone-100 px-4 py-4 font-semibold text-stone-800 transition-colors hover:text-gold"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        <div className="mt-8 space-y-3 border-t border-stone-200 pt-6">
                            <a
                                href={conference.register_url}
                                onClick={() => setIsMenuOpen(false)}
                                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-hover px-6 py-3.5 font-bold text-white shadow-xl shadow-gold/20"
                            >
                                <span>Daftar Sekarang</span>
                                <ion-icon
                                    name="arrow-forward"
                                    class="text-lg transition-transform group-hover:translate-x-1"
                                ></ion-icon>
                            </a>

                            <a
                                href={`https://wa.me/${callCenter.wa}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-emerald-700"
                            >
                                <ion-icon name="logo-whatsapp" class="text-lg"></ion-icon>
                                <span>Chat: {callCenter.phone}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
