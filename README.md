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

Aplikasi **Video Game Sorter** dirancang untuk memudahkan pengguna mengurutkan dan membandingkan performa pengurutan dataset *Video Game Sales* berdasarkan tahun rilis (`Year`) dengan `Rank` sebagai *tie-breaker* apabila terdapat tahun rilis yang sama.

### Arsitektur dan Alur Sistem

Sistem terdiri dari beberapa komponen utama:

1. **Pemuatan dan Validasi Dataset**  
   Membaca data game dari dataset *Video Game Sales* (atribut `Rank`, `Name`, `Platform`, `Year`, `Genre`, `Publisher`, dan data penjualan), kemudian memvalidasi dan membersihkan baris yang memiliki nilai `Year` tidak valid atau kosong (*missing value*/`N/A`) agar proses perbandingan berjalan konsisten. *(Jumlah data valid setelah pembersihan: `[isi jumlah baris valid]`)*
2. **Modul Algoritma Pengurutan**  
   Mengimplementasikan dua algoritma secara terpisah menggunakan `[isi bahasa pemrograman, mis. JavaScript / Python]`:
   - **Selection Sort (Iteratif):** Menggunakan dua perulangan bersarang untuk mencari elemen minimum/maksimum pada bagian array yang belum terurut, lalu menukarnya ke posisi yang sesuai. Implementasi mencatat jumlah perbandingan dan pertukaran (*swap*) di setiap putaran serta tidak menggunakan rekursi sehingga ruang tambahannya konstan `O(1)`.
   - **Quick Sort (Rekursif):** Menggunakan *Lomuto Partition Scheme* dengan elemen terakhir sebagai pivot. Fungsi partisi membagi subarray berdasarkan perbandingan (`Year`, lalu `Rank` sebagai *tie-breaker*), kemudian fungsi Quick Sort memanggil dirinya sendiri secara rekursif pada partisi kiri dan kanan.
3. **Modul Pengukuran dan Visualisasi**  
   Menjalankan pengujian performa terhadap kedua algoritma pada berbagai ukuran serta kondisi data, lalu mencatat waktu eksekusi (`ms`), jumlah perbandingan, dan jumlah pertukaran. Hasil benchmark diekspor ke dalam file `benchmark-results.csv` dan `benchmark-results.xlsx` serta divisualisasikan ke dalam grafik `.png` pada folder `Video game sorter/results/`.
4. **Antarmuka Pengguna (UI HTML)**  
   Aplikasi menyediakan antarmuka web sederhana berbasis HTML (`[isi nama file UI, mis. index.html]`) yang memungkinkan pengguna memilih algoritma (Selection Sort atau Quick Sort), menentukan arah urutan (*ascending* atau *descending*), `[isi fitur lain jika ada, mis. jumlah data / pencarian / filter]`, serta menampilkan tabel hasil pengurutan beserta ringkasan metrik performa.

### Aturan Perbandingan (*Comparator*)

Agar urutan akhir kedua algoritma tetap konsisten meski keduanya bersifat *unstable*, perbandingan antar dua record game `a` dan `b` dilakukan dengan aturan:
- Bandingkan nilai `Year` terlebih dahulu (`a.Year` vs `b.Year`).
- Jika `a.Year == b.Year`, gunakan nilai `Rank` (`a.Rank` vs `b.Rank`) sebagai penentu urutan berikutnya (*tie-breaker*).

### Pengujian Fungsional (*Test Case*)

Selain pengujian performa, aplikasi diuji melalui beberapa *test case* dasar untuk memastikan kebenaran logika pengurutan:
- Mengurutkan data acak dalam mode *ascending* dan *descending* menghasilkan urutan yang sesuai.
- Data dengan nilai `Year` yang sama terurut secara deterministik berdasarkan `Rank`.
- Data yang sudah terurut, data berukuran kecil/`n = 1`, `[isi test case lain yang dilakukan, mis. penanganan input kosong]` tetap berjalan tanpa error.
- Hasil akhir pengurutan Selection Sort dan Quick Sort identik untuk input yang sama.

## 6. Metodologi Pengujian

Pengujian dilakukan untuk membandingkan performa empiris Selection Sort (iteratif) dan Quick Sort (rekursif) serta memverifikasi kesesuaiannya dengan analisis kompleksitas teori.

### Lingkungan Pengujian

