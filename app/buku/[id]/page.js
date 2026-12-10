import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilBuku } from "@/lib/data";
import { hapusBuku } from "../actions";
import Memuat from "@/components/Memuat";
import Pesan from "@/components/Pesan";
import TombolHapus from "@/components/TombolHapus";

export default function HalamanDetailBuku({ params, searchParams }) {
  return (
    <div className="max-w-lg">
      <Suspense fallback={<Memuat />}>
        <DetailBuku params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DetailBuku({ params, searchParams }) {
  const { id } = await params;
  const { pesan } = await searchParams;
  const buku = await ambilBuku(id);
  if (!buku) notFound();

  return (
    <>
      <Pesan pesan={pesan} />
      <h1 className="text-2xl font-bold">{buku.judul}</h1>
      <dl className="mt-4 grid grid-cols-3 gap-y-2 rounded-xl bg-white p-4 shadow-sm">
        <dt className="text-slate-500">Penulis</dt>
        <dd className="col-span-2">{buku.penulis}</dd>
        <dt className="text-slate-500">Penerbit</dt>
        <dd className="col-span-2">{buku.penerbit}</dd>
        <dt className="text-slate-500">Tahun terbit</dt>
        <dd className="col-span-2">{buku.tahun}</dd>
        <dt className="text-slate-500">Kategori</dt>
        <dd className="col-span-2">{buku.kategori.nama}</dd>
        <dt className="text-slate-500">Stok</dt>
        <dd className="col-span-2">{buku.stok}</dd>
      </dl>
      <div className="mt-4 space-x-4">
        <Link href={`/buku/${buku.id}/ubah`} className="text-indigo-700 hover:underline">
          Ubah
        </Link>
        <TombolHapus action={hapusBuku} id={buku.id} nama={buku.judul} />
        <Link href="/buku" className="text-slate-600 hover:underline">
          Kembali
        </Link>
      </div>
    </>
  );
}