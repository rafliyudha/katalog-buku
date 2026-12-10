import { Suspense } from "react";
import Link from "next/link";
import { ambilSemuaKategori } from "@/lib/data";
import { hapusKategori } from "./actions";
import Memuat from "@/components/Memuat";
import Pesan from "@/components/Pesan";
import TombolHapus from "@/components/TombolHapus";

export default function HalamanKategori({ searchParams }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Kategori</h1>
        <Link href="/kategori/tambah" className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white">
          + Tambah kategori
        </Link>
      </div>
      <Suspense fallback={<Memuat />}>
        <DaftarKategori searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DaftarKategori({ searchParams }) {
  const { pesan, galat } = await searchParams;
  const daftar = await ambilSemuaKategori();
  return (
    <>
      <Pesan pesan={pesan} galat={galat} />
      <table className="w-full bg-white text-left shadow-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-2">Nama</th>
            <th className="px-4 py-2">Keterangan</th>
            <th className="px-4 py-2">Jumlah buku</th>
            <th className="px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((k) => (
            <tr key={k.id} className="border-t border-slate-200">
              <td className="px-4 py-2">{k.nama}</td>
              <td className="px-4 py-2">{k.keterangan || "-"}</td>
              <td className="px-4 py-2">{k._count.buku}</td>
              <td className="space-x-3 px-4 py-2">
                <Link href={`/kategori/${k.id}/ubah`} className="text-indigo-700 hover:underline">
                  Ubah
                </Link>
                <TombolHapus action={hapusKategori} id={k.id} nama={k.nama} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}