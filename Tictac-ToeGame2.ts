// HTML Elements Select
var resetBtn = document.getElementById("resetBtn") as HTMLButtonElement
var boxes = document.querySelectorAll<HTMLButtonElement>(".box");
var msgcontainer = document.querySelector(".msg-container") as HTMLDListElement;
var msg = document.getElementById("msg") as HTMLParagraphElement;
var NewBtn = document.getElementById("new-btn") as HTMLButtonElement;

// dashboard
var Xyou = document.getElementById("Xyou") as HTMLParagraphElement;
var ties = document.getElementById("ties") as HTMLParagraphElement;
var Ocpu = document.getElementById("Ocpu") as HTMLParagraphElement;

// Player Turn
let turnO = true;

// Score Variables
let xScore: number = 0;
let tiesScore: number = 0;
let OcpuScore: number = 0;

// Score Update Functions
const updateXScore = (): void => {
    xScore++;
    Xyou.innerText = xScore.toString();
};

const updateOScore = (): void => {
    OcpuScore++;
    Ocpu.innerText = OcpuScore.toString();
};

const updateTiesScore = (): void => {
    tiesScore++;
    ties.innerText = tiesScore.toString();
};

updateTiesScore();



// Winning Patterns
const winPatterns: [number, number, number][] = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

// Reset Game
const resetGame = () => {
    let answer = confirm("Do you want to reset the game?");

    if (answer) {
        enableBoxes();
        msgcontainer.classList.add("hide");

        turnO = true;
    }
}
// New Game
const newGame = () => {
    enableBoxes();
    msgcontainer.classList.add("hide");
    turnO = true;
}

// Click Event
boxes.forEach((box) => {
    box.addEventListener("click", function () {
        console.log("box was Winner");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

// Disable Boxes
const disableBoxes = (): void => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

// Enable Boxes
const enableBoxes = (): void => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

// Show Winner
const showWinner = (winner: "X" | "O"): void => {
    msg.innerText = `Congratulation, winner is ${winner}`;
    msgcontainer.style.display = "block";
    if (winner === "X") {
        updateXScore();
    } else {
        updateOScore();
    }
};

// Check Winner
const checkWinner = (): void => {
    for (let pattern of winPatterns) {
        // console.log(pattern[0],pattern[1],pattern[2])
        //  console.log(
        //     boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText
        // );  

        let posVal1 = boxes[pattern[0]]?.innerText;
        let posVal2 = boxes[pattern[1]]?.innerText;
        let posVal3 = boxes[pattern[2]]?.innerText;

         if (
            (posVal1 === "X" || posVal1 === "O") &&
            posVal1 === posVal2 &&
            posVal2 === posVal3
        ) {
            console.log("Winner", posVal1);

            showWinner(posVal1);
            return;
        }
    }
}

// New Game Button 
resetBtn.addEventListener("click", resetGame);
NewBtn.addEventListener("click", newGame);