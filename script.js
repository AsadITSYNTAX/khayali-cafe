// Get all menu cards
let cards = document.querySelectorAll(".menu-card");
let i = 0;

// Loop through every card using while
while (i < cards.length) {
    let card = cards[i];

    card.onclick = function () {
        let name = card.querySelector("h3").innerText;
        let priceText = card.querySelector(".price").innerText;

        // Check if it is the signature item using if / else
        if (name === "Signature Spanish Latte") {
            alert("Great choice! " + name + " is our #1 best seller (" + priceText + ")");
        } else {
            alert("You selected: " + name + " (" + priceText + ")");
        }
    };

    i = i + 1;
}