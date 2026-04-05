let attempt = 0;
let range = 0;

let user_='';

const game = document.getElementById('game');

const attemp = document.getElementById('attempt');
const newparty = document.getElementById('new-game');
const difficulty = document.getElementById('difficulty');

const hard = document.getElementById('hard');
const easy = document.getElementById('easy');

const user = document.getElementById('user');

const titre = document.getElementById('titre');

const guess=document.getElementById('guess');

const sub = document.getElementById('sub');

newparty.addEventListener('click',function(event){
    newparty.style.setProperty('display','none');
    difficulty.style.setProperty('display','inline');
});

function next(){
    attempt=10;
    titre.textContent = 'Veuillez saisir un nom';
    difficulty.style.setProperty('display','none');
    user.style.setProperty('display','block');
    sub.style.setProperty('display','block');
    sub.textContent='Commencer';

}

function gameStart(resp){
        
    
}



hard.addEventListener('click',function(event){
    range=500;
    next();
    
});
easy.addEventListener('click',function(event){
    range=100;
    next();
});

sub.addEventListener('click',function(event){
    user_=user.value;
    titre.textContent = 'Bienvenue '+ user_;
    user.style.setProperty('display','none');
    guess.style.setProperty('display','block');
    sub.style.setProperty('display','none');   
});



attemp.addEventListener('click',function(event){
    resp = 5;
    if(attempt>0){
        nb = Number(guess.value);
        let el=document.createElement('div');
        if(nb==resp){
            el.textContent = 'Felicitation vous avez gagne. \n Votre score est de '+nb;    
        }if(nb<resp){
            el.textContent = nb + ' est trop petit';
        }if(nb>resp){
            el.textContent = nb + ' est trop grand';
        }
        game.appendChild(el);
        attempt--;
    }
    
})

