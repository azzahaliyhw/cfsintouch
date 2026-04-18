let hunger = 50;
let happiness = 50;
let energy = 50;

function updateStatus(message) {
    document.getElementById("petStatus").innerText = message;
}

function feedPet() {
    hunger -= 10;
    if (hunger < 0) hunger = 0;
    updateStatus("Yum! I'm full 😋");
}

function playPet() {
    happiness += 10;
    energy -= 10;
    updateStatus("That was fun! 🎉");
}

function sleepPet() {
    energy += 20;
    updateStatus("I feel rested 😴");
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let status = document.getElementById("petStatus");

    if (document.body.classList.contains("dark-mode")) {
        status.innerText = "Good night! 🌙";
    } else {
        status.innerText = "Good morning! 🌞";
    }
}