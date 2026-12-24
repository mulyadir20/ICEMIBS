import { conference as rawConference } from './icemibs';

export const DEFAULT_LANG = 'id';

export function resolveLang(value) {
    return value === 'en' ? 'en' : DEFAULT_LANG;
}

/**
 * Ganti setiap nilai { id, en } pada data konferensi dengan teks sesuai bahasa.
 * Array dan objek bersarang ditelusuri rekursif.
 */
function localize(value, lang) {
    if (Array.isArray(value)) {
        return value.map((item) => localize(item, lang));
    }

    if (value && typeof value === 'object') {
        const keys = Object.keys(value);

        if (keys.length > 0 && keys.every((key) => key === 'id' || key === 'en')) {
            return value[lang];
        }

        return Object.fromEntries(
            keys.map((key) => [key, localize(value[key], lang)]),
        );
    }

    return value;
}

const dictionary = {
    id: {
        meta: {
            title: 'The 1st ICEMIBS 2027 | STIT Al Wafi Bogor',
            description:
                'Konferensi Internasional Manajemen Pendidikan dan Studi Pesantren (ICEMIBS) 2027 — 21–22 Juli 2027, Bogor, Indonesia.',
        },
        nav: {
            links: [
                { name: 'Beranda', href: '#beranda' },
                { name: 'Tentang', href: '#tentang' },
                { name: 'Pembicara', href: '#pembicara' },
                { name: 'Timeline', href: '#tanggal-penting' },
                { name: 'Tema', href: '#tema' },
            ],
            register: 'Registrasi',
            mainAria: 'Navigasi utama',
            mobileAria: 'Navigasi mobile',
            menuLabel: 'Buka atau tutup menu navigasi',
            languageLabel: 'Pilih bahasa',
        },
        hero: {
            register: 'Registrasi Sekarang',
            template: 'Unduh Template Makalah',
            mode: 'Hibrida',
            date: 'Tanggal',
            venue: 'Tempat',
        },
        countdown: {
            days: 'hari',
            hours: 'jam',
            minutes: 'menit',
            seconds: 'detik',
            remaining: 'Sisa waktu',
        },
        about: {
            title: 'Apa itu ICEMIBS?',
            lead: [
                'adalah konferensi internasional perdana yang diselenggarakan oleh ',
                '.',
            ],
            body: 'Konferensi ini mempertemukan akademisi, peneliti, pimpinan pesantren, mahasiswa, dan praktisi pendidikan dari berbagai negara. Peserta membahas transformasi manajemen pendidikan dan pesantren — dari kepemimpinan, inovasi, tata kelola, hingga keberlanjutan kelembagaan — untuk mewujudkan keunggulan pendidikan bertaraf global.',
            imageAlt: 'Gedung kampus STIT Al Wafi Bogor',
            badgeNumber: '1st',
            badgeLine1: 'Edisi perdana',
            badgeLine2: 'ICEMIBS 2027',
        },
        speakers: {
            eyebrow: 'Pembicara',
            title: 'Temui Para Pembicara',
            description:
                'Akademisi dan pimpinan lembaga pendidikan Islam dari berbagai negara.',
            photoNote: 'Foto pembicara masih berupa ilustrasi sementara.',
        },
        timeline: {
            eyebrow: 'Call for Papers',
            title: 'Timeline',
            description: 'Catat jadwalnya agar tidak tertinggal.',
            nowLabel: 'Berikutnya',
            template: 'Unduh Template Makalah',
            finalCta: 'Daftar Sekarang',
            stats: {
                topics: 'Sub-tema',
                countries: 'Negara',
                speakers: 'Pembicara',
            },
        },
        topics: {
            eyebrow: 'Tema & Sub-tema',
            title: 'Sub-tema',
            description:
                'Abstrak dan makalah dapat diajukan pada salah satu dari {count} sub-tema berikut.',
        },
        footer: {
            quickLinks: 'Tautan',
            contact: 'Kontak',
            copyright: 'Hak cipta dilindungi.',
            links: [
                { name: 'Tentang', href: '#tentang' },
                { name: 'Pembicara', href: '#pembicara' },
                { name: 'Timeline', href: '#tanggal-penting' },
                { name: 'Tema & Sub-tema', href: '#tema' },
            ],
        },
        whatsapp: {
            label: 'Hubungi panitia via WhatsApp',
        },
    },

    en: {
        meta: {
            title: 'The 1st ICEMIBS 2027 | STIT Al Wafi Bogor',
            description:
                'The 1st International Conference on Educational Management and Islamic Boarding School Studies (ICEMIBS) 2027 — 21–22 July 2027, Bogor, Indonesia.',
        },
        nav: {
            links: [
                { name: 'Home', href: '#beranda' },
                { name: 'About', href: '#tentang' },
                { name: 'Speakers', href: '#pembicara' },
                { name: 'Timeline', href: '#tanggal-penting' },
                { name: 'Theme', href: '#tema' },
            ],
            register: 'Register',
            mainAria: 'Main navigation',
            mobileAria: 'Mobile navigation',
            menuLabel: 'Open or close navigation menu',
            languageLabel: 'Choose language',
        },
        hero: {
            register: 'Register Now',
            template: 'Download Paper Template',
            mode: 'Hybrid',
            date: 'Date',
            venue: 'Venue',
        },
        countdown: {
            days: 'days',
            hours: 'hours',
            minutes: 'minutes',
            seconds: 'seconds',
            remaining: 'Time remaining',
        },
        about: {
            title: 'What is ICEMIBS?',
            lead: [
                'is the inaugural international conference organized by ',
                '.',
            ],
            body: 'It brings together academics, researchers, Islamic boarding school leaders, students, and education practitioners from various countries. Participants examine the transformation of educational management and Islamic boarding schools — from leadership, innovation, and governance to institutional sustainability — to achieve world-class educational excellence.',
            imageAlt: 'STIT Al Wafi Bogor campus building',
            badgeNumber: '1st',
            badgeLine1: 'Inaugural edition',
            badgeLine2: 'ICEMIBS 2027',
        },
        speakers: {
            eyebrow: 'Speakers',
            title: 'Meet the Speakers',
            description:
                'Academics and leaders of Islamic educational institutions from various countries.',
            photoNote: 'Speaker photos are temporary illustrations.',
        },
        timeline: {
            eyebrow: 'Call for Papers',
            title: 'Timeline',
            description: 'Mark your calendar so you do not miss a thing.',
            nowLabel: 'Next',
            template: 'Download Paper Template',
            finalCta: 'Register Now',
            stats: {
                topics: 'Sub-themes',
                countries: 'Countries',
                speakers: 'Speakers',
            },
        },
        topics: {
            eyebrow: 'Theme & Sub-themes',
            title: 'Sub-themes',
            description:
                'Abstracts and papers may be submitted under one of the following {count} sub-themes.',
        },
        footer: {
            quickLinks: 'Quick Links',
            contact: 'Contact',
            copyright: 'All rights reserved.',
            links: [
                { name: 'About', href: '#tentang' },
                { name: 'Speakers', href: '#pembicara' },
                { name: 'Timeline', href: '#tanggal-penting' },
                { name: 'Theme & Sub-themes', href: '#tema' },
            ],
        },
        whatsapp: {
            label: 'Contact the committee via WhatsApp',
        },
    },
};

export function getDictionary(rawLang) {
    const lang = resolveLang(rawLang);

    return {
        lang,
        ui: dictionary[lang],
        conference: localize(rawConference, lang),
    };
}
