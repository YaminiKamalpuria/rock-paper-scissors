const startScreen = document.getElementById("startScreen");
const resultScreen = document.getElementById("resultScreen");
const hurrayScreen = document.getElementById("hurrayScreen");

const userScoreEl = document.getElementById("userScore");
const pcScoreEl = document.getElementById("pcScore");

let userScore = parseInt(localStorage.getItem("userScore")) || 0;
let pcScore = parseInt(localStorage.getItem("pcScore")) || 0;

userScoreEl.textContent = userScore;
pcScoreEl.textContent = pcScore;

document.querySelectorAll(".choice").forEach(btn => {
  btn.addEventListener("click", () => {
    const userChoice = btn.dataset.choice;
    const options = ["rock","paper","scissors"];
    const pcChoice = options[Math.floor(Math.random()*3)];

    const result = checkWinner(userChoice, pcChoice);
    showResult(userChoice, pcChoice, result);
  });
});

function checkWinner(user, pc) {
  if(user === pc) return "tie";
  if(
    (user==="rock" && pc==="scissors") ||
    (user==="paper" && pc==="rock") ||
    (user==="scissors" && pc==="paper")
  ) return "win";
  return "lose";
}

function showResult(user, pc, result) {
  startScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const userPick = document.getElementById("userPick");
  const pcPick = document.getElementById("pcPick");

  userPick.innerHTML = getIcon(user);
  pcPick.innerHTML = getIcon(pc);

  userPick.className = "circle " + user;
  pcPick.className = "circle " + pc;

  userPick.classList.remove("glow");
  pcPick.classList.remove("glow");

  const text = document.getElementById("resultText");

  if(result==="win"){
    userScore++;
    userPick.classList.add("glow");
    text.textContent="YOU WIN AGAINST PC";
    document.getElementById("nextBtn").classList.remove("hidden");
  } 
  else if(result==="lose"){
    pcScore++;
    pcPick.classList.add("glow");
    text.textContent="YOU LOST AGAINST PC";
  } 
  else {
    text.textContent="TIE UP";
  }

  localStorage.setItem("userScore", userScore);
  localStorage.setItem("pcScore", pcScore);
  userScoreEl.textContent=userScore;
  pcScoreEl.textContent=pcScore;
}

function getIcon(choice){
  if(choice==="rock") return "✊";
  if(choice==="paper") return "✋";
  if(choice==="scissors") return "✌";
}

document.getElementById("playAgain").onclick = () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
};

document.getElementById("nextBtn").onclick = () => {
  resultScreen.classList.add("hidden");
  hurrayScreen.classList.remove("hidden");
};

document.getElementById("hurrayPlayAgain").onclick = () => {
  hurrayScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
};

document.getElementById("rulesBtn").onclick = () => {
  document.getElementById("rulesModal").classList.remove("hidden");
};

document.getElementById("closeModal").onclick = () => {
  document.getElementById("rulesModal").classList.add("hidden");
};