let userscore = 0;
let computerscore = 0;

// Get all image choices
const choices = document.querySelectorAll(".choice img");

// Computer random choice
const computerchoice = () => {
    const options = ["Rock", "Paper", "Scissor"];
    const index = Math.floor(Math.random() * 3);
    return options[index];
};

// Play game logic
const playgame = (userchoice) => {
    const compchoice = computerchoice();
    let resultMessage = "";

    if (userchoice === compchoice) {
        resultMessage = `It's a Tie! Both chose ${userchoice}`;
    } else if (
        (userchoice === "Rock" && compchoice === "Scissor") ||
        (userchoice === "Paper" && compchoice === "Rock") ||
        (userchoice === "Scissor" && compchoice === "Paper")
    ) {
        resultMessage = `You Win! ${userchoice} beats ${compchoice}`;
        userscore++;
    } else {
        resultMessage = `You Lose! ${compchoice} beats ${userchoice}`;
        computerscore++;
    }

    // Update message
    document.querySelector(".msg-container h2").textContent = resultMessage;

    // Update scores
    const scoreDiv = document.querySelector(".score");
    scoreDiv.innerHTML = `
        <p>Player Score: ${userscore}</p>
        <p>Computer Score: ${computerscore}</p>
    `;
};

// Attach click listeners
choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const userchoice = choice.id;
        playgame(userchoice);
    });
});
