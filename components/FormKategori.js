"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skemaKategori } from "@/lib/validasi";

export default function FormKategori({ action, kategori }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(skemaKategori),
    defaultValues: { nama: kategori?.nama ?? "", keterangan: kategori?.keterangan ?? "" },
  });

  async function kirim(data) {
    const hasil = await action(data);
    if (hasil?.galatKolom) {
      for (const [kolom, pesan] of Object.entries(hasil.galatKolom)) setError(kolom, { message: pesan });
    }
    if (hasil?.galat) setError("root", { message: hasil.galat });
  }

  return (
    <form onSubmit={handleSubmit(kirim)} noValidate className="max-w-md space-y-4">
      {errors.root && <p className="rounded-lg bg-red-100 px-4 py-2 text-red-800">{errors.root.message}</p>}
      <div className="space-y-1">
        <label htmlFor="nama" className="block font-medium">
          Nama kategori
        </label>
        <input id="nama" {...register("nama")} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        {errors.nama && <p className="text-sm text-red-700">{errors.nama.message}</p>}
      </div>
      <div className="space-y-1">
        <label htmlFor="keterangan" className="block font-medium">Keterangan</label>
        <textarea id="keterangan" rows={3} {...register("keterangan")} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        {errors.keterangan && <p className="text-sm text-red-700">{errors.keterangan.message}</p>}
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
        >
          {isSubmitting ? "Menyimpan…" : "Simpan"}
        </button>
        <Link href="/kategori" className="px-4 py-2 text-slate-600 hover:underline">
          Batal
        </Link>
      </div>
    </form>
  );
}