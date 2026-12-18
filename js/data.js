/* ==========================================================================
   JelajahNusa — data.js
   Sumber data statis destinasi & kategori. Tidak membutuhkan backend.
   ========================================================================== */

window.JN_DATA = {
  categories: [
    {
      slug: 'pantai',
      name: 'Pantai',
      icon: 'assets/icons/pantai.svg',
      image: 'assets/images/pantai-pink-2.jpg',
      description: 'Pesisir biru dan pantai ikonik di seluruh Nusantara.'
    },
    {
      slug: 'pegunungan',
      name: 'Pegunungan',
      icon: 'assets/icons/pegunungan.svg',
      image: 'assets/images/gunung-bromo-2.jpg',
      description: 'Gunung, kawah, dan lanskap tinggi yang memesona.'
    },
    {
      slug: 'budaya',
      name: 'Budaya',
      icon: 'assets/icons/budaya.svg',
      image: 'assets/images/candi-borobudur-2.jpg',
      description: 'Candi, pura, dan tradisi yang kaya akan sejarah.'
    },
    {
      slug: 'air-terjun',
      name: 'Air Terjun',
      icon: 'assets/icons/air-terjun.svg',
      image: 'assets/images/tumpak-sewu-2.jpg',
      description: 'Air terjun megah di antara lembah dan hutan tropis.'
    },
    {
      slug: 'pulau',
      name: 'Pulau',
      icon: 'assets/icons/pulau.svg',
      image: 'assets/images/raja-ampat-3.jpg',
      description: 'Gugusan pulau dengan laut jernih dan terumbu karang.'
    },
    {
      slug: 'wisata-alam',
      name: 'Wisata Alam',
      icon: 'assets/icons/wisata-alam.svg',
      image: 'assets/images/danau-toba-2.jpg',
      description: 'Danau, taman nasional, dan keajaiban alam lainnya.'
    }
  ],

  destinations: [
    {
      id: 1,
      name: 'Nusa Penida',
      slug: 'nusa-penida',
      location: 'Nusa Penida, Klungkung',
      province: 'Bali',
      category: 'Pantai',
      description:
        'Nusa Penida adalah pulau di tenggara Bali yang dikenal dengan tebing karang dramatis dan air laut berwarna biru toska. Kelingking Beach menjadi ikon pulau ini berkat tebing berbentuk kepala dinosaurus yang menjulang di atas pasir putih. Di sekitarnya terdapat Broken Beach dengan laguna alami berair hijau, serta Angel\u2019s Billabong yang terbentuk dari batuan karang. Pulau ini cocok untuk wisatawan yang mencari pemandangan laut kelas dunia dan suasana pulau yang masih asri.',
      image: 'assets/images/nusa-penida-1.jpg',
      gallery: [
        'assets/images/nusa-penida-1.jpg',
        'assets/images/nusa-penida-2.jpg',
        'assets/images/nusa-penida-3.jpg',
        'assets/images/nusa-penida-4.jpg'
      ],
      highlights: [
        'Tebing ikonik Kelingking Beach dengan pemandangan laut biru toska',
        'Broken Beach, laguna alami yang dikelilingi tebing karang',
        'Angel\u2019s Billabong, kolam alami di tepi laut',
        'Spot snorkeling dan diving dengan manta ray di sekitarnya'
      ],
      activities: [
        'Menikmati pemandangan dari titik pandang Kelingking',
        'Snorkeling atau diving di perairan sekitar Nusa Penida',
        'Menjelajah pantai dan tebing dengan sewa motor atau tur lokal',
        'Menikmati matahari terbenam di pesisir barat pulau'
      ],
      tips: [
        'Gunakan alas kaki yang nyaman karena akses ke beberapa pantai memerlukan tangga dan jalur menanjak.',
        'Bawa air minum, tabir surya, dan topi karena cuaca di pulau cukup terik.',
        'Bila menyewa motor, pastikan kondisi jalan sempit dan menanjak sudah dikuasai.',
        'Sewa jasa pemandu lokal untuk mengetahui jalur teraman ke pantai-pantai tersembunyi.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nusa+Penida+Bali',
      popularity: 98,
      keywords: ['kelingking', 'broken beach', 'angel billabong', 'bali', 'pulau', 'snorkeling'],
      ticket: null
    },
    {
      id: 2,
      name: 'Uluwatu',
      slug: 'uluwatu',
      location: 'Pecatu, Badung',
      province: 'Bali',
      category: 'Budaya',
      description:
        'Uluwatu terletak di ujung barat daya Semenanjung Bukit, Bali. Kawasan ini terkenal dengan Pura Luhur Uluwatu yang berdiri di atas tebing setinggi puluhan meter menghadap Samudra Hindia. Selain pura yang menjadi salah satu tujuan spiritual penting di Bali, Uluwatu juga dikenal dengan pantai-pantai peselancar, tebing kapur yang fotogenik, dan pertunjukan tari Kecak saat matahari terbenam.',
      image: 'assets/images/uluwatu-1.jpg',
      gallery: [
        'assets/images/uluwatu-1.jpg',
        'assets/images/uluwatu-2.jpg',
        'assets/images/uluwatu-3.jpg',
        'assets/images/uluwatu-4.jpg'
      ],
      highlights: [
        'Pura Luhur Uluwatu di tepi tebing dengan panorama Samudra Hindia',
        'Pertunjukan tari Kecak dan api saat senja',
        'Pantai selancar di sekitar Semenanjung Bukit',
        'Jalur pejalan kaki di sepanjang tebing menuju pura'
      ],
      activities: [
        'Berkunjung ke Pura Luhur Uluwatu dengan mengenakan kain dan selendang',
        'Menonton pertunjukan tari Kecak saat matahari terbenam',
        'Menjelajah pantai dan titik pandang di Semenanjung Bukit',
        'Menikmati kuliner dan kafe di kawasan Pecatu'
      ],
      tips: [
        'Gunakan pakaian sopan saat memasuki area pura; kain dan selendang biasanya disediakan di pintu masuk.',
        'Bergaya hati-hati di area tebing dan jangan memberi makan monyet yang berkeliaran.',
        'Datang lebih awal sebelum senja bila ingin mendapatkan tempat duduk terbaik untuk pertunjukan Kecak.',
        'Perhatikan barang bawaan Anda di area pura karena monyet dapat mengambil benda kecil.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pura+Luhur+Uluwatu+Bali',
      popularity: 94,
      keywords: ['pura luhur', 'kecak', 'tebing', 'bali', 'pantai', 'selancar', 'surf'],
      ticket: null
    },
    {
      id: 3,
      name: 'Ubud',
      slug: 'ubud',
      location: 'Ubud, Gianyar',
      province: 'Bali',
      category: 'Budaya',
      description:
        'Ubud adalah pusat seni dan budaya Bali yang dikelilingi sawah terasering dan hutan tropis. Di sini wisatawan dapat menyaksikan pertunjukan tari tradisional, mengunjungi pasar seni, serta menjelajah Puri Saren Agung di jantung kota. Udara sejuk, galeri seni, kafe, dan kelas kerajinan membuat Ubud menjadi tempat favorit untuk perjalanan yang lebih lambat dan mendalam.',
      image: 'assets/images/ubud-1.jpg',
      gallery: [
        'assets/images/ubud-1.jpg',
        'assets/images/ubud-2.jpg',
        'assets/images/ubud-3.jpg',
        'assets/images/ubud-4.jpg'
      ],
      highlights: [
        'Puri Saren Agung dan arsitektur khas Bali di pusat kota',
        'Sawah terasering di sekitar Ubud dan Tegallalang',
        'Pasar seni dan galeri lukisan lokal',
        'Suasana kafe, kelas memasak, dan kelas yoga yang tenang'
      ],
      activities: [
        'Menonton pertunjukan tari tradisional Bali di pura atau sanggar',
        'Berjalan kaki menyusuri sawah terasering dan desa sekitar',
        'Berbelanja kerajinan dan kain di pasar seni',
        'Mengikuti kelas memasak atau kelas kerajinan lokal'
      ],
      tips: [
        'Gunakan waktu pagi untuk menjelajah sawah dan pasar agar tidak terlalu ramai.',
        'Siapkan jas hujan atau payung karena Ubud cukup sering diguyur hujan.',
        'Hormati area suci dan kenakan pakaian sopan saat mengunjungi pura.',
        'Bawa uang tunai secukupnya untuk pasar dan warung lokal.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ubud+Gianyar+Bali',
      popularity: 95,
      keywords: ['puri saren', 'saraswati', 'sawah', 'tegallalang', 'tari', 'pasar seni', 'bali'],
      ticket: null
    },
    {
      id: 4,
      name: 'Gunung Bromo',
      slug: 'gunung-bromo',
      location: 'Probolinggo',
      province: 'Jawa Timur',
      category: 'Pegunungan',
      description:
        'Gunung Bromo adalah gunung berapi aktif yang berada di kawasan Taman Nasional Bromo Tengger Semeru. Lanskapnya berupa kaldera luas dengan lautan pasir, kawah yang mengeluarkan asap putih, dan Gunung Semeru yang menjulang di kejauhan. Sunrise dari titik pandang sekitar Penanjakan menjadi momen yang paling ditunggu wisatawan.',
      image: 'assets/images/gunung-bromo-1.jpg',
      gallery: [
        'assets/images/gunung-bromo-1.jpg',
        'assets/images/gunung-bromo-2.jpg',
        'assets/images/gunung-bromo-3.jpg',
        'assets/images/gunung-bromo-4.jpg'
      ],
      highlights: [
        'Matahari terbit dari titik pandang Penanjakan',
        'Kawah Gunung Bromo dan lautan pasir di kalderanya',
        'Lanskap savana di kawasan Taman Nasional',
        'Gunung Semeru sebagai latar belakang yang megah'
      ],
      activities: [
        'Menikmati sunrise di titik pandang sekitar Penanjakan',
        'Mendaki tangga menuju bibir kawah Gunung Bromo',
        'Menjelajah lautan pasir dengan jip atau berjalan kaki',
        'Berfoto dan menikmati udara sejuk pegunungan'
      ],
      tips: [
        'Kenakan jaket tebal karena suhu di pagi hari sangat dingin.',
        'Gunakan masker dan kacamata untuk melindungi diri dari debu dan asap kawah.',
        'Ikuti arahan petugas saat berada di sekitar kawah karena aktivitas gunung dapat berubah.',
        'Hormati tradisi Tengger dan jangan memasuki area upacara tanpa izin.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gunung+Bromo+Probolinggo',
      popularity: 97,
      keywords: ['bromo', 'tengger', 'semeru', 'penanjakan', 'sunrise', 'kawah', 'lautan pasir'],
      ticket: null
    },
    {
      id: 5,
      name: 'Kawah Ijen',
      slug: 'kawah-ijen',
      location: 'Banyuwangi',
      province: 'Jawa Timur',
      category: 'Pegunungan',
      description:
        'Kawah Ijen adalah gunung berapi aktif di ujung timur Pulau Jawa yang terkenal dengan kawah belerangnya. Danau kawah berwarna hijau pirus menjadi salah satu pemandangan paling unik di Indonesia. Pada dini hari, gas belerang yang terbakar memunculkan fenomena api biru yang hanya terlihat dalam kondisi gelap. Kawasan ini juga menjadi lokasi penambangan belerang tradisional.',
      image: 'assets/images/kawah-ijen-1.jpg',
      gallery: [
        'assets/images/kawah-ijen-1.jpg',
        'assets/images/kawah-ijen-2.jpg',
        'assets/images/kawah-ijen-4.jpg',
        'assets/images/kawah-ijen-3.jpg'
      ],
      highlights: [
        'Danau kawah berwarna hijau pirus yang memukau',
        'Fenomena api biru yang terlihat saat gelap',
        'Lanskap pegunungan dan jalur pendakian yang menantang',
        'Aktivitas penambang belerang tradisional di sekitar kawah'
      ],
      activities: [
        'Mendaki menuju bibir kawah pada dini hari',
        'Mengamati api biru dan aktivitas penambangan belerang',
        'Menikmati pemandangan danau kawah dari titik pandang',
        'Menjelajah kawasan pegunungan Ijen di sekitar jalur'
      ],
      tips: [
        'Gunakan masker gas atau respirator karena asap belerang pekat.',
        'Pakai pakaian hangat dan alas kaki anti-selip untuk mendaki di jalur berbatu.',
        'Ikuti arahan pemandu dan jaga jarak aman dari bibir kawah.',
        'Kondisi jalan dapat berubah; cek informasi terbaru sebelum mendaki.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kawah+Ijen+Banyuwangi',
      popularity: 91,
      keywords: ['ijen', 'blue fire', 'api biru', 'belerang', 'kawah', 'banyuwangi', 'pendakian'],
      ticket: null
    },
    {
      id: 6,
      name: 'Candi Borobudur',
      slug: 'candi-borobudur',
      location: 'Magelang',
      province: 'Jawa Tengah',
      category: 'Budaya',
      description:
        'Candi Borobudur adalah candi Buddha terbesar di dunia yang dibangun pada abad ke-8 dan ke-9. Struktur bertingkatnya dipenuhi relief yang menceritakan ajaran dan kisah Buddha, dengan stupa-stupa berlubang yang mengelilingi puncak candi. Terletak di dataran Magelang dengan latar perbukitan Menoreh, Borobudur menjadi salah satu warisan budaya Indonesia yang diakui dunia.',
      image: 'assets/images/candi-borobudur-1.jpg',
      gallery: [
        'assets/images/candi-borobudur-1.jpg',
        'assets/images/candi-borobudur-2.jpg',
        'assets/images/candi-borobudur-3.jpg',
        'assets/images/candi-borobudur-4.jpg'
      ],
      highlights: [
        'Kemegahan struktur candi Buddha terbesar di dunia',
        'Relief dan stupa yang sarat nilai sejarah',
        'Panorama perbukitan Menoreh dari puncak candi',
        'Suasana matahari terbit dan terbenam di kawasan candi'
      ],
      activities: [
        'Menelusuri tingkatan candi dan mengamati relief',
        'Belajar sejarah Borobudur di museum di kawasan candi',
        'Menyaksikan matahari terbit dari kawasan sekitar candi',
        'Berfoto dengan latar stupa dan perbukitan'
      ],
      tips: [
        'Kenakan pakaian sopan dan nyaman karena jalur candi cukup panjang.',
        'Ikuti aturan pengunjung dan jangan menyentuh relief atau masuk ke dalam stupa.',
        'Datang lebih awal untuk menghindari keramaian dan panas terik.',
        'Gunakan jasa pemandu lokal untuk memahami kisah di balik relief.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Candi+Borobudur+Magelang',
      popularity: 96,
      keywords: ['borobudur', 'candi', 'buddha', 'magelang', 'relief', 'stupa', 'sejarah'],
      ticket: null
    },
    {
      id: 7,
      name: 'Raja Ampat',
      slug: 'raja-ampat',
      location: 'Waisai, Raja Ampat',
      province: 'Papua Barat Daya',
      category: 'Pulau',
      description:
        'Raja Ampat adalah gugusan pulau di Papua Barat Daya yang terkenal dengan keanekaragaman lautnya. Perairan jernih berwarna toska, pulau-pulau karst yang berjajar, dan terumbu karang yang hidup menjadikannya salah satu destinasi diving dan snorkeling terbaik di dunia. Pulau Piaynemo dan Telaga Bintang menawarkan panorama laguna yang ikonik.',
      image: 'assets/images/raja-ampat-1.jpg',
      gallery: [
        'assets/images/raja-ampat-1.jpg',
        'assets/images/raja-ampat-2.jpg',
        'assets/images/raja-ampat-3.jpg',
        'assets/images/raja-ampat-4.jpg'
      ],
      highlights: [
        'Panorama Pulau Piaynemo dan Telaga Bintang',
        'Terumbu karang dan keanekaragaman hayati laut yang tinggi',
        'Pulau-pulau karst dengan laguna berwarna toska',
        'Spot diving dan snorkeling kelas dunia'
      ],
      activities: [
        'Diving dan snorkeling di titik-titik terumbu karang',
        'Menikmati panorama dari puncak bukit di Piaynemo',
        'Menjelajah pulau kecil dan desa lokal dengan perahu',
        'Mengamati kehidupan laut dan burung di kawasan pesisir'
      ],
      tips: [
        'Buat perencanaan perjalanan dan penginapan jauh hari karena akses menuju Raja Ampat memerlukan transportasi lanjutan.',
        'Gunakan tabir surya ramah terumbu karang dan jangan menyentuh karang.',
        'Bawa uang tunai dan perlengkapan pribadi yang cukup karena fasilitas di pulau terbatas.',
        'Ikuti aturan kawasan konservasi serta hargai adat setempat.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Raja+Ampat+Papua+Barat+Daya',
      popularity: 93,
      keywords: ['piaynemo', 'wayag', 'telaga bintang', 'papua', 'diving', 'snorkeling', 'pulau'],
      ticket: null
    },
    {
      id: 8,
      name: 'Labuan Bajo',
      slug: 'labuan-bajo',
      location: 'Labuan Bajo, Manggarai Barat',
      province: 'Nusa Tenggara Timur',
      category: 'Pulau',
      description:
        'Labuan Bajo adalah kota pelabuhan di ujung barat Pulau Flores yang menjadi gerbang menuju kawasan Taman Nasional Komodo. Kota ini memiliki teluk dengan bukit-bukit sabana, deretan kapal phinisi, dan suasana senja yang khas. Dari pelabuhannya, wisatawan berangkat dengan kapal untuk menjelajah pulau-pulau di sekitarnya.',
      image: 'assets/images/labuan-bajo-1.jpg',
      gallery: [
        'assets/images/labuan-bajo-1.jpg',
        'assets/images/labuan-bajo-2.jpg',
        'assets/images/labuan-bajo-3.jpg',
        'assets/images/labuan-bajo-4.jpg'
      ],
      highlights: [
        'Teluk dengan panorama bukit sabana dan kapal phinisi',
        'Titik keberangkatan tur laut menuju Taman Nasional Komodo',
        'Matahari terbenam di atas teluk dan pulau Kalong',
        'Suasana kota pelabuhan dengan kuliner seafood'
      ],
      activities: [
        'Menyusuri teluk dengan perahu atau kapal phinisi',
        'Menikmati sunset dari bukit sekitar kota',
        'Berangkat tur laut ke pulau-pulau di kawasan Komodo',
        'Mencicipi hidangan seafood di pesisir'
      ],
      tips: [
        'Pesan tur kapal atau penginapan lebih awal, terutama pada musim liburan.',
        'Bawa jaket tipis untuk perjalanan perahu pada pagi atau malam hari.',
        'Gunakan uang tunai secukupnya karena tidak semua tempat menerima pembayaran non-tunai.',
        'Jaga kebersihan laut dan lingkungan selama perjalanan dengan perahu.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Labuan+Bajo+Flores',
      popularity: 92,
      keywords: ['labuan bajo', 'flores', 'phinisi', 'komodo', 'manggarai', 'kalong', 'sunset'],
      ticket: null
    },
    {
      id: 9,
      name: 'Danau Toba',
      slug: 'danau-toba',
      location: 'Samosir',
      province: 'Sumatera Utara',
      category: 'Wisata Alam',
      description:
        'Danau Toba adalah danau vulkanik yang terbentuk dari letusan supervulkan purba dan menjadi salah satu danau terbesar di Asia Tenggara. Di tengahnya terletak Pulau Samosir, tempat budaya Batak tumbuh dan hidup. Udara sejuk, pemandangan bukit hijau di tepi air, serta kuliner khas Batak menjadikan kawasan ini destinasi yang kaya akan alam dan budaya.',
      image: 'assets/images/danau-toba-1.jpg',
      gallery: [
        'assets/images/danau-toba-1.jpg',
        'assets/images/danau-toba-2.jpg',
        'assets/images/danau-toba-3.jpg',
        'assets/images/danau-toba-4.jpg'
      ],
      highlights: [
        'Panorama danau vulkanik yang luas dengan latar bukit hijau',
        'Pulau Samosir dan peninggalan budaya Batak',
        'Udara sejuk dan suasana tepi danau yang tenang',
        'Kuliner khas Batak dan pasar tradisional'
      ],
      activities: [
        'Menyusuri tepi danau dan desa-desa di Pulau Samosir',
        'Berperahu atau menyeberang ke Pulau Samosir',
        'Mengunjungi desa adat dan melihat rumah tradisional Batak',
        'Menikmati matahari terbit di tepi danau'
      ],
      tips: [
        'Bawa jaket tipis karena suhu di kawasan danau cenderung sejuk.',
        'Hormati adat setempat saat mengunjungi desa dan rumah tradisional.',
        'Siapkan waktu lebih untuk menyeberang ke Pulau Samosir.',
        'Jangan membuang sampah ke danau dan bawa kembali sampah Anda.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Danau+Toba+Samosir',
      popularity: 89,
      keywords: ['toba', 'samosir', 'batak', 'danau', 'sumatera', 'vulkanik'],
      ticket: null
    },
    {
      id: 10,
      name: 'Taman Nasional Komodo',
      slug: 'taman-nasional-komodo',
      location: 'Manggarai Barat',
      province: 'Nusa Tenggara Timur',
      category: 'Wisata Alam',
      description:
        'Taman Nasional Komodo merupakan kawasan konservasi yang melindungi habitat komodo dan keanekaragaman laut di sekitarnya. Lanskapnya berupa pulau-pulau berbukit sabana yang bertemu dengan perairan biru jernih. Selain melihat komodo di Pulau Komodo dan Pulau Rinca, wisatawan dapat menikmati panorama dari Pulau Padar serta pantai-pantai berpasir merah muda.',
      image: 'assets/images/taman-nasional-komodo-1.jpg',
      gallery: [
        'assets/images/taman-nasional-komodo-1.jpg',
        'assets/images/taman-nasional-komodo-2.jpg',
        'assets/images/taman-nasional-komodo-3.jpg',
        'assets/images/taman-nasional-komodo-4.jpg'
      ],
      highlights: [
        'Pulau-pulau sabana dengan panorama laut biru jernih',
        'Kawasan konservasi komodo dan satwa liar Nusa Tenggara',
        'Titik pandang di perbukitan sekitar Pulau Padar dan Gili Lawa',
        'Perairan dengan terumbu karang dan pantai berpasir pink'
      ],
      activities: [
        'Trekking bersama pemandu untuk mengamati komodo di habitatnya',
        'Mendaki bukit untuk menikmati panorama pulau-pulau',
        'Snorkeling dan diving di perairan taman nasional',
        'Berperahu menyusuri pulau-pulau dalam kawasan'
      ],
      tips: [
        'Selalu gunakan pemandu resmi saat trekking di area komodo.',
        'Jaga jarak aman dari komodo dan hewan liar lainnya.',
        'Kenakan alas kaki yang nyaman untuk trekking di bukit savana.',
        'Patuhi aturan kawasan konservasi dan jangan meninggalkan sampah.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Nasional+Komodo+Flores',
      popularity: 90,
      keywords: ['komodo', 'padar', 'gili lawa', 'nusa tenggara', 'flores', 'snorkeling', 'trekking'],
      ticket: null
    },
    {
      id: 11,
      name: 'Tumpak Sewu',
      slug: 'tumpak-sewu',
      location: 'Pronojiwo, Lumajang',
      province: 'Jawa Timur',
      category: 'Air Terjun',
      description:
        'Tumpak Sewu adalah air terjun besar berbentuk tirai yang mengalir dari tebing melingkar di perbatasan Kabupaten Lumajang dan Malang. Airnya jatuh membentuk setengah lingkaran hijau yang dikelilingi hutan tropis, sering disebut mirip air terjun di luar negeri. Dari dasar lembah, pengunjung dapat merasakan langsung kabut air dan melihat dinding tebing yang menjulang tinggi.',
      image: 'assets/images/tumpak-sewu-1.jpg',
      gallery: [
        'assets/images/tumpak-sewu-1.jpg',
        'assets/images/tumpak-sewu-2.jpg',
        'assets/images/tumpak-sewu-3.jpg',
        'assets/images/tumpak-sewu-4.jpg'
      ],
      highlights: [
        'Tirai air terjun raksasa yang melingkar di tebing',
        'Pemandangan dari titik pandang atas dan dari dasar lembah',
        'Hutan tropis hijau di sekitar lembah',
        'Aliran sungai jernih dengan bebatuan besar'
      ],
      activities: [
        'Menikmati panorama dari titik pandang di atas tebing',
        'Turun ke dasar lembah untuk melihat air terjun dari dekat',
        'Berfoto dan menjelajah sungai di sekitar lembah',
        'Menikmati udara sejuk dan suara deras air terjun'
      ],
      tips: [
        'Gunakan alas kaki anti-selip dan siapkan pakaian ganti karena jalur menuju dasar lembah basah dan licin.',
        'Bawa jas hujan atau pelindung barang bawaan agar tetap kering.',
        'Ikuti jalur dan arahan petugas; hindari mendekat ke arus yang deras saat hujan.',
        'Datang pagi hari untuk menghindari keramaian.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tumpak+Sewu+Lumajang',
      popularity: 87,
      keywords: ['tumpak sewu', 'air terjun', 'lumajang', 'pronojiwo', 'malang', 'waterfall'],
      ticket: null
    },
    {
      id: 12,
      name: 'Pantai Pink',
      slug: 'pantai-pink',
      location: 'Taman Nasional Komodo, Manggarai Barat',
      province: 'Nusa Tenggara Timur',
      category: 'Pantai',
      description:
        'Pantai Pink adalah pantai di kawasan Taman Nasional Komodo yang pasirnya berwarna merah muda karena campuran butiran pasir putih dan pecahan karang merah. Air lautnya jernih dengan gradasi biru dan hijau, cocok untuk berenang dan snorkeling. Pantai yang tenang dengan bukit hijau di belakangnya membuatnya menjadi tempat peristirahatan yang menyenangkan di tengah perjalanan laut.',
      image: 'assets/images/pantai-pink-1.jpg',
      gallery: [
        'assets/images/pantai-pink-1.jpg',
        'assets/images/pantai-pink-2.jpg',
        'assets/images/pantai-pink-3.jpg',
        'assets/images/pantai-pink-4.jpg'
      ],
      highlights: [
        'Pasir berwarna merah muda yang khas',
        'Air laut jernih dengan gradasi biru dan hijau',
        'Latar bukit hijau dan suasana pantai yang tenang',
        'Lokasi snorkeling di sekitar pantai'
      ],
      activities: [
        'Berenang di perairan jernih sekitar pantai',
        'Snorkeling mengamati terumbu karang di dekat pantai',
        'Berjemur dan bersantai di sepanjang pasir pink',
        'Berperahu menjelajah pantai-pantai di kawasan Komodo'
      ],
      tips: [
        'Bawa tabir surya ramah terumbu karang dan hindari menyentuh karang.',
        'Siapkan air minum dan pelindung kepala karena pantai minim peneduh alami.',
        'Ikuti aturan pemandu dan kawasan taman nasional selama berkunjung.',
        'Bawa kembali sampah Anda agar pantai tetap bersih.'
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pink+Beach+Komodo+Flores',
      popularity: 84,
      keywords: ['pink beach', 'pantai pink', 'pink', 'komodo', 'flores', 'snorkeling'],
      ticket: null
    }
  ]
};
