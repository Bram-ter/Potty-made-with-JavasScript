/******** Vul de pot met water ********/
// DOM objecten
var pottyMond = document.querySelector('#mond');
var stromendWater = document.querySelector('#water');
var pottyBuik = document.querySelector('#buik');
var waterGeluid = document.querySelector('#geluid');

// functie die ervoor zorgt dat potty zijn buikje vol word
function buikVol() {
    stromendWater.classList.add('visible');
    waterGeluid.play();
    setTimeout( ()=> stromendWater.classList.remove('visible') , 2500 );
    setTimeout( ()=> waterGeluid.pause() , 2500 );
    setTimeout( ()=> pottyBuik.src = 'img/potty/buik_vol.svg' , 2800 );
    setTimeout( ()=> pottyMond.src = 'img/potty/mond_blij.svg' , 2800 );
}

// Events
pijp.addEventListener('click', buikVol );


/******** Verander naam doormiddel van input element ********/
//DOM objecten
var input = document.querySelector('#input');
var naam = document.querySelector('#naam');

// verander het tekst veld naar wat er in de input staat
function veranderNaam() {
    naam.textContent = input.value ;
}

// Events
input.addEventListener('change', veranderNaam);


/******** Score omhoog doormiddel van een dragover op de buik ********/
// DOM objecten
var nummer = document.querySelector('#nummer');
var oliekan = document.querySelector('#oliekan');

var linkerArm = document.querySelector('#leftarm');
var linkerBeen = document.querySelector('#leftleg');
var rechterArm = document.querySelector('#rightarm');
var rechterBeen = document.querySelector('#rightleg');
var changeableText = document.querySelector('#changeableText');

var score = 0 ;

var oliekanDragged = false;
var pottybuikjeDragged = false;

// Verander het nummer naar de score
function updateAantalLiters() {
    nummer.textContent = score;
}

// Als er met het juiste element word gehovered gaat te teller omhoog en laat hij bij de juiste waarde iets zien
function robotOlien() {
    if ( pottybuikjeDragged == true && oliekanDragged == true ) {
    score = score + 1 ;

    updateAantalLiters();

        if ( score > 500 ) {
            linkerArm.classList.add('beweeg_arm_links');
            linkerBeen.classList.add('beweeg_been_links');
            rechterArm.classList.add('beweeg_arm_rechts');
            rechterBeen.classList.add('beweeg_been_rechts');
            changeableText.classList.add('rainbow');
            changeableText.classList.add('rainbow_text_animated');
            changeableText.textContent = "Potty is fired up!!!";
        }
    }
}

// dragover het buikje van potty
pottyBuik.addEventListener('dragover', function(e) { 
    console.log(e);
    pottybuikjeDragged = true;
});

// checked of het daadwerkelijk de oliekan is waarmee gehovered word
oliekan.addEventListener('drag', function() {
    oliekanDragged = true;
    robotOlien();
});


/******** slider voor evolutie stenen  ********/
// DOM objecten
var evolutionStone = document.querySelector('#evolutionstone');
var vooruit = document.querySelector('#vooruit');
var terug = document.querySelector('#terug');

var stenen = ["stone1.svg", "stone2.svg", "stone3.svg", "stone4.svg", "stone5.svg"];

var elementen = ["water", "fire", "grass", "ghost"];

var stoneNumber = 0 ;
var pottyLichaam;

// Bij elke waarde van het pottyLichaam verandert er iets
function checkStenen(pottyLichaam) {
    changeableText.classList.remove('rainbow');
    changeableText.classList.remove('rainbow_text_animated');
    linkerArm.classList.remove('beweeg_arm_links');
    linkerBeen.classList.remove('beweeg_been_links');
    rechterArm.classList.remove('beweeg_arm_rechts');
    rechterBeen.classList.remove('beweeg_been_rechts');
    setTimeout( ()=> changeableText.textContent = "Potty evolved into water Potty!"), 2000;
    setTimeout( ()=> lichaam.src = 'img/potty/lichaam_water.svg', 100);
    if ( pottyLichaam == 0 ) {
        setTimeout( ()=> changeableText.textContent = "Potty evolved into water Potty!"), 2000;
        setTimeout( ()=> lichaam.src = 'img/potty/lichaam_water.svg', 100);
    }
    if ( pottyLichaam == 1 ) {
        setTimeout( ()=> changeableText.textContent = "Potty evolved into fire Potty!"), 2000;
        setTimeout( ()=> lichaam.src = 'img/potty/lichaam_fire.svg', 100);
    }
    if ( pottyLichaam == 2 ) {
        setTimeout( ()=> changeableText.textContent = "Potty evolved into grass Potty!"), 2000;
        setTimeout( ()=> lichaam.src = 'img/potty/lichaam_grass.svg', 100);
    }
    if ( pottyLichaam == 3 ) {
        setTimeout( ()=> changeableText.textContent = "Potty evolved into ghost Potty!"), 2000;
        setTimeout( ()=> lichaam.src = 'img/potty/lichaam_ghost.svg', 100);
    }  
}

// De slider voor de evolutiestenen die bij elke klik de waarde van Pottylichaam gelijk zet aan stoneNumber
function stenenCarrousel() {
    // als stoneNumber boven de max items komt gaat hij weer naar 0
    if ( stoneNumber > stenen.length -1 ) {
		stoneNumber = 0 ;
	}
    // als stoneNumber negatief word gaat hij weer terug
	if ( stoneNumber < 0 ) {
		stoneNumber = stenen.length -1 ;
	}
    // check of stoneNumber een bepaalde waarde heeft
    if ( stoneNumber == 0 ) {
        pottyLichaam = 0;
    } 
    if ( stoneNumber == 1 ) {
        pottyLichaam = 1;
    }
    if ( stoneNumber == 2 ) {
        pottyLichaam = 2;
    }
    if ( stoneNumber == 3 ) {
        pottyLichaam = 3;
    }
    if ( stoneNumber == 4 ) {
        pottyLichaam = 4;
    }
    evolutionStone.src = 'img/' + stenen[stoneNumber];
    console.log(stoneNumber);
}       

// Knop om naar de vorige steen te gaan 
function volgendeSteen() {
	stoneNumber = stoneNumber + 1 ;
    stenenCarrousel()
}

// Knop om naar de volgende steen te gaan
function vorigeSteen() {
	stoneNumber = stoneNumber - 1 ;
    stenenCarrousel()
}

// Events
vooruit.addEventListener('click' , volgendeSteen );
terug.addEventListener('click' , vorigeSteen );
evolutionStone.addEventListener('dragstart', function() {
    checkStenen(pottyLichaam); 
    var random = Math.floor(Math.random() * elementen.length);
    if ( pottyLichaam == 4 ) {
        setTimeout( ()=> changeableText.textContent = "Potty evolved into " + elementen[random] + " Potty!"), 2000;
        setTimeout( ()=> lichaam.src = 'img/potty/lichaam_' + elementen[random] + '.svg', 100);
    }  
});