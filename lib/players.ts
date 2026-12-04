// Data pemain untuk halaman, dibaca saat build.
// Tekken ID sengaja dibuang di sini agar tidak pernah sampai ke halaman.
import snapshot from "@/data/snapshot.json";

export const updatedAt = new Date(snapshot.updatedAt);
export const season = snapshot.season;

export const players = snapshot.players
  .map(({ tekkenId: _tekkenId, ...player }) => player)
  // ELO tertinggi di atas; pemain tanpa rating di bawah.
  .sort((a, b) => (b.top.rating?.value ?? -1) - (a.top.rating?.value ?? -1));
