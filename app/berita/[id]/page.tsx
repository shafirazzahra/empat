import { beritaList } from "@/data/berita";
type Props = Promise<{
    id: string
}>;
export default async function detailBerita({params}: {params: Props}) {
    const {id} = await params;
    const berita = beritaList.find((b) => b.id === id);
    return(
        <>
        Selamat Datang di Detail Berita<br/>
        Judul:{berita?.nama}<br/>
        Isi: {berita?.isi}
        </>
    )
}