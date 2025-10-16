/* 
Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.
*/

const countdownEl = document.getElementById("countdown")
const numbersListEl = document.getElementById("numbers-list")
const answersFormEl = document.getElementById("answers-form")
const inputGroupEl = document.getElementById("input-group")
const instructionsEl = document.getElementById("instructions")
const afterInstructionsEl = document.getElementById("afterInstructions")

const pcNumbers = []

for (let i = 0; i < 5; i++) {
    const randomNumbers = Math.floor(Math.random() * 50)
    pcNumbers.push(randomNumbers)
}

const liEl = document.getElementById("li")
liEl.innerHTML = pcNumbers
// this for cycle generates 5 random rumbers and pushes them into an array which is later displayed in <li> into HTML

let counter = 10
// countdown timer
const clock = setInterval(countDown, 1000)

function countDown() {
    countdownEl.innerHTML = counter

    counter--

    if (counter == -1) {
        clearInterval(clock)
        answersFormEl.classList.remove("d-none")
        liEl.classList.add("d-none")
        countdownEl.classList.add("d-none")
        instructionsEl.classList.add("d-none")
        afterInstructionsEl.classList.remove("d-none")
        // this changes the text after the countdown expires
    }
}
// after the 30 seconds, the answers-form appears in HTML so that the user can insert the memorized numbers

const allInputs = document.querySelectorAll(".form-control")

const userNumbers = []

const form = document.querySelector("form")

form.addEventListener("submit", (event) => {
    event.preventDefault()
    allInputs.forEach(input => {
        userNumbers.push(input.value)
    })
    console.log(userNumbers);
    // submits user numbers into the userNumbers array
})




