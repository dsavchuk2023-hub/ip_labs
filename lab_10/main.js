let n1 = Number(prompt("Завдання 1. Введіть розмір матриці n:"));
let matrix = "";

for (let i = 0; i < n1; i++) {
  let row = "";
  for (let j = 0; j < n1; j++) {
    row += ((i + j) % 2 === 0 ? "1 " : "0 ");
  }
  matrix += row.trim() + "\n";
}
console.log(matrix);

let a = Number(prompt("Завдання 2. Введіть перший елемент a:"));
let r = Number(prompt("Завдання 2. Введіть співвідношення r:"));
let n2 = Number(prompt("Завдання 2. Введіть кількість членів n:"));

let series = [];
let sum = 0;
let term = a;

for (let i = 0; i < n2; i++) {
  series.push(term);
  sum += term;
  term *= r;
}

console.log("Ряд:", series.join(", "));
console.log("Сума S =", sum);

while (true) {
  let op = prompt("Завдання 3. Введіть операцію (+, -, *, /, %) або 'end' для виходу:");
  if (op === "end") break;

  let num1 = Number(prompt("Введіть перше число:"));
  let num2 = Number(prompt("Введіть друге число:"));
  let result;

  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "Ділення на нуль!";
      break;
    case "%":
      result = num2 !== 0 ? num1 % num2 : "Ділення на нуль!";
      break;
    default:
      result = "Невідома операція";
  }

  alert("Результат: " + result);
  console.log(`${num1} ${op} ${num2} = ${result}`);
}
