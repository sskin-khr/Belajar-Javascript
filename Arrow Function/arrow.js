// Arrow funtion dengan parameter

const greet = (nama) => {
  console.log("Halo, " + nama + "!");
};

greet("Budi"); // Output: Halo, Budi!

// Arrow function tanpa parameter

const helloWorld = () => {
  console.log("Hello, World!");
};

helloWorld();

// Arrow function satu parameter

const sapa = nama => {
  console.log("Hai, " + nama);
};

sapa("Andi"); // Output: Hai, Andi

// Arrow function dengan return otomatis

const tambah = (a, b) => a + b;

console.log(tambah(3, 5)); // Output: 8

// Arrow function mengembalikan objek

const buatUser = (nama, umur) => ({
  nama: nama,
  umur: umur
});

console.log(buatUser("Rina", 20));
/* Output:
{ nama: 'Rina', umur: 20 }
*/
