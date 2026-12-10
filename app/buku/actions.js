"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { skemaBuku } from "@/lib/validasi";

function periksa(data) {
  const hasil = skemaBuku.safeParse(data);
  if (!hasil.success) return { galat: hasil.error.issues[0].message };
  return { data: hasil.data };
}

export async function tambahBuku(input) {
  const { data, galat } = periksa(input);
  if (galat) return { galat };
  try {
    await prisma.buku.create({ data });
  } catch (e) {
    if (e.code === "P2003") return { galatKolom: { kategoriId: "Kategori tidak ditemukan." } };
    throw e;
  }
  revalidatePath("/buku");
  revalidatePath("/kategori");
  redirect("/buku?pesan=" + encodeURIComponent(`Buku "${data.judul}" ditambahkan.`));
}

export async function ubahBuku(id, input) {
  const { data, galat } = periksa(input);
  if (galat) return { galat };
  try {
    await prisma.buku.update({ where: { id }, data });
  } catch (e) {
    if (e.code === "P2003") return { galatKolom: { kategoriId: "Kategori tidak ditemukan." } };
    throw e;
  }
  revalidatePath("/buku");
  revalidatePath("/kategori");
  redirect(`/buku/${id}?pesan=` + encodeURIComponent("Data buku diperbarui."));
}

export async function hapusBuku(formData) {
  const id = Number(formData.get("id"));
  try {
    await prisma.buku.delete({ where: { id } });
  } catch (e) {
    if (e.code === "P2025") redirect("/buku?galat=" + encodeURIComponent("Buku tidak ditemukan."));
    throw e;
  }
  revalidatePath("/buku");
  revalidatePath("/kategori");
  redirect("/buku?pesan=" + encodeURIComponent("Buku dihapus."));
}