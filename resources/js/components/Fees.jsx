import SectionHeading from './SectionHeading';

export default function Fees({ conference }) {
    return (
        <section id="biaya" className="relative overflow-hidden bg-white py-20 md:py-28">
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="container relative mx-auto px-4 md:px-8">
                <SectionHeading
                    eyebrow="Registrasi"
                    title="Biaya Registrasi"
                    description="Biaya dalam IDR untuk peserta nasional dan USD untuk peserta internasional."
                />

                <div className="mx-auto max-w-4xl overflow-x-auto rounded-3xl border border-stone-200 shadow-sm">
                    <table className="w-full min-w-[36rem] text-left text-sm">
                        <thead className="bg-gold-dark text-amber-100">
                            <tr>
                                <th scope="col" className="px-5 py-4 font-semibold">
                                    Kategori Peserta
                                </th>
                                <th scope="col" className="px-5 py-4 font-semibold">
                                    <span className="inline-flex items-center gap-2">
                                        <ion-icon name="business-outline"></ion-icon>
                                        Offline
                                    </span>
                                </th>
                                <th scope="col" className="px-5 py-4 font-semibold">
                                    <span className="inline-flex items-center gap-2">
                                        <ion-icon name="videocam-outline"></ion-icon>
                                        Online
                                    </span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 bg-white">
                            {conference.fees.map((row) => (
                                <tr key={row.category} className="transition-colors hover:bg-gold-light/60">
                                    <td className="px-5 py-4 font-semibold text-stone-800">
                                        {row.category}
                                    </td>
                                    <td className="px-5 py-4 font-medium text-stone-600">
                                        {row.offline}
                                    </td>
                                    <td className="px-5 py-4 font-medium text-stone-600">
                                        {row.online}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="mx-auto mt-4 max-w-4xl text-center text-xs text-stone-400">
                    * Rincian fasilitas peserta dapat dilihat pada bagian Fasilitas di bawah.
                </p>
            </div>
        </section>
    );
}
