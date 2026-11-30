
const puzzles = [
    { word: "UMAB", answer: "BAUM" },
    { word: "ZEKREN", answer: "KERZEN" },
    { word: "KNEGEHCS", answer: "GESCHENK" },
    { word: "NREST", answer: "STERN" },
    { word: "NGELE", answer: "ENGEL" },
    { word: "TVENDA", answer: "ADVENT" },
    { word: "LAUSNIKO", answer: "NIKOLAUS" },
    { word: "TIERREN", answer: "RENTIER" },
    { word: "NEESCH", answer: "SCHNEE" },
    { word: "TENSCHLIT", answer: "SCHLITTEN" },
    { word: "CHENKUBEL", answer: "LEBKUCHEN" },
    { word: "NACHTWEIHEN", answer: "WEIHNACHTEN" },
    { word: "ZWEIGMISTEL", answer: "MISTELZWEIG" },
    { word: "OAKAK", answer: "KAKAO" }
];

let currentPuzzle = 0;
let secretCode = "";

function showScreen(id) {
    document.querySelectorAll("main section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
}

function startGame() {
    const name = document.getElementById("player-name").value.trim();

    if (!name) {
        alert("Gib zuerst deinen Hackernamen ein!");
        return;
    }

    currentPuzzle = 0;
    secretCode = "";

    document.getElementById("player-display").textContent =
        "HACKER: " + name;

    document.getElementById("logout-button").classList.remove("hidden");

    showScreen("game-screen");
    showPuzzle();
}

function showPuzzle() {
    document.getElementById("progress").textContent =
        `Rätsel ${currentPuzzle + 1} von ${puzzles.length}`;

    document.getElementById("scrambled-word").textContent =
        puzzles[currentPuzzle].word;

    document.getElementById("answer").value = "";
    document.getElementById("feedback").textContent = "";
}

function checkAnswer() {
    const input = document.getElementById("answer").value
        .trim().toUpperCase();

    if (input === puzzles[currentPuzzle].answer) {
        currentPuzzle++;

        if (currentPuzzle === puzzles.length) {
            finishGame();
        } else {
            showPuzzle();
            document.getElementById("feedback").textContent =
                "Richtig! Nächstes Rätsel freigeschaltet.";
        }
    } else {
        document.getElementById("feedback").textContent =
            "Falsch! Versuch es noch einmal.";
    }
}

function finishGame() {
    secretCode = String(Math.floor(1000 + Math.random() * 9000));

    document.getElementById("secret-code").textContent = secretCode;
    showScreen("code-screen");
}

function unlockGift() {
    const input = document.getElementById("code-input").value.trim();

    if (input === secretCode) {
        document.getElementById("code-feedback").textContent =
            "SCHLOSS GEÖFFNET! 🔓";

        document.getElementById("gift-area").classList.remove("hidden");
    } else {
        document.getElementById("code-feedback").textContent =
            "FALSCHER CODE! Versuch es erneut.";
    }
}

function openGift() {
    document.getElementById("gift-area").classList.add("hidden");
    document.getElementById("final-message").classList.remove("hidden");
}

function logout() {
    currentPuzzle = 0;
    secretCode = "";

    document.getElementById("player-name").value = "";
    document.getElementById("answer").value = "";
    document.getElementById("code-input").value = "";

    document.getElementById("feedback").textContent = "";
    document.getElementById("code-feedback").textContent = "";

    document.getElementById("gift-area").classList.add("hidden");
    document.getElementById("final-message").classList.add("hidden");

    document.getElementById("logout-button").classList.add("hidden");

    showScreen("start-screen");
}