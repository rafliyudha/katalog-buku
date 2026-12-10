import { Suspense } from "react";
import Link from "next/link";
import { ambilSemuaBuku, ambilSemuaKategori } from "@/lib/data";
import { hapusBuku } from "./actions";
import Memuat from "@/components/Memuat";
import Pesan from "@/components/Pesan";
import TabelBuku from "@/components/TabelBuku";

export default function HalamanBuku({ searchParams }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Buku</h1>
        <Link href="/buku/tambah" className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white">
          + Tambah buku
        </Link>
      </div>
      <Suspense fallback={<Memuat />}>
        <DaftarBuku searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DaftarBuku({ searchParams }) {
  const { pesan, galat } = await searchParams;
  const [daftarBuku, daftarKategori] = await Promise.all([ambilSemuaBuku(), ambilSemuaKategori()]);
  return (
    <>
      <Pesan pesan={pesan} galat={galat} />
      <TabelBuku daftarBuku={daftarBuku} daftarKategori={daftarKategori} hapusBuku={hapusBuku} />
    </>
  );
}