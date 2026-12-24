/**
 * Semua konten landing page ICEMIBS 2027.
 * Teks yang bisa diterjemahkan ditulis sebagai { id: '...', en: '...' }.
 * Teks netral bahasa (nama, URL, nomor) cukup ditulis sebagai string biasa.
 */
export const conference = {
    // Identitas Konferensi
    name: 'ICEMIBS 2027',
    edition: 'The 1st ICEMIBS 2027',
    full_name:
        'International Conference on Educational Management and Islamic Boarding School Studies',
    theme: 'Transforming Educational Management and Islamic Boarding Schools: Leadership, Innovation, and Governance for Global Excellence',
    theme_id: {
        id: 'Transformasi Manajemen Pendidikan dan Pesantren: Kepemimpinan, Inovasi, dan Tata Kelola untuk Keunggulan Global',
        en: null,
    },
    date: { id: '21–22 Juli 2027', en: '21–22 July 2027' },
    date_short: '21–22 Jul 2027',
    venue: 'Bogor, Indonesia',
    format: {
        id: 'Konferensi Internasional Hibrida',
        en: 'Hybrid International Conference',
    },
    format_detail: 'Offline & Online',
    conference_start: '2027-07-21T08:00:00+07:00',

    // Penyelenggara & Tautan
    organizer: 'STIT Al Wafi Bogor',
    institution: 'Sekolah Tinggi Ilmu Tarbiyah Al Wafi Bogor',
    tagline: 'Inspiration for Educational Development',
    website: 'icemibs.stit-alwafi.ac.id',
    website_url: 'https://icemibs.stit-alwafi.ac.id',
    register_url: '#kontak',
    paper_template: 'https://s.id/templateICEMIBS2027',
    address:
        'Jl. Raya Arco No. 1, Ragamukti, Citayam, Tajur Halang, Bogor, Jawa Barat',

    // Kontak
    contacts: [
        { name: 'Achmad Farid', phone: '+62 853-3545-6712', wa: '6285335456712' },
        { name: 'Nurhafid Ishari', phone: '+62 853-3610-3148', wa: '6285336103148' },
        { name: 'Call Center', phone: '+62 812-1767-6767', wa: '6281217676767' },
    ],

    // Pembicara
    // `photo` berisi foto sementara (ilustrasi AI) — ganti path dengan foto asli kapan saja.
    // Jika `photo` dihapus/dibiarkan kosong, kartu otomatis menampilkan inisial nama.
    speakers: [
        {
            name: 'Dr. Ali Saman Hasan, Lc., LL.M., M.A.',
            role: 'Welcoming Remarks',
            affiliation: 'Chairman of STIT Al Wafi Bogor',
            country: { id: 'Indonesia', en: 'Indonesia' },
            flag: '🇮🇩',
            photo: '/speakers/ali-saman-hasan.jpg',
            confirmed: true,
        },
        {
            name: 'Prof. Dr. Abdullah Al-Qahtani',
            role: 'Keynote Speaker',
            affiliation: 'Islamic Education Management',
            country: { id: 'Arab Saudi', en: 'Saudi Arabia' },
            flag: '🇸🇦',
            photo: '/speakers/abdullah-al-qahtani.jpg',
            confirmed: false,
        },
        {
            name: 'Prof. Dr. Rosni Samat',
            role: 'Keynote Speaker',
            affiliation: 'Educational Leadership and Islamic School Management',
            country: { id: 'Malaysia', en: 'Malaysia' },
            flag: '🇲🇾',
            photo: '/speakers/rosni-samat.jpg',
            confirmed: false,
        },
        {
            name: 'Prof. Dr. Mehmet Yilmaz',
            role: 'Keynote Speaker',
            affiliation: 'Boarding School Development and Educational Innovation',
            country: { id: 'Turkiye', en: 'Türkiye' },
            flag: '🇹🇷',
            photo: '/speakers/mehmet-yilmaz.jpg',
            confirmed: false,
        },
        {
            name: 'Prof. Dr. Dede Rosyada, M.A.',
            role: 'Keynote Speaker',
            affiliation: 'Islamic Educational Management and Institutional Governance',
            country: { id: 'Indonesia', en: 'Indonesia' },
            flag: '🇮🇩',
            photo: '/speakers/dede-rosyada.jpg',
            confirmed: false,
        },
    ],

    // Agenda Kegiatan Akademik
    activities: [
        {
            title: {
                id: 'Konferensi Internasional',
                en: 'International Conference',
            },
            description: {
                id: 'Presentasi dan diskusi hasil riset akademisi, peneliti, mahasiswa, dan praktisi pendidikan.',
                en: 'Presentation and discussion of research by academics, researchers, students, and education practitioners.',
            },
        },
        {
            title: {
                id: 'Forum Pemimpin Pesantren Internasional',
                en: 'International Islamic Boarding School Leaders Forum',
            },
            description: {
                id: 'Forum bagi pimpinan pondok pesantren untuk membahas kepemimpinan, manajemen, tata kelola, dan pengembangan kelembagaan.',
                en: 'A forum for Islamic boarding school leaders to discuss leadership, management, governance, and institutional development.',
            },
        },
        {
            title: {
                id: 'Penguatan Kapasitas Riset dan Publikasi Ilmiah',
                en: 'Research Capacity Building and Academic Publishing',
            },
            description: {
                id: 'Workshop riset, penulisan akademik, dan publikasi di jurnal bereputasi.',
                en: 'Research workshops, academic writing, and publication in reputable journals.',
            },
        },
        {
            title: {
                id: 'Kemitraan Institusional Internasional dan Penandatanganan MoU',
                en: 'International Institutional Partnerships and MoU Signing',
            },
            description: {
                id: 'Penandatanganan MoU/MoA untuk pendidikan, riset, pengabdian masyarakat, dan pengembangan kelembagaan.',
                en: 'Signing of MoUs/MoAs for education, research, community service, and institutional development.',
            },
        },
        {
            title: {
                id: 'Benchmarking Pesantren Internasional',
                en: 'International Islamic Boarding School Benchmarking',
            },
            description: {
                id: 'Kunjungan akademik dan berbagi praktik terbaik manajemen serta inovasi pesantren.',
                en: 'Academic visits and sharing of best practices in Islamic boarding school management and innovation.',
            },
        },
        {
            title: {
                id: 'Pengabdian Masyarakat Internasional',
                en: 'International Community Service',
            },
            description: {
                id: 'Program pengabdian kolaboratif bersama mitra domestik dan internasional.',
                en: 'Collaborative community service programs with domestic and international partners.',
            },
        },
        {
            title: {
                id: 'Pameran Manajemen dan Inovasi Pesantren',
                en: 'Islamic Boarding School Management and Innovation Exhibition',
            },
            description: {
                id: 'Pameran inovasi manajemen, kurikulum, media pembelajaran, dan pengembangan kelembagaan pesantren.',
                en: 'Exhibition of management innovations, curricula, learning media, and Islamic boarding school institutional development.',
            },
        },
    ],

    // Topik Konferensi
    topics: [
        {
            id: 'Manajemen Pendidikan dan Perencanaan Strategis',
            en: 'Educational Management and Strategic Planning',
        },
        {
            id: 'Tata Kelola dan Pengembangan Kelembagaan Pesantren',
            en: 'Governance and Institutional Development of Islamic Boarding Schools',
        },
        {
            id: 'Kepemimpinan Pendidikan dan Budaya Organisasi',
            en: 'Educational Leadership and Organizational Culture',
        },
        {
            id: 'Manajemen SDM dan Pengembangan Profesional',
            en: 'Human Resource Management and Professional Development',
        },
        {
            id: 'Manajemen Kurikulum dan Inovasi Pendidikan',
            en: 'Curriculum Management and Educational Innovation',
        },
        {
            id: 'Penjaminan Mutu, Akreditasi, dan Akuntabilitas Kelembagaan',
            en: 'Quality Assurance, Accreditation, and Institutional Accountability',
        },
        {
            id: 'Artificial Intelligence dan Transformasi Digital dalam Pendidikan',
            en: 'Artificial Intelligence and Digital Transformation in Education',
        },
        {
            id: 'Pembiayaan Pendidikan dan Keberlanjutan Kelembagaan',
            en: 'Educational Financing and Institutional Sustainability',
        },
        {
            id: 'Pemasaran, Branding, dan Hubungan Masyarakat Pendidikan',
            en: 'Marketing, Branding, and Public Relations in Education',
        },
        {
            id: 'Kemahasiswaan, Pendidikan Karakter, dan Manajemen Kehidupan Asrama',
            en: 'Student Affairs, Character Education, and Boarding Life Management',
        },
        {
            id: 'Kewirausahaan dan Pengembangan Ekonomi Pesantren',
            en: 'Entrepreneurship and Islamic Boarding School Economic Development',
        },
        {
            id: 'Internasionalisasi dan Kemitraan Global dalam Pendidikan Islam',
            en: 'Internationalization and Global Partnerships in Islamic Education',
        },
        {
            id: 'Psikologi Pendidikan, Konseling, dan Kesejahteraan Siswa',
            en: 'Educational Psychology, Counseling, and Student Well-being',
        },
        {
            id: 'Nilai-nilai Islam, Ketahanan Sosial, dan Pengembangan Masyarakat',
            en: 'Islamic Values, Social Resilience, and Community Development',
        },
    ],

    // Tanggal Penting
    // `start` dan `end` (YYYY-MM-DD) dipakai untuk menentukan status tahapan:
    // selesai, sedang berjalan / berikutnya, atau akan datang.
    important_dates: [
        {
            label: { id: 'Submisi Abstrak', en: 'Abstract Submission' },
            date: { id: '1 Feb – 30 Apr 2027', en: '1 Feb – 30 Apr 2027' },
            start: '2027-02-01',
            end: '2027-04-30',
        },
        {
            label: { id: 'Notifikasi Abstrak', en: 'Abstract Notification' },
            date: { id: '10 Mei 2027', en: '10 May 2027' },
            start: '2027-05-10',
            end: '2027-05-10',
        },
        {
            label: { id: 'Submisi Full Paper', en: 'Full Paper Submission' },
            date: { id: '11 Mei – 20 Jun 2027', en: '11 May – 20 Jun 2027' },
            start: '2027-05-11',
            end: '2027-06-20',
        },
        {
            label: { id: 'Registrasi & Pembayaran', en: 'Registration & Payment' },
            date: { id: '30 Jun 2027', en: '30 Jun 2027' },
            start: '2027-06-30',
            end: '2027-06-30',
        },
        {
            label: { id: 'Pelaksanaan Konferensi', en: 'Conference Dates' },
            date: { id: '21–22 Jul 2027', en: '21–22 Jul 2027' },
            start: '2027-07-21',
            end: '2027-07-22',
        },
        {
            label: { id: 'Prosiding & Publikasi', en: 'Proceedings & Publication' },
            date: { id: 'Agu – Sep 2027', en: 'Aug – Sep 2027' },
            start: '2027-08-01',
            end: '2027-09-30',
        },
    ],

    // Biaya Registrasi
    fees: [
        {
            category: { id: 'Pemateri', en: 'Presenter' },
            offline: 'IDR 650.000',
            online: 'IDR 250.000',
        },
        {
            category: { id: 'Pemateri Internasional', en: 'International Presenter' },
            offline: 'USD 50',
            online: 'USD 25',
        },
        {
            category: { id: 'Pemateri Mahasiswa', en: 'Student Presenter' },
            offline: 'IDR 350.000',
            online: 'IDR 150.000',
        },
        {
            category: { id: 'Peserta (Non-Pemateri)', en: 'Participant (Non-Presenter)' },
            offline: 'IDR 250.000',
            online: 'IDR 100.000',
        },
    ],

    // Fasilitas & Peluang Publikasi
    facilities: [
        { id: 'Sertifikat internasional', en: 'International certificate' },
        { id: 'Perlengkapan konferensi', en: 'Conference kit' },
        { id: 'Prosiding (ISSN/ISBN)', en: 'Proceedings (ISSN/ISBN)' },
        {
            id: 'Best Paper Award dan Best Presenter Award',
            en: 'Best Paper Award and Best Presenter Award',
        },
        { id: 'Peluang publikasi', en: 'Publication opportunities' },
        { id: 'Jejaring akademik', en: 'Academic networking' },
        { id: 'Penandatanganan MoU/MoA', en: 'MoU/MoA signing' },
        { id: 'Pameran institusi', en: 'Institutional exhibition' },
        { id: 'Coffee break dan makan siang', en: 'Coffee break and lunch' },
    ],

    publication_opportunities: [
        {
            id: 'Artikel terpilih di jurnal terakreditasi SINTA',
            en: 'Selected articles in SINTA-accredited journals',
        },
        {
            id: 'Artikel terpilih di jurnal internasional',
            en: 'Selected articles in international journals',
        },
        {
            id: 'Prosiding konferensi dengan ISBN/ISSN',
            en: 'Conference proceedings with ISBN/ISSN',
        },
        {
            id: 'Best Paper Award dan Best Presenter Award',
            en: 'Best Paper Award and Best Presenter Award',
        },
    ],
};

export default conference;
