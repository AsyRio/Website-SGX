// Halaman sementara untuk M1. Beranda sebenarnya dikerjakan di M2.
// Belum menampilkan nama pemain sampai persetujuan tertulis terkumpul.
import { players, season, updatedAt } from "@/lib/players";

export default function Home() {
  return (
    <main>
      <h1>SGX Esport Semarang</h1>
      <p>Situs sedang dibangun.</p>
      <p>
        {players.length} pemain, Season {season}. Data diperbarui{" "}
        {updatedAt.toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })}.
      </p>
      <p>
        Sumber data: <a href="https://wank.wavu.wiki">Wavu Wank</a>. Situs ini tidak berafiliasi dengan atau
        didukung Bandai Namco.
      </p>
    </main>
  );
}