- **Bahasa / Runtime:** `[isi bahasa & versi, mis. Python 3.x / Node.js / Browser]`
- **Perangkat Keras:** `[isi CPU & RAM singkat]`
- **Sistem Operasi:** `[isi OS, mis. Windows 11]`
- **Metode Pengukuran Waktu:** `[isi fungsi timer yang dipakai, mis. time.perf_counter() / performance.now()]` dalam satuan milidetik (`ms`)

### Ukuran Input dan Skenario Pengujian

Pengujian dijalankan pada **6 ukuran dataset**, yaitu `n = 100`, `250`, `400`, `600`, `800`, dan `1.000` baris data valid dari dataset *Video Game Sales*.

Setiap ukuran data diuji pada tiga kondisi input sesuai karakteristik masing-masing algoritma:

| Skenario | Selection Sort (Iteratif) | Quick Sort (Rekursif, Pivot Akhir) |
|---|---|---|
| **Best Case** | Data sudah terurut *ascending* (perbandingan tetap penuh, tanpa pertukaran elemen) | Susunan data disusun agar pivot membagi array secara relatif seimbang |
| **Average Case** | Data dalam urutan acak | Data dalam urutan acak |
| **Worst Case** | Elemen terkecil ditempatkan di posisi terakhir (memicu hingga `n - 1` pertukaran) | Data sudah terurut *ascending* (pivot elemen terakhir selalu menjadi nilai terbesar sehingga partisi tidak seimbang) |

### Metrik dan Prosedur Pengujian

1. Setiap algoritma dijalankan pada salinan data yang sama untuk tiap kombinasi ukuran `n` dan skenario agar perbandingan berlangsung adil.
2. Metrik yang dicatat meliputi **waktu eksekusi (`ms`)**, **jumlah perbandingan**, dan **jumlah pertukaran data (*swap*)**.
3. Setiap kombinasi pengujian dijalankan sebanyak `[isi jumlah pengulangan, mis. 5 / 10]` kali, kemudian nilai `[rata-rata / median]` waktu eksekusi digunakan sebagai hasil akhir guna mengurangi pengaruh fluktuasi sistem.
4. Seluruh hasil disimpan ke dalam `benchmark-results.csv` dan `benchmark-results.xlsx`, lalu diolah menjadi grafik perbandingan untuk skenario *best case*, *average case*, dan *worst case*.

## 7. Hasil Pengujian
   > 7.1 Hasil Selection Sort

| Input Size (n) | Best Case (ms) | Average Case (ms) | Worst Case (ms) |
|---|---|---|---|
| 100 | 0,080 | 0,095 | 0,050 |
| 250 | 0,400 | 0,340 | 0,470 |
| 400 | 0,855 | 0,920 | 0,895 |
| 600 | 1,475 | 1,730 | 1,525 |
| 800 | 2,900 | 3,025 | 2,890 |
| 1000 | 4,030 | 4,690 | 4,645 |

Berdasarkan tabel hasil pengujian Selection Sort, waktu eksekusi pada ketiga skenario (*best*, *average*, dan *worst case*) meningkat secara tajam dan melengkung ke atas seiring bertambahnya ukuran input. Dari `n = 100` ke `n = 1.000` (input naik `10×`), waktu eksekusi melonjak dari `0,080 ms` menjadi `4,030 ms` (~`50,4×`) pada *best case*, dari `0,095 ms` menjadi `4,690 ms` (~`49,4×`) pada *average case*, dan dari `0,050 ms` menjadi `4,645 ms` (~`92,9×`) pada *worst case*.

Pada ukuran `n = 1.000`, selisih waktu antar ketiga skenario relatif sempit (berada di rentang `4,030 ms` hingga `4,690 ms`, atau hanya berselisih `0,660 ms`). Hal ini menegaskan bahwa kondisi awal data tidak banyak memengaruhi beban kerja Selection Sort karena algoritma selalu melakukan `n(n - 1) / 2` perbandingan (`499.500` perbandingan pada `n = 1.000`). *Best case* cenderung sedikit lebih cepat pada `n = 1.000` karena tidak terjadi operasi pertukaran (*swap*), sedangkan perbedaan kecil pada ukuran data awal seperti `n = 100` (di mana *worst case* tercatat `0,050 ms`) dipengaruhi oleh fluktuasi minor saat pengukuran skala sub-milidetik.

   > 7.2 Hasil Quick Sort

| Input Size (n) | Best Case (ms) | Average Case (ms) | Worst Case (ms) |
|---|---|---|---|
| 100 | 0,030 | 0,065 | 0,070 |
| 250 | 0,020 | 0,040 | 0,465 |
| 400 | 0,040 | 0,070 | 0,965 |
| 600 | 0,180 | 0,130 | 2,520 |
| 800 | 0,110 | 0,205 | 4,005 |
| 1000 | 0,120 | 0,275 | 6,355 |

