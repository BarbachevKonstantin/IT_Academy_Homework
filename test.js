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
