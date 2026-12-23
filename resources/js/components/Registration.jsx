function Price({ value }) {
    const [currency, ...amount] = value.split(' ');

    return (
        <>
            {currency} <span className="whitespace-nowrap">{amount.join(' ')}</span>
        </>
    );
}

function PlainList({ items }) {
    return (
        <ul className="mt-4">
            {items.map((item) => (
                <li
                    key={item}
                    className="border-b border-stone-200/80 py-2 text-sm leading-relaxed text-stone-600"
                >
                    {item}
                </li>
            ))}
        </ul>
    );
}

export default function Registration({ conference }) {
    return (
        <section id="biaya" className="scroll-mt-20 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                        <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
                            Biaya & Fasilitas
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-stone-500 md:text-base">
                            Biaya dalam IDR untuk peserta nasional dan USD untuk peserta
                            internasional.
                        </p>
                        <a
                            href={conference.paper_template}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-light px-5 py-2.5 text-sm font-bold text-gold-deep transition-colors hover:bg-gold hover:text-white"
                        >
                            <ion-icon name="download-outline"></ion-icon>
                            Template Makalah
                        </a>
                    </div>

                    <div className="lg:col-span-8">
                        {/* Tabel: layar sedang ke atas */}
                        <div className="hidden overflow-x-auto rounded-xl border border-stone-200 md:block">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gold-dark text-amber-50">
                                    <tr>
                                        <th scope="col" className="px-5 py-4 font-semibold">
                                            Kategori Peserta
                                        </th>
                                        <th scope="col" className="px-5 py-4 font-semibold">
                                            Offline
                                        </th>
                                        <th scope="col" className="px-5 py-4 font-semibold">
                                            Online
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100 bg-white">
                                    {conference.fees.map((row) => (
                                        <tr key={row.category}>
                                            <td className="px-5 py-4 font-medium text-stone-800">
                                                {row.category}
                                            </td>
                                            <td className="px-5 py-4 text-stone-600">
                                                <Price value={row.offline} />
                                            </td>
                                            <td className="px-5 py-4 text-stone-600">
                                                <Price value={row.online} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Kartu: ponsel */}
                        <ul className="space-y-3 md:hidden">
                            {conference.fees.map((row) => (
                                <li
                                    key={row.category}
                                    className="rounded-xl border border-stone-200 bg-white p-4"
                                >
                                    <p className="font-semibold text-stone-800">{row.category}</p>
                                    <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
                                        <div>
                                            <dt className="text-xs text-stone-400">Offline</dt>
                                            <dd className="font-medium">
                                                <Price value={row.offline} />
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs text-stone-400">Online</dt>
                                            <dd className="font-medium">
                                                <Price value={row.online} />
                                            </dd>
                                        </div>
                                    </dl>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 grid gap-8 sm:grid-cols-2">
                            <div>
                                <h3 className="font-heading text-base font-bold text-stone-900">
                                    Fasilitas Peserta
                                </h3>
                                <PlainList items={conference.facilities} />
                            </div>
                            <div>
                                <h3 className="font-heading text-base font-bold text-stone-900">
                                    Peluang Publikasi
                                </h3>
                                <PlainList items={conference.publication_opportunities} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
