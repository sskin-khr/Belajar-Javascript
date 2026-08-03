// Dasar 

const nama = "Dian";

const kalimat = `Halo, nama saya ${nama}`;

console.log(kalimat);
// Output: Halo, nama saya Dian

// Interpolasi variable

const nama = "Andi";
const umur = 22;

const perkenalan = `Halo, saya ${nama}, umur saya ${umur} tahun.`;

console.log(perkenalan);

// Expression

const a = 5;
const b = 10;

console.log(`Hasil penjumlahan: ${a + b}`);
// Output: Hasil penjumlahan: 15

// Multi-line string

const bio = `Nama: Siti
Umur: 20
Asal: Yogyakarta`;

console.log(bio);

// HTML fragment

const title = "Belajar JS";
const content = "Template Literals itu keren!";

const html = `
  <div>
    <h1>${title}</h1>
    <p>${content}</p>
  </div>
`;

console.log(html);
