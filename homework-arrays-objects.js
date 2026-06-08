// Task 1
console.log("Task 1");
const numbers = [1, 2, 3, 4, 5, 6];
const reverseNumbers1 = numbers.toReversed(); //важно не менять исходный массив, так как он может использоваться в другой части кода в исходном состоянии
console.log(reverseNumbers1);
//вариант с перебором по порядку, добавлением в новый массив в начало массива
const reverseNumbers2 = [];
for (let i = 0; i < numbers.length; i++) {
  reverseNumbers2.unshift(numbers[i]);
}
console.log(reverseNumbers2);
//вариант с перебором с конца, с добавлением в новый массив в конец массива
const reverseNumbers3 = [];
for (let i = numbers.length - 1; i >= 0; i--) {
  reverseNumbers3.push(numbers[i]);
}
console.log(reverseNumbers3);

// Task 2
console.log("Task 2");
const numbersTask2 = [3, 67, 15, 89, 24, 7, 101, 36];
let min = numbersTask2[0];
let max = numbersTask2[0];
for (let i = 0; i < numbersTask2.length; i++) {
  if (numbersTask2[i] < min) {
    min = numbersTask2[i];
  }
  if (numbersTask2[i] > max) {
    max = numbersTask2[i];
  }
}
console.log("Min is ", min);
console.log("Max is ", max);
//через метод массива:
let numMin = [...numbersTask2];
console.log("Минимум: ", numMin.sort((a, b) => a - b).slice(0, 1));
let numMax = [...numbersTask2];
console.log("Максимум: ", numMax.sort((a, b) => b - a).slice(0, 1));
//через`Math`:
let minimum = Math.min(...numbersTask2);
console.log("Min number:", minimum);
let maximum = Math.max(...numbersTask2);
console.log("Max number:", maximum);

// Task 3
console.log("Task 3");
const startIndex = 3;
const length = 7;
const fibonacciArray = [0, 1];
let a = 0;
let b = 1;
for (let i = 0; i < startIndex + length; i++) {
  let c = a + b;
  //console.log(c);
  fibonacciArray.push(c);
  a = b;
  b = c;
}
console.log(fibonacciArray.slice(startIndex, startIndex + length));

// Task 4
console.log("Task 4");
const secret = 3487;
const guess = 3794;
const arrSecret = secret.toString().split("").map(Number);
const arrGuess = guess.toString().split("").map(Number);

let sameValueAndPosition = 0;
let sameValueButDifferentPosition = 0;

for (let i = 0; i < arrSecret.length; i++) {
  if (arrSecret[i] === arrGuess[i]) {
    sameValueAndPosition++;
  } else {
    for (let k = 0; k < arrGuess.length; k++) {
      if (arrSecret[i] === arrGuess[k]) {
        sameValueButDifferentPosition++;
      }
    }
  }
}
console.log("Same position: ", sameValueAndPosition);
console.log(
  "Same value but different position: ",
  sameValueButDifferentPosition,
);

// Task 5
console.log("Task 5");
const users = [
  { name: "Alex", age: 25, city: "Warsaw" },
  { name: "Maria", age: 32, city: "Gdansk" },
  { name: "John", age: 19, city: "Berlin" },
  { name: "Oleg", age: 41, city: "Warsaw" },
  { name: "Anna", age: 25, city: "Krakow" },
];
const ascAgeSortedUsers = [...users];
const dscAgeSortedUsers = [...users];
const nameSortedUsers = [...users];

//по возрастанию методом массива или циклом:
//ascAgeSortedUsers.sort((a, b) => a.age - b.age);
for (let i = 0; i < ascAgeSortedUsers.length; i++) {
  for (let j = 0; j < ascAgeSortedUsers.length - 1; j++) {
    if (ascAgeSortedUsers[j].age > ascAgeSortedUsers[j + 1].age) {
      let temp = ascAgeSortedUsers[j];
      ascAgeSortedUsers[j] = ascAgeSortedUsers[j + 1];
      ascAgeSortedUsers[j + 1] = temp;
    }
  }
}
//по убыванию методом массива или циклом:
//dscAgeSortedUsers.sort((a, b) => b.age - a.age);
for (let i = 0; i < dscAgeSortedUsers.length; i++) {
  for (let j = 0; j < dscAgeSortedUsers.length - 1; j++) {
    if (dscAgeSortedUsers[j].age < dscAgeSortedUsers[j + 1].age) {
      let temp = dscAgeSortedUsers[j];
      dscAgeSortedUsers[j] = dscAgeSortedUsers[j + 1];
      dscAgeSortedUsers[j + 1] = temp;
    }
  }
}
// по алфавиту
for (let i = 0; i < nameSortedUsers.length; i++) {
  for (let j = 0; j < nameSortedUsers.length - 1; j++) {
    if (nameSortedUsers[j].name > nameSortedUsers[j + 1].name) {
      let temp = nameSortedUsers[j];
      nameSortedUsers[j] = nameSortedUsers[j + 1];
      nameSortedUsers[j + 1] = temp;
    }
  }
}
//массив имен пользователей
const namesArray = users.map((user) => user.name);
//массив пользователей, которым больше 25 лет.
const ageMore25 = users.filter((user) => user.age > 25);
//первый пользователь из города `Warsaw`
const firstUserFromWarsaw = users.find((user) => user.city === "Warsaw");
console.log("Users sorted by age ascending: ", ascAgeSortedUsers);
console.log("Users sorted by age descending: ", dscAgeSortedUsers);
console.log("Users sorted by name: ", nameSortedUsers);
console.log("User names", namesArray);
console.log("Users older than 25", ageMore25);
console.log("First user from Warsaw", firstUserFromWarsaw);

// Task 6
console.log("Task 6");
const products = [
  { id: 1, title: "Phone", price: 1200, category: "electronics" },
  { id: 2, title: "Laptop", price: 2500, category: "electronics" },
  { id: 3, title: "Book", price: 40, category: "books" },
  { id: 4, title: "Phone", price: 1200, category: "electronics" },
  { id: 5, title: "Pen", price: 5, category: "stationery" },
  { id: 6, title: "Book", price: 40, category: "books" },
];
//1. Удалить повторяющиеся товары.
for (let i = products.length - 1; i >= 0; i--) {
  for (let j = i - 1; j >= 0; j--) {
    if (
      products[i].title === products[j].title &&
      products[i].price === products[j].price
    ) {
      products.splice(i, 1);
      break;
    }
  }
}
//console.log(products);
// 2. Получить массив всех названий товаров.
const productsNamesArray = products.map((product) => product.title);
//console.log(productsNamesArray);
//3. Получить массив всех категорий без повторений.
const productsCategoryArray = products
  .map((product) => product.category)
  .filter((category, i, arr) => arr.indexOf(category) === i);
//console.log(productsCategoryArray);
//4. Посчитать общую стоимость всех уникальных товаров.
let totalPrice = 0;
products.forEach((product) => (totalPrice += product.price));
//console.log(totalPrice);
//5 Создать объект, где: * ключ — это категория товара; * значение — количество уникальных товаров в этой категории.
let uniqueProductsInCategory = {};
for (let i = 0; i < products.length; i++) {
  if (uniqueProductsInCategory[products[i].category]) {
    uniqueProductsInCategory[products[i].category]++;
  } else {
    uniqueProductsInCategory[products[i].category] = 1;
  }
}
//console.log(uniqueProductsInCategory,);
//6 Для одного любого товара вывести:
const keys = Object.keys(products[0]);
const values = Object.values(products[0]);
const entries = Object.entries(products[0]);
console.log(keys);
console.log(values);
console.log(entries);
