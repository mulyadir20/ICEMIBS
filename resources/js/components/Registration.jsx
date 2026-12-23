import SectionHeading from './SectionHeading';

export default function Registration({ conference }) {
    return (
        <section id="biaya" className="bg-white py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Registrasi"
                    title="Biaya & Fasilitas"
                    description="Biaya dalam IDR untuk peserta nasional dan USD untuk peserta internasional."
                />

                <div className="mx-auto max-w-4xl overflow-x-auto rounded-2xl border border-stone-200">
                    <table className="w-full min-w-[36rem] text-left text-sm">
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
                                    <td className="px-5 py-4 text-stone-600">{row.offline}</td>
                                    <td className="px-5 py-4 text-stone-600">{row.online}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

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
