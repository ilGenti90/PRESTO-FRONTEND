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


// ===============================
// TERMINAL TYPE + ERASE/RETYPE
// ===============================
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function typeAppend(el, text, speedMs) {
  for (let i = 0; i < text.length; i++) {
    el.textContent += text[i];
    await sleep(speedMs);
  }
}

async function typeWord(el, word, speedMs) {
  el.textContent = "";
  for (let i = 0; i < word.length; i++) {
    el.textContent += word[i];
    await sleep(speedMs);
  }
}

async function eraseWord(el, speedMs) {
  while (el.textContent.length > 0) {
    el.textContent = el.textContent.slice(0, -1);
    await sleep(speedMs);
  }
}

let terminalStarted = false;

async function startTerminalHeader() {
  if (terminalStarted) return;
  terminalStarted = true;
  
  const prefixEl = document.getElementById("cmdPrefix");
  const wordEl = document.getElementById("cmdWord");
  const cursor = document.getElementById("cursor");
  const wordline = document.querySelector(".wordline");
  
  if (!prefixEl || !wordEl || !cursor || !wordline) return;
  
  // reset
  prefixEl.textContent = "";
  wordEl.textContent = "";
  prefixEl.classList.remove("on");
  cursor.classList.remove("on");
  
  // piccola pausa per far vedere >_
  await sleep(500);
  
  // scrive prefisso (cursor segue)
  const prefixText = "Welcome to the";
  await typeAppend(prefixEl, prefixText, 80);
  
  // sposta cursore sulla riga delle parole (così segue cancellazione/riscrittura)
  wordline.appendChild(cursor);
  
  // da qui in poi verde
  
  cursor.classList.add("on");
  
  const words = [
    "Matrix",
    "System",
    "Network",
    "Technology",
    "Code",
    "Hacking",
    "Data",
  ];
  
  let i = 0;
  
  await typeWord(wordEl, words[i], 120);
  await sleep(1200);
  
  while (true) {
    await eraseWord(wordEl, 100);
    await sleep(180);
    
    i = (i + 1) % words.length;
    
    await typeWord(wordEl, words[i], 120);
    await sleep(1200);
  }
}



// NUMERI INCREMENTIALI------
let firstNumber = document.getElementById("firstNumber");
let secondNumber = document.getElementById("secondNumber");
let thirdNumber = document.getElementById("thirdNumber");

let confirm = true;

function createInterval(n, element, time){
  let counter = 0;
  let interval = setInterval( ()=>{
    if(counter<n){counter++
      element.innerHTML = counter;
    }else {
      clearInterval(interval);
    }
    
  },time)
  
  setTimeout(()=>{
    confirm = true;
  }, 8000);
  
}


let observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if(entry.isIntersecting && confirm){
      createInterval(50, firstNumber, 100);
      createInterval(100, secondNumber, 50);
      createInterval(500, thirdNumber, 10);
      confirm = false;
    }
  });
});

observer.observe(firstNumber);

// FINE NUMERI INCREMENTIALI------



// RECENSIONI CAROSELLO ------

let reviews = [
  {user : 'Mario Rossi', description: `Ottimo lavoro! Il sito è veloce, moderno e ha superato le nostre aspettative.`, rank: 5},
  {user : 'Laura Bianchi', description: `Servizio clienti impeccabile e supporto costante durante tutto il progetto.`, rank: 4},
  {user : 'Luca Verdi', description: `Un team di professionisti che sa ascoltare e realizzare le tue idee.`, rank: 3},
  {user : 'Giulia Neri', description: `Il design del sito è fantastico e ha attirato molti nuovi clienti.`, rank: 2},
  {user : 'Andrea Gialli', description: `Consiglio vivamente questo servizio a chiunque voglia un sito di qualità.TRANNE PER MATRIX`, rank: 1},
]

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach( (recensione) => {
  let div = document.createElement('div');
  div.classList.add('swiper-slide');
  div.innerHTML = `
  <div class="card-review">
        <p class="lead text-center">${recensione.description}</p>
        <p class="h4">${recensione.user}</p>
        <div class=" d-flex justify-content-center star p-2">
         
        </div>
      </div>
  `;
  swiperWrapper.appendChild(div);
} );

let stars = document.querySelectorAll('.star');
stars.forEach( (star, index) => {
  for(let i= 1; i<= reviews[index].rank; i++){
    let icon = document.createElement('i');
    icon.classList.add('fa-solid', 'fa-star');
    star.appendChild(icon);
  }
  
  let difference = 5 - reviews[index].rank;
  for (let i = 1; i <= difference; i++) {
    let icon = document.createElement('i');
    icon.classList.add('fa-regular', 'fa-star');
    star.appendChild(icon);
  } 
});


const swiper = new Swiper('.swiper', {
  // Optional parameters
  effect: "cube",
  
  grabCursor: true,
  cubeEffect: {
    shadow: true,
    slideShadows: true,
    shadowOffset: 20,
    shadowScale: 0.94,
  },
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true,
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
  
});

// FINE RECENSIONI CAROSELLO ------