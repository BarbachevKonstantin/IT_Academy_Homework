const Calculator = require("../calculator.js");

describe("Calculator Jest test", () => {
  let calculator;
  beforeEach(() => {
    calculator = new Calculator();
  });

  //param test
  describe("Add test: ", () => {
    test.each([
      { args: [1, 2, 3], expectedResult: 6 },
      { args: [-1, -2, -3], expectedResult: -6 },
      { args: [1, 4, -5], expectedResult: 0 },
      { args: [], expectedResult: 0 },
    ])(
      "Should return $expectedResult for arguments $args",
      ({ args, expectedResult }) => {
        const result = calculator.add(...args);
        expect(result).toEqual(expectedResult);
      },
    );
  });

  //param test
  describe("Multiply test: ", () => {
    test.each([
      { args: [2, 3, 4], expectedResult: 24 },
      { args: [5, 0, 10], expectedResult: 0 },
      { args: [-3, -5, -10], expectedResult: -150 },
      { args: [], expectedResult: 1 },
    ])(
      "Should return $expectedResult for arguments $args",
      ({ args, expectedResult }) => {
        const result = calculator.multiply(...args);
        expect(result).toEqual(expectedResult);
      },
    );
  });

  //param test
  describe("Subtraction test: ", () => {
    test.each([
      { args: [10, 4], expectedResult: 6 },
      { args: [4, 10], expectedResult: -6 },
      { args: [0, 5], expectedResult: -5 },
    ])(
      "Should return $expectedResult for arguments $args",
      ({ args, expectedResult }) => {
        const result = calculator.subtraction(...args);
        expect(result).toEqual(expectedResult);
      },
    );
  });

  describe("Divide test: ", () => {
    it("Should return 5 for arguments 10, 2", () => {
      const num1 = 10;
      const num2 = 2;
      const expected = 5;
      const result = calculator.divide(num1, num2);
      expect(result).toBe(expected);
    });
    it("Should return 2.5 for arguments 5, 2", () => {
      const num1 = 5;
      const num2 = 2;
      const expected = 2.5;
      const result = calculator.divide(num1, num2);
      expect(result).toBe(expected);
    });
    it("Should return Infinity for arguments 10, 0", () => {
      const num1 = 10;
      const num2 = 0;
      const expected = Infinity;
      const result = calculator.divide(num1, num2);
      expect(result).toBe(expected);
    });
  });

  describe("Exponentiation (square) test: ", () => {
    it("Should return 16 for argument 4", () => {
      const num = 4;
      const expected = 16;
      const result = calculator.exponentiation(num);
      expect(result).toBe(expected);
    });
    it("Should return 25 for argument 5", () => {
      const num = -5;
      const expected = 25;
      const result = calculator.exponentiation(num);
      expect(result).toBe(expected);
    });
    it("Should return 0 for argument 0", () => {
      const num = 0;
      const expected = 0;
      const result = calculator.exponentiation(num);
      expect(result).toBe(expected);
    });
  });
});
describe("Mock funtcion test", () => {
  let calculator;
  let addMock;
  let multiplyMock;
  beforeEach(() => {
    calculator = new Calculator();

    addMock = jest.fn();
    multiplyMock = jest.fn();

    calculator.add = addMock;
    calculator.multiply = multiplyMock;
  });
  afterEach(() => {
    jest.clearAllMocks();
  });
  test(`Should track add method calls`, () => {
    addMock.mockReturnValue(100);
    const result1 = calculator.add(1, 2, 3);
    const result2 = calculator.add(5, 4, -2);

    expect(result1).toBe(100);
    expect(result2).toBe(100);

    expect(addMock).toHaveBeenCalledTimes(2);
    expect(addMock).toHaveBeenNthCalledWith(1, 1, 2, 3);
    expect(addMock).toHaveBeenNthCalledWith(2, 5, 4, -2);
  });
  test(`Should track multiply method calls`, () => {
    multiplyMock.mockReturnValue(50);
    const result1 = calculator.multiply(5, 5);
    const result2 = calculator.multiply(3, -9);

    expect(result1).toBe(50);
    expect(result2).toBe(50);

    expect(multiplyMock).toHaveBeenCalledTimes(2);
    expect(multiplyMock).toHaveBeenNthCalledWith(1, 5, 5);
    expect(multiplyMock).toHaveBeenNthCalledWith(2, 3, -9);
  });
});
describe("Spy funcktion test", () => {
  let calculator;
  let addSpy;
  let multiplySpy;

  beforeEach(() => {
    calculator = new Calculator();
    addSpy = jest.spyOn(calculator, "add");
    multiplySpy = jest.spyOn(calculator, "multiply");
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("Should track (spy) add method calls", () => {
    calculator.add(54, 23);
    calculator.add(33, 44, 55);

    expect(addSpy).toHaveBeenCalled();
    expect(addSpy).toHaveBeenCalledTimes(2);
    expect(addSpy).toHaveBeenNthCalledWith(1, 54, 23);
    expect(addSpy).toHaveBeenNthCalledWith(2, 33, 44, 55);
  });
  test("Should track (spy) multiply method calls", () => {
    calculator.multiply(-5, -5);
    calculator.multiply(7, 7);

    expect(multiplySpy).toHaveBeenCalled();
    expect(multiplySpy).toHaveBeenCalledTimes(2);
    expect(multiplySpy).toHaveBeenNthCalledWith(1, -5, -5);
    expect(multiplySpy).toHaveBeenNthCalledWith(2, 7, 7);
  });
});

/*
Краткое описание:
   * какие методы протестированы:
    -протестированы все методы класса Calculator (add, multiply, subtraction, divide, exponentiation)
   * какие edge cases покрыты:
    -для большинства методов покрыты случаи использования 0 в качестве аргумента или получения 0 в качестве результата
    -протестировано получение Infinity в качестве результата работы метода
    -протестировано получение методом пустого массива в качестве аргумента
   * где использована параметризация:
    -параметризация использована в тесте трех методах(add, multiply, subtraction). Ее так же можно было использовать и в остальных тестах, 
     но для усвоения синтаксиса, каждый тест был прописан отдельно.
   * где использован mock или spy.
    -И mock, и spy были использованы для проверки количества вызовов методов, а так же для проверки передаваемых в метод аргументов.
     Дополнительно в spy было проверено, происходит ли вызов функции.

*/

/* bonus
console.log(calculator.add("1", 2)); - 012 в консоли - происходит конкатенация 
console.log(calculator.multiply(undefined, 5)); любая арифметическая операция с undefined дает NaN
console.log(calculator.divide(null, 2)); 0  - т.к. JS приводит null к 0, то 0/2 = 0.
console.log(calculator.multiply(NaN, 5)); любая арифметическая операция с NaN дает NaN
console.log(calculator.divide(true, 2)); true приводится к 1, что в итоге дает 1/2 = 0.5
Ответьте письменно:

1. Что произошло?
2. Был ли результат ожидаемым? undefined*5 не ожидал, что будет NaN, думал, так же вернет undefined
3. Нужно ли добавить валидацию входных данных? Да, обязательно
4. Как бы вы улучшили данный класс? 
   -Как упомянуто в вопросе выше - добавить валидацию входных данных. 
   -Так же можно добавить в функцию вычитания не 2ух аргументов, а нескольких, как при сложении в методе add().
   -Дополнительный метод для возведения числа в определенную степень, а не только в квадрат. Переименовать метод exponentiation в square, 
    а возведение в степень реализовать как метод, принимающий 2 аргумента: основание и степень.
    В результате были бы методы square(2) - что возвращало бы 4, и exponentiation(2, 4), что вернуло бы 16 (2 в 4ой степени)
*/
