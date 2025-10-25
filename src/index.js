"use strict";

function contest(ratingWinner, ratingLoser) {
  const deltaRating = ratingWinner - ratingLoser;
  if (deltaRating > 0 && deltaRating <= 2) {
    return 2;
  } else if (deltaRating > 2 && deltaRating < 20) {
    return 1;
  } else if (deltaRating >= 20) {
    return 0;
  } else {
    const rateAdd = (ratingLoser - ratingWinner + 5) / 3;
    return Number(rateAdd.toFixed(1));
  }
}

let ratingWinner = 5;
let ratingLoser = 0;

//ratingWinner += contest(ratingWinner, ratingLoser);
console.log(`${ratingWinner} + ${contest(ratingWinner, ratingLoser)}`);
ratingWinner += contest(ratingWinner, ratingLoser);
console.log(ratingWinner);