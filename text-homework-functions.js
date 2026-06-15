// Task 1
function playDiceGame(playersCount, throwsCount) {
  if (
    playersCount <= 0 ||
    throwsCount <= 0 ||
    !Number.isInteger(playersCount) ||
    !Number.isInteger(throwsCount)
  ) {
    console.log(
      "Количество игроков и бросков должно быть положительным целым числом.",
    );
  } else {
    const diceGameResults = [];
    for (let i = 1; i <= playersCount; i++) {
      let throws = [];
      let totalSum = 0;
      for (let j = 1; j <= throwsCount; j++) {
        let diceValue = Math.floor(Math.random() * 6) + 1;
        throws.push(diceValue);
        totalSum += diceValue;
      }
      console.log(
        `Player ${i} throws: ${throws.join(", ")}. Total: ${totalSum}`,
      );
      diceGameResults.push({
        player: i,
        result: totalSum,
      });
    }
    let maxResult = Math.max(...diceGameResults.map((numb) => numb.result));
    const winner = diceGameResults.filter((max) => max.result === maxResult);
    if (winner.length > 1) {
      const players = winner
        .map((player) => `Player ${player.player}`)
        .join(", ");
      console.log(`Draw between players: ${players}`);
    } else {
      console.log(
        `Winner: Player ${winner[0].player} with ${winner[0].result} points`,
      );
    }
  }
}

playDiceGame(5, 3);

// Task 2
function splitNumber(number, partsCount) {
  if (number < 1 || partsCount < 1) {
    console.log("Число и количество частей не могут быть меньше 1");
    return;
  }
  let randomValueArr = [];
  let randomPercentArr = [];
  let numSum = 0;
  let roundedArr = [];
  let sumArr = 0;
  for (let i = 0; i < partsCount; i++) {
    randomValueArr.push(Math.floor(Math.random() * 9) + 1);
    numSum += randomValueArr[i];
  }

  for (let i = 0; i < partsCount - 1; i++) {
    randomPercentArr.push((randomValueArr[i] / numSum) * number);
  }

  randomPercentArr.push(
    number - randomPercentArr.reduce((acc, cur) => acc + cur, 0),
  );
  roundedArr = randomPercentArr.map((num) => Math.round(num));
  sumArr = roundedArr.reduce((acc, cur) => (acc + cur, 0));
  let difference = number - sumArr;
  if (difference < 0) {
    const maxIndex = roundedArr.indexOf(Math.max(...roundedArr));
    roundedArr[maxIndex] += difference;
  } else if (difference > 0) {
    const minIndex = roundedArr.indexOf(Math.min(...roundedArr));
    roundedArr[minIndex] += difference;
  }
  console.log(roundedArr);
  return roundedArr;
}

splitNumber(12, 5);

// Task 3
function countFriday13(startDate, endDate) {
  let start = new Date(startDate);
  let end = new Date(endDate);
  let daysAccumulator = new Date(startDate);
  let differenceDays = (end - start) / (1000 * 60 * 60 * 24);
  let totalCountFriday13 = 0;
  console.log("Friday 13th dates: ");
  // можно и через while, но for привычнее
  for (let i = 0; i < differenceDays; i++) {
    if (
      daysAccumulator.getUTCDate() === 13 &&
      daysAccumulator.getUTCDay() === 5
    ) {
      console.log(daysAccumulator.toISOString().split("T")[0]);
      totalCountFriday13++;
    }
    daysAccumulator.setUTCDate(daysAccumulator.getUTCDate() + 1);
  }
  console.log("Всего было: ", totalCountFriday13);
}

countFriday13("2000-01-01", "2020-12-31");
