const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let noClickCount = 0;

// YES BUTTON
yesBtn.addEventListener("click", () => {
    message.textContent = "sooooo glad you said yes thango , i love you 😘🫶 YAYYY...You’re my Valentine!!!";
    yesBtn.style.transform = "scale(1.2)";
    noBtn.style.display = "none";
});

// NO BUTTON RUNS AWAY (mouse + touch)
function moveNoButton() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// NO BUTTON TAUNTING
noBtn.addEventListener("click", () => {
    noClickCount++;

    if (noClickCount === 1) {
        noBtn.textContent = "Are you sure? 🥺";
    } else if (noClickCount === 2) {
        noBtn.textContent = "Think again 😭";
    } else if (noClickCount === 3) {
        noBtn.textContent = "You can’t escape love 💘";
    } else {
        noBtn.style.display = "none";
        message.textContent = "Okay okay… I’ll take that as a YES 😌💖";
    }
});