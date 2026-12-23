export default function ThemeBand({ conference }) {
    return (
        <section className="bg-gradient-to-br from-navy to-navy-soft py-20 text-amber-50 md:py-28">
            <div className="container mx-auto px-4 md:px-8">
                <p className="text-sm font-semibold text-terracotta">Tema Konferensi</p>

                <blockquote className="mt-5 max-w-4xl font-heading text-2xl leading-snug font-bold text-white md:text-4xl">
                    &ldquo;{conference.theme}&rdquo;
                </blockquote>

                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-amber-100/70 md:text-base">
                    {conference.theme_id}
                </p>
            </div>
        </section>
    );
}
