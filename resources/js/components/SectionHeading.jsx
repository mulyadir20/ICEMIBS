export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
    return (
        <div className={`mb-10 max-w-2xl md:mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
            {eyebrow && (
                <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{eyebrow}</p>
            )}
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-stone-900 md:text-3xl lg:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-3 text-sm leading-relaxed text-stone-500 md:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
