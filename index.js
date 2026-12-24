// Create a function named getComputerChoice
// getComputerChoice will randomly return one of the following strings: "rock", "paper", "scissors"
//     use Math.random()

function getComputerChoice() {
    const choicesArr = ["Rock", "Paper", "Scissors"]
    const randomIndex = Math.floor( Math.random() * choicesArr.length )

    return choicesArr[randomIndex]
}


// Create a function named getHumanChoice
// use a prompt to get the User to input their choice

function getHumanChoice() {
    const humanChoice = window.prompt("Rock, Paper, Scissors – What's your choice?")
    
    return humanChoice.toLowerCase()
}


// Create to variables named humanScore and computerScore in the global scope
// initialize both with 0

// Moved into PlayGame

// Create a function named playRound
// Define to parameters: humanChoice and computerChoice. Use both to take the choices via arguments.
// make your function humanChoice case-insensitive so that players can lock "rOck", "ROCK" or "rock"
// Write the code for your playRound function to console.log a string value representing the round winner, such as: “You lose! Paper beats Rock”
// Increment the humanScore or computerScore variable based on the round winner.


// Create a function named playGame
// Move your playRound function and score variables so that they’re declared inside of the new playGame function
// Play 5 rounds by calling playRound 5 times.
// Hint: When you assign a function call to a variable, the return value of that function is assigned to the variable. Accessing the variable afterward will only provide the assigned value; it doesn’t recall the function. You need to recall the choice functions to get new choices for each round.
// Re-work your previous functions or create more helper functions if necessary. Specifically, you may want to change the return values to something more useful.
// If you already know about loops, you can use them. If not, don’t worry! Loops will be covered in the next lesson.

function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        if(computerChoice === "Rock" && humanChoice === "rock") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Remis! No winner.")
        } else if(computerChoice === "Rock" && humanChoice === "paper") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("You win! Paper beats Rock")
            humanScore++
        } else if(computerChoice === "Rock" && humanChoice === "scissors") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Computer wins! Rock beats Scissors")
            computerScore++
        } else if(computerChoice === "Paper" && humanChoice === "paper") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Remis! No winner.")
        } else if(computerChoice === "Paper" && humanChoice === "rock") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Computer wins! Paper beats Rock.")
            computerScore++
        } else if(computerChoice === "Paper" && humanChoice === "scissors") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("You win! Scissors beat Paper.")
            humanScore++
        } else if(computerChoice === "Scissors" && humanChoice === "scissors") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Remis! No winner.")
        } else if(computerChoice === "Scissors" && humanChoice === "rock") {
            console.log(`Computer choice: ${computerChoice}`)
            console.log("You win! Rock beats Scissors.")
            humanScore++
        } else if(computerChoice === "Scissors" && humanChoice === "paper"){
            console.log(`Computer choice: ${computerChoice}`)
            console.log("Computer wins! Scissors beat Paper.")
            computerScore++
        }
    }

    for(let i = 0; i < 6; i++) {
        console.log(`Round ${i + 1}: ${playRound(getHumanChoice(), getComputerChoice())}`)
        console.log(`Your Score: ${humanScore}`)
        console.log(`Computer Score: ${computerScore}`)
       
    }

}

document.getElementById("start-game-btn").addEventListener("click", playGame)