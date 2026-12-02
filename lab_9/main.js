// Завдання 1
console.log(a); // undefined (var піднімається та ініціалізується значенням undefined)
var a = 10;

console.log(b); // ReferenceError: Cannot access 'b' before initialization (let недоступна до ініціалізації)
let b = 20;

console.log(c); // ReferenceError: Cannot access 'c' before initialization (const недоступна до ініціалізації)
const c = 30;


// Завдання 2
function testScope() {
    if (true) {
        var x = 5;   // Функціональна область видимості (доступна після блоку if)
        let y = 10;  // Блокова область видимості (доступна лише в if)
        const z = 15; // Блокова область видимості (доступна лише в if)
    }
    console.log(x); // 5
    console.log(y); // ReferenceError: y is not defined
    console.log(z); // ReferenceError: z is not defined
}
testScope();


// Завдання 3
console.log(5 + "5");      // "55" (перетворює число в рядок)
console.log("5" - 2);      // 3 (перетворює рядок у число)
console.log(true + false); // 1 (true приводиться до 1, false до 0)
console.log(null + 1);     // 1 (null приводиться до 0)
console.log(undefined + 1);// NaN (undefined приводиться до NaN)
console.log(0 == false);   // true (приведення типів)
console.log(0 === false);  // false (строге порівняння без приведення типів)


// Завдання 4
// Частина 1
const person = {
    name: "John",
    age: 30
};
person.age = 31; // Спрацює, оскільки const дозволяє змінювати вміст об'єктів
person.city = "New York"; // Спрацює, додається нова властивість
console.log(person); // { name: "John", age: 31, city: "New York" }
person = { name: "Alice", age: 25 }; // Не спрацює: TypeError: Assignment to constant variable (перевизначення const заборонено)

// Частина 2 (використання Object.freeze())
Object.freeze(person);
person.age = 40; // Зміна не відбудеться, оскільки об'єкт заморожено
console.log(person); // { name: "John", age: 31, city: "New York" }


// Завдання 5
function checkType(value) {
    return typeof value;
}
console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"
