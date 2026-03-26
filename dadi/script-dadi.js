// utente
let dadoGiocatore = Math.floor(Math.random() * 6) + 1;
console.log("Tu hai fatto:", dadoGiocatore);

// computer
let dadoComputer = Math.floor(Math.random() * 6) + 1;
console.log("Computer ha fatto:", dadoComputer);

// determina chi è vincitore
if (dadoGiocatore > dadoComputer) {
    console.log("Hai vinto!");
} else if (dadoComputer > dadoGiocatore) {
    console.log("Hai perso, Computer vince!");
} else {
    console.log("Pareggio!");
}