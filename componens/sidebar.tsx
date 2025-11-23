"use client"
import {ReactNode,useEffect, useState} from "react";
import Link from "next/link";

type SidebarProps = {
  children: ReactNode;
  title: string;
};
export default function Sidebar({children, title}: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <div className="text-blue-400 flex justify-end p-4 ">
                <div className={"hidden md:inline"}>
                <Link href="/" className="text-blue-600 hover:text-amber-400 transition-colors duration-300 ease-in-out text-xl font-mono ml-4">Home</Link> 
                <Link href="/profil" className="text-blue-600 hover:text-amber-400 transition-colors duration-300 ease-in-out text-xl font-mono ml-4"> Profil</Link> 
                <Link href="/berita" className="text-blue-600 hover:text-amber-400 transition-colors duration-300 ease-in-out text-xl font-mono ml-4">Berita</Link>
                </div>  
                {isOpen ? (
                    <button onClick={() => setIsOpen(false)} className="md:hidden absolute right-2 top-2 text-sm font-bold">X</button>
                ): (
                    <button onClick={() => setIsOpen(true)} className="md:hidden absolute right-2 top-2 text-sm font-bold">Menu</button>
                )}
            </div>
            {isOpen && (
               <div className={"flex flex-col md:hidden"}>
                <Link href="/home" className="text-blue-600 hover:text-yellow-100 transition-colors duration-300 ease-in-out text-xl font-mono ml-4">Home</Link> 
                <Link href="/profil" className="text-blue-600 hover:text-yellow-100 transition-colors duration-300 ease-in-out text-xl font-mono ml-4"> Profil</Link> 
                <Link href="/berita" className="text-blue-600 hover:text-yellow-100 transition-colors duration-300 ease-in-out text-xl font-mono ml-4">Berita</Link>
                </div>  
            )}
            <div>{children}</div>
             <div className="text-black mt-4 bg-blue-600 p-20 font-mono grid  grid-cols-3 ">
                <div>alamat: Jl. Merdeka No. 123, Jakarta, Indonesia </div>
                <div>kontak: (021) 123-4567</div>  
                <div>instagram: S_hfiraa </div>
            </div>
            

            
                
        </>
    );
}