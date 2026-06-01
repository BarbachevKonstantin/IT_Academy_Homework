//Task 1
console.log("Task 1");
const userName = "Kost";
let userAge = 30;
let isStudent = true;
let userCity = null;
let userSalary;
console.log(userName, userAge, isStudent, userCity, userSalary);

//Task 2
console.log("Task 2");
console.log(typeof userName); // вернет тип string
console.log(typeof userAge); // вернет тип number
console.log(typeof isStudent); // вернет тип boolean
console.log(typeof userCity); // вернет object - для null вернет object так как при создании языка была допущена ошибка
console.log(typeof userSalary); // вернет undefined, так как тип объект не определен, объявлена только переменная

//Task 3
console.log("Task 3");
let arg1;
let arg2 = null;
console.log(arg1, "\n", arg2);
console.log(typeof arg1);
console.log(typeof arg2);
/*
undefined vs null: 
null - строго определенное отсутствие значения переменной, 
undefined - указывает на отсутствие значения у переменной. 
null - переменная инициализирована и определена(!), undefined - только инициализирована, значение (еще) не присвоено.
*/

//Task 4
console.log("Task 4");
let emptyString = "";
let zero = 0;
let emptyValue = null;
let undefValue;
let notEmptyString = "notEmptyString"; // единственный true из всех
console.log(Boolean(emptyString));
console.log(Boolean(zero));
console.log(Boolean(emptyValue));
console.log(Boolean(undefValue));
console.log(Boolean(notEmptyString));
/*
Так как в JS к false значениям относятся: false, 0, -0, 0n, "", null, undefined, NaN,
то выше при преобразовании в boolean все значения, кроме последнего, будут false.
*/

//Task 5
console.log("Task 5");
let integerNumber = 42;
let floatNumber = 3.14;
let stringWithNumber = "123";
let stringWithText = "Hello, world!";
console.log(typeof integerNumber);
console.log(typeof floatNumber);
console.log(typeof stringWithNumber);
console.log(typeof stringWithText);
console.log(Number(integerNumber));
console.log(Number(floatNumber));
console.log(Number(stringWithNumber));
console.log(Number(stringWithText)); //NaN - сокращенно от Not a Number. Говорит о том, что в данном случае мы пытаемся привести к числу нечисловое значение переменной

//Task 6
console.log("Task 6");
console.log(0.1 + 0.2);
/*
Результат в консоли 0.30000000000000004. Некоторые числа в двоичном формате представляют собойбесконченые дроди, которые округляются для экономии памяти. 
Когда с округленными значениям проводятся математические операции - могут возникать подобные неточности. 
*/

//Task 7
console.log("Task 7");
let pangram = " Съешь еще этих мягких французских булок да выпей чаю ";
console.log(pangram.length); // длина строки
console.log(pangram.replace(" ", "")); // или console.log(pangram.replace(/^ /, "")); удаление первого пробела
console.log(pangram.replace(/ $/, "")); // удаление последнего пробела
console.log(pangram.trim()); // удаление пробелов в начале и конце строки
console.log(pangram.toUpperCase()); //прописные
console.log(pangram.toLowerCase()); //строчные
console.log(pangram.includes("еще")); // входит ли подстрока
console.log(pangram.indexOf("еще")); // индекс вхождения подстроки
let templateLiteral = `Шаблонный литерал`; // создание строки с использованием обратных ковычек
let templateLiteralPangram = `Шаблонный литерал:${pangram}`; // вставка выражения внутри шаблонного литерала
console.log(templateLiteral);
console.log(templateLiteralPangram);
