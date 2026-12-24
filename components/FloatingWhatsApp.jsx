export default function FloatingWhatsApp({ conference, t }) {
    const callCenter = conference.contacts.at(-1);

    return (
        <a
            href={`https://wa.me/${callCenter.wa}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.label}
            className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-emerald-500/75 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_14px_30px_-10px_rgba(5,150,105,0.7)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-500/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
            <ion-icon name="logo-whatsapp" class="text-3xl"></ion-icon>
        </a>
    );
}
