export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
    return (
        <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-12 md:mb-16`}>
            {eyebrow && (
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-light px-4 py-1.5 text-xs font-bold tracking-widest text-[#8C6718] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {eyebrow}
                </span>
            )}
            <h2 className="mt-4 font-heading text-3xl leading-tight font-extrabold text-stone-900 md:text-4xl lg:text-5xl">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-base leading-relaxed text-stone-600 md:text-lg">{description}</p>
            )}
        </div>
    );
}
