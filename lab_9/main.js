console.log(a); // undefined — var піднімається, але значення 10 ще не присвоєно
var a = 10;

// console.log(b); // помилка ReferenceError: let не можна читати до оголошення
let b = 20;
console.log(b);

// console.log(c); // помилка ReferenceError: const не можна читати до оголошення
const c = 30;
console.log(c);

function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5

  // console.log(y); // помилка ReferenceError: y існує лише всередині блоку if
  // console.log(z); // помилка ReferenceError: z існує лише всередині блоку if
}
testScope();


console.log(5 + "5");       // "55"
console.log("5" - 2);       // 3
console.log(true + false);  // 1
console.log(null + 1);      // 1
console.log(undefined + 1); // NaN
console.log(0 == false);    // true
console.log(0 === false);   // false

const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }

// person = { name: "Alice", age: 25 }; // помилка TypeError: не можна перезаписати змінну з const

Object.freeze(person);
person.age = 99;        // не зміниться після Object.freeze()
person.country = "USA"; // не додасться після Object.freeze()
console.log(person);


function checkType(value) {
  return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"
