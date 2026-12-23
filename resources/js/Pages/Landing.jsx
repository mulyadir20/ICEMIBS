import { Head } from '@inertiajs/react';
import About from '../components/About';
import Activities from '../components/Activities';
import Contact from '../components/Contact';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Registration from '../components/Registration';
import Speakers from '../components/Speakers';
import ThemeBand from '../components/ThemeBand';
import Timeline from '../components/Timeline';
import Topics from '../components/Topics';

export default function Landing({ conference }) {
    return (
        <>
            <Head title="The 1st ICEMIBS 2027">
                <meta
                    name="description"
                    content={`${conference.full_name} (ICEMIBS 2027) — ${conference.date}, ${conference.venue}. ${conference.theme}`}
                />
            </Head>

            <div className="min-h-screen bg-cream">
                <Navbar conference={conference} />

                <main>
                    <Hero conference={conference} />
                    <About conference={conference} />
                    <ThemeBand conference={conference} />
                    <Speakers conference={conference} />
                    <Timeline conference={conference} />
                    <Topics conference={conference} />
                    <Activities conference={conference} />
                    <Registration conference={conference} />
                    <Contact conference={conference} />
                </main>

                <Footer conference={conference} />
                <FloatingWhatsApp conference={conference} />
            </div>
        </>
    );
}
