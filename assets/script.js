
//Fuction to start and play the High-Low Number Guessing Game
function playHighLowGame() {
    console.log("Starting High-Low Number Guessing Game...");

    alert("🎮 Welcome to the High Low guessing game!");
    alert("🤖 I am thinking of a number between 1 and 100. Can you guess it?");

    const secretNumber = Math.floor(Math.random() * 100) + 1;

    console.log(`The secretNumber is: ${secretNumber}`); // For testing purposes

    let attempts = 0;
    let hasWon = false;
    let playerGuess = null;

    while (!hasWon) {
        const userInput = prompt(
            `🔢 Attempt ${attempts + 1}\n\n` +
            "What's your guess? (Enter a number between 1 and 100)\n" +
            "💡 Tip: You can type 'quit' to give up at any time.\n" +
            "Try a binary search approach to guess efficiently."
        );

        if (userInput === null || userInput.toLowerCase() === 'quit') {
            const showAnswer = confirm(
            " Giving up already ?\n\n" +
            " Click OK to see the answer, or Cancel to continue playing."
        );
            if (showAnswer) {
                alert (`🔍 The secret number was ${secretNumber}! \n\n Better Luck next time! 🍀`)
                return;
            } else {
                continue; // Continue the game loop
            }
        }

        playerGuess = parseInt(userInput); 
        attempts = attempts + 1;

        if (isNaN(playerGuess)) {
            alert(`⚠️ Invalid input. Please enter a valid number between 1 and 100!\n You entered: ${playerGuess}`);
            attempts = attempts - 1;
            continue; 
        }

        if (playerGuess < 1 || playerGuess > 100) {
            alert(`🚫 Please enter a number between 1 and 100! \n You entered: ${playerGuess}`);
            attempts = attempts - 1;
            continue;
        }

        if (playerGuess === secretNumber) {
            hasWon = true;

            let victoryMessage = "";

            if (attempts === 1) {
                victoryMessage = "🎉 Incredible! You guessed it on your first try!";
            } else if (attempts <= 3) {
                victoryMessage = `🏆 Amazing! You guessed the number in just ${attempts} attempts!`;
            } else if (attempts <= 6) {
                victoryMessage = `🎊 Well done! You found the number in ${attempts} attempts!`;
            } else {
                victoryMessage = `✅ You guessed the number ${secretNumber} in ${attempts} attempts. Good job!`;
            }
        
            alert(victoryMessage);
        } else if (playerGuess < secretNumber) {

            alert(`🔼 Too low! Try guessing a higher number than ${playerGuess}.`);

        } else { 
            alert(`🔽 Too high! Try guessing a lower number than ${playerGuess}.`);
        
        }   
    }


    const playAgain = confirm
    ("🎉 Congratulations on completing the High-Low Game! \n\n" +
     "🔄 Would you like to play again with a new number? \n\n" +
     "Click OK to play again, or Cancel to exit the game."
    );

    if (playAgain) {
        playHighLowGame(); // Restart the game
    } else {
        alert("👋 Thanks for playing the High-Low Game! See you next time!");
    }
}