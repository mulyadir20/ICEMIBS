import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';

import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-poppins',
    display: 'swap',
});

export const metadata = {
    title: {
        default: 'The 1st ICEMIBS 2027 | STIT Al Wafi Bogor',
        template: '%s | ICEMIBS 2027',
    },
    description:
        'The 1st International Conference on Educational Management and Islamic Boarding School Studies (ICEMIBS) 2027 — 21–22 Juli 2027, Bogor, Indonesia.',
    icons: {
        icon: '/favicon.svg',
    },
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="id"
            className={`scroll-smooth ${inter.variable} ${poppins.variable}`}
        >
            <body className="bg-cream text-stone-700 antialiased selection:bg-gold selection:text-white">
                {children}

                <Script
                    type="module"
                    src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
                    strategy="afterInteractive"
                />
                <Script
                    noModule
                    src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
                    strategy="afterInteractive"
                />
            </body>
        </html>
    );
}
