import { z } from "zod";

export const skemaKategori = z.object({
  nama: z.string().trim().min(1, "Nama kategori wajib diisi.").max(50, "Nama kategori maksimal 50 karakter."),
  keterangan: z.string().trim().max(200, "Keterangan maksimal 200 karakter.").nullish().transform((v) => (v ? v : null)),
});

const tahunIni = new Date().getFullYear();

export const skemaBuku = z.object({
  judul: z.string().trim().min(1, "Judul wajib diisi.").max(150, "Judul maksimal 150 karakter."),
  penulis: z.string().trim().min(1, "Penulis wajib diisi.").max(100, "Penulis maksimal 100 karakter."),
  penerbit: z.string().trim().min(1, "Penerbit wajib diisi.").max(100, "Penerbit maksimal 100 karakter."),
  tahun: z.coerce
    .number({ error: "Tahun harus berupa angka." })
    .int("Tahun harus bilangan bulat.")
    .min(1000, `Tahun harus antara 1000 dan ${tahunIni}.`)
    .max(tahunIni, `Tahun harus antara 1000 dan ${tahunIni}.`),
  stok: z.coerce
    .number({ error: "Stok harus berupa angka." })
    .int("Stok harus bilangan bulat.")
    .min(0, "Stok tidak boleh negatif."),
  kategoriId: z.coerce.number().int().positive("Kategori wajib dipilih."),
});