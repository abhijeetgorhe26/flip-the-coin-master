function selectRandomCard() {
    // Get references to the card elements
    const card1 = document.getElementById('card1');
    const card2 = document.getElementById('card2');

    // Put cards into an array for easy indexing
    const cards = [card1, card2];

    // Hide all cards first
    card1.classList.remove('visible');
    card2.classList.remove('visible');

    // Generate a random index: 0 or 1 for the two elements
    // Math.random() returns a number between 0 (inclusive) and 1 (exclusive)
    // Multiplying by array length (2) gives 0 to <2
    // Math.floor() rounds down to the nearest whole number (0 or 1)
    const randomIndex = Math.floor(Math.random() * cards.length);

    // Select the random card from the array and add the 'visible' class
    const selectedCard = cards[randomIndex];
    selectedCard.classList.add('visible');
}
