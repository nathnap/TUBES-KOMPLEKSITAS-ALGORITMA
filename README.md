# Sistem Video Game Sorter dengan Selection Sort (iterative) & Quick Sort (rekursif)
> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026  
> Nomor studi kasus (Bank Referensi Tubes): **[1]**

## 1. Dataset
Menggunakan Dataset Video Game Sales dari Kaggle
Link: https://www.kaggle.com/datasets/gregorut/videogamesales

## 2. Anggota Kelompok

| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
| 108082500010 | Nathania Okna Pariyanto | Analisis Quick Sort, Implementasi Quick Sort|
| 108082500027 | Muhammad Zidane | Analisis Selection Sort, Implementasi Selection Sort |
| 108082530005 | Zefanya Pijar Manullang | Grafik, UI HTML, dan ADR |
| 108082500014 | Tirmidzy Arthesis Sulaeman | Validasi dataset, Melakukan Pengujian Algoritma, test case |

## 3. Latar Belakang dan Tujuan

### Latar Belakang

Video game merupakan salah satu produk hiburan digital yang memiliki banyak informasi, seperti judul game, platform, genre, tahun rilis, publisher, dan data penjualan. Informasi tersebut dapat digunakan untuk melihat perkembangan industri game, salah satunya berdasarkan tahun rilis dan tren penjualannya.

Pada dataset Video Game Sales yang digunakan dalam tugas ini, terdapat banyak data game dengan tahun rilis yang berbeda. Agar data lebih mudah dibaca dan dianalisis, diperlukan proses pengurutan berdasarkan tahun rilis (`Year`). Dengan data yang sudah terurut, pengguna dapat melihat urutan game dari tahun paling lama hingga paling baru, maupun sebaliknya.

Oleh karena itu, dibuat aplikasi **Video Game Sorter** yang menerapkan dua algoritma pengurutan, yaitu Selection Sort secara iteratif dan Quick Sort secara rekursif. Aplikasi ini memungkinkan pengguna memilih algoritma yang ingin digunakan untuk mengurutkan data game. Kedua algoritma tersebut kemudian diuji untuk mengetahui perbedaan jumlah operasi dan waktu eksekusinya pada berbagai ukuran serta kondisi data.

### Tujuan

Tujuan dari pembuatan aplikasi ini adalah:

1. Menerapkan algoritma Selection Sort dan Quick Sort untuk mengurutkan data game berdasarkan tahun rilis (`Year`), dengan `Rank` sebagai penentu urutan apabila terdapat tahun rilis yang sama.
2. Membuat aplikasi sederhana yang dapat menampilkan hasil pengurutan menggunakan kedua algoritma.
3. Membandingkan performa Selection Sort dan Quick Sort berdasarkan jumlah perbandingan, pertukaran data, dan waktu eksekusi.
4. Mengamati pengaruh ukuran dan kondisi input terhadap performa kedua algoritma.
5. Membandingkan hasil percobaan dengan analisis kompleksitas secara teori.

## 4. Landasan Teori dan Analisis Kompleksitas
   > 4.1 Selection Sort
**Pengertian dan Cara Kerja**

Selection Sort merupakan algoritma pengurutan yang bekerja dengan mencari elemen terkecil dari bagian data yang belum terurut, kemudian menempatkannya di posisi yang sesuai. Proses tersebut dilakukan berulang kali sampai seluruh data terurut.

Dalam aplikasi Video Game Sorter, Selection Sort digunakan untuk mengurutkan game berdasarkan tahun rilis (`Year`). Jika terdapat beberapa game dengan tahun yang sama, atribut `Rank` digunakan sebagai penentu urutan berikutnya.

Sebagai contoh, apabila terdapat tahun rilis 2005, 1998, 2010, 2001, dan 2008, algoritma akan mencari tahun paling kecil terlebih dahulu, yaitu 1998. Tahun tersebut ditempatkan di posisi pertama. Selanjutnya, algoritma mencari tahun paling kecil dari data yang tersisa. Proses ini terus berlangsung sampai seluruh data terurut.

**Analisis Kompleksitas**

Pada Selection Sort, setiap putaran akan membandingkan elemen yang sedang diproses dengan seluruh elemen setelahnya yang belum terurut.

Misalnya terdapat lima data. Jumlah perbandingannya adalah:

4 + 3 + 2 + 1 = 10 perbandingan.

