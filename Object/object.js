// Object literal

let mahasiswa = {
  nama: "Budi",
  umur: 20,
  jurusan: "Informatika"
};

console.log(mahasiswa);

// New Object

let siswa = new Object();
siswa.nama = "Siti";
siswa.umur = 19;
siswa.kelas = "12 IPA";

console.log(siswa);


// Mengakses properti object
// - dot notation

console.log(mahasiswa.nama); // Output: Budi
console.log(siswa.umur);     // Output: 19

// - bracket notation

console.log(mahasiswa["jurusan"]); // Output: Informatika
console.log(siswa["kelas"]);       // Output: 12 IPA


// Menambahkan properti baru

mahasiswa.alamat = "Jakarta";

console.log(mahasiswa);

// Mengubah properti

mahasiswa.umur = 21;

console.log(mahasiswa);

// Menghapus properti

delete mahasiswa.jurusan;

console.log(mahasiswa);

// Object di dalam object

let mobil = {
  merk: "Toyota",
  model: "Avanza",
  mesin: {
    kapasitas: "1500cc",
    bahanBakar: "Bensin"
  }
};

console.log(mobil.mesin.kapasitas); // Output: 1500cc

// Looping object

for (let key in mahasiswa) {
  console.log(key + " : " + mahasiswa[key]);
}
