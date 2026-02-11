let remainingTime = document.querySelector('#remainingTime'); // tempo rimanente
let countdownInput = document.querySelector('#countdown-input'); 
let startBtn = document.querySelector('#startBtn');
let stopBtn = document.querySelector('#stopBtn');
let resetBtn = document.querySelector('#resetBtn');


let interval;
let counter;
let remainingSecond = 0;


startBtn.addEventListener('click', ()=> {
    clearInterval(interval)
    counter = countdownInput.value // valore che inserirà l'utente

    if(remainingSecond !== 0){
        counter = remainingSecond;
    }

    interval= setInterval(()=> {
        if(counter < 0) {
            clearInterval(interval)
            remainingTime.innerHTML = 'tempo scaduto'
        } else {
            remainingTime.innerHTML = counter
            counter --
        }
    }, 1000);
})


stopBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    remainingSecond = counter
})

resetBtn.addEventListener('click', ()=>{
    countdownInput.value = ''
    clearInterval(interval)
    remainingTime.innerHTML = ''
})