Secara matematis, jumlah perbandingan Selection Sort dapat dihitung menggunakan rumus:

T(n) = (n-1) + (n-2) + ... + 1

T(n) = n(n-1)/2

Berdasarkan rumus tersebut, kompleksitas waktu Selection Sort adalah O(n²).

**Best Case, Average Case, dan Worst Case**

Selection Sort memiliki kompleksitas O(n²) pada ketiga skenario karena algoritma tetap memeriksa seluruh elemen yang belum terurut untuk menemukan elemen terkecil.

- Best Case: Data sudah terurut ascending. Algoritma tetap melakukan seluruh perbandingan, tetapi tidak membutuhkan pertukaran elemen.
- Average Case: Data memiliki urutan acak. Algoritma tetap melakukan pemeriksaan terhadap seluruh elemen yang belum terurut.
- Worst Case: Pada eksperimen ini digunakan input yang menghasilkan jumlah pertukaran maksimum, yaitu dengan menempatkan elemen terkecil pada posisi terakhir. Kondisi ini menghasilkan hingga n-1 pertukaran, tetapi jumlah perbandingan tetap sama.

Berdasarkan hasil benchmark, Selection Sort dengan 1.000 data menghasilkan 499.500 perbandingan pada ketiga skenario. Hasil tersebut sesuai dengan perhitungan matematisnya.

**Kompleksitas Ruang**

Selection Sort menggunakan beberapa variabel tambahan untuk menyimpan indeks dan membantu proses pertukaran data. Jumlah variabel tersebut tidak bertambah mengikuti jumlah data. Oleh karena itu, kompleksitas ruang tambahan Selection Sort adalah O(1).

**Kesimpulan**

Selection Sort memiliki cara kerja yang sederhana dan mudah dipahami. Namun, jumlah perbandingannya terus meningkat seiring bertambahnya jumlah data. Oleh karena itu, Selection Sort kurang efisien apabila digunakan untuk mengurutkan data dalam jumlah besar.

   > 4.2 Quick Sort
**Pengertian dan Cara Kerja**

Quick Sort merupakan algoritma pengurutan yang bekerja dengan cara memilih satu elemen sebagai pivot, kemudian membagi data menjadi dua bagian berdasarkan nilai pivot tersebut. Bagian kiri berisi elemen yang lebih kecil atau sama dengan pivot, sedangkan bagian kanan berisi elemen yang lebih besar.

Setelah proses pembagian selesai, Quick Sort kembali melakukan proses yang sama terhadap bagian kiri dan kanan menggunakan pemanggilan fungsi secara rekursif.

Pada aplikasi Video Game Sorter, Quick Sort digunakan untuk mengurutkan game berdasarkan `Year`. Jika terdapat tahun rilis yang sama, atribut `Rank` digunakan sebagai penentu urutan berikutnya.

Implementasi yang digunakan adalah Lomuto Partition Scheme dengan elemen terakhir sebagai pivot.

**Analisis Kompleksitas**

Kompleksitas Quick Sort bergantung pada bagaimana pivot membagi data. Apabila pembagiannya seimbang, proses pengurutan menjadi lebih efisien. Sebaliknya, jika pembagiannya tidak seimbang, jumlah pekerjaan dapat meningkat secara signifikan.

**Best Case**

Best case terjadi ketika pivot membagi data menjadi dua bagian dengan ukuran relatif seimbang.

Sebagai contoh, dari 1.000 data, proses pembagian menghasilkan dua kelompok yang masing-masing berisi sekitar 500 data. Kedua kelompok tersebut kemudian dibagi kembali sampai seluruh data terurut.

Karena setiap tahap membagi data menjadi bagian yang lebih kecil, jumlah tahap pembagian relatif sedikit. Kompleksitas waktunya adalah O(n log n).

**Average Case**

Average case terjadi ketika data memiliki urutan acak. Pembagian yang dihasilkan pivot tidak selalu seimbang, tetapi secara rata-rata cukup seimbang sehingga Quick Sort tetap mempunyai kompleksitas waktu rata-rata O(n log n).

**Worst Case**

Worst case terjadi ketika pivot selalu menghasilkan pembagian yang sangat tidak seimbang.

Pada implementasi kelompok, pivot selalu mengambil elemen terakhir. Apabila data sudah terurut ascending, pivot akan selalu menjadi elemen terbesar pada bagian yang diproses.

