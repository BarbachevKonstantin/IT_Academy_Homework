//Task 1
/*как вариант, создать функцию для длительности задержки и в каждом промисе создавать переменную, в которой вызывать функцию getRandom()
function getRandom() {
  return Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);
}
  */

const promise1 = new Promise((resolve) => {
  let delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000); // и тогда здесь в каждом promise в Task 1 просто делать let delay = getRandom();
  console.log(`Promise 1 delay: ${delay} ms`);
  setTimeout(resolve, delay, 1);
});

const promise2 = new Promise((resolve) => {
  let delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);
  console.log(`Promise 2 delay: ${delay} ms`);
  setTimeout(resolve, delay, 2);
});

const promise3 = new Promise((resolve) => {
  let delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);
  console.log(`Promise 3 delay: ${delay} ms`);
  setTimeout(resolve, delay, 3);
});

Promise.race([promise1, promise2, promise3]).then((result) => {
  console.log(`Fastest promise result: ${result}`);
});

//Task 2

function getNum() {
  const promiseRandomNum = new Promise((resolve) => {
    let randomNum = Math.floor(Math.random() * (6 - 1) + 1);
    setTimeout(resolve, 3000, randomNum);
  });
  return promiseRandomNum;
}

async function asyncFuncNum() {
  let n = await getNum();
  console.log(`Generated number: ${n}`);
  let square = n * n;
  console.log(`Square: ${square}`);
}

asyncFuncNum();

async function firstNum() {
  const promiseRandomNum = new Promise((resolve) => {
    let randomNum = Math.floor(Math.random() * (6 - 1) + 1);
    setTimeout(resolve, 3000, randomNum);
  });
  return promiseRandomNum;
}

async function secondNum() {
  const promiseRandomNum = new Promise((resolve) => {
    let randomNum = Math.floor(Math.random() * (11 - 6) + 6);
    setTimeout(resolve, 5000, randomNum);
  });
  return promiseRandomNum;
}

async function getSum() {
  let a = await firstNum();
  let b = await secondNum();
  let sum = a + b;
  console.log(`First number: ${a}\nSecond number: ${b}\nSum: ${sum}`);
}

getSum();
