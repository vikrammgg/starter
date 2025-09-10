'use strict';

let score0El = document.querySelector('#score--0');
let score1El = document.querySelector('#score--1');
const player0El =document.querySelector('.player--0');
const player1El =document.querySelector('.player--1');
let diceEl =  document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
let currentVal0 =document.querySelector('#current--0');
let currentVal1 =document.querySelector('#current--1');

let playing=true;
let currentScore =0; 
let currentUser=0;
let score=[0,0];

const init =function(){
    
    score0El.textContent=0;
    score1El.textContent=0;
    currentVal0.textContent=0;
    currentVal1.textContent=0;

    diceEl.classList.add('hidden');
    player0El.classList.remove('player--winner');
    player0El.classList.add('player--active');
    player1El.classList.remove('player--active');
}

init();



const switchPlayer = function(){
    currentScore=0;
    document.getElementById(`current--${currentUser}`).textContent=currentScore;
    currentUser=currentUser==0?1:0;
    player0El.classList.toggle('player--active');
    player1El.classList.toggle('player--active');
}


//Rolling dice functionality
btnRoll.addEventListener('click',function(){
    if(playing){
        //generate random number
        const dice = Math.trunc(Math.random()*6)+1;

        //display the dice
        diceEl.classList.remove('hidden');
        diceEl.src=`dice-${dice}.png`

        //conditions
        if(dice!=1){
            currentScore+=dice;
            document.getElementById(`current--${currentUser}`).textContent=currentScore;
        }
        else{
            switchPlayer();
        }
    }    
});

btnHold.addEventListener('click',function(){
    if(playing){
        score[currentUser]+=currentScore;
        document.querySelector(`#score--${currentUser}`).textContent=score[currentUser];

        if(score[currentUser]>=20){
            document.querySelector(`.player--${currentUser}`).classList.add('player--winner');
            document.querySelector(`.player--${currentUser}`).classList.remove('player--active');
            playing=false;
            diceEl.classList.add('hidden');
        }
        else{
            switchPlayer();
        }
    }
    
    
});

btnNew.addEventListener('click', init)
