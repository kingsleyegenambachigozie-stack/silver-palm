const userPrompt = require ('prompt-sync')();

let secretNumber: number = Math.floor(Math.random() * 100) + 1;
let guessCount: number = 0;
let guess: number = 0;

while (guess !== secretNumber) {
    guess = Number(userPrompt("Guess a number between 1 and 100: "));
    guessCount++;

    if (guess > secretNumber) {
        console.log("Too high!");
    } else if (guess < secretNumber) {
        console.log("Too low!");
    } else {
        console.log("Correct!");
        console.log("You used " + guessCount + " guesses.");
    }
}