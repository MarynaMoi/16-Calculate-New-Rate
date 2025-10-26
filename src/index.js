"use strict";
/**
 * Ця функція для розрахунку нового рейтингу Переможця після зустрічі з Супротивником
 * @param {number} ratingWinner - рейтинг Переможця
 * @param {number} ratingLoser - рейтинг Програвшого
 * @returns новий рейтинг Переможця
 */
function getNewWinnerRating(ratingWinner, ratingLoser) {
  const deltaRating = ratingWinner - ratingLoser;

  if (deltaRating >= 0 && deltaRating <= 2) return ratingWinner + 2;

  if (deltaRating > 2 && deltaRating < 20) return ratingWinner + 1;

  if (deltaRating >= 20) return ratingWinner + 0;

 if (ratingWinner === 0) return ratingLoser;

  if (ratingWinner - ratingLoser < 0) {
    const rateAdd = (ratingLoser - ratingWinner + 5) / 3;
    return ratingWinner + Number(rateAdd.toFixed(1));
  }
 
}

/**
 * Ця функція просить Користувача ввести вхідні дані та перевіряє чи є вони числом.
 * @param {string} message - пропозиція Користувачу ввести дані
 * @returns Повертає число - якщо дані корректні, undefined - якщо некорректні
 */
function checkingNumberData(message) {
  const input = prompt(message);
  const inputNumber = Number(input);
  if (Number.isNaN(inputNumber) || input === null || input.trim() === "") {
    return undefined;
  }
  if (inputNumber < 0) return 0;
  return inputNumber;
}

let ratingWinner = checkingNumberData(`Enter Winner's rating`);
let ratingLoser = checkingNumberData(`Enter Loser's rating`);

if (ratingWinner === undefined || ratingLoser === undefined) {
  console.log("Invalid input");
} else {
  console.log(
    `New winner rating = ${getNewWinnerRating(ratingWinner, ratingLoser)}`
  );
}
