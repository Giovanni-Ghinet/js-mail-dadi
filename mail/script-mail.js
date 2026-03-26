let invitati = ["giova@email.com", "amico1@test.it", "amica2@gmail.com", "pippo@prova.it"]; //persone che possono partecipare

let emailUtente = prompt("Inserisci la tua email per la festa:"); //richiesta della mail all' utente

let invitato = false;

for (let i = 0; i < invitati.length; i++) {
    if (invitati[i] === emailUtente) {
        invitato = true;  
        break;  // per uscire dal ciclo
    }
}

if (invitato) {
    console.log("Benvenuto alla festa!"); // messaggio conferma dell'invito 
} else {
    console.log("Spiacenti, non sei invitato."); // messaggio non sei invitatogio
}