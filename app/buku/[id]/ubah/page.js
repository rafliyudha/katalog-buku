import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormBuku from "@/components/FormBuku";
import Memuat from "@/components/Memuat";
import { ambilBuku, ambilSemuaKategori } from "@/lib/data";
import { ubahBuku } from "../../actions";

export default function HalamanUbahBuku({ params }) {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Ubah Buku</h1>
      <Suspense fallback={<Memuat />}>
        <FormUbahBuku params={params} />
      </Suspense>
    </div>
  );
}

async function FormUbahBuku({ params }) {
  const { id } = await params;
  const buku = await ambilBuku(id);
  if (!buku) notFound();
  const daftarKategori = await ambilSemuaKategori();
  const action = ubahBuku.bind(null, buku.id);
  return <FormBuku action={action} daftarKategori={daftarKategori} buku={buku} />;
}