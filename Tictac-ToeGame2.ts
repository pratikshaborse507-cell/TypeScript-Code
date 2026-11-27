
// =====================================================
// 1. SELECT HTML ELEMENTS
// =====================================================

// Select the Reset button
var resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;

// Select all game boxes
var boxes = document.querySelectorAll<HTMLButtonElement>(".box");

// Select the message container
var msgcontainer = document.querySelector(".msg-container") as HTMLDListElement;

// Select the paragraph used to display the winner message
var msg = document.getElementById("msg") as HTMLParagraphElement;

// Select the New Game button
var NewBtn = document.getElementById("new-btn") as HTMLButtonElement;


// =====================================================
// 2. DASHBOARD ELEMENTS
// =====================================================

// Select dashboard elements to display scores
var Xyou = document.getElementById("Xyou") as HTMLParagraphElement;
var ties = document.getElementById("ties") as HTMLParagraphElement;
var Ocpu = document.getElementById("Ocpu") as HTMLParagraphElement;


// =====================================================
// 3. PLAYER TURN
// =====================================================

// Controls whose turn it is to play
// true means O's turn and false means X's turn
let turnO = true;


// =====================================================
// 4. SCORE VARIABLES
// =====================================================

// Store the scores of both players and ties
let xScore: number = 0;
let tiesScore: number = 0;
let OcpuScore: number = 0;


// =====================================================
// 5. SCORE UPDATE FUNCTIONS
// =====================================================

// Increase X player's score and display it on the dashboard
const updateXScore = (): void => {
    xScore++;
    Xyou.innerText = xScore.toString();
};

// Increase O player's score and display it on the dashboard
const updateOScore = (): void => {
    OcpuScore++;
    Ocpu.innerText = OcpuScore.toString();
};

// Increase the tie score and display it on the dashboard
const updateTiesScore = (): void => {
    tiesScore++;
    ties.innerText = tiesScore.toString();
};

// Call the function once when the game starts
updateTiesScore();


// =====================================================
// 6. WINNING PATTERNS
// =====================================================

// Store all possible winning combinations of the 9 boxes
// Each array represents three positions that must contain the same symbol
const winPatterns: [number, number, number][] = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


// =====================================================
// 7. RESET GAME
// =====================================================

// Reset the current game after taking confirmation from the user
const resetGame = () => {

    // Display a confirmation popup
    let answer = confirm("Do you want to reset the game?");

    // Reset the game only if the user clicks OK
    if (answer) {

        // Enable all boxes and clear their values
        enableBoxes();

        // Hide the winner message
        msgcontainer.classList.add("hide");

        // Set the first turn to O
        turnO = true;
    }
}


// =====================================================
// 8. NEW GAME
// =====================================================

// Start a new game without changing the existing scores
const newGame = () => {

    // Enable all boxes and clear their values
    enableBoxes();

    // Hide the winner message
    msgcontainer.classList.add("hide");

    // Set the first turn to O
    turnO = true;
}


// =====================================================
// 9. BOX CLICK EVENT
// =====================================================

// Add a click event to every game box
boxes.forEach((box) => {

    box.addEventListener("click", function () {

        // Display a message in the console when a box is clicked
        console.log("box was Winner");

        // Check whose turn it is
        if (turnO) {

            // Display O in the selected box
            box.innerText = "O";

            // Switch the turn to X
            turnO = false;

        } else {

            // Display X in the selected box
            box.innerText = "X";

            // Switch the turn to O
            turnO = true;
        }

        // Disable the clicked box to prevent clicking it again
        box.disabled = true;

        // Check whether any player has won
        checkWinner();
    });
});


// =====================================================
// 10. DISABLE BOXES
// =====================================================

// Disable all game boxes when a player wins
const disableBoxes = (): void => {

    for (let box of boxes) {

        // Prevent further clicks on all boxes
        box.disabled = true;
    }
}


// =====================================================
// 11. ENABLE BOXES
// =====================================================

// Enable all boxes when starting or resetting a game
const enableBoxes = (): void => {

    for (let box of boxes) {

        // Allow the user to click the box again
        box.disabled = false;

        // Clear the previous X or O value
        box.innerText = "";
    }
}


// =====================================================
// 12. SHOW WINNER
// =====================================================

// Display the winner message and update the winner's score
// winner can only be X or O
const showWinner = (winner: "X" | "O"): void => {

    // Display the winner's name in the message
    msg.innerText = `Congratulation, winner is ${winner}`;

    // Show the message container
    msgcontainer.style.display = "block";

    // Update the score according to the winner
    if (winner === "X") {

        // Increase X player's score
        updateXScore();

    } else {

        // Increase O player's score
        updateOScore();
    }
};


// =====================================================
// 13. CHECK WINNER
// =====================================================

// Check all winning combinations after every move
const checkWinner = (): void => {

    // Loop through each winning pattern
    for (let pattern of winPatterns) {

        // Get the text value of the three boxes in the current pattern
        let posVal1 = boxes[pattern[0]]?.innerText;
        let posVal2 = boxes[pattern[1]]?.innerText;
        let posVal3 = boxes[pattern[2]]?.innerText;

        // Check whether all three boxes contain the same X or O
        if (
            (posVal1 === "X" || posVal1 === "O") &&
            posVal1 === posVal2 &&
            posVal2 === posVal3
        ) {

            // Display the winning symbol in the console
            console.log("Winner", posVal1);

            // Display the winner message and update the score
            showWinner(posVal1);

            // Stop checking further patterns after finding a winner
            return;
        }
    }
}


// =====================================================
// 14. BUTTON EVENT LISTENERS
// =====================================================

// Call resetGame when the Reset button is clicked
resetBtn.addEventListener("click", resetGame);

// Call newGame when the New Game button is clicked
NewBtn.addEventListener("click", newGame);
ick", newGame);
