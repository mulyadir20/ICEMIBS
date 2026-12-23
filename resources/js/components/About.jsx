import SectionHeading from './SectionHeading';

export default function About({ conference }) {
    const info = [
        { label: 'Tanggal', value: conference.date },
        { label: 'Tempat', value: `${conference.venue} · ${conference.format_detail}` },
        { label: 'Penyelenggara', value: conference.organizer },
        { label: 'Website', value: conference.website },
    ];

    return (
        <section id="tentang" className="bg-white py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <SectionHeading eyebrow="Tentang" title="ICEMIBS 2027" align="left" />

                        <div className="-mt-4 space-y-4 text-sm leading-relaxed text-stone-600 md:text-base">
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
                                Peserta membahas transformasi manajemen pendidikan dan pesantren —
                                dari kepemimpinan, inovasi, tata kelola, hingga keberlanjutan
                                kelembagaan — untuk mewujudkan keunggulan pendidikan bertaraf global.
                            </p>
                        </div>
                    </div>

                    <aside className="lg:col-span-5">
                        <div className="rounded-2xl border border-stone-200 bg-cream p-6">
                            <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
                                Informasi Konferensi
                            </h3>
                            <dl className="mt-4 divide-y divide-stone-200/80 text-sm">
                                {info.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex items-baseline justify-between gap-4 py-3"
                                    >
                                        <dt className="text-stone-500">{item.label}</dt>
                                        <dd className="text-right font-medium text-stone-800">
                                            {item.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </aside>
                </div>

                {/* Rangkaian kegiatan */}
                <div className="mt-14 border-t border-stone-200 pt-8">
                    <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
                        Rangkaian Kegiatan Akademik
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {conference.activities.map((activity) => (
                            <li
                                key={activity.title}
                                title={activity.description}
                                className="rounded-full border border-stone-200 bg-cream px-4 py-2 text-xs font-medium text-stone-600"
                            >
                                {activity.title}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
