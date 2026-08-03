// Contoh 

const angka = [1, 2, 3];

console.log(...angka);
// Output: 1 2 3

// Menggabungkan array

const buah1 = ["Apel", "Jeruk"];
const buah2 = ["Mangga", "Pisang"];

const semuaBuah = [...buah1, ...buah2];
console.log(semuaBuah);
// Output: ["Apel", "Jeruk", "Mangga", "Pisang"]

// Menyalin array

const warnaAsli = ["Merah", "Biru"];
const warnaSalinan = [...warnaAsli];

warnaSalinan.push("Hijau");

console.log(warnaAsli);   // ["Merah", "Biru"]
console.log(warnaSalinan); // ["Merah", "Biru", "Hijau"]

// Spread object

const user = {
  nama: "Dina",
  umur: 25
};

const userBaru = {
  ...user,
  pekerjaan: "Programmer"
};

console.log(userBaru);
// Output: { nama: 'Dina', umur: 25, pekerjaan: 'Programmer' }

// Spread function

function tambah(a, b, c) {
  return a + b + c;
}

const angka = [1, 2, 3];

console.log(tambah(...angka));
// Output: 6