Hasil pengujian Quick Sort menunjukkan perbedaan performa yang sangat kontras antar skenario. Pada *best case* dan *average case*, waktu eksekusi meningkat sangat landai: dari `n = 100` ke `n = 1.000`, *best case* hanya naik dari `0,030 ms` ke `0,120 ms` (`4×`), sedangkan *average case* naik dari `0,065 ms` ke `0,275 ms` (~`4,2×`). Pertumbuhan yang rendah ini konsisten dengan kompleksitas `O(n log n)` ketika pivot menghasilkan pembagian partisi yang relatif seimbang.

Sebaliknya, pada *worst case*, waktu eksekusi melonjak sangat tajam dari `0,070 ms` pada `n = 100` menjadi `6,355 ms` pada `n = 1.000` (~`90,8×`). Pada `n = 1.000`, *worst case* Quick Sort menjadi sekitar `53,0×` lebih lambat dibandingkan *best case* dan `23,1×` lebih lambat dibandingkan *average case*. Kenaikan dari `n = 400` (`0,965 ms`) ke `n = 800` (`4,005 ms`) juga memperlihatkan peningkatan sekitar `4,15×` saat ukuran input digandakan—pola khas pertumbuhan kuadratik `O(n²)` akibat pemilihan pivot elemen terakhir pada data terurut *ascending*.

Pada beberapa titik berukuran kecil hingga menengah tampak sedikit fluktuasi (*jitter*) pengukuran, misalnya *best case* pada `n = 600` (`0,180 ms`) yang tercatat lebih tinggi dibandingkan `n = 800` (`0,110 ms`) dan `n = 1.000` (`0,120 ms`), maupun *average case* pada `n = 100` (`0,065 ms`) dibandingkan `n = 250` (`0,040 ms`). Hal ini merupakan variasi minor yang wajar pada eksekusi berdurasi sub-milidetik akibat faktor beban sistem/CPU saat benchmark dijalankan.
   
   > 7.3 Grafik Pengujian
   ![Grafik Best Case](Video%20game%20sorter/results/grafik_best_case.png)
   _(Grafik pengujian Best Case dari Selection Sort & Quick Sort)_

Grafik *best case* memperlihatkan jurang performa yang semakin lebar antara kedua algoritma seiring bertambahnya jumlah data. Kurva Selection Sort melengkung naik tajam hingga mencapai `4,030 ms` pada `n = 1.000`, sedangkan kurva Quick Sort berada jauh lebih rendah dan cenderung mendatar di dekat sumbu bawah hingga berakhir di `0,120 ms`. Pada setiap ukuran uji, Quick Sort konsisten lebih cepat—mulai dari sekitar `2,7×` lebih cepat di `n = 100` (`0,030 ms` vs `0,080 ms`) hingga `33,6×` lebih cepat di `n = 1.000` (dengan hanya `7.987` perbandingan berbanding `499.500`). Tonjolan kecil pada kurva Quick Sort di titik `n = 600` (`0,180 ms`) tidak mengubah tren utama yang tetap menunjukkan keunggulan kompleksitas `O(n log n)` atas `O(n²)`.

   ![Grafik Average Case](Video%20game%20sorter/results/grafik_average_case.png)
   _(Grafik pengujian Average Case dari Selection Sort & Quick Sort)_

Pada grafik *average case* (input acak), pola yang terlihat serupa dengan *best case*: kurva Selection Sort tumbuh membentuk kurva parabola kuadratik dari `0,095 ms` (`n = 100`) hingga `4,690 ms` (`n = 1.000`), sementara kurva Quick Sort naik secara sangat halus dan bertahap dari `0,065 ms` hingga `0,275 ms`. Selisih kecepatan keduanya terus membesar dari sekitar `1,5×` pada `n = 100`, meningkat ke `8,5×` (`n = 250`), `13,1×` (`n = 400`), `13,3×` (`n = 600`), `14,8×` (`n = 800`), hingga mencapai sekitar `17,1×` lebih cepat pada `n = 1.000` (`10.971` perbandingan berbanding `499.500`). Hal ini memvisualisasikan mengapa Quick Sort jauh lebih *scalable* untuk pengolahan data acak dalam kehidupan nyata.
   
   ![Grafik Worst Case](Video%20game%20sorter/results/grafik_worst_case.png)
   _(Grafik pengujian Worst Case dari Selection Sort & Quick Sort)_

