/* 
Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.
*/

const countdownEl = document.getElementById("countdown")
const numbersListEl = document.getElementById("numbers-list")
const answersFormEl = document.getElementById("answers-form")
const inputGroupEl = document.getElementById("input-group")

let counter = 3

const clock = setInterval(countDown, 1000)

function countDown() {
countdownEl.innerHTML = counter

counter--

if (counter == -1) {
    clearInterval(clock)
    answersFormEl.classList.remove("d-none")
}
}
// after the 30 seconds, the answers-form appears in HTML so that the user can insert the memorized numbers
