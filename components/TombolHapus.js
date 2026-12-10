"use client";

export default function TombolHapus({ action, id, nama }) {
  function konfirmasi(event) {
    if (!confirm(`Hapus "${nama}"?`)) {
      event.preventDefault();
    }
  }

  return (
    <form action={action} onSubmit={konfirmasi} className="inline">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="text-red-700 hover:underline">
        Hapus
      </button>
    </form>
  );
}