Akibatnya, hampir seluruh data harus diproses kembali pada tahap rekursi berikutnya. Kondisi ini membuat kompleksitas waktu Quick Sort mencapai O(n²).

Berdasarkan hasil benchmark, pada ukuran 1.000 data, jumlah perbandingan Quick Sort adalah 7.987 pada best case, 10.971 pada average case, dan 499.500 pada worst case.

Hasil tersebut memperlihatkan bahwa pemilihan pivot sangat memengaruhi jumlah pekerjaan yang dilakukan Quick Sort.

**Kompleksitas Ruang**

Quick Sort melakukan partition langsung pada array, tetapi pemanggilan fungsi secara rekursif membutuhkan ruang tambahan untuk menyimpan proses pemanggilan fungsi.

Pada pembagian yang relatif seimbang, kebutuhan ruang tambahan rata-ratanya adalah O(log n). Sementara itu, pada worst case, kedalaman rekursi dapat mencapai O(n).

**Kesimpulan**

Quick Sort dapat melakukan pengurutan dengan lebih efisien dibandingkan Selection Sort ketika pivot menghasilkan pembagian yang relatif seimbang. Namun, pemilihan pivot yang buruk dapat membuat performanya menurun hingga O(n²). 

## 5. Perancangan dan Implementasi Aplikasi
## 6. Metodologi Pengujian
## 7. Hasil Pengujian
   > 7.1 Hasil Selection Sort
   > 7.2 Hasil Quick Sort
   > 7.3 Grafik Pengujian
## 8. Analisis Perbandingan Teori dan Hasil Percobaan

Berdasarkan hasil pengujian pada enam ukuran data, terdapat perbedaan performa antara Selection Sort dan Quick Sort.

Pada Selection Sort, jumlah perbandingan selalu sama untuk setiap skenario pada ukuran data yang sama. Hal ini terjadi karena Selection Sort tetap memeriksa seluruh elemen yang belum terurut untuk mencari elemen minimum. Sebagai contoh, pada ukuran 1.000 data, seluruh skenario menghasilkan 499.500 perbandingan.

Sementara itu, Quick Sort menghasilkan jumlah perbandingan yang berbeda berdasarkan kondisi data dan pemilihan pivot. Pada ukuran 1.000 data, Quick Sort menghasilkan 7.987 perbandingan pada best case, 10.971 pada average case, dan 499.500 pada worst case.

**Perbandingan Best Case**

Pada ukuran 1.000 data, Selection Sort membutuhkan waktu 4,030 ms, sedangkan Quick Sort membutuhkan 0,120 ms.

Hasil ini menunjukkan bahwa Quick Sort lebih efisien ketika pivot mampu membagi data menjadi dua bagian dengan relatif seimbang. Hal ini sesuai dengan teori bahwa Quick Sort memiliki kompleksitas O(n log n) pada best case, sedangkan Selection Sort tetap O(n²).

**Perbandingan Average Case**

Pada ukuran 1.000 data, Selection Sort membutuhkan waktu 4,690 ms, sedangkan Quick Sort membutuhkan 0,275 ms.

Hasil ini memperlihatkan bahwa Quick Sort tetap lebih cepat pada input acak. Hal tersebut sesuai dengan karakteristik average case Quick Sort yang secara rata-rata memiliki kompleksitas O(n log n).

**Perbandingan Worst Case**

Pada ukuran 1.000 data, Selection Sort membutuhkan waktu 4,645 ms, sedangkan Quick Sort membutuhkan 6,355 ms.

Pada kondisi ini, Quick Sort justru membutuhkan waktu lebih lama daripada Selection Sort. Penyebabnya adalah penggunaan elemen terakhir sebagai pivot pada data yang sudah terurut ascending. Pemilihan tersebut menghasilkan pembagian data yang sangat tidak seimbang sehingga Quick Sort melakukan jauh lebih banyak perbandingan.

**Kesimpulan Perbandingan**

Secara keseluruhan, hasil eksperimen mendukung analisis teori kedua algoritma. Selection Sort memiliki kompleksitas O(n²) pada seluruh skenario, sedangkan Quick Sort mempunyai O(n log n) pada best dan average case serta O(n²) pada worst case.

Hasil pengujian memperlihatkan bahwa Quick Sort lebih efisien pada kondisi best dan average, tetapi tidak selalu lebih cepat ketika pemilihan pivot menghasilkan pembagian yang buruk.

Dengan demikian, pemilihan algoritma dan strategi pivot berpengaruh terhadap performa pengurutan data, terutama ketika ukuran input semakin besar.

## 9. Mini ADR

> **Topik:** Pemilihan Algoritma Pengurutan Utama (*Production Default*) pada Aplikasi Video Game Sorter  
> **Pertanyaan Kunci:** Mengapa Quick Sort umumnya lebih dipilih di produksi dibandingkan Selection Sort meski keduanya memiliki *worst case* `O(n²)`, dan strategi apa yang digunakan untuk menghindari *worst case* Quick Sort?  

### 9.1 Context — Permasalahan

Aplikasi **Video Game Sorter** perlu mengurutkan dataset Video Game Sales berdasarkan tahun rilis (`Year`) dengan `Rank` sebagai *tie-breaker* apabila terdapat tahun rilis yang sama. Saat ini tersedia dua implementasi algoritma pengurutan: **Selection Sort** (iteratif) dan **Quick Sort** (rekursif dengan *Lomuto Partition Scheme* dan elemen terakhir sebagai pivot).

Meskipun kedua algoritma memiliki kompleksitas *worst case* yang sama yaitu `O(n²)`, performa keduanya berbeda jauh pada kondisi data umum serta ukuran input yang semakin besar. Oleh karena itu, diperlukan keputusan teknis mengenai algoritma mana yang layak dijadikan pilihan utama untuk kebutuhan produksi/penggunaan umum, sekaligus langkah mitigasi terhadap skenario terburuknya.

### 9.2 Alternatives — Pilihan yang Tersedia

Dua alternatif algoritma yang dievaluasi dalam proyek ini:

| Aspek | Selection Sort (Iteratif) | Quick Sort (Rekursif, Lomuto Pivot Akhir) |
|---|---|---|
| **Best Case** | `O(n²)` (`499.500` perbandingan, `4,030 ms`) | `O(n log n)` (`7.987` perbandingan, `0,120 ms`) |
| **Average Case** | `O(n²)` (`499.500` perbandingan, `4,690 ms`) | `O(n log n)` (`10.971` perbandingan, `0,275 ms`) |
| **Worst Case** | `O(n²)` (`499.500` perbandingan, `4,645 ms`) | `O(n²)` (`499.500` perbandingan, `6,355 ms`) |
| **Kompleksitas Ruang** | `O(1)` (konstan) | Rata-rata `O(log n)`, *worst case* `O(n)` |
| **Sifat Stabilitas** | Tidak stabil (*unstable*) | Tidak stabil (*unstable*) |

*(Data waktu dan jumlah perbandingan diambil dari hasil benchmark pada ukuran `n = 1.000` data.)*

1. **Selection Sort:** Memiliki logika sederhana, penggunaan memori tambahan konstan (`O(1)`), dan jumlah pertukaran (*swap*) maksimal hanya `n - 1`. Namun, algoritma ini tidak memiliki kondisi berhenti lebih awal sehingga **selalu** melakukan `n(n - 1) / 2` perbandingan di setiap skenario—baik data acak maupun yang sudah terurut.
2. **Quick Sort:** Mampu membagi beban kerja menjadi submasalah yang jauh lebih kecil secara rata-rata sehingga berkinerja `O(n log n)`. Namun, pada implementasi dasar dengan pivot elemen terakhir, input yang sudah terurut *ascending* memicu pembagian sangat tidak seimbang sehingga kompleksitasnya jatuh ke `O(n²)` dan kedalaman rekursinya membengkak hingga `O(n)`.

### 9.3 Decision — Keputusan

**Quick Sort** dipilih dan direkomendasikan sebagai algoritma utama untuk pengurutan data umum (*production default*), bukan Selection Sort.

