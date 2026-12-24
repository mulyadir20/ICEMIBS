import About from '@/components/About';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Speakers from '@/components/Speakers';
import Timeline from '@/components/Timeline';
import Topics from '@/components/Topics';
import { getDictionary, resolveLang } from '@/lib/i18n';

export async function generateMetadata({ searchParams }) {
    const params = await searchParams;
    const { ui } = getDictionary(resolveLang(params?.lang));

    return {
        title: { absolute: ui.meta.title },
        description: ui.meta.description,
    };
}

export default async function Home({ searchParams }) {
    const params = await searchParams;
    const lang = resolveLang(params?.lang);
    const { conference, ui } = getDictionary(lang);

    return (
        <div className="page-batik min-h-screen">
            <Navbar conference={conference} lang={lang} t={ui.nav} />

            <main>
                <Hero conference={conference} t={ui.hero} countdown={ui.countdown} />
                <About conference={conference} t={ui.about} />
                <Speakers conference={conference} t={ui.speakers} />
                <Timeline conference={conference} t={ui.timeline} />
                <Topics conference={conference} t={ui.topics} />
            </main>

            <Footer conference={conference} t={ui.footer} />
            <FloatingWhatsApp conference={conference} t={ui.whatsapp} />
        </div>
    );
}
