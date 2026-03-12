function selectRandomCard() {
    const card1 = document.getElementById("card1");
    const card2 = document.getElementById("card2");
    const cards = [card1, card2];

    // Hide both cards
    card1.classList.remove("visible");
    card2.classList.remove("visible");

    // Generate random index (0 or 1)
    const randomIndex = Math.floor(Math.random() * cards.length);

    // Show selected card
    const selectedCard = cards[randomIndex];
    selectedCard.classList.add("visible");
}