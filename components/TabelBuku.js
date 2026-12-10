"use client";

import { useState } from "react";
import Link from "next/link";
import TombolHapus from "@/components/TombolHapus";

export default function TabelBuku({ daftarBuku, hapusBuku }) {
  const [kata, setKata] = useState("");
  const hasil = daftarBuku.filter(
    (b) =>
      b.judul.toLowerCase().includes(kata.toLowerCase()) ||
      b.penulis.toLowerCase().includes(kata.toLowerCase())
  );

  return (
    <>
      <input
        value={kata}
        onChange={(e) => setKata(e.target.value)}
        placeholder="Cari judul atau penulis"
        className="mb-2 w-full rounded-lg border border-slate-300 px-3 py-2"
      />
      <p className="mb-2 text-sm text-slate-500">{hasil.length} buku ditemukan</p>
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
    </>
  );
}