Alasan utamanya:
* **Perbedaan sifat *worst case*:** Pada Selection Sort, `O(n²)` adalah kondisi yang **pasti terjadi** pada setiap input. Pada Quick Sort, `O(n²)` hanya terjadi pada kondisi khusus akibat pemilihan pivot yang buruk—bukan perilaku umumnya—dan risikonya dapat ditekan lewat strategi pemilihan pivot yang baik.
* **Bukti efisiensi pada data umum:** Pada pengujian `n = 1.000` data, Quick Sort unggul jauh di kondisi *best case* (`0,120 ms` vs `4,030 ms`, sekitar **33,6× lebih cepat** dengan `62,5×` lebih sedikit perbandingan) dan *average case* (`0,275 ms` vs `4,690 ms`, sekitar **17× lebih cepat** dengan `45,5×` lebih sedikit perbandingan). Selisih ini akan semakin besar ketika ukuran dataset bertambah.
* **Efisiensi akses memori (*cache locality*):** Proses partisi *in-place* pada Quick Sort cenderung mengakses elemen array secara lebih berurutan sehingga lebih ramah terhadap *cache* CPU dibandingkan pemindaian ulang sisa array pada Selection Sort di setiap iterasi.

Selection Sort tetap relevan hanya sebagai pembanding edukatif, untuk input berukuran sangat kecil, atau situasi khusus di mana jumlah operasi tulis/*swap* benar-benar perlu dibatasi maksimal `n - 1` kali dan memori tambahan wajib `O(1)`.

### 9.4 Consequences — Dampak Keputusan

**Keuntungan (Pro):**
* Waktu eksekusi jauh lebih cepat pada data berukuran besar maupun kondisi acak/umum karena pertumbuhan kompleksitas rata-ratanya `O(n log n)`.
* Tetap bekerja secara *in-place* pada array (tanpa alokasi salinan array penuh sebesar `O(n)`).
* Jauh lebih *scalable* jika dataset game terus bertambah.

**Kerugian (Kontra):**
* **Rentan terhadap *worst case* pada pivot statis:** Terbukti pada pengujian `n = 1.000` data *ascending*, Quick Sort justru `1,710 ms` lebih lambat dibandingkan Selection Sort (`6,355 ms` vs `4,645 ms`). Meski keduanya sama-sama melakukan `499.500` perbandingan, Quick Sort menanggung *overhead* pemanggilan *call stack* rekursi dan operasi partisi/*swap* yang jauh lebih sering.
* **Risiko *stack overflow*:** Pada pembagian yang sangat tidak seimbang, kedalaman rekursi mencapai `O(n)`, yang berisiko memenuhi *call stack* pada ukuran input sangat besar jika tidak ditangani.
* **Kompleksitas kode lebih tinggi** dibandingkan Selection Sort iteratif, serta sama-sama bersifat *unstable* (dalam aplikasi ini diatasi dengan memakai `Rank` sebagai *tie-breaker* agar urutan akhir tetap deterministik).

### 9.5 Mitigation — Cara Mengatasi Kelemahan

Untuk mengurangi atau menghilangkan kemungkinan terjadinya *worst case* `O(n²)` pada Quick Sort di lingkungan produksi, beberapa strategi berikut dapat diterapkan:

1. **Randomized Pivot:** Memilih indeks pivot secara acak dari rentang subarray lalu menukarnya ke posisi akhir sebelum proses partisi Lomuto. Strategi ini membuat tidak ada satu pola input tetap (seperti data terurut *ascending* atau *descending*) yang bisa memicu *worst case* secara konsisten.
2. **Median-of-Three:** Memilih nilai tengah (median) dari tiga elemen—elemen pertama (`low`), tengah (`mid`), dan terakhir (`high`)—sebagai pivot. *Overhead*-nya sangat kecil, mudah diimplementasikan, dan langsung menghindari *worst case* klasik pada data yang sudah terurut maupun terbalik.
3. **Introsort (*Introspective Sort*):** Pendekatan hibrida standar di banyak *library* produksi (misalnya `std::sort` pada C++). Algoritma dimulai sebagai Quick Sort, memantau kedalaman rekursi (umumnya dibatasi sekitar `2 × ⌊log₂(n)⌋`), lalu otomatis beralih ke **Heapsort** apabila batas terlampaui agar kompleksitas *worst case* tetap terjamin `O(n log n)`, serta dapat memakai **Insertion Sort** untuk subarray berukuran sangat kecil guna memangkas *overhead* rekursi.
4. **Pengamanan *Call Stack* (Opsional):** Saat melakukan rekursi, proses partisi yang lebih kecil lebih dulu dan gunakan iterasi (*tail-call elimination*) untuk partisi yang lebih besar agar penggunaan ruang *call stack* tetap dibatasi maksimal `O(log n)`.

## 10. Kesimpulan
## 11. Cara Menjalankan Aplikasi