Berbeda dari dua grafik sebelumnya, pada grafik *worst case* kedua kurva sama-sama melengkung naik tajam karena keduanya berada pada kelas kompleksitas `O(n²)`. Pada `n = 100`, kedua garis masih sangat berdekatan (`0,050 ms` untuk Selection Sort dan `0,070 ms` untuk Quick Sort) dan hampir berhimpit di `n = 250` (`0,470 ms` vs `0,465 ms`). Namun sejak `n = 400` (`0,895 ms` vs `0,965 ms`), kurva Quick Sort terus menanjak di atas kurva Selection Sort hingga selisihnya mencapai `1,710 ms` pada `n = 1.000` (`6,355 ms` vs `4,645 ms`, atau sekitar `1,37×` lebih lambat). Meskipun jumlah perbandingan keduanya pada `n = 1.000` identik (`499.500`), penggunaan pivot elemen terakhir pada data *ascending* memaksa Quick Sort melakukan partisi yang tidak seimbang serta menanggung *overhead* rekursi dan pertukaran elemen yang jauh lebih besar.
   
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

Berdasarkan perancangan aplikasi, implementasi algoritma, dan hasil pengujian pada enam ukuran dataset (*Video Game Sales*) hingga `n = 1.000`, dapat disimpulkan bahwa:

1. **Implementasi dan Fungsionalitas:** Algoritma **Selection Sort** (iteratif) dan **Quick Sort** (rekursif dengan *Lomuto Partition Scheme* dan pivot elemen terakhir) berhasil diterapkan pada aplikasi **Video Game Sorter** untuk mengurutkan data berdasarkan `Year` dengan `Rank` sebagai *tie-breaker* sehingga menghasilkan urutan yang konsisten pada mode *ascending* maupun *descending*.
2. **Performa dan Kesesuaian dengan Teori:** Hasil eksperimen selaras dengan analisis kompleksitas teoretis:
   - **Selection Sort** bersifat stabil di `O(n²)` pada seluruh skenario karena selalu melakukan `n(n - 1) / 2` perbandingan (`499.500` pada `n = 1.000`), menghasilkan waktu eksekusi yang berdekatan di kisaran `4,030 ms` – `4,690 ms`.
   - **Quick Sort** menunjukkan efisiensi tinggi pada *best case* dan *average case* (`O(n log n)`), masing-masing hanya membutuhkan `0,120 ms` (`7.987` perbandingan) dan `0,275 ms` (`10.971` perbandingan) pada `n = 1.000`—sekitar `33,6×` dan `17,1×` lebih cepat dibandingkan Selection Sort.
   - Pada **worst case** (`n = 1.000`, data *ascending*), performa Quick Sort turun menjadi `O(n²)` dengan `499.500` perbandingan dan waktu `6,355 ms` (lebih lambat `1,710 ms` dari Selection Sort akibat *overhead* rekursi dan operasi partisi yang tidak seimbang).
3. **Pengaruh Ukuran dan Kondisi Input:** Semakin besar ukuran input `n`, semakin mencolok perbedaan efisiensi antara algoritma `O(n log n)` dan `O(n²)`. Selain ukuran data, kondisi keterurutan input serta strategi pemilihan pivot terbukti sangat menentukan performa Quick Sort.
4. **Rekomendasi Praktis:** Untuk kebutuhan aplikasi produksi/umum, **Quick Sort** tetap lebih direkomendasikan dibandingkan Selection Sort karena jauh lebih cepat pada data umum dan skenario terburuknya dapat dicegah melalui strategi pemilihan pivot yang lebih baik seperti *Randomized Pivot*, *Median-of-Three*, atau pendekatan hibrida seperti *Introsort*. Selection Sort lebih tepat digunakan untuk tujuan pembelajaran, dataset sangat kecil, atau kondisi dengan batasan ketat ruang memori tambahan `O(1)` dan jumlah operasi *swap* maksimal `n - 1`.

## 11. Cara Menjalankan Aplikasi

Aplikasi **Video Game Sorter** dibangun menggunakan HTML dan JavaScript tanpa memerlukan instalasi *framework* atau proses *build* tambahan. Agar pemuatan dataset lokal (`games_1000.csv` / `games_1000.json`) dan modul JavaScript berjalan lancar tanpa kendala CORS browser, disarankan menjalankannya melalui **local server**.

### Prasyarat

