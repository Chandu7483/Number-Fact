let factEl = document.getElementById("fact");
let userInputEl = document.getElementById("userInput");
let spinnerEl = document.getElementById("spinner");

function getFactOfEnteredNumber(event) {
    if (event.key === "Enter") {
        let userInputVal = userInputEl.value;

        if (userInputVal === "") {
            alert("Enter a Number");
            return;
        }

        let url = "https://apis.ccbp.in/numbers-fact?number=" + userInputVal;

        spinnerEl.classList.remove("d-none");
        factEl.classList.add("d-none");

        fetch(url)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                spinnerEl.classList.add("d-none");
                factEl.classList.remove("d-none");

                let { fact } = jsonData;
                factEl.textContent = fact;
            });
    }
}
userInputEl.addEventListener("keyup", getFactOfEnteredNumber);
