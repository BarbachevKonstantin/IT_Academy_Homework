// Task 1
/*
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
*/
// Task 2
function delFalseAndSort(arr) {
  //const result = arr.filter((arg) => Boolean(arg) == true);
  //const result = arr.filter(Boolean);
  const result1 = arr.filter(Boolean).sort((a, b) => (b < a) - (a < b));
  //result.sort((a, b) => b - a); // числовая сортировка
  //result1.sort((a, b) => (b > a) - (a > b));
  //result.sort((a, b) => String(b).localeCompare(String(a))); //строковая сортировка
  //onsole.log(result);
  console.log(result1);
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
