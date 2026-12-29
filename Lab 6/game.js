
// Game Variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;
let results = [];

// Start Game Function
function startGame() {
    let name = document.getElementById("playerName").value;

    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";

    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date();
}

// Generate Computer Choice
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Play Round Function
function playRound(playerChoice) {

    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;

    // Determine the Winner
    if (playerChoice === computerChoice) {
        result = "Draw";
        draws++;

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        result = "Win";
        wins++;

    } else {
        result = "Lose";
        losses++;
    }

    // Update Images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Display Result and Change Colour
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        "You chose " + playerChoice +
        " and the computer chose " + computerChoice +
        ". You " + result + "!";

    if (result === "Win") {
        resultElement.style.color = "green";
    } else if (result === "Lose") {
        resultElement.style.color = "red";
    } else {
        resultElement.style.color = "grey";
    }

    // Update Scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store Result
    results.push(result);

    // Update History Table
    round++;

    document.getElementById("history").innerHTML +=
        "<tr><td>" + round +
        "</td><td>" + playerChoice +
        "</td><td>" + computerChoice +
        "</td><td>" + result +
        "</td></tr>";
}

// Show Game Summary
function showSummary() {

    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            totalWins++;
        }
    }

    let totalRounds = results.length;

    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round((totalWins / totalRounds) * 100);
    }

    document.getElementById("result").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";
}

// Reset Game Function
function resetGame() {

    gameStarted = false;

    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;

    results = [];

    // Reset Scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear History Table
    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    // Clear Result Message
    document.getElementById("result").innerHTML = "";

    // Clear Welcome Message
    document.getElementById("welcome").innerHTML = "";

    // Clear Start Time
    document.getElementById("startTime").innerHTML = "";
}
