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

console.log("Завдання 1 (findMax):", findMax(10, 25)); // 25
console.log("Завдання 2 (subtract):", subtract(15, 6)); // 9
console.log("Завдання 3 (sqrt):", sqrt(81)); // 9

const gpSum = geometricProgression(4, 2, 3); // 2 + 6 + 18 + 54 = 80
console.log("Завдання 4 (geometricProgression):", gpSum); // 80

const divideBy5 = createDivider(5);
console.log("Завдання 5 (createDivider):", divideBy5(100)); // 20

const uniqueNumbers = new Set([1, 2, 3, 4]);
const results = [];
processSet(uniqueNumbers, (value) => results.push(value * 10));
console.log("Завдання 6* (processSet):", results); // [10, 20, 30, 40]