- Browser modern (Google Chrome, Microsoft Edge, Mozilla Firefox, atau lainnya).
- **Git** (opsional, untuk melakukan *clone* repositori).
- **Visual Studio Code** dengan ekstensi **Live Server** *(direkomendasikan)*.

### Struktur Direktori

```text
TUBES-KOMPLEKSITAS-ALGORITMA/
├── Video game sorter/
│   ├── data/
│   │   ├── games_1000.csv
│   │   ├── games_1000.json
│   │   └── sales_trend_by_year.csv
│   ├── javascript/
│   │   ├── Quicksort/
│   │   │   ├── benchmarkData.js
│   │   │   └── Quicksort.js
│   │   ├── Selectionsort/
│   │   │   ├── benchmarkData.js
│   │   │   └── Selectionsort.js
│   │   └── strategies.js
│   ├── results/
│   │   ├── benchmark-results.csv
│   │   ├── benchmark-results.xlsx
│   │   ├── grafik_average_case.png
│   │   ├── grafik_best_case.png
│   │   └── grafik_worst_case.png
│   └── tests/
│       ├── bencmark.html
│       ├── quickSort.realdata.html
│       ├── quickSort.test.html
│       ├── selection.test.html
│       ├── selectionSort.realdata.html
│       └── videoGameSorter.html
└── README.md
```

### Langkah Menjalankan Aplikasi

1. **Unduh atau Clone Repositori**

   Jalankan perintah berikut di terminal (atau unduh manual melalui tombol **Code → Download ZIP** di GitHub lalu ekstrak):

   ```bash
   git clone [https://github.com/nathnap/TUBES-KOMPLEKSITAS-ALGORITMA.git](https://github.com/nathnap/TUBES-KOMPLEKSITAS-ALGORITMA.git)
   cd TUBES-KOMPLEKSITAS-ALGORITMA
   ```

2. **Jalankan melalui Local Server**

   Pilih salah satu metode di bawah ini:

   - **Opsi A — VS Code Live Server (Direkomendasikan)**
     1. Buka folder `TUBES-KOMPLEKSITAS-ALGORITMA` di Visual Studio Code.
     2. Pastikan ekstensi **Live Server** sudah terpasang.
     3. Masuk ke folder `Video game sorter/tests/`, klik kanan file `videoGameSorter.html`, lalu pilih **Open with Live Server**.
     4. Aplikasi akan otomatis terbuka di browser default.

   - **Opsi B — Membuka Langsung File HTML (Alternatif)**  
     Jika halaman tidak memuat file eksternal melalui `fetch()` atau ES Modules, kamu dapat langsung klik dua kali file HTML di folder `Video game sorter/tests/`. Apabila data gagal dimuat atau halaman kosong, gunakan **Opsi A**.

### Daftar Halaman Aplikasi, Test Case, dan Benchmark

Seluruh halaman antarmuka berada di dalam folder `Video game sorter/tests/`:

| File HTML | Fungsi |
|---|---|
| `videoGameSorter.html` | Aplikasi utama **Video Game Sorter** untuk mengurutkan data game dengan Selection Sort maupun Quick Sort |
| `bencmark.html` | Halaman pengujian *benchmark* perbandingan performa kedua algoritma |
| `selection.test.html` | Halaman *test case* fungsional untuk algoritma Selection Sort |
| `quickSort.test.html` | Halaman *test case* fungsional untuk algoritma Quick Sort |
| `selectionSort.realdata.html` | Pengujian Selection Sort menggunakan dataset asli (*real data*) |
| `quickSort.realdata.html` | Pengujian Quick Sort menggunakan dataset asli (*real data*) |

### Melihat Hasil Pengujian & Grafik

File output hasil benchmark tersimpan di folder `Video game sorter/results/`:
- **Data tabel:** `benchmark-results.csv` dan `benchmark-results.xlsx` (bisa dibuka di Microsoft Excel, Google Sheets, atau VS Code).
- **Visualisasi grafik:** `grafik_best_case.png`, `grafik_average_case.png`, dan `grafik_worst_case.png`.

### Catatan Pemecahan Masalah

- **Halaman kosong / dataset gagal dimuat:** Pastikan aplikasi diakses melalui *local server* (bukan alamat `file:///...`) dan folder *root* `TUBES-KOMPLEKSITAS-ALGORITMA` dibuka di VS Code agar *relative path* menuju folder `data/` serta `javascript/` tetap terbaca dengan benar.
- **Cek Developer Console:** Jika terjadi error, tekan `F12` (tab **Console**) di browser untuk melihat detail path atau skrip yang gagal dimuat.
