import FormKategori from "@/components/FormKategori";
import { tambahKategori } from "../actions";

export default function HalamanTambahKategori() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Tambah Kategori</h1>
      <FormKategori action={tambahKategori} />
    </div>
  );
}