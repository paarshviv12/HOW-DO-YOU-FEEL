let emojiButtons = document.querySelectorAll(".emoji-btn");
let resultParagraph = document.querySelector("#result");

emojiButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        resultParagraph.textContent = "Your feeling: " + btn.textContent;
    });
});
