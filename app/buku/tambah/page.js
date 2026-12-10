import { Suspense } from "react";
import FormBuku from "@/components/FormBuku";
import Memuat from "@/components/Memuat";
import { ambilSemuaKategori } from "@/lib/data";
import { tambahBuku } from "../actions";

export default function HalamanTambahBuku() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Tambah Buku</h1>
      <Suspense fallback={<Memuat />}>
        <FormTambahBuku />
      </Suspense>
    </div>
  );
}

async function FormTambahBuku() {
  const daftarKategori = await ambilSemuaKategori();
  return <FormBuku action={tambahBuku} daftarKategori={daftarKategori} />;
}