export default function Topics({ conference }) {
    return (
        <section id="tema" className="scroll-mt-20 border-y border-stone-200/60 bg-cream py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                        <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
                            Sub-tema
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-stone-500 md:text-base">
                            Abstrak dan makalah dapat diajukan pada salah satu dari{' '}
                            {conference.topics.length} sub-tema berikut.
                        </p>
                    </div>

                    <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
                        {conference.topics.map((topic) => (
                            <li
                                key={topic}
                                className="border-b border-stone-200 py-3 text-sm leading-relaxed text-stone-600"
                            >
                                {topic}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
