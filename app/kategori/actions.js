"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { skemaKategori } from "@/lib/validasi";

function periksa(data) {
  const hasil = skemaKategori.safeParse(data);
  if (!hasil.success) return { galat: hasil.error.issues[0].message };
  return { data: hasil.data };
}

export async function tambahKategori(input) {
  const { data, galat } = periksa(input);
  if (galat) return { galat };
  try {
    await prisma.kategori.create({ data });
  } catch (e) {
    if (e.code === "P2002") return { galatKolom: { nama: "Nama kategori sudah ada." } };
    throw e;
  }
  revalidatePath("/kategori");
  redirect("/kategori?pesan=" + encodeURIComponent(`Kategori "${data.nama}" ditambahkan.`));
}

export async function ubahKategori(id, input) {
  const { data, galat } = periksa(input);
  if (galat) return { galat };
  try {
    await prisma.kategori.update({ where: { id }, data });
  } catch (e) {
    if (e.code === "P2002") return { galatKolom: { nama: "Nama kategori sudah ada." } };
    throw e;
  }
  revalidatePath("/kategori");
  revalidatePath("/buku");
  redirect("/kategori?pesan=" + encodeURIComponent(`Kategori "${data.nama}" diperbarui.`));
}

export async function hapusKategori(formData) {
  const id = Number(formData.get("id"));
  try {
    await prisma.kategori.delete({ where: { id } });
  } catch (e) {
    if (e.code === "P2003") {
      redirect("/kategori?galat=" + encodeURIComponent("Kategori masih dipakai buku, tidak bisa dihapus."));
    }
    if (e.code === "P2025") redirect("/kategori?galat=" + encodeURIComponent("Kategori tidak ditemukan."));
    throw e;
  }
  revalidatePath("/kategori");
  redirect("/kategori?pesan=" + encodeURIComponent("Kategori dihapus."));
}