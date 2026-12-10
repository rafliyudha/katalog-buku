import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormKategori from "@/components/FormKategori";
import Memuat from "@/components/Memuat";
import { ambilKategori } from "@/lib/data";
import { ubahKategori } from "../../actions";

export default function HalamanUbahKategori({ params }) {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Ubah Kategori</h1>
      <Suspense fallback={<Memuat />}>
        <FormUbahKategori params={params} />
      </Suspense>
    </div>
  );
}

async function FormUbahKategori({ params }) {
  const { id } = await params;
  const kategori = await ambilKategori(id);
  if (!kategori) notFound();
  const action = ubahKategori.bind(null, kategori.id);
  return <FormKategori action={action} kategori={kategori} />;
}