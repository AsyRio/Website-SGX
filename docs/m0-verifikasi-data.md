# M0: Verifikasi data

Diuji 4 Desember 2026 dengan 3 Tekken ID di `players.json`.

## Hasil gerbang

Rating, rank Season 3, dan karakter terbaca untuk ketiga pemain.

| Nama in-game | Rating tertinggi (karakter) | Match terbaru: karakter, rank |
|---|---|---|
| DNEXUS\|WARNINGZ | 2097 (Eddy) | Anna, id 34 (God of Destruction V) |
| rendahtinggi | 2132 (Law) | Dragunov, id 33 (God of Destruction IV) |
| SGX \| lilROOKIE | 2027 (Zafina) | Yoshimitsu, id 33 (God of Destruction IV) |

Rank di tabel ini adalah rank pada match terbaru, **belum** rank tertinggi se-Season 3. Nilai tertinggi baru bisa dihitung setelah pengisian awal di M1. Nama rank berasal dari pemetaan cfn-tracker.

### Rank per karakter (DNEXUS|WARNINGZ)

Dibaca dari replay pada match terakhir tiap karakter yang dimainkan sejak 17 Maret 2026 (11 request):

| Karakter | Match terakhir | Rank saat itu |
|---|---|---|
| Eddy | 11 Nov 2026 | God of Destruction VI |
| Panda | 21 Sep 2026 | God of Destruction VI |
| Kuma | 18 Sep 2026 | God of Destruction VI |
| Anna, Fahkumram, Roger, Leroy | Nov sampai Des 2026 | God of Destruction V |
| Azucena | 15 Agu 2026 | God of Destruction II |
| Victor | 25 Okt 2026 | God of Destruction I |
| Kunimitsu, Lidia | Mei 2026 | God of Destruction |

Pengurus menyatakan rank di game adalah God of Destruction VI dengan Eddy, cocok dengan id 35. Ada tiga karakter yang seri di VI.

**Keputusan (4 Desember 2026):** bila beberapa karakter seri di rank tertinggi, pilih yang ratingnya paling tinggi. Ini menggantikan aturan PRD (paling banyak dimainkan di Season 3). Untuk DNEXUS|WARNINGZ hasilnya Eddy (2097), di atas Panda (2046) dan Kuma (2014).

## Jalur A: halaman pemain

- `/player/{id}?_format=json` tetap mengembalikan HTML.
- HTML-nya memuat rating, deviasi, jumlah game, dan tanggal terakhir untuk setiap karakter sepanjang waktu.
- Halaman pemain **tidak memuat rank**. Menurut aturan PRD, jalur A tidak bisa menggantikan jalur B.

## Jalur B: endpoint API

- `/api/replays` memuat `p1_polaris_id`, `p1_name`, `p1_chara_id`, `p1_rank`, `game_version`, `battle_at` (sama untuk `p2`).
- `/api/ratings` memuat `polaris_id`, `chara_id`, `rating`, `deviation`, `games`, `last_seen`. Tidak ada rank.
- `rating` di API sama dengan angka di halaman pemain (dicek: 1888 untuk Anna).

## Batas Season 3

- Sampel 17 Maret 2026 pukul 00.00 UTC masih `game_version` 20901; pukul 06.00 UTC sudah 30000.
- Porsi rank id 29 ke atas turun dari sekitar 6% menjadi di bawah 1%, sesuai dengan reset rank.
- Usulan aturan: match Season 3 adalah `game_version >= 30000`. Pemindaian mulai dari 17 Maret 2026 00.00 UTC.

## Perbedaan dengan PRD

1. **Pengisian awal lebih lama dari perkiraan.** Perlu sekitar 32.400 request replay. Satu request butuh 1,6 sampai 2,3 detik di laptop ini; dengan jeda 1 detik totalnya sekitar 26 jam, bukan 9 jam. Ukuran unduhan kira-kira 10 sampai 25 GB (diperkirakan dari sampel). Job GitHub Actions dibatasi 6 jam, jadi perlu minimal 5 run.
2. **Run harian** sekitar 124 request replay, kira-kira 6 menit, bukan kurang dari 3 menit.
3. **Rating lewat `/api/ratings` perlu pemindaian tersendiri**, sehingga jumlah request menjadi dua kali lipat. Pemindaian sejak awal Season 3 juga melewatkan karakter yang tidak dimainkan sejak itu.
4. **Karakter ID 48 adalah Roger** (di tekken.com: Roger Jr.). `fetch_players.py` belum mengenalnya.

## Usulan (dipakai di M1)

Gabungkan kedua jalur:

- Rating: dari halaman pemain, 1 request per pemain. Kelemahannya, harus membaca HTML yang bisa berubah sewaktu-waktu.
- Rank: dari `/api/replays`.
- Pengisian awal alternatif: ambil rank pada match terakhir tiap karakter (tanggalnya ada di halaman pemain), sekitar 11 request untuk satu pemain, bukan 32.400 request. Kelemahannya, rank yang pernah lebih tinggi lalu turun tidak terlihat, dan jumlah game Season 3 tidak diketahui.

Ini mengubah keputusan jalur di PRD.

## Sumber gambar karakter

- `tekken.com/fighters` memuat 43 petarung, cocok dengan 43 ID karakter yang dikenal.
- Gambar berada di `us-east-1-bandai.graphassets.com`. Satu alamat dicek tanpa diunduh: `image/webp`, sekitar 109 KB.
- `robots.txt` tekken.com melarang folder `/assets/`; alamat gambar di atas tidak berada di situ.
- Risiko hak cipta di PRD tetap berlaku.

## Sebelum M1

- [x] Jalur pengambilan data: M1 memakai usulan gabungan dengan pengisian cepat (rating dari halaman pemain, rank dari replay).
- [x] Cocokkan satu nama rank di game (DNEXUS|WARNINGZ, Eddy, God of Destruction VI).
- [ ] Beri tahu pengelola Wavu Wank sebelum pengisian awal.
- [ ] Kumpulkan persetujuan tertulis tiap pemain.
- [ ] Situs yang ada sekarang (`site/index.html`) menampilkan Tekken ID sebagai teks, sedangkan PRD melarangnya.
