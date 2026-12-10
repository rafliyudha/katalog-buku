import { prisma } from "@/lib/prisma";

function keId(id) {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export async function ambilSemuaKategori() {
  return prisma.kategori.findMany({
    orderBy: { nama: "asc" },
    include: { _count: { select: { buku: true } } },
  });
}

export async function ambilKategori(id) {
  const n = keId(id);
  if (!n) return null;
  return prisma.kategori.findUnique({ where: { id: n } });
}

export async function ambilSemuaBuku() {
  return prisma.buku.findMany({
    include: { kategori: true },
    orderBy: { judul: "asc" },
  });
}

export async function ambilBuku(id) {
  const n = keId(id);
  if (!n) return null;
  return prisma.buku.findUnique({ where: { id: n }, include: { kategori: true } });
}