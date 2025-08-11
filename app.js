// Game variables
let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game on keypress

document.querySelector("#startBtn").addEventListener("click", function () {
  if (started == false) {
    console.log("Game is started");
    started = true;
    levelUp();
  }
});

// Flash effect for game sequence buttons
function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

// Flash effect for user clicks
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

// Level up function
function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = "Level " + level;

  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector("." + randColor);

  gameSeq.push(randColor);
  console.log(gameSeq);

  gameFlash(randBtn);
}

// Check user answer
function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML =
      "Game Over! Your score was <b>" +
      level +
      "</b><br>Press any key to start.";
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

// Handle button press
function btnPress() {
  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

// Add click listeners to all buttons
let allBtns = document.querySelectorAll(".btn");
for (let i = 0; i < allBtns.length; i++) {
  allBtns[i].addEventListener("click", btnPress);
}

// Reset game
function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  document.querySelector("#startBtn").innerText = "Restart";
}
