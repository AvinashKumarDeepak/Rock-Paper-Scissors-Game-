let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score")


// Randomly returns "rock", "paper", or "scissors"
 const genCompChoice = function(){
    const options = ["rock", "paper", "scissors"];
    const randIndex = Math.floor(Math.random() * 3);
    // Pick one item from options[] based on that random number
    // and give it back (return it) to the code that called this function
        return options[randIndex];
 };

 // Draw scenario handled
 const drawGame = function(){
    msg.innerText = "Draw -> Try again";
    msg.style.backgroundColor = '#352f44';
 };

 // Win/Lose scenario handled
 const showWinner = function(userWin, userChoice, compChoice){
    if(userWin){ // If the user won
        userScore++;
        userScorePara.innerText = userScore;  // to update (ui) user score on page
        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'green'
    } else{ // If the computer won
        compScore++;
        compScorePara.innerText =  compScore;  // to update (ui) comp score
        msg.innerText = `You Lose ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = '#bc2525'
    };
 };


const playGame = function(userChoice){
       // Generate comp choice by calling genCompChoice()
       const compChoice = genCompChoice();

       //Check for a Draw
    if (userChoice === compChoice){
        drawGame();
    }  else{
        // win or lose case
        let userWin = true; // Assume the user wins initially

        if(userChoice === "rock"){
            // scissors, paper opn left to user // User loses if computer has paper
          userWin =   compChoice === "paper" ? false : true
        } else if(userChoice === "paper") {
            // rock, scissors opn left to user  // User loses if computer has scissors
            userWin = compChoice === "scissors" ? false: true
        } else {
            // rock, paper opn left to comp // User loses if computer has rock
           userWin =  compChoice === 'rock' ? false : true
        }
         // show the result
        showWinner(userWin, userChoice, compChoice) 
    };
     
};

// Generate user choice

// Adding event(click) to each choice div i.e choices
// .forEach(...) → loops through each button. And addEventListener("click", ...) → attaches a click action to each one.

choices.forEach(function(choice){
    choice.addEventListener("click", function(){
        const userChoice = choice.getAttribute("id");  // Get "rock", "paper", or "scissors"
        playGame(userChoice);  // Start the round
    });

});

