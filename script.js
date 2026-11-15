// Restart the CSS demos when the user clicks a card.
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const ball = card.querySelector(".ball");
    ball.style.animation = "none";
    void ball.offsetWidth;
    ball.style.animation = "";
  });
});
