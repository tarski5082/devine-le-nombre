
let range = 0;
let score= 0;
let user_='';

const game = document.getElementById('game');

const attemp = document.getElementById('attempt');
const newparty = document.getElementById('new-game');
const difficulty = document.getElementById('difficulty');

const hard = document.getElementById('hard');
const easy = document.getElementById('easy');

const user = document.getElementById('user');

const titre = document.getElementById('titre');

const guess_=document.getElementById('guess');

const sub = document.getElementById('sub');

newparty.addEventListener('click',async function(event){
    const success = await window.guess.newGame();
    console.log(success);
    newparty.style.setProperty('display','none');
    difficulty.style.setProperty('display','inline');
});

function next(){
    titre.textContent = 'Veuillez saisir un nom';
    difficulty.style.setProperty('display','none');
    user.style.setProperty('display','block');
    sub.style.setProperty('display','block');
    sub.textContent='Commencer';

}



hard.addEventListener('click',function(event){
    range=500;
    next();
    
});
easy.addEventListener('click',function(event){
    range=100;
    next();
});

sub.addEventListener('click',async function(event){
    user_=user.value;
    window.guess.setUser(user.value);
    titre.textContent = 'Bienvenue '+ user_;
    user.style.setProperty('display','none');
    guess_.style.setProperty('display','block');
    sub.style.setProperty('display','none');
    attemp.style.setProperty('display','block');   
});

attemp.addEventListener('click', async function() {
    
    let result = await window.guess.check(guess_.value);
    console.log(result);
    if(result!='Perdu'){
        const el = document.createElement('div');
        el.textContent = result;
        game.appendChild(el);
    }else{
        guess_.style.setProperty();
    }
    
});



