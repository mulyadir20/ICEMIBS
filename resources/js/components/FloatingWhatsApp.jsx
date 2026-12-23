export default function FloatingWhatsApp({ conference }) {
    const callCenter = conference.contacts.at(-1);

    return (
        <a
            href={`https://wa.me/${callCenter.wa}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi panitia via WhatsApp"
            className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-colors hover:bg-emerald-700"
        >
            <ion-icon name="logo-whatsapp" class="text-3xl"></ion-icon>
        </a>
    );
}
