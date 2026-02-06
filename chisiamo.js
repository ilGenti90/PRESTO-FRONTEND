// ===============================
// HOME BOOT (no Enter here)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.querySelector(".overlay");
    const content = document.getElementById("intro");
    const navbar = document.querySelector(".navbar");
    
    // stato "entrato" sempre nella home
    document.body.classList.add("entered");
    
    // overlay sempre attivo nella home
    if (overlay) overlay.style.opacity = 1;
    
    // mostra navbar
    if (navbar) {
        navbar.classList.remove("hidden");
        navbar.classList.add("show");
    }
    
    // mostra header content
    if (content) content.classList.add("show");
    
    // avvia terminal header (se presente)
    if (typeof startTerminalHeader === "function") {
        startTerminalHeader();
    }
});


// ----CIRCLE-----

let opener = document.querySelector('.opener');

let circle = document.querySelector('.circle');




let boss = [
    {name: 'Antonio' , desctiption: 'Ideatore del ProjectMatrix e alunno del Corso Aulab HACKADEMY+ ' , url: './media/Antonio.png'},

    {name: 'NEO' , desctiption: ` Precedentemente noto come Thomas Andrew Anderson, è l' "Eletto", il protagonista della serie -Matrix-. È interpretato da Keanu Reeves. "Neo" è l'anagramma sia della parola "one" (in inglese, "prescelto"). È l'"Eletto" destinato a liberare l'umanità dalla simulazione virtuale creata dalle macchine. Rappresenta la fusione tra uomo e macchina, capace di manipolare il codice di Matrix e di evolvere da hacker a messia. ` , url: './media/Neo.png' },

    {name: 'Morpheus' , desctiption: `Leader carismatico dei ribelli umani e mentore di Neo, fondamentale per svelare la natura illusoria della realtà. Egli spiega che Matrix è una simulazione virtuale condivisa, una prigione digitale creata dalle macchine per sottomettere l'umanità, usandone l'energia vitale`, url: './media/morpheus.png' },

    {name: 'Trinity' , desctiption: `Ufficiale della Nabucodonosor, hacker esperta e braccio destro di Morpheus. Rappresenta la congiunzione tra fede e realtà, incarnando capacità sovrumane all'interno della simulazione e il potere dell'amore incondizionato che permette a Neo di comprendere il suo ruolo di "Eletto". `, url: './media/trinity.png' },

];

boss.forEach( (capo) => {
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url(${capo.url})` ;
    circle.appendChild(div);
});




let movedDivs = document.querySelectorAll('.moved');

let check = false;

let flipCard = document.querySelector('.flip-card');


opener.addEventListener('click', ()=> {
    if(check == false){
    opener.style.transform = 'rotate(45deg)';
    movedDivs.forEach( (moved, i ) => {
        let angle = (360 * i) / movedDivs.length;

        moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
    });
    check = true;
    }else {
        check = false;
        opener.style.transform = '';
    movedDivs.forEach( (moved, i ) => {
     moved.style.transform = ``;
      });
      flipCard.classList.add('d-none');
    }
});





// ----FINE CIRCLE


// -----FLIP-CARD

let innerFace = document.querySelector('.inner-face');
let cardName = document.querySelector('#cardName');
let cardDescription = document.querySelector('#cardDescription');

movedDivs.forEach((moved, i )=>{
    moved.addEventListener('click', ()=>{
        
        flipCard.classList.remove('d-none');
        let persona = boss[i];
        innerFace.style.backgroundImage = `url(${persona.url})`;
        cardName.innerHTML = persona.name;
        cardDescription.innerHTML = persona.desctiption;

    });

});

