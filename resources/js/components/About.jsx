import SectionHeading from './SectionHeading';

export default function About({ conference }) {
    const info = [
        { label: 'Tanggal', value: conference.date },
        { label: 'Tempat', value: `${conference.venue} · ${conference.format_detail}` },
        { label: 'Penyelenggara', value: conference.organizer },
        { label: 'Website', value: conference.website },
    ];

    return (
        <section id="tentang" className="scroll-mt-20 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="min-w-0 lg:col-span-7">
                        <SectionHeading title="Apa itu ICEMIBS?" align="left" />

                        <div className="-mt-4 space-y-4 text-sm leading-relaxed break-words text-stone-600 md:text-base">
                            <p>
                                <strong className="font-semibold text-stone-900">
                                    ICEMIBS 2027
                                </strong>{' '}
                                adalah konferensi internasional perdana yang diselenggarakan oleh{' '}
                                {conference.institution}. Konferensi ini mempertemukan akademisi,
                                peneliti, pimpinan pesantren, mahasiswa, dan praktisi pendidikan dari
                                berbagai negara.
                            </p>
                            <p>
                                Peserta membahas transformasi manajemen pendidikan dan pesantren —
                                dari kepemimpinan, inovasi, tata kelola, hingga keberlanjutan
                                kelembagaan — untuk mewujudkan keunggulan pendidikan bertaraf global.
                            </p>
                        </div>
                    </div>

                    <aside className="min-w-0 lg:col-span-5">
                        <div className="rounded-2xl border border-white/10 bg-navy p-6 text-amber-50">
                            <h3 className="text-sm font-semibold text-gold">Informasi Konferensi</h3>
                            <dl className="mt-4 divide-y divide-white/10 text-sm">
                                {info.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                                    >
                                        <dt className="text-amber-100/60">{item.label}</dt>
                                        <dd className="font-medium text-white [overflow-wrap:anywhere] sm:text-right">
                                            {item.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
