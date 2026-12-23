export default function FloatingWhatsApp({ conference }) {
    const callCenter = conference.contacts.at(-1);

    return (
        <a
            href={`https://wa.me/${callCenter.wa}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi panitia via WhatsApp"
            className="group fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-xl shadow-emerald-900/30 transition-all hover:scale-105 hover:bg-emerald-700"
        >
            <ion-icon name="logo-whatsapp" class="text-2xl"></ion-icon>
            <span className="hidden text-sm font-semibold sm:inline">Hubungi Panitia</span>
        </a>
    );
}
