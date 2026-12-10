"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skemaBuku } from "@/lib/validasi";

const KELAS_INPUT = "w-full rounded-lg border border-slate-300 px-3 py-2";

export default function FormBuku({ action, daftarKategori, buku }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(skemaBuku),
    defaultValues: {
      judul: buku?.judul ?? "",
      penulis: buku?.penulis ?? "",
      penerbit: buku?.penerbit ?? "",
      tahun: buku?.tahun ?? "",
      stok: buku?.stok ?? 0,
      kategoriId: buku?.kategoriId ?? "",
    },
  });

  async function kirim(data) {
    const hasil = await action(data);
    if (hasil?.galatKolom) {
      for (const [kolom, pesan] of Object.entries(hasil.galatKolom)) setError(kolom, { message: pesan });
    }
    if (hasil?.galat) setError("root", { message: hasil.galat });
  }

  return (
    <form onSubmit={handleSubmit(kirim)} noValidate className="max-w-lg space-y-4">
      {errors.root && <p className="rounded-lg bg-red-100 px-4 py-2 text-red-800">{errors.root.message}</p>}
      <Kolom label="Judul" id="judul" galat={errors.judul}>
        <input id="judul" {...register("judul")} className={KELAS_INPUT} />
      </Kolom>
      <Kolom label="Penulis" id="penulis" galat={errors.penulis}>
        <input id="penulis" {...register("penulis")} className={KELAS_INPUT} />
      </Kolom>
      <Kolom label="Penerbit" id="penerbit" galat={errors.penerbit}>
        <input id="penerbit" {...register("penerbit")} className={KELAS_INPUT} />
      </Kolom>
      <div className="grid grid-cols-2 gap-4">
        <Kolom label="Tahun terbit" id="tahun" galat={errors.tahun}>
          <input id="tahun" type="number" {...register("tahun")} className={KELAS_INPUT} />
        </Kolom>
        <Kolom label="Stok" id="stok" galat={errors.stok}>
          <input id="stok" type="number" {...register("stok")} className={KELAS_INPUT} />
        </Kolom>
      </div>
      <Kolom label="Kategori" id="kategoriId" galat={errors.kategoriId}>
        <select id="kategoriId" {...register("kategoriId")} className={KELAS_INPUT}>
          <option value="">-- Pilih kategori --</option>
          {daftarKategori.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama}
            </option>
          ))}
        </select>
      </Kolom>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
        >
          {isSubmitting ? "Menyimpan…" : "Simpan"}
        </button>
        <Link href="/buku" className="px-4 py-2 text-slate-600 hover:underline">
          Batal
        </Link>
      </div>
    </form>
  );
}

function Kolom({ label, id, galat, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      {children}
      {galat && <p className="text-sm text-red-700">{galat.message}</p>}
    </div>
  );
}