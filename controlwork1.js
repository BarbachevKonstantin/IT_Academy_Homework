// Task 1

function makeItMoney(arr) {
  if (
    !Array.isArray(arr) ||
    arr.some((x) => typeof x !== "string" || isNaN(Number(x)))
  ) {
    return "Ошибка: передан не массив или значение(я) массива не строковые числа";
  }
  const formattedArray = arr.map((str) =>
    Number(str).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    }),
  );
  return formattedArray;
}

let arrayNum = ["2", "14332134213.545245", "1234.3", "3.4324"];
console.log(makeItMoney(arrayNum));

// Task 2
function delFalseAndSort(arr) {
  const result = arr.filter(Boolean).sort((a, b) => (a < b) - (b < a));
  return result;
}

const testArr = [
  0,
  1,
  "",
  "hello",
  "0",
  null,
  undefined,
  false,
  true,
  " ",
  -5,
  42,
  NaN,
  "123",
  "abc",
  [],
  {},
];

delFalseAndSort(testArr);

//Task 3
function groupByAge(arr) {
  let obj = {};
  for (let i = 0; i < arr.length; i++) {
    if (!(arr[i].age in obj)) {
      obj[arr[i].age] = [];
    }
    obj[arr[i].age].push(arr[i].name);
  }
  return obj;
}

const people = [
  { name: "Kost", age: 32 },
  { name: "Jane", age: 23 },
  { name: "Bob", age: 32 },
  { name: "Alice", age: 25 },
  { name: "Mike", age: 23 },
  { name: "Tom", age: 25 },
];

groupByAge(people);

//Task 4:
async function parallelFunction(arr) {
  const finalArray = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    finalArray[i] = arr[i]();
  }
  return Promise.all(finalArray);
}

const tasks = [
  () => new Promise((resolve) => setTimeout(() => resolve("A"), 300)),
  () => new Promise((resolve) => setTimeout(() => resolve("B"), 100)),
  () => new Promise((resolve) => setTimeout(() => resolve("C"), 200)),
];

parallelFunction(tasks);

//Task 5

function multiplyTable(num1, num2) {
  if (!Number.isInteger(num1) || !Number.isInteger(num2)) {
    console.log("Ошибка: оба значения должны быть целыми числами");
    return;
  }

  if (num1 < 1 || num2 < 1) {
    console.log("Ошибка: числа должны быть >= 1");
    return;
  }

  if (num1 > num2) {
    console.log("Ошибка: первое число должно быть <= второму");
    return;
  }

  const length = num2 - num1 + 1;

  let sumOfRows = new Array(length).fill(0);
  let sumOfColumns = new Array(length).fill(0);
  let totalSum = 0;

  let start = "x  |";
  for (let j = num1; j <= num2; j++) {
    start += String(j).padStart(4, " ");
  }

  console.log(start);
  console.log("-".repeat(start.length));

  for (let i = num1; i <= num2; i++) {
    let rowStr = String(i).padStart(1, " ") + " |";

    for (let j = num1; j <= num2; j++) {
      let value = i * j;

      rowStr += String(value).padStart(4, " ");
      sumOfRows[i - num1] += value;
      sumOfColumns[j - num1] += value;
      totalSum += value;
    }

    console.log(rowStr);
  }

  console.log("-".repeat(start.length));

  console.log("Sum of Rows:    ", sumOfRows.join(" "));
  console.log("Sum of Columns: ", sumOfColumns.join(" "));
  console.log("Total Sum of Table:", totalSum);
}

multiplyTable(1, 10);

//Task 6
function promise1(value) {
  return Promise.resolve(value);
}

function promise2(value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value * value);
    }, 3000);
  });
}

function promise3(value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value * value);
    }, 3000);
  });
}

promise1(4)
  .then(promise2)
  .then(promise3)
  .then((result) => {
    console.log(result);
  });
