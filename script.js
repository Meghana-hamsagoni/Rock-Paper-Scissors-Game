let userScore=0;
let computerScore=0;

const options=document.querySelectorAll(".choice");
const message=document.querySelector("#result");
const playerScore=document.querySelector("#playerScore");
const compScore=document.querySelector("#computerScore");
const reset=document.querySelector("#reset");



const genCompChoice=()=>{
    let choices=["rock","paper","scissors"];
    const randomNum= Math.floor(Math.random()*3);
    return choices[randomNum];
};

const drawGame=()=>{
    message.innerText="It's a draw!";
    
}
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        message.innerText=`You Win! ${userChoice} beats ${compChoice}`;
        userScore++;
        playerScore.innerText=userScore
    } else{
        message.innerText=`You Lose! ${compChoice} beats ${userChoice}`;
        computerScore++; 
        compScore.innerText=computerScore;   
    }
}

const playGame=(userChoice)=>{
    console.log("userChoice", userChoice);

    const compChoice=genCompChoice();
    console.log("compChoice",compChoice);

    if(userChoice === compChoice){
        drawGame();
    } else{
        let userWin=true;
        if(userChoice==="rock"){
           userWin= compChoice ==="paper" ? false:true;
        } 
        else if(userChoice==="paper"){
            userWin=compChoice==="scissors"? false: true;
        }
        else{
            userWin=compChoice==="rock"?false:true;
        }

        showWinner(userWin,userChoice,compChoice);
    }

};

const resetGame=()=>{
    userScore=0;
    computerScore=0;
    playerScore.innerText=userScore;
    compScore.innerText=computerScore;
     message.innerText="Make Your choice!"
};

options.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice)
    });
    
});

reset.addEventListener("click",resetGame);