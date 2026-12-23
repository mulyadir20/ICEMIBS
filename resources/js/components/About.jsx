import SectionHeading from './SectionHeading';

export default function About({ conference }) {
    const stats = [
        { value: '2', label: 'Hari Konferensi' },
        { value: String(conference.topics.length), label: 'Topik Konferensi' },
        { value: String(conference.activities.length), label: 'Agenda Kegiatan' },
    ];

    return (
        <section id="tentang" className="relative overflow-hidden bg-white py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Text */}
                    <div className="lg:col-span-7">
                        <SectionHeading
                            eyebrow="Tentang Konferensi"
                            title="Apa itu ICEMIBS?"
                            align="left"
                        />

                        <div className="-mt-6 space-y-5 text-base leading-relaxed text-stone-600 md:text-lg">
                            <p>
                                <strong className="font-semibold text-stone-900">
                                    The 1st ICEMIBS 2027
                                </strong>{' '}
                                adalah konferensi internasional perdana yang diselenggarakan oleh{' '}
                                {conference.institution}. Konferensi ini mempertemukan akademisi,
                                peneliti, pimpinan pesantren, mahasiswa, dan praktisi pendidikan dari
                                berbagai negara.
                            </p>
                            <p>
                                Melalui konferensi ini, para peserta membahas transformasi manajemen
                                pendidikan dan pesantren — mulai dari kepemimpinan, inovasi, tata
                                kelola, hingga keberlanjutan kelembagaan — untuk mewujudkan
                                keunggulan pendidikan bertaraf global.
                            </p>

                            <div className="rounded-2xl border border-gold/30 bg-gold-light p-5">
                                <span className="text-[10px] font-bold tracking-widest text-[#8C6718] uppercase">
                                    Tema Konferensi
                                </span>
                                <p className="mt-1.5 font-medium text-stone-800 italic">
                                    &ldquo;{conference.theme_id}&rdquo;
                                </p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 text-left">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-stone-200/60 bg-cream p-3.5 shadow-sm"
                                >
                                    <p className="font-heading text-2xl font-bold text-stone-900 lg:text-3xl">
                                        {stat.value}
                                    </p>
                                    <p className="mt-0.5 text-xs font-medium text-stone-500">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="lg:col-span-5">
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-0 -rotate-1 scale-95 rounded-3xl bg-gradient-to-tr from-gold/25 to-amber-200/40 blur-2xl"></div>
                            <div className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-white p-3 shadow-xl">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                                    <img
                                        src="/photos/kampus-2.jpg"
                                        alt="Gedung kampus STIT Al Wafi Bogor"
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                                    <div className="absolute right-4 bottom-4 left-4 text-white">
                                        <p className="font-heading text-lg font-bold">
                                            {conference.organizer}
                                        </p>
                                        <p className="text-xs text-stone-300">
                                            {conference.tagline}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
