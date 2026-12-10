export default function HalamanTentang() {
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Tentang Aplikasi</h1>
      <p>Katalog Buku adalah aplikasi latihan untuk mencatat buku beserta kategorinya.</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Dibuat dengan Next.js dan React</li>
        <li>Menampilkan 12 judul buku dalam 6 kategori</li>
        <li>Buku bisa dicari berdasarkan judul atau penulis</li>
      </ul>
    </div>
  );
}