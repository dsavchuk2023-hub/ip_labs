function findMax(a, b) {
  return a > b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => {
  if (n < 0) {
    throw new Error("Квадратний корінь з від'ємного числа не визначено");
  }
  return Math.sqrt(n);
};

function geometricProgression(n, a, r) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Кількість членів n має бути невід'ємним цілим числом");
  }
  if (n === 0) {
    return 0;
  }
  const currentTerm = a * Math.pow(r, n - 1);
  return currentTerm + geometricProgression(n - 1, a, r);
}

function createDivider(divisor) {
  if (divisor === 0) {
    throw new Error("Ділення на нуль неможливе");
  }
  return function (number) {
    return number / divisor;
  };
}

function processSet(set, callback) {
  set.forEach((element) => {
    callback(element);
  });
}

console.log("Завдання 1 (максимальне число):", findMax(10, 25));
console.log("Завдання 2 (різниця а і б):", subtract(15, 6));
console.log("Завдання 3 (корінь квадратний):", sqrt(81));
const gpSum = geometricProgression(4, 2, 3);
console.log("Завдання 4 (геометрична прогресія):", gpSum);

const divideBy5 = createDivider(5);
console.log("Завдання 5 (створення дільника):", divideBy5(100));

const uniqueNumbers = new Set([1, 2, 3, 4]);
const results = [];
processSet(uniqueNumbers, (value) => results.push(value * 10));
console.log("Завдання 6* (функція повернення):", results);
