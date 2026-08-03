let hasil = 5 + 3;

console.log(hasil); // 8

// ======================
// Operator Aritmatika

let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a % b); // 1
console.log(a ** b); // 1000

// Operator Pebandingan

console.log(5 == '5');   // true
console.log(5 === '5');  // false
console.log(5 !== 5);    // false

// Operator Logika

let x = true;
let y = false;

console.log(x && y); // false
console.log(x || y); // true
console.log(!x);     // false

// Operator Penugasan

let angka = 10;
angka += 5; // angka = angka + 5
console.log(angka); // 15

// Operator Typeof

console.log(typeof "Hello");   // string
console.log(typeof 123);       // number
console.log(typeof true);      // boolean
console.log(typeof {});        // object

// Operator Ternary

let umur = 18;
let status = umur >= 17 ? "Dewasa" : "Anak-anak";

console.log(status); // Dewasa
