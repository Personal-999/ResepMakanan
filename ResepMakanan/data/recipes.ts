
import { Recipe, Cuisine, Difficulty } from '../types';

export const CATEGORIES = [
  { id: 'sarapan', name: 'Sarapan', icon: '🍳' },
  { id: 'makan-siang', name: 'Makan Siang', icon: '🍲' },
  { id: 'makan-malam', name: 'Makan Malam', icon: '🍽️' },
  { id: 'camilan', name: 'Camilan', icon: '🥨' },
  { id: 'dessert', name: 'Dessert', icon: '🍰' },
  { id: 'minuman', name: 'Minuman', icon: '🥤' },
  { id: 'vegan', name: 'Vegan', icon: '🥗' },
  { id: 'halal', name: 'Halal', icon: '🌙' },
];

const recipes: Recipe[] = [
  {
    id: 'rendang-daging-hitam',
    title: 'Rendang Daging Sapi Minang Asli',
    description: 'Mahakarya kuliner dunia, daging sapi yang dimasak pelan dengan 22 jenis rempah hingga bumbu mengkaramelisasi dan menghitam sempurna.',
    thumbnail: 'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0, reviews: 5600, prepTime: 45, cookTime: 360, servings: 8,
    difficulty: 'Ahli', cuisine: 'Indonesia', category: 'makan-siang',
    isPopular: true,
    tags: ['Padang', 'Daging', 'Premium'],
    ingredients: [
      { item: 'Daging Sapi Paha Belakang (Topside) - Potong Searah Serat', amount: 1, unit: 'kg', prepTimeSeconds: 900 },
      { item: 'Santan Kental Fresh (Dari 4 butir Kelapa Tua pilihan)', amount: 2.5, unit: 'liter', prepTimeSeconds: 600 },
      { item: 'Cabai Merah Keriting (Giling Halus Tanpa Air)', amount: 250, unit: 'g', prepTimeSeconds: 400 },
      { item: 'Bawang Merah Sumenep (Iris & Haluskan)', amount: 150, unit: 'g', prepTimeSeconds: 300 },
      { item: 'Bawang Putih Kating (Haluskan)', amount: 80, unit: 'g', prepTimeSeconds: 200 },
      { item: 'Jahe Tua (Emprit) - Parut halus', amount: 50, unit: 'g', prepTimeSeconds: 180 },
      { item: 'Lengkuas Tua (Geprek & Ambil Seratnya)', amount: 120, unit: 'g', prepTimeSeconds: 240 },
      { item: 'Ketumbar Bubuk (Sangrai Dulu)', amount: 2, unit: 'sdm', prepTimeSeconds: 60 },
      { item: 'Buah Pala (Parut Halus)', amount: 0.5, unit: 'butir', prepTimeSeconds: 60 },
      { item: 'Cengkeh & Kapulaga Putih', amount: 4, unit: 'butir', prepTimeSeconds: 20 },
      { item: 'Asam Kandis (Jangan diganti asam jawa)', amount: 3, unit: 'keping', prepTimeSeconds: 10 },
      { item: 'Daun Kunyit (Ikat Simpul)', amount: 2, unit: 'lembar', prepTimeSeconds: 30 }
    ],
    instructions: [
      { step: 1, text: 'Potong daging ukuran 4x4cm. Tips: Jangan terlalu kecil agar tidak hancur saat pengadukan 6 jam.', timerSeconds: 900 },
      { step: 2, text: 'Masak santan bersama bumbu halus dan rempah daun. Gunakan api sedang, aduk terus dengan gerakan angka 8 agar santan tidak pecah hingga mendidih dan mengeluarkan minyak (minyak bening keluar).', timerSeconds: 1800 },
      { step: 3, text: 'Masukkan daging. Kecilkan api ke level medium-low. Masak hingga santan mengental cokelat (tahap Kalio). Proses ini memakan waktu sekitar 2-3 jam.', timerSeconds: 7200 },
      { step: 4, text: 'Tahap Krusial: Kecilkan api ke level paling kecil. Aduk terus perlahan tanpa henti (teknik dedak) hingga bumbu mengering, berwarna hitam legam, dan minyak terserap kembali ke bumbu. Rendam dalam minyaknya semalam untuk rasa terbaik.', timerSeconds: 14400 }
    ],
    nutrition: { calories: 680, protein: 45, carbs: 12, fat: 52 }, createdAt: '2024-02-01'
  },
  {
    id: 'gudeg-jogja-asli',
    title: 'Gudeg Nangka Jogja Yu Djum Style',
    description: 'Sayur nangka muda yang dimasak sangat lama dengan daun jati untuk warna merah alami dan rasa manis gurih yang medok.',
    thumbnail: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9, reviews: 1200, prepTime: 60, cookTime: 480, servings: 6,
    difficulty: 'Ahli', cuisine: 'Indonesia', category: 'makan-siang',
    tags: ['Yogyakarta', 'Manis', 'Legendaris'],
    ingredients: [
      { item: 'Nangka Muda (Gori) - Potong kasar', amount: 1, unit: 'kg', prepTimeSeconds: 1200 },
      { item: 'Air Kelapa Tua (Bukan air biasa)', amount: 1.5, unit: 'liter', prepTimeSeconds: 60 },
      { item: 'Gula Merah Aren Gelap (Sisir)', amount: 250, unit: 'g', prepTimeSeconds: 300 },
      { item: 'Daun Jati Muda (Untuk pewarna merah alami)', amount: 5, unit: 'lembar', prepTimeSeconds: 60 },
      { item: 'Kemiri (Sangrai & Haluskan)', amount: 10, unit: 'butir', prepTimeSeconds: 240 },
      { item: 'Lengkuas (Iris tipis memanjang)', amount: 5, unit: 'cm', prepTimeSeconds: 60 },
      { item: 'Ketumbar (Haluskan kasar)', amount: 1, unit: 'sdm', prepTimeSeconds: 30 },
      { item: 'Santan Kental (Tanpa air)', amount: 500, unit: 'ml', prepTimeSeconds: 300 }
    ],
    instructions: [
      { step: 1, text: 'Alasi dasar kendil (panci tanah liat) dengan daun jati. Susun nangka muda, lengkuas, dan bumbu halus di atasnya.', timerSeconds: 600 },
      { step: 2, text: 'Tuangkan air kelapa dan masukkan gula aren. Masak dengan api sangat kecil selama 4 jam hingga nangka lunak dan air menyusut setengah.', timerSeconds: 14400 },
      { step: 3, text: 'Tuangkan santan kental. Masak kembali selama 3-4 jam tanpa diaduk agar nangka tidak hancur (tahap pengeringan/Gudeg Kering).', timerSeconds: 10800 },
      { step: 4, text: 'Diamkan semalaman (di-inep) di suhu ruang dalam kendil agar bumbu meresap sempurna sebelum disajikan.', timerSeconds: 28800 }
    ],
    nutrition: { calories: 320, protein: 6, carbs: 55, fat: 12 }, createdAt: '2024-03-05'
  },
  {
    id: 'soto-makassar-asli',
    title: 'Coto Makassar Kuah Kacang Rempah',
    description: 'Hidangan daging sapi legendaris dari Sulawesi Selatan dengan kuah kental hasil rebusan air cucian beras dan kacang tanah sangrai.',
    thumbnail: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0, reviews: 890, prepTime: 40, cookTime: 90, servings: 5,
    difficulty: 'Menengah', cuisine: 'Indonesia', category: 'makan-siang',
    tags: ['Makassar', 'Daging', 'Kacang'],
    ingredients: [
      { item: 'Daging Sapi & Jeroan (Hati, Paru)', amount: 1, unit: 'kg', prepTimeSeconds: 1200 },
      { item: 'Kacang Tanah (Sangrai & Giling Halus)', amount: 250, unit: 'g', prepTimeSeconds: 600 },
      { item: 'Air Cucian Beras Kedua (Tajin)', amount: 2, unit: 'liter', prepTimeSeconds: 120 },
      { item: 'Jintan Putih (Sangrai & Haluskan)', amount: 1, unit: 'sdt', prepTimeSeconds: 60 },
      { item: 'Biji Pala (Geprek)', amount: 1, unit: 'butir', prepTimeSeconds: 30 },
      { item: 'Serai (Bagian putih, Memarkan)', amount: 3, unit: 'batang', prepTimeSeconds: 60 },
      { item: 'Bawang Putih (Tumis hingga layu baru haluskan)', amount: 10, unit: 'siung', prepTimeSeconds: 300 }
    ],
    instructions: [
      { step: 1, text: 'Rebus daging dan jeroan dalam air cucian beras bersama serai dan pala hingga empuk. Angkat daging, potong dadu 1.5cm.', timerSeconds: 3600 },
      { step: 2, text: 'Tumis bumbu halus (bawang putih, jintan, ketumbar, merica) hingga harum dan matang sempurna.', timerSeconds: 600 },
      { step: 3, text: 'Masukkan bumbu tumis dan kacang tanah giling ke dalam air rebusan daging. Aduk hingga kuah mengental dan mendidih.', timerSeconds: 900 },
      { step: 4, text: 'Sajikan potongan daging di mangkuk, siram dengan kuah panas. Wajib tambah perasan jeruk nipis dan sambal tauco.', timerSeconds: 120 }
    ],
    nutrition: { calories: 450, protein: 32, carbs: 18, fat: 28 }, createdAt: '2024-04-12'
  },
  {
    id: 'wedang-jahe-rempah',
    title: 'Wedang Jahe Madu Rempah Imunitas',
    description: 'Minuman jahe hangat tradisional yang dipadukan dengan rempah eksotis untuk meningkatkan imunitas tubuh.',
    thumbnail: 'https://images.unsplash.com/photo-1630155010629-f187313045f2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9, reviews: 410, prepTime: 10, cookTime: 15, servings: 2,
    difficulty: 'Pemula', cuisine: 'Indonesia', category: 'minuman',
    isPopular: true,
    tags: ['Tradisional', 'Hangat', 'Herbal'],
    ingredients: [
      { item: 'Jahe Emprit (Bakar sebentar, kupas, geprek)', amount: 100, unit: 'g', prepTimeSeconds: 300 },
      { item: 'Gula Aren/Merah (Sisir halus)', amount: 50, unit: 'g', prepTimeSeconds: 120 },
      { item: 'Kayu Manis Batang (Cina)', amount: 1, unit: 'batang', prepTimeSeconds: 10 },
      { item: 'Cengkeh Kering (Kualitas Super)', amount: 3, unit: 'butir', prepTimeSeconds: 20 },
      { item: 'Kapulaga Putih', amount: 2, unit: 'butir', prepTimeSeconds: 20 },
      { item: 'Daun Pandan (Ikat Simpul)', amount: 1, unit: 'lembar', prepTimeSeconds: 30 },
      { item: 'Madu Hutan Murni', amount: 2, unit: 'sdm', prepTimeSeconds: 20 },
      { item: 'Air Mineral', amount: 600, unit: 'ml', prepTimeSeconds: 10 }
    ],
    instructions: [
      { step: 1, text: 'Bakar jahe utuh di atas api kecil hingga aromanya keluar dan kulit sedikit menghitam, kemudian kerik kulitnya dan geprek hingga memar.', timerSeconds: 300 },
      { step: 2, text: 'Rebus air bersama jahe geprek, kayu manis, cengkeh, kapulaga, dan daun pandan. Gunakan api kecil agar sari rempah keluar perlahan dan air tidak cepat menyusut.', timerSeconds: 900 },
      { step: 3, text: 'Masukkan gula aren sisir, aduk hingga larut sempurna dan air berubah warna menjadi kecokelatan.', timerSeconds: 120 },
      { step: 4, text: 'Saring wedang ke dalam cangkir saji. Tambahkan madu saat suhu air sudah sedikit turun (sekitar 60°C) agar nutrisi madu tidak rusak. Sajikan hangat.', timerSeconds: 60 }
    ],
    nutrition: { calories: 110, protein: 0, carbs: 28, fat: 0 }, createdAt: '2024-05-17'
  }
];

export const MOCK_RECIPES: Recipe[] = recipes;
