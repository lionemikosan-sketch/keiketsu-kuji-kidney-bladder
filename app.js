var cards = [
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "委中", prompt: "膀胱経の合土穴", category: "五兪穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "委中", prompt: "膀胱の下合穴", category: "下合穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "委中", prompt: "四総穴：腰背", category: "四総穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "委陽", prompt: "三焦の下合穴", category: "下合穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "飛揚", prompt: "膀胱経の絡穴", category: "五要穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "跗陽", prompt: "陽蹻脈の郄穴", category: "奇経郄穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "崑崙", prompt: "膀胱経の経火穴", category: "五兪穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "申脈", prompt: "八脈交会穴：陽蹻脈", category: "八脈交会穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "金門", prompt: "膀胱経の郄穴", category: "五要穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "京骨", prompt: "膀胱経の原穴", category: "五要穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "束骨", prompt: "膀胱経の兪木穴", category: "五兪穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "足通谷", prompt: "膀胱経の滎水穴", category: "五兪穴" },
  { scope: "bladder", meridian: "足の太陽膀胱経", shortMeridian: "膀胱経", point: "至陰", prompt: "膀胱経の井金穴", category: "五兪穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "湧泉", prompt: "腎経の井木穴", category: "五兪穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "然谷", prompt: "腎経の滎火穴", category: "五兪穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "太渓", prompt: "腎経の兪土穴", category: "五兪穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "太渓", prompt: "腎経の原穴", category: "五要穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "大鍾", prompt: "腎経の絡穴", category: "五要穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "水泉", prompt: "腎経の郄穴", category: "五要穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "照海", prompt: "八脈交会穴：陰蹻脈", category: "八脈交会穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "復溜", prompt: "腎経の経金穴", category: "五兪穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "交信", prompt: "陰蹻脈の郄穴", category: "奇経郄穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "築賓", prompt: "陰維脈の郄穴", category: "奇経郄穴" },
  { scope: "kidney", meridian: "足の少陰腎経", shortMeridian: "腎経", point: "陰谷", prompt: "腎経の合水穴", category: "五兪穴" },
];

var drawSize = 9;
var currentScope = "all";
var currentDraw = [];
var openedCards = {};
var selectedCard = null;
var answerVisible = false;

var cardGrid = document.querySelector("#cardGrid");
var drawButton = document.querySelector("#drawButton");
var answerButton = document.querySelector("#answerButton");
var statusText = document.querySelector("#statusText");
var scoreText = document.querySelector("#scoreText");
var scopeFilters = document.querySelector("#scopeFilters");

function filterCards(scope) {
  if (scope === "all") {
    return cards.slice();
  }
  return cards.filter(function (card) {
    return card.scope === scope;
  });
}

function shuffle(items) {
  var copy = items.slice();
  for (var i = copy.length - 1; i > 0; i -= 1) {
    var j = Math.floor(Math.random() * (i + 1));
    var saved = copy[i];
    copy[i] = copy[j];
    copy[j] = saved;
  }
  return copy;
}

function drawCards() {
  currentDraw = shuffle(filterCards(currentScope)).slice(0, drawSize);
  openedCards = {};
  selectedCard = null;
  answerVisible = false;
  renderCards();
  updateScore();
  statusText.textContent = "好きなくじを1枚引いてください。";
  answerButton.textContent = "回答を見る";
  answerButton.disabled = true;
}

function renderCards() {
  cardGrid.replaceChildren();
  for (var i = 0; i < currentDraw.length; i += 1) {
    cardGrid.appendChild(createCard(currentDraw[i], i));
  }
}

function createCard(card, index) {
  var button = document.createElement("button");
  button.className = "card";
  button.type = "button";
  button.setAttribute("aria-label", String(index + 1) + "番のくじ");
  button.dataset.cardId = card.scope + "-" + index + "-" + card.prompt;

  var inner = document.createElement("span");
  inner.className = "card-inner";

  var front = document.createElement("span");
  front.className = "card-face card-front";
  front.appendChild(createCorner(padNumber(index + 1), meridianBadge(card.scope)));

  var mark = document.createElement("span");
  mark.className = "lottery-mark";
  mark.textContent = "くじ";
  front.appendChild(mark);

  var frontNote = document.createElement("span");
  frontNote.className = "card-note";
  frontNote.textContent = card.category;
  front.appendChild(frontNote);

  var back = document.createElement("span");
  back.className = "card-face card-back";
  back.appendChild(createCorner(card.category, "要"));

  var prompt = document.createElement("span");
  prompt.className = "prompt";
  prompt.textContent = card.prompt;
  back.appendChild(prompt);

  var backNote = document.createElement("span");
  backNote.className = "card-note";
  backNote.textContent = card.shortMeridian;
  back.appendChild(backNote);

  inner.appendChild(front);
  inner.appendChild(back);
  button.appendChild(inner);

  button.addEventListener("click", function () {
    selectCard(card, button);
  });

  return button;
}

function createCorner(left, right) {
  var corner = document.createElement("span");
  corner.className = "card-corner";

  var leftText = document.createElement("span");
  leftText.textContent = left;

  var badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = right;

  corner.appendChild(leftText);
  corner.appendChild(badge);
  return corner;
}

function selectCard(card, button) {
  if (!openedCards[button.dataset.cardId]) {
    openedCards[button.dataset.cardId] = true;
  }

  var selectedButtons = document.querySelectorAll(".card.is-selected");
  for (var i = 0; i < selectedButtons.length; i += 1) {
    selectedButtons[i].classList.remove("is-selected");
  }

  button.classList.add("is-flipped", "is-selected");
  selectedCard = card;
  answerVisible = false;
  answerButton.disabled = false;
  answerButton.textContent = "回答を見る";
  updateScore();
  statusText.textContent = card.prompt;
}

function updateScore() {
  scoreText.textContent = Object.keys(openedCards).length + " / " + currentDraw.length;
}

function setScope(scope) {
  currentScope = scope;
  var buttons = scopeFilters.querySelectorAll(".segment");
  for (var i = 0; i < buttons.length; i += 1) {
    buttons[i].classList.toggle("is-active", buttons[i].dataset.scope === scope);
  }
  drawCards();
}

function padNumber(number) {
  return number < 10 ? "0" + number : String(number);
}

function meridianBadge(scope) {
  return scope === "bladder" ? "膀" : "腎";
}

drawButton.addEventListener("click", drawCards);

answerButton.addEventListener("click", function () {
  if (!selectedCard) {
    return;
  }
  answerVisible = true;
  answerButton.textContent = "答え：" + selectedCard.point + "（" + selectedCard.shortMeridian + "）";
  statusText.textContent = "回答を表示しました。";
});

scopeFilters.addEventListener("click", function (event) {
  var button = event.target.closest(".segment");
  if (!button) {
    return;
  }
  setScope(button.dataset.scope);
});

drawCards();
