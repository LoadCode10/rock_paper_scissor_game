const rockBtn = document.querySelector('.Rock-btn');
const paperBtn = document.querySelector('.Paper-btn');
const scissorBtn = document.querySelector('.Scissor-btn');

const movesText = document.querySelector('.moves-text');
const scoreText = document.querySelector('.score-text');

const restartBtn  = document.querySelector('.restart');
const autoPLayBtn = document.querySelector('.auto-play');


rockBtn.addEventListener('click',()=>{
  //ComputerChoise();
  playGame('Rock');
});
paperBtn.addEventListener('click',()=>{
  playGame('Paper');
});
scissorBtn.addEventListener('click',()=>{
  playGame('Scissor');
});
restartBtn.addEventListener('click',()=>{
  score = {
    wins:0,
    loses:0,
    ties:0
  };
  updateScore();
  movesText.innerHTML = '';
});
autoPLayBtn.addEventListener('click',()=>{
  AutoPlay();
})

let score =JSON.parse(localStorage.getItem('score')) || {
  wins : 0,
  loses : 0,
  ties :0
};

let isAutoPlay = false;
let intervalID;

updateScore();

function ComputerChoise(){
  let computerMouve;
  let randomNumber = Math.random();
  if(randomNumber>0 && randomNumber<= 1/3){
    computerMouve = 'Rock';
  }else if(randomNumber>1/3 && randomNumber<= 2/3){
    computerMouve = 'Paper';
  }else if(randomNumber > 2/3 && randomNumber < 1){
    computerMouve = 'Scissor';
  };
  return computerMouve;
}


function playGame(playerMouve){
  let computerMouve = ComputerChoise();
  let result ='';

  if(playerMouve === 'Rock'){
    if(computerMouve === 'Rock'){
      result = 'tie';
    }else if(computerMouve === 'Paper'){
      result = 'You lose';
    }else if(computerMouve === 'Scissor'){
      result = 'You win';
    }
  }else if(playerMouve === 'Paper'){
    if(computerMouve === 'Rock'){
      result = 'You win';
    }else if(computerMouve === 'Paper'){
      result = 'tie';
    }else if(computerMouve === 'Scissor'){
      result = 'You lose';
    }
  }else if(playerMouve === 'Scissor'){
    if(computerMouve === 'Rock'){
      result = 'You lose';
    }else if(computerMouve === 'Paper'){
      result = 'You win';
    }else if(computerMouve === 'Scissor'){
      result = 'tie';
    }
  };
  
  if(result === 'You win'){
    score.wins += 1;
  }else if(result === 'You lose'){
    score.loses += 1;
  }else if(result === 'tie'){
    score.ties += 1;
  };

  localStorage.setItem('score',JSON.stringify(score));

  updateScore();
  
  movesText.innerHTML = `You choose <span><img src="imgs/${playerMouve}.png" alt="" class="move-icon"></span> Computer choose <span><img src="imgs/${computerMouve}.png" alt="" class="move-icon"></span> so: ${result}!`;
  
}

function updateScore(){
  scoreText.innerHTML = `wins:${score.wins}, loses:${score.loses}, ties:${score.ties}`;
}


function AutoPlay(){
  if(!isAutoPlay){
    intervalID = setInterval(()=>{
      const playerMouve = ComputerChoise();
      playGame(playerMouve);
      //console.log(isAutoPlay);
    },2000);
    isAutoPlay = true;
  }
  else{
    clearInterval(intervalID);
    isAutoPlay = false;
  }
  console.log(isAutoPlay);
}