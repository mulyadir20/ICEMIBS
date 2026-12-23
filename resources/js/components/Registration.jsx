import SectionHeading from './SectionHeading';

function Price({ value }) {
    const [currency, ...amount] = value.split(' ');

    return (
        <>
            {currency} <span className="whitespace-nowrap">{amount.join(' ')}</span>
        </>
    );
}

export default function Registration({ conference }) {
    return (
        <section id="biaya" className="scroll-mt-20 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    title="Biaya & Fasilitas"
                    description="Biaya dalam IDR untuk peserta nasional dan USD untuk peserta internasional."
                />

                {/* Tabel: layar sedang ke atas */}
                <div className="mx-auto hidden max-w-4xl overflow-x-auto rounded-2xl border border-stone-200 md:block">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cream-muted text-stone-700">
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
                <ul className="mx-auto max-w-4xl space-y-3 md:hidden">
                    {conference.fees.map((row) => (
                        <li
                            key={row.category}
                            className="rounded-2xl border border-stone-200 bg-white p-4"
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

                <div className="mx-auto mt-12 grid max-w-4xl gap-10 md:grid-cols-2">
                    <div>
                        <h3 className="font-heading text-base font-bold text-stone-900">
                            Fasilitas Peserta
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {conference.facilities.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-stone-600"
                                >
                                    <ion-icon name="checkmark" class="mt-1 text-gold"></ion-icon>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-heading text-base font-bold text-stone-900">
                            Peluang Publikasi
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {conference.publication_opportunities.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-stone-600"
                                >
                                    <ion-icon name="document-text-outline" class="mt-1 text-gold"></ion-icon>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
