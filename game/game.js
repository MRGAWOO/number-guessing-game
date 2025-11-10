// Generate initial random number
let correctNumber = Math.floor(Math.random() * 100) + 1;

// Get HTML elements
const resultado = document.getElementById("resultado");
const numeroSecreto = document.getElementById("numero-secreto");
const userInput = document.getElementById("user-input");
const guessBtn = document.getElementById("guess-btn");
const playAgainBtn = document.getElementById("play-again");

// Function to check user's guess
function checkGuess() {
    const userGuess = Number(userInput.value); // convert string to number

    if (userGuess < correctNumber) {
        resultado.textContent = "📉 Too Low!";
        resultado.style.backgroundColor = "#ede7aa";
        resultado.style.color = "#9c1d1d";
    } else if (userGuess > correctNumber) {
        resultado.textContent = "📈 Too High!";
        resultado.style.backgroundColor = "#fff4cc";
        resultado.style.color = "#cc8800";
    } else {
        resultado.textContent = "🎉 CORRECT!";
        resultado.style.backgroundColor = "#ccffcc";
        resultado.style.color = "#00cc00";
    }

    numeroSecreto.textContent = `Secret number was: ${correctNumber} | Your guess: ${userGuess}`;

    // Generate new number after every try
    correctNumber = Math.floor(Math.random() * 100) + 1;
}

// Function to reset the game (Play Again)
function resetGame() {
    correctNumber = Math.floor(Math.random() * 100) + 1;
    resultado.textContent = "";
    numeroSecreto.textContent = "";
    userInput.value = "";
    resultado.style.backgroundColor = ""; // reset styles
    resultado.style.color = "";
}

// Event listeners
guessBtn.addEventListener("click", checkGuess);
playAgainBtn.addEventListener("click", resetGame);

