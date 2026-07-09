var points = [
  {
    id: "bl40",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "委中",
    essentials: ["合土穴", "下合穴", "四総穴"],
    cards: [
      { prompt: "膀胱経の合土穴", category: "五兪穴" },
      { prompt: "膀胱の下合穴", category: "下合穴" },
      { prompt: "四総穴：腰背", category: "四総穴" },
    ],
  },
  {
    id: "bl39",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "委陽",
    essentials: ["三焦の下合穴"],
    cards: [{ prompt: "三焦の下合穴", category: "下合穴" }],
  },
  {
    id: "bl55",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "合陽",
    essentials: [],
    cards: [],
  },
  {
    id: "bl56",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "承筋",
    essentials: [],
    cards: [],
  },
  {
    id: "bl57",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "承山",
    essentials: [],
    cards: [],
  },
  {
    id: "bl58",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "飛揚",
    essentials: ["絡穴"],
    cards: [{ prompt: "膀胱経の絡穴", category: "五要穴" }],
  },
  {
    id: "bl59",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "跗陽",
    essentials: ["陽蹻脈の郄穴"],
    cards: [{ prompt: "陽蹻脈の郄穴", category: "奇経郄穴" }],
  },
  {
    id: "bl60",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "崑崙",
    essentials: ["経火穴"],
    cards: [{ prompt: "膀胱経の経火穴", category: "五兪穴" }],
  },
  {
    id: "bl61",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "僕参",
    essentials: [],
    cards: [],
  },
  {
    id: "bl62",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "申脈",
    essentials: ["八脈交会穴", "陽蹻脈"],
    cards: [{ prompt: "八脈交会穴：陽蹻脈", category: "八脈交会穴" }],
  },
  {
    id: "bl63",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "金門",
    essentials: ["郄穴"],
    cards: [{ prompt: "膀胱経の郄穴", category: "五要穴" }],
  },
  {
    id: "bl64",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "京骨",
    essentials: ["原穴"],
    cards: [{ prompt: "膀胱経の原穴", category: "五要穴" }],
  },
  {
    id: "bl65",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "束骨",
    essentials: ["兪木穴"],
    cards: [{ prompt: "膀胱経の兪木穴", category: "五兪穴" }],
  },
  {
    id: "bl66",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "足通谷",
    essentials: ["滎水穴"],
    cards: [{ prompt: "膀胱経の滎水穴", category: "五兪穴" }],
  },
  {
    id: "bl67",
    scope: "bladder",
    meridian: "足の太陽膀胱経",
    shortMeridian: "膀胱経",
    name: "至陰",
    essentials: ["井金穴"],
    cards: [{ prompt: "膀胱経の井金穴", category: "五兪穴" }],
  },
  {
    id: "ki1",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "湧泉",
    essentials: ["井木穴"],
    cards: [{ prompt: "腎経の井木穴", category: "五兪穴" }],
  },
  {
    id: "ki2",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "然谷",
    essentials: ["滎火穴"],
    cards: [{ prompt: "腎経の滎火穴", category: "五兪穴" }],
  },
  {
    id: "ki3",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "太渓",
    essentials: ["兪土穴", "原穴"],
    cards: [
      { prompt: "腎経の兪土穴", category: "五兪穴" },
      { prompt: "腎経の原穴", category: "五要穴" },
    ],
  },
  {
    id: "ki4",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "大鍾",
    essentials: ["絡穴"],
    cards: [{ prompt: "腎経の絡穴", category: "五要穴" }],
  },
  {
    id: "ki5",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "水泉",
    essentials: ["郄穴"],
    cards: [{ prompt: "腎経の郄穴", category: "五要穴" }],
  },
  {
    id: "ki6",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "照海",
    essentials: ["八脈交会穴", "陰蹻脈"],
    cards: [{ prompt: "八脈交会穴：陰蹻脈", category: "八脈交会穴" }],
  },
  {
    id: "ki7",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "復溜",
    essentials: ["経金穴"],
    cards: [{ prompt: "腎経の経金穴", category: "五兪穴" }],
  },
  {
    id: "ki8",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "交信",
    essentials: ["陰蹻脈の郄穴"],
    cards: [{ prompt: "陰蹻脈の郄穴", category: "奇経郄穴" }],
  },
  {
    id: "ki9",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "築賓",
    essentials: ["陰維脈の郄穴"],
    cards: [{ prompt: "陰維脈の郄穴", category: "奇経郄穴" }],
  },
  {
    id: "ki10",
    scope: "kidney",
    meridian: "足の少陰腎経",
    shortMeridian: "腎経",
    name: "陰谷",
    essentials: ["合水穴"],
    cards: [{ prompt: "腎経の合水穴", category: "五兪穴" }],
  },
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
var selectedPrompt = document.querySelector("#selectedPrompt");
var selectedAnswer = document.querySelector("#selectedAnswer");
var selectedMeridian = document.querySelector("#selectedMeridian");
var selectedEssentials = document.querySelector("#selectedEssentials");
var pointTable = document.querySelector("#pointTable");
var listSummary = document.querySelector("#listSummary");
var scopeFilters = document.querySelector("#scopeFilters");

function buildDeck(scope) {
  var filteredPoints = filterPoints(scope);
  var deck = [];
  for (var i = 0; i < filteredPoints.length; i += 1) {
    var point = filteredPoints[i];
    for (var j = 0; j < point.cards.length; j += 1) {
      deck.push({
        id: point.id + "-" + j,
        prompt: point.cards[j].prompt,
        category: point.cards[j].category,
        point: point.name,
        meridian: point.meridian,
        shortMeridian: point.shortMeridian,
        essentials: point.essentials,
        scope: point.scope,
      });
    }
  }
  return deck;
}

function filterPoints(scope) {
  if (scope === "all") {
    return points.slice();
  }
  return points.filter(function (point) {
    return point.scope === scope;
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
  var deck = buildDeck(currentScope);
  currentDraw = shuffle(deck).slice(0, Math.min(drawSize, deck.length));
  openedCards = {};
  selectedCard = null;
  answerVisible = false;
  renderCards();
  renderResult();
  updateScore();
  statusText.textContent = "好きなくじを1枚引いてください。";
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
  button.dataset.cardId = card.id;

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
  if (!openedCards[card.id]) {
    openedCards[card.id] = true;
  }

  var selectedButtons = document.querySelectorAll(".card.is-selected");
  for (var i = 0; i < selectedButtons.length; i += 1) {
    selectedButtons[i].classList.remove("is-selected");
  }

  button.classList.add("is-flipped", "is-selected");
  button.setAttribute("aria-label", card.prompt);
  selectedCard = card;
  answerVisible = false;
  answerButton.disabled = false;
  renderResult();
  updateScore();
  statusText.textContent = "要穴が出ました。";
}

function renderResult() {
  if (!selectedCard) {
    selectedPrompt.textContent = "未選択";
    selectedAnswer.textContent = "？";
    selectedMeridian.textContent = "-";
    selectedEssentials.textContent = "-";
    return;
  }

  selectedPrompt.textContent = selectedCard.prompt;
  selectedMeridian.textContent = selectedCard.meridian;
  selectedEssentials.textContent = selectedCard.essentials.join("、");
  selectedAnswer.textContent = answerVisible ? selectedCard.point : "？";
}

function updateScore() {
  scoreText.textContent = Object.keys(openedCards).length + " / " + currentDraw.length;
}

function renderPointTable() {
  var filteredPoints = filterPoints(currentScope);
  pointTable.replaceChildren();

  for (var i = 0; i < filteredPoints.length; i += 1) {
    var point = filteredPoints[i];
    var tr = document.createElement("tr");
    tr.appendChild(tableCell(point.shortMeridian));
    tr.appendChild(tableCell(point.name));

    var essentialText = point.essentials.length ? point.essentials.join("、") : "要穴なし";
    var essentialCell = tableCell(essentialText);
    if (!point.essentials.length) {
      essentialCell.className = "empty-essential";
    }
    tr.appendChild(essentialCell);
    pointTable.appendChild(tr);
  }

  var deckCount = buildDeck(currentScope).length;
  listSummary.textContent = filteredPoints.length + "穴・出題" + deckCount + "枚";
}

function tableCell(text) {
  var td = document.createElement("td");
  td.textContent = text;
  return td;
}

function setScope(scope) {
  currentScope = scope;
  var buttons = scopeFilters.querySelectorAll(".segment");
  for (var i = 0; i < buttons.length; i += 1) {
    buttons[i].classList.toggle("is-active", buttons[i].dataset.scope === scope);
  }
  renderPointTable();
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
  renderResult();
  statusText.textContent = "回答を表示しました。";
});

scopeFilters.addEventListener("click", function (event) {
  var button = event.target.closest(".segment");
  if (!button) {
    return;
  }
  setScope(button.dataset.scope);
});

renderPointTable();
drawCards();
