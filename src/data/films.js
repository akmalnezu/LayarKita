/**
 * ============================================================================
 * DATA KATALOG FILM & REFERENSI GENRE LAYARKITA
 * ============================================================================
 * Cara menambah film baru:
 * 1. Salin salah satu objek di dalam array `INITIAL_FILMS`.
 * 2. Pastikan `id` dan `slug` unik (slug dipakai di URL: /film/<slug>).
 * 3. Atur warna poster geometris pada properti `palette` (bg, moon, halo, light, streak).
 * ============================================================================
 */

/** Daftar seluruh genre yang muncul di bagian "Jelajahi berdasarkan genre" */
export const GENRES = [
  'Action',
  'Drama',
  'Sci-Fi',
  'Thriller',
  'Animation',
  'Adventure',
  'Fantasy',
  'Horror',
  'Comedy',
  'Romance',
  'Dokumenter'
]

/** Tag mood/vibe yang dapat dipilih pengguna saat menulis ulasan */
export const MOOD_TAGS = [
  'Sinematografi Gokil',
  'Wajib Nonton',
  'Plot Twist',
  'Bikin Baper',
  'Soundtrack Epik',
  'Cocok Nonton Bareng'
]

/** Data awal katalog film (disimpan ke localStorage saat pengguna berinteraksi) */
export const INITIAL_FILMS = [
  {
    id: 1,
    slug: 'merah-putih-one-for-all',
    title: 'Merah Putih : One For All',
    posterTitle: 'Merah Putih :\nOne For All',
    year: 2025,
    duration: 70,
    director: 'Endriarto',
    genre: 'Animation',
    genres: ['Animation', 'Adventure', 'Drama'],
    categoryTrail: 'FILM  /  ANIMATION  /  PETUALANGAN',
    rating: 9.9,
    ratingCount: 12420,
    ratingLabel: '12.4k rating',
    featured: true,
    editorPick: true,
    trending: true,
    shortSynopsis:
      'Eight diverse kids form "Tim Merah Putih" to guard Indonesia\'s flag for Independence Day.',
    synopsis:
      'Eight diverse kids form "Tim Merah Putih" to guard Indonesia\'s flag for Independence Day. When it goes missing, they unite on a mission to retrieve it, learning teamwork, patriotism, and the power of unity in diversity.',
    cast: ['Raka Pratama', 'Nadia Kirana', 'Bima Satria', 'Siti Rahma'],
    palette: {
      bg: '#49351f',
      moon: '#d89b48',
      halo: '#99642c',
      light: '#f2d3a2',
      streak: '#f7e9c6'
    },
    reviews: [
      {
        id: 'rev-101',
        author: 'Adel',
        avatarBg: '#2d3a2e',
        stars: 5,
        mood: 'Wajib Nonton',
        comment: 'Filmnya penuh semangat kebersamaan, cocok banget ditonton bareng keluarga!',
        date: '2 hari lalu',
        helpful: 42
      },
      {
        id: 'rev-102',
        author: 'Whera W.',
        avatarBg: '#2e3446',
        stars: 5,
        mood: 'Cocok Nonton Bareng',
        comment: 'Ceritanya hangat dan penuh makna persatuan, animasinya penuh warna.',
        date: '5 hari lalu',
        helpful: 29
      }
    ]
  },
  {
    id: 2,
    slug: 'dune-part-two',
    title: 'Dune: Part Two',
    posterTitle: 'DUNE II',
    year: 2024,
    duration: 166,
    director: 'Denis Villeneuve',
    genre: 'Sci-Fi',
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    categoryTrail: 'FILM  /  SCI-FI  /  PETUALANGAN',
    rating: 8.7,
    ratingCount: 12410,
    ratingLabel: '12.4k rating',
    featured: true,
    editorPick: true,
    trending: true,
    shortSynopsis:
      'Paul Atreides menyatukan diri dengan Chani dan Fremen untuk mengubah nasib Arrakis.',
    synopsis:
      'Di tengah gurun Arrakis yang membara, Paul Atreides harus memilih antara cinta sejatinya dan nasib alam semesta. Kisah epik tentang kekuasaan, ramalan, pengkhianatan, dan konsekuensi sebuah legenda.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem'],
    palette: {
      bg: '#4a351e',
      moon: '#e5a957',
      halo: '#a56b2e',
      light: '#f4d9a8',
      streak: '#faeac9'
    },
    reviews: [
      {
        id: 'rev-201',
        author: 'Nadia P.',
        avatarBg: '#3a2d24',
        stars: 5,
        mood: 'Sinematografi Gokil',
        comment: 'Sinematografi dan sound design Hans Zimmer benar-benar memukau dari awal sampai akhir.',
        date: '1 hari lalu',
        helpful: 68
      },
      {
        id: 'rev-202',
        author: 'Dimas A.',
        avatarBg: '#23313d',
        stars: 5,
        mood: 'Soundtrack Epik',
        comment: 'Skala epiknya nggak ada lawan. Adegan gurunnya terasa magis banget.',
        date: '4 hari lalu',
        helpful: 35
      }
    ]
  },
  {
    id: 3,
    slug: 'interstellar',
    title: 'Interstellar',
    posterTitle: 'INTERSTELLAR',
    year: 2014,
    duration: 169,
    director: 'Christopher Nolan',
    genre: 'Sci-Fi',
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    categoryTrail: 'FILM  /  SCI-FI  /  DRAMA',
    rating: 8.7,
    ratingCount: 18940,
    ratingLabel: '18.9k rating',
    featured: false,
    editorPick: true,
    trending: true,
    shortSynopsis:
      'Sekelompok penjelajah menembus lubang cacing demi mencari rumah baru bagi umat manusia.',
    synopsis:
      'Ketika Bumi mulai kehabisan waktu akibat krisis pangan global, mantan pilot NASA Cooper direkrut untuk misi lintas galaksi melewati wormhole. Di balik teori relativitas, ini adalah kisah cinta ayah dan anak yang melampaui ruang dan waktu.',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    palette: {
      bg: '#142d4d',
      moon: '#7da6d6',
      halo: '#d4a94f',
      light: '#cfe2f8',
      streak: '#e8f1fc'
    },
    reviews: [
      {
        id: 'rev-301',
        author: 'Fajar R.',
        avatarBg: '#1c324a',
        stars: 5,
        mood: 'Bikin Baper',
        comment: 'Setiap nonton ulang adegan pesan video dari Murph selalu merinding dan berkaca-kaca.',
        date: '3 hari lalu',
        helpful: 91
      }
    ]
  },
  {
    id: 4,
    slug: 'parasite',
    title: 'Parasite',
    posterTitle: 'PARASITE',
    year: 2019,
    duration: 132,
    director: 'Bong Joon-ho',
    genre: 'Thriller',
    genres: ['Thriller', 'Drama', 'Comedy'],
    categoryTrail: 'FILM  /  THRILLER  /  DRAMA',
    rating: 8.5,
    ratingCount: 15200,
    ratingLabel: '15.2k rating',
    featured: false,
    editorPick: true,
    trending: true,
    shortSynopsis:
      'Keluarga Kim menyusup ke dalam rumah tangga kaya keluarga Park lewat rangkaian rencana cerdik.',
    synopsis:
      'Keserakahan dan ketimpangan kelas sosial berbenturan dalam satir gelap yang brilian. Ketika keluarga Kim satu per satu berhasil bekerja di rumah mewah keluarga Park, sebuah rahasia tak terduga di ruang bawah tanah mengubah segalanya.',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
    palette: {
      bg: '#233626',
      moon: '#8eb178',
      halo: '#d49a5a',
      light: '#d8e8c8',
      streak: '#eff6e8'
    },
    reviews: [
      {
        id: 'rev-401',
        author: 'Salsa K.',
        avatarBg: '#273a2b',
        stars: 5,
        mood: 'Plot Twist',
        comment: 'Transisi dari komedi ke thriller di pertengahan film bener-bener masterclass!',
        date: '6 hari lalu',
        helpful: 54
      }
    ]
  },
  {
    id: 5,
    slug: 'across-the-spider-verse',
    title: 'Across the Spider-Verse',
    posterTitle: 'ACROSS THE\nSPIDER-VERSE',
    year: 2023,
    duration: 140,
    director: 'Joaquim Dos Santos',
    genre: 'Animation',
    genres: ['Animation', 'Action', 'Sci-Fi'],
    categoryTrail: 'FILM  /  ANIMATION  /  ACTION',
    rating: 8.6,
    ratingCount: 11350,
    ratingLabel: '11.3k rating',
    featured: false,
    editorPick: false,
    trending: true,
    shortSynopsis:
      'Miles Morales melintasi Multiverse dan bertemu para Spider-People penjaga kanon realitas.',
    synopsis:
      'Miles Morales kembali beraksi melintasi dimensi bersama Gwen Stacy. Saat para pahlawan berselisih soal cara menghadapi ancaman baru, Miles harus mendefinisikan ulang arti menjadi seorang pahlawan demi menyelamatkan orang yang paling ia cintai.',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac', 'Brian Tyree Henry'],
    palette: {
      bg: '#341645',
      moon: '#f0579f',
      halo: '#7e6df2',
      light: '#f7b6d6',
      streak: '#fde0ef'
    },
    reviews: [
      {
        id: 'rev-501',
        author: 'Rizky M.',
        avatarBg: '#3e1e52',
        stars: 5,
        mood: 'Sinematografi Gokil',
        comment: 'Tiap frame kayak poster seni yang bisa dipajang di dinding. Visual animasi terbaik dekade ini.',
        date: '2 hari lalu',
        helpful: 47
      }
    ]
  },
  {
    id: 6,
    slug: 'the-batman',
    title: 'The Batman',
    posterTitle: 'THE BATMAN',
    year: 2022,
    duration: 176,
    director: 'Matt Reeves',
    genre: 'Action',
    genres: ['Action', 'Thriller', 'Drama'],
    categoryTrail: 'FILM  /  ACTION  /  NOIR',
    rating: 7.8,
    ratingCount: 14120,
    ratingLabel: '14.1k rating',
    featured: false,
    editorPick: false,
    trending: true,
    shortSynopsis:
      'Di tahun keduanya memerangi kejahatan, Batman memburu Riddler yang mengungkap korupsi Gotham.',
    synopsis:
      'Nuansa detektif noir yang kelam, hujan tak berujung di Gotham, dan teka-teki mematikan dari The Riddler memaksa Bruce Wayne menghadapi masa lalu keluarganya sendiri sambil bersekutu dengan Catwoman dan Letnan Gordon.',
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Paul Dano', 'Jeffrey Wright'],
    palette: {
      bg: '#1c2431',
      moon: '#7b92ad',
      halo: '#c93838',
      light: '#cdd8e6',
      streak: '#e8eef5'
    },
    reviews: [
      {
        id: 'rev-601',
        author: 'Kevin T.',
        avatarBg: '#272f3d',
        stars: 4,
        mood: 'Soundtrack Epik',
        comment: 'Atmosfer Gotham yang gelap dan tema musik Michael Giacchino bikin tegang terus.',
        date: '1 minggu lalu',
        helpful: 31
      }
    ]
  },
  {
    id: 7,
    slug: 'past-lives',
    title: 'Past Lives',
    posterTitle: 'PAST LIVES',
    year: 2023,
    duration: 106,
    director: 'Celine Song',
    genre: 'Drama',
    genres: ['Drama', 'Romance'],
    categoryTrail: 'FILM  /  DRAMA  /  ROMANCE',
    rating: 8.0,
    ratingCount: 7850,
    ratingLabel: '7.8k rating',
    featured: false,
    editorPick: true,
    trending: true,
    shortSynopsis:
      'Dua sahabat masa kecil dari Seoul dipertemukan kembali di New York dua dekade kemudian.',
    synopsis:
      'Nora dan Hae Sung dipisahkan ketika keluarga Nora pindah dari Korea Selatan. Dua puluh tahun kemudian, mereka bertemu kembali selama seminggu penuh di New York, merenungkan takdir, pilihan hidup, dan konsep In-Yun.',
    cast: ['Greta Lee', 'Teo Yoo', 'John Magaro'],
    palette: {
      bg: '#422130',
      moon: '#f0b8c0',
      halo: '#a9647a',
      light: '#f7d9de',
      streak: '#fcedf0'
    },
    reviews: [
      {
        id: 'rev-701',
        author: 'Ayu L.',
        avatarBg: '#4c2939',
        stars: 5,
        mood: 'Bikin Baper',
        comment: 'Sederhana, jujur, dan membekas lama banget setelah credit title selesai.',
        date: '3 hari lalu',
        helpful: 63
      }
    ]
  },
  {
    id: 8,
    slug: 'laskar-pelangi',
    title: 'Laskar Pelangi',
    posterTitle: 'LASKAR\nPELANGI',
    year: 2008,
    duration: 125,
    director: 'Riri Riza',
    genre: 'Drama',
    genres: ['Drama', 'Adventure'],
    categoryTrail: 'FILM  /  DRAMA  /  KELUARGA',
    rating: 8.2,
    ratingCount: 21400,
    ratingLabel: '21.4k rating',
    featured: false,
    editorPick: true,
    trending: false,
    shortSynopsis:
      'Sepuluh anak Belitung memperjuangkan hak pendidikan dan mimpi mereka di SD Muhammadiyah.',
    synopsis:
      'Berlatar Pulau Belitung tahun 1970-an, Ikal, Lintang, Mahar, dan tujuh sahabat lainnya berjuang mempertahankan sekolah sederhana mereka bersama Ibu Muslimah dan Pak Harfan. Sebuah ode abadi untuk persahabatan dan harapan.',
    cast: ['Cut Mini', 'Ikranagara', 'Zulfanny', 'Ferdian'],
    palette: {
      bg: '#1c3b38',
      moon: '#e8c45e',
      halo: '#4ea89d',
      light: '#f5e4a8',
      streak: '#faf2d4'
    },
    reviews: [
      {
        id: 'rev-801',
        author: 'Budi S.',
        avatarBg: '#20403d',
        stars: 5,
        mood: 'Wajib Nonton',
        comment: 'Klasik perfilman Indonesia yang nggak lekang oleh waktu. Penuh inspirasi!',
        date: '4 hari lalu',
        helpful: 77
      }
    ]
  },
  {
    id: 9,
    slug: 'the-green-knight',
    title: 'The Green Knight',
    posterTitle: 'THE GREEN\nKNIGHT',
    year: 2021,
    duration: 130,
    director: 'David Lowery',
    genre: 'Fantasy',
    genres: ['Fantasy', 'Adventure', 'Horror'],
    categoryTrail: 'FILM  /  FANTASY  /  ADVENTURE',
    rating: 6.9,
    ratingCount: 6120,
    ratingLabel: '6.1k rating',
    featured: false,
    editorPick: false,
    trending: false,
    shortSynopsis:
      'Sir Gawain memulai perjalanan mistis menghadapi Ksatria Hijau demi membuktikan kehormatannya.',
    synopsis:
      'Adaptasi puitis dan hipnotis dari legenda Arthurian. Keponakan Raja Arthur yang nekat, Sir Gawain, menerima tantangan misterius dari sosok Green Knight dan harus menempuh perjalanan penuh ujian moral melintasi negeri berkabut.',
    cast: ['Dev Patel', 'Alicia Vikander', 'Joel Edgerton', 'Sarita Choudhury'],
    palette: {
      bg: '#2b2442',
      moon: '#f2c94c',
      halo: '#6c5ce7',
      light: '#f7e194',
      streak: '#fcf1c7'
    },
    reviews: [
      {
        id: 'rev-901',
        author: 'Rama D.',
        avatarBg: '#322b4d',
        stars: 4,
        mood: 'Sinematografi Gokil',
        comment: 'Visualnya seperti lukisan abad pertengahan yang hidup. Slow-burn tapi memikat.',
        date: '1 minggu lalu',
        helpful: 19
      }
    ]
  }
]
