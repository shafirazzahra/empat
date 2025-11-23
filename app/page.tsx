import Sidebar from "@/componens/sidebar";
import {beritaList} from "@/data/berita";
import Link from "next/link";

export default function berita() {
  return(
   <Sidebar title="">
     <div className="text-2xl"></div>
            <div className="bg-[url('/img/💤.jpg')] flex justify-center flex-col items-center bg-cover bg-bottom h-140 mt- rounded-b-md mx- ">
            <h3 className=" font-mono text-9xl warna">CAT🐾</h3>
            <h3 className="warna font-mono">Meow..Meoww...</h3>
            </div>
            <div className="mt-8">       
            </div>
           
    <h1 className="text-center text-4xl text-blue-600 font-mono">Berita Terkini</h1>
    <div className="flex md:flex-row flex-col bg-light-gray-500">
      <div className="md:w-1/3 w-full p-4">
      <img src="/img/download.jpg" alt="Gedung" className="rounded-md mb-4 transition-property: transform hover:scale-105 delay-300 " />
      <h2 className="text-5xl text-center text-indigo-800 font-mono">😺</h2>
      <p className="text-black font-mono">Satu matanya kebuka kayak mau cek apakah kamu masih memperhatikannya👁️🐱, sementara ekspresinya tuh antara ngantuk, bingung, dan gemes dalam satu paket. Warnanya yang kebiru-biruan juga bikin vibes-nya kayak kucing dari dunia digital yang lagi buffering🐾💙.
          Pokoknya, ini tipe foto yang random tapi bikin senyum tanpa alasan😸💕.</p>
          <Link href="/detailberita" className="float-left p-2 text-blue-400 rounded-b-md hover:text-cyan-100 transition-colors duration-300 ease-in-out">Read more</Link>
      </div>
      <div className="md:w-1/3 w-full p-4">
      <img src="/img/cat.jpg" alt="Gedung" className="rounded-md mb-4" />
      <h2 className="text-5xl text-center text-indigo-800 font-mono">😸</h2>
      <p className="text-black font-mono">Kucing ini benar-benar memancarkan aura superstar 😎✨. Dengan kacamata hitam yang dipasang pas di hidung mungilnya
         Pokoknya vibes-nya antara seleb, bos besar, dan kucing manja yang tahu dia pusat perhatian 😼🕶💅✨</p>
          <Link href="/detailberita" className="float-left p-2 text-blue-400 rounded-b-md hover:text-cyan-100 transition-colors duration-300 ease-in-out">Read more</Link>
      </div>
      <div className="md:w-1/3 w-full p-4">
      <img src="/img/download (1).jpg" alt="Gedung" className="rounded-md mb-4" />
      <h2 className="text-5xl text-center text-indigo-800 font-mono">😼</h2>
      <p className="font-mono text-black">Kucing kecil di foto itu lagi rebahan santai banget, kayak habis ngalahin dunia terus langsung tidur siang😸. 
          Cahaya biru bikin dia kelihatan kayak makhluk imut dari planet yang misinya cuma satu: bikin semua orang senyum💙.</p>
          <Link href="/detailberita" className="float-left p-2 text-blue-400 rounded-b-md hover:text-cyan-100 transition-colors duration-300 ease-in-out">Read more</Link>
      </div>
    </div>
   </Sidebar>
  )
}