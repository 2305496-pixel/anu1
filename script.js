// 💌 Messages
function showMessage(type) {
  let text = "";

  if (type === "sad") {
    text = "tor sob dukhe ami chilam,achi,thakbo....jodi dukher reason o ami hoi..tobe j kore hansabo e. ami thakte parina eta bhebe j tui koste achis";
  }

  if (type === "miss") {
    text = "I miss you too… more than you know,truly....bhule jachis tui ajkal amai... janina maybe tui bujhte parchisna...kintu tor priority shift hoche dheere dheere....ami mene nite parbo na🥺";
  }

  if (type === "sleep") {
    text = "Close your eyes and imagine me next to you , don't imagine the naughty thoughts....tobe r ghum dhorbe na💖";
  }

  if (type === "love") {
    text = "You are the best thing that ever happened to me,sotti bolchi ,eto ta j bhalobasa pabo ami konodin o bhabini,konodin bhabini keu amar jonno kosto pabe eto.....bhalo j eto basis..tai kosto o pas.....same jini amar satheo hoi..but i know one thing,i am in live with you❤️";
  }

  if (type === "insecure") {
    text = "You are beautiful, special, and more than enough ,main kotha aukat er baire❤️";
  }

  document.getElementById("output").innerText = text;
}

// 🎲 Surprise
function surprise() {
  let msgs = [
    "You're my favorite person 😤",
    "I love you endlessly ❤️",
    "Virtual hug 🤗",
    "You make everything better 💖",
    "You're stuck with me forever 😌"
  ];

  document.getElementById("output").innerText =
    msgs[Math.floor(Math.random() * msgs.length)];
}

// 🎮 GAME
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let hearts = [];
let basketX = 130;
let score = 0;
let gameRunning = false;

// Toggle game
function toggleGame() {
  gameRunning = !gameRunning;

  if (gameRunning) {
    score = 0;
    hearts = [];
    gameLoop();
  }
}

// Move basket with mouse
document.addEventListener("mousemove", function(e) {
  let rect = canvas.getBoundingClientRect();
  basketX = e.clientX - rect.left - 25;
});

// Main loop
function gameLoop() {
  if (!gameRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Basket
  ctx.fillStyle = "white";
  ctx.fillRect(basketX, 360, 50, 15);

  // Add hearts
  if (Math.random() < 0.05) {
    hearts.push({ x: Math.random() * 300, y: 0 });
  }

  // Draw & move hearts
  for (let i = 0; i < hearts.length; i++) {
    let h = hearts[i];
    h.y += 4;

    ctx.font = "20px Arial";
    ctx.fillText("❤️", h.x, h.y);

    // Catch
    if (
      h.y > 340 &&
      h.x > basketX &&
      h.x < basketX + 50
    ) {
      score++;
      document.getElementById("output").innerText =
        "You caught my love ❤️";
      hearts.splice(i, 1);
    }
  }

  document.getElementById("score").innerText = "Score: " + score;

  requestAnimationFrame(gameLoop);
}