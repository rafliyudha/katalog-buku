"use client";

import { useState } from "react";
import Link from "next/link";
import TombolHapus from "@/components/TombolHapus";

const KELAS_INPUT = "w-full rounded-lg border border-slate-300 px-3 py-2";

// Batas stok "di bawah" bisa diubah di sini (sekarang 5)
function cocokStok(stok, filter) {
  if (filter === "habis") return stok === 0;
  if (filter === "kurang5") return stok < 5;
  if (filter === "5ke") return stok >= 5;
  return true;
}

export default function TabelBuku({ daftarBuku, daftarKategori, hapusBuku }) {
  const [kata, setKata] = useState("");
  const [kategori, setKategori] = useState("");
  const [filterStok, setFilterStok] = useState("semua");

  const hasil = daftarBuku.filter(
    (b) =>
      (b.judul.toLowerCase().includes(kata.toLowerCase()) ||
        b.penulis.toLowerCase().includes(kata.toLowerCase())) &&
      (kategori === "" || String(b.kategoriId) === kategori) &&
      cocokStok(b.stok, filterStok)
  );

  const adaFilter = kata !== "" || kategori !== "" || filterStok !== "semua";

  function reset() {
    setKata("");
    setKategori("");
    setFilterStok("semua");
  }

  return (
    <>
      <div className="mb-2 grid gap-2 md:grid-cols-3">
        <input
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari judul atau penulis"
          className={KELAS_INPUT}
        />
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} className={KELAS_INPUT}>
          <option value="">Semua kategori</option>
          {daftarKategori.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama}
            </option>
          ))}
        </select>
        <select value={filterStok} onChange={(e) => setFilterStok(e.target.value)} className={KELAS_INPUT}>
          <option value="semua">Semua stok</option>
          <option value="habis">Habis (0)</option>
          <option value="kurang5">Di bawah 5</option>
          <option value="5ke">5 atau lebih</option>
        </select>
      </div>

      <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
        <p>{hasil.length} buku ditemukan</p>
        {adaFilter && (
          <button type="button" onClick={reset} className="text-indigo-700 hover:underline">
            Reset filter
          </button>
        )}
      </div>

      <table className="w-full bg-white text-left shadow-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-2">Judul</th>
            <th className="px-4 py-2">Penulis</th>
            <th className="px-4 py-2">Tahun</th>
            <th className="px-4 py-2">Kategori</th>
            <th className="px-4 py-2">Stok</th>
            <th className="px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {hasil.map((b) => (
            <tr key={b.id} className="border-t border-slate-200">
              <td className="px-4 py-2">
                <Link href={`/buku/${b.id}`} className="font-medium text-indigo-700 hover:underline">
                  {b.judul}
                </Link>
              </td>
              <td className="px-4 py-2">{b.penulis}</td>
              <td className="px-4 py-2">{b.tahun}</td>
              <td className="px-4 py-2">{b.kategori.nama}</td>
              <td className="px-4 py-2">{b.stok === 0 ? "Habis" : b.stok}</td>
              <td className="space-x-3 px-4 py-2">
                <Link href={`/buku/${b.id}/ubah`} className="text-indigo-700 hover:underline">
                  Ubah
                </Link>
                <TombolHapus action={hapusBuku} id={b.id} nama={b.judul} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {hasil.length === 0 && <p className="mt-4 text-slate-500">Tidak ada buku yang cocok dengan filter.</p>}
    </>
  );
}