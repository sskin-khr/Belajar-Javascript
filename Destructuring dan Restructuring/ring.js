// Destructuring Array

const angka = [1, 2, 3];

const [satu, dua, tiga] = angka;

console.log(satu, dua, tiga); 
// Output: 1 2 3

// Skip item array

const angka = [1, 2, 3, 4];

const [pertama, , ketiga] = angka;

console.log(pertama); // 1
console.log(ketiga);  // 3

// Destructuring + Rest Parameter pada array

const warna = ["merah", "biru", "hijau", "kuning"];

const [warna1, ...warnaLain] = warna;

console.log(warna1);      // merah
console.log(warnaLain);   // ["biru", "hijau", "kuning"]

// Destructuring Object

const user = {
  nama: "Rudi",
  umur: 30
};

const { nama, umur } = user;

console.log(nama, umur);

// Mengganti nama saat destructuring

const user = {
  nama: "Rina",
  umur: 28
};

const { nama: namaLengkap, umur: usia } = user;

console.log(namaLengkap); // Rina
console.log(usia);        // 28

// Destructuring + Rest Parameter pada object

const siswa = {
  nama: "Ayu",
  umur: 17,
  kelas: "12 IPA"
};

const { nama, ...infoLain } = siswa;

console.log(nama);      // Ayu
console.log(infoLain);  // { umur: 17, kelas: '12 IPA' }


// Restructuring Array

const nama = "Budi";
const umur = 20;

const user = { nama, umur };

console.log(user);
// Output: { nama: 'Budi', umur: 20 }

// Restructuring Array

const angka1 = 1;
const angka2 = 2;
const angka3 = 3;

const angka = [angka1, angka2, angka3];

console.log(angka);
// Output: [1, 2, 3]
