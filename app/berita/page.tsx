import NewsCard from "@/componens/NewsCard";

export default function BeritaPage() {
  const dataBerita = [
    {
      title: "Kucing Persia",
      desc: "Kucing ini umum dipelihara di rumah karena rambutnya yang halus dan membuatnya tampak cantik dan mewah.Sifat kucing ini sangat ramah, santai, dan cerdas. Kucing ini membutuhkan perawatan estra agar tetap cantik.",
      date: "30 Oktober 2024",
      image: "/img/download (5).jpg",
    },
    {
      title: "Kucing Ragdoll",
      desc: "Kucing ini memiliki mata biru dan rambut yang sangat lembut. Jenis ini memiliki sifat yang dantai dan suka disayang. Ragdoll termasuk kucing besar dengan berat sekitar 9 kg.",
      date: "18 November 2023",
      image: "/img/mew.jpg",
    },
    {
      title: " Kucing Scottish Fold",
      desc: "Kucing ini memiliki keunikan yaitu pada telinganya yang terlipat. Mereka juga unik karena bisa duduk dengan kaki belakang. Hewan ini sangat antusias mengikuti semua kegiatan majikannya.",
      date: "15 Januari 2025",
      image: "/img/download (3).jpg",
    },
    {
      title: "Kucing Munchkin",
      desc: "Kucing ini memiliki keunikan yaitu kaki pendek atau kaki yang lebih pendek dari rata-rata kucing lainnya. Jenis kucing ini sangat cepat dan tingkas dalam bergerak.Ia sangat aktif berlarian.",
      date: "14 Mei 2024",
      image: "/img/catt.jpg",
    },
    {
      title: "Kucing Siamese",
      desc: "Ciri khas kucing siam adalah bentuk tubuh ramping, ekor panjang, mata biru, dan bulu pendek dengan titik gelap pada wajah, telinga, ekor, dan kakinya, Kucing ini tidak terlalu manja.",
      date: "30 November 2023",
      image: "/img/download (4).jpg",
    },
    {
      title: "Kucing Bengal",
      desc: "Kucing ini menyerupai macan tutul juga bisa menjadi teman. Mereka sangat lincah dan tidak mudah bosan. Bengal mempunyai tubuh yang besar karena posturnya tegap.",
      date: "28 November 2023",
      image: "/img/Silver bengal cat genetic.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">Berita Terbaru</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {dataBerita.map((item, i) => (
          <NewsCard key={i} {...item} />
        ))}
      </div>
    </main>
  );
}
