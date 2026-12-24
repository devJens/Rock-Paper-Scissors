function getComputerChoice() {
    const choicesArr = ["Rock", "Paper", "Scissors"]
    const randomIndex = Math.floor( Math.random() * choicesArr.length )

    return choicesArr[randomIndex]
}


function getHumanChoice() {
    const humanChoice = window.prompt("Rock, Paper, Scissors – What's your choice?")
    
    return humanChoice.toLowerCase()
}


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

    for(let i = 1; i < 6; i++) {
        playRound(getHumanChoice(), getComputerChoice())
        console.log(`Round ${i}`)
        console.log(`Your Score: ${humanScore}`)
        console.log(`Computer Score: ${computerScore}`)
       
    }

}

playGame()