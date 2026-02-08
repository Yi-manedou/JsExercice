// Exercise1
let age = 20;
let name = "hanae";

console.log(age);
console.log(name);

// Exercise2
let numbervalue = 30;
let stringvalue = "hello world";
let booleanvalue = true;
let nullvalue = null;
let undefinedvalue;

console.log(typeof numbervalue);
console.log(typeof stringvalue);
console.log(typeof booleanvalue);
console.log(typeof nullvalue);
console.log(typeof undefinedvalue);

// Exercise3
let a = 10;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

// Exercise4
let x = 5;
let y = 8;

console.log(x == y);
console.log(x != y);
console.log(x > y);
console.log(x < y);

// Exercise5
let age1 = 17;

if (age1 >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

// Exercise6
let note = 12;

if (note >= 16) {
  console.log("Très bien");
} else if (note >= 10) {
  console.log("Bien");
} else {
  console.log("Echec");
}

// Exercise7
let day = "Monday";

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Unknown day");
}

// Exercise8
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Exercise9
let i = 10;

while (i >= 1) {
  console.log(i);
  i--;
}

// Exercise10
let count = 1;

do {
  console.log("Hello JS");
  count++;
} while (count <= 3);

// Exercise11
let number = 7;

for (let i = 1; i <= number; i++) {
  if (i % 2 === 0) {
    console.log(i + " → Even");
  } else {
    console.log(i + " → Odd");
  }
}
