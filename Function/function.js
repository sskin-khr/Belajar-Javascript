function sayHello() {
  console.log("Halo, Dunia!");
}

sayHello(); // Output: Halo, Dunia!

// Function dengan parameter

function greet(nama) {
  console.log("Halo, " + nama + "!");
}

greet("Budi");  // Output: Halo, Budi!
greet("Siti");  // Output: Halo, Siti!

// Function dengan return value

function tambah(a, b) {
  return a + b;
}

let hasil = tambah(5, 3);
console.log(hasil); // Output: 8

// Function Expression

const kali = function(a, b) {
  return a * b;
};

console.log(kali(4, 5)); // Output: 20

// contoh kombinasi

function hitungLuasPersegi(sisi) {
  return sisi * sisi;
}

const hitungKelilingPersegi = function(sisi) {
  return 4 * sisi;
};

console.log(hitungLuasPersegi(5));     // Output: 25
console.log(hitungKelilingPersegi(5)); // Output: 20
