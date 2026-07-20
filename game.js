function generateClues(solution, size) {
  const rowClues = [];
  const colClues = [];
  for (let r = 0; r < size; r++) {
    let clues = [], count = 0;
    for (let c = 0; c < size; c++) {
      if (solution[r][c] === 1) count++;
      else if (count > 0) { clues.push(count); count = 0; }
    }
    if (count > 0) clues.push(count);
    if (clues.length === 0) clues.push(0);
    rowClues.push(clues);
  }
  for (let c = 0; c < size; c++) {
    let clues = [], count = 0;
    for (let r = 0; r < size; r++) {
      if (solution[r][c] === 1) count++;
      else if (count > 0) { clues.push(count); count = 0; }
    }
    if (count > 0) clues.push(count);
    if (clues.length === 0) clues.push(0);
    colClues.push(clues);
  }
  return { rowClues, colClues };
}

const levels = [
  {
    name: "第一關：初試啼聲",
    difficulty: "⭐",
    size: 5,
    solution: [
      [1, 1, 1, 1, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0]
    ]
  },
  {
    name: "第二關：愛心",
    difficulty: "⭐⭐",
    size: 5,
    solution: [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0]
    ]
  },
  {
    name: "第三關：小鴨",
    difficulty: "⭐⭐⭐",
    size: 5,
    solution: [
      [0, 1, 1, 0, 0],
      [1, 0, 1, 0, 0],
      [0, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 1, 0]
    ]
  },
  {
    name: "第四關：數學常數",
    difficulty: "⭐⭐⭐",
    size: 10,
    solution: [
      [0,1,1,1,1,1,1,0,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [0,0,0,1,1,0,0,1,1,0],
      [0,0,0,1,1,0,0,1,1,0],
      [0,0,0,1,1,0,0,1,1,0],
      [0,0,0,1,1,0,0,1,1,0],
      [0,0,0,1,1,0,0,1,1,0],
      [0,0,1,1,1,0,0,1,1,1],
      [0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第五關：音符節奏",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,1,1,0,0],
      [0,0,0,0,0,0,1,1,1,0],
      [0,0,0,0,0,0,1,1,0,1],
      [0,0,0,0,0,0,1,1,0,1],
      [0,0,0,0,0,0,1,1,0,0],
      [0,0,0,0,0,0,1,1,0,0],
      [0,0,0,0,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,1,0,0],
      [0,0,0,0,1,1,1,0,0,0]
    ]
  },
  {
    name: "第六關：紅筆批改",
    difficulty: "⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,1,1],
      [0,0,0,0,0,0,0,1,1,1],
      [0,0,0,0,0,0,1,1,1,0],
      [0,0,0,0,0,1,1,1,0,0],
      [0,0,0,0,1,1,1,0,0,0],
      [0,0,0,1,1,1,0,0,0,0],
      [0,0,1,1,1,0,0,0,0,0],
      [0,1,1,1,0,0,0,0,0,0],
      [1,1,0,0,0,0,0,0,0,0],
      [1,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第七關：六月典禮",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,0,1,1,1,1,0,1,0],
      [0,0,0,1,1,1,1,0,1,0],
      [0,0,0,0,1,1,0,0,1,0],
      [0,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第八關：虛擬聖劍",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,0,1],
      [0,0,0,0,0,0,0,0,1,1],
      [0,0,0,0,0,0,0,1,1,0],
      [0,0,0,0,0,0,1,1,0,0],
      [0,0,0,0,0,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,1,1,1,1,1,1,0,0,0],
      [0,0,1,1,1,0,0,0,0,0],
      [0,0,0,1,0,1,0,0,0,0],
      [0,0,0,0,0,0,1,0,0,0]
    ]
  },
  {
    name: "第九關：賽車競速",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [1,1,1,1,1,1,1,1,1,1],
      [1,0,1,1,1,1,1,1,0,1],
      [1,1,1,1,1,1,1,1,1,1],
      [0,1,1,0,0,0,0,1,1,0],
      [0,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第十關：沖繩鳥居",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,0,0],
      [1,1,1,1,1,1,1,1,1,1],
      [0,0,1,1,0,0,1,1,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [0,0,1,1,0,0,1,1,0,0],
      [0,0,1,1,0,0,1,1,0,0],
      [0,0,1,1,0,0,1,1,0,0],
      [0,0,1,1,0,0,1,1,0,0],
      [0,1,1,1,0,0,1,1,1,0],
      [0,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第十一關：清邁大象",
    difficulty: "⭐⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,0,0,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [0,1,1,0,1,1,1,1,1,0],
      [0,1,1,1,1,1,1,1,1,1],
      [0,0,1,1,1,1,0,0,1,1],
      [0,0,1,1,1,1,0,0,1,1],
      [0,0,1,1,0,1,0,0,0,1],
      [0,0,0,0,0,0,0,0,0,0]
    ]
  },
  {
    name: "第十二關：元素視野",
    difficulty: "⭐⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1],
      [0,0,1,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,1,1,0,0,0,0]
    ]
  },
  {
    name: "第十三關：動作捕捉",
    difficulty: "⭐⭐⭐",
    size: 10,
    solution: [
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0],
      [0,1,1,1,1,1,1,1,1,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,0,0,1,1,0,0],
      [0,1,1,0,0,0,0,1,1,0],
      [1,1,0,0,0,0,0,0,1,1]
    ]
  }
];

let currentLevelIndex = 0;
const boardEl = document.getElementById('board');
const levelSelect = document.getElementById('level-select');
const difficultyBadge = document.getElementById('difficulty-badge');
const winOverlay = document.getElementById('win-overlay');
const nextLevelBtn = document.getElementById('next-level-btn');
const fileUpload = document.getElementById('file-upload');
const resetBtn = document.getElementById('reset-btn');
const touchModeBtn = document.getElementById('touch-mode-btn'); // 新增觸控按鈕參考

// 滑鼠/觸控 狀態變數
let isDragging = false;
let dragAction = null; 
let dragButton = null; 
let currentTouchMode = 'fill'; // 'fill' (左鍵/塗黑), 'mark' (右鍵/打叉)
let lastTouchedCell = null; // 紀錄上一個摸到的格子，避免重複觸發

// 監聽全域的滑鼠與觸控放開事件，停止拖曳
document.addEventListener('mouseup', endDrag);
document.addEventListener('touchend', endDrag);

function endDrag() {
  isDragging = false;
  dragAction = null;
  lastTouchedCell = null;
}

// 監聽畫板層級的觸控滑動事件 (使用 elementFromPoint 追蹤手指位置)
boardEl.addEventListener('touchmove', handleTouchMove, { passive: false });

function init() {
  refreshSelectMenu();

  levelSelect.addEventListener('change', (e) => {
    if (e.target.value === 'import') {
      fileUpload.click();
      e.target.value = currentLevelIndex; 
      return;
    }
    currentLevelIndex = parseInt(e.target.value);
    loadLevel(currentLevelIndex);
  });

  fileUpload.addEventListener('change', handleFileUpload);

  nextLevelBtn.addEventListener('click', () => {
    winOverlay.classList.add('hidden'); 
    if (currentLevelIndex < levels.length - 1) {
      currentLevelIndex++;
      levelSelect.value = currentLevelIndex;
      loadLevel(currentLevelIndex);
    } else {
      alert("太神啦！你已經通關目前所有關卡！");
      currentLevelIndex = 0;
      levelSelect.value = 0;
      loadLevel(currentLevelIndex);
    }
  });

  resetBtn.addEventListener('click', () => {
    const interactiveCells = document.querySelectorAll('.interactive');
    interactiveCells.forEach(cell => {
      cell.classList.remove('filled', 'marked');
    });
  });

  // 觸控模式切換邏輯
  touchModeBtn.addEventListener('click', () => {
    if (currentTouchMode === 'fill') {
      currentTouchMode = 'mark';
      touchModeBtn.textContent = '🖐️ 模式：❌ 打叉';
      touchModeBtn.className = 'mode-mark';
    } else {
      currentTouchMode = 'fill';
      touchModeBtn.textContent = '🖐️ 模式：⬛ 塗黑';
      touchModeBtn.className = 'mode-fill';
    }
  });

  loadLevel(currentLevelIndex);
}

function refreshSelectMenu() {
  levelSelect.innerHTML = '';
  levels.forEach((lvl, index) => {
    let option = document.createElement('option');
    option.value = index;
    option.textContent = lvl.name;
    levelSelect.appendChild(option);
  });
  
  let importOption = document.createElement('option');
  importOption.value = 'import';
  importOption.textContent = '📁 從資料夾選取 JSON 關卡...';
  importOption.style.color = '#ffd700';
  levelSelect.appendChild(importOption);
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const importedLevel = JSON.parse(event.target.result);
      if (!importedLevel.size || !importedLevel.solution) {
        throw new Error("不是正確的數織關卡格式！");
      }
      levels.push(importedLevel);
      currentLevelIndex = levels.length - 1;
      refreshSelectMenu();
      levelSelect.value = currentLevelIndex;
      loadLevel(currentLevelIndex);
    } catch (err) {
      alert("讀取檔案失敗：" + err.message);
    }
    fileUpload.value = ''; 
  };
  reader.readAsText(file);
}

function loadLevel(index) {
  const level = levels[index];
  const size = level.size;
  difficultyBadge.textContent = "難度：" + (level.difficulty || "⭐⭐⭐");

  const { rowClues, colClues } = generateClues(level.solution, size);

  boardEl.innerHTML = '';
  boardEl.style.gridTemplateColumns = `80px repeat(${size}, 40px)`;
  boardEl.style.gridTemplateRows = `80px repeat(${size}, 40px)`;

  let emptyCorner = document.createElement('div');
  emptyCorner.className = 'cell';
  emptyCorner.style.background = 'transparent';
  boardEl.appendChild(emptyCorner);

  for (let c = 0; c < size; c++) {
    let clueCell = document.createElement('div');
    clueCell.className = 'cell clue-col';
    clueCell.innerHTML = colClues[c].join('<br>');
    boardEl.appendChild(clueCell);
  }

  for (let r = 0; r < size; r++) {
    let clueRowCell = document.createElement('div');
    clueRowCell.className = 'cell clue-row';
    clueRowCell.innerHTML = rowClues[r].join(' &nbsp;');
    boardEl.appendChild(clueRowCell);
    
    for (let c = 0; c < size; c++) {
      let cell = document.createElement('div');
      cell.className = 'cell interactive';
      cell.dataset.row = r;
      cell.dataset.col = c;
      
      // 電腦版滑鼠事件
      cell.addEventListener('mousedown', handleInteractionStart);
      cell.addEventListener('mouseenter', handleInteractionEnter);
      cell.addEventListener('contextmenu', e => e.preventDefault());
      
      // 行動版觸控事件
      cell.addEventListener('touchstart', handleTouchStart, { passive: false });
      
      boardEl.appendChild(cell);
    }
  }
}

// 共用的繪製邏輯
function applyAction(cell, action, isPrimary) {
  if (isPrimary) { // 塗黑模式
    if (action === 'fill') {
      cell.classList.remove('marked');
      cell.classList.add('filled');
    } else if (action === 'erase') {
      cell.classList.remove('filled');
    }
  } else { // 打叉模式
    if (action === 'mark') {
      cell.classList.remove('filled');
      cell.classList.add('marked');
    } else if (action === 'erase') {
      cell.classList.remove('marked');
    }
  }
}

// ----------------- 滑鼠事件處理 -----------------
function handleInteractionStart(e) {
  e.preventDefault(); 
  const cell = e.target;
  if (!cell.classList.contains('interactive')) return;

  isDragging = true;
  dragButton = e.button;

  const isPrimary = (e.button === 0);
  if (isPrimary) {
    dragAction = cell.classList.contains('filled') ? 'erase' : 'fill';
  } else if (e.button === 2) {
    dragAction = cell.classList.contains('marked') ? 'erase' : 'mark';
  }
  
  applyAction(cell, dragAction, isPrimary);
  checkWinCondition();
}

function handleInteractionEnter(e) {
  if (!isDragging) return;
  const cell = e.target;
  if (!cell.classList.contains('interactive')) return;
  applyAction(cell, dragAction, dragButton === 0);
  checkWinCondition();
}

// ----------------- 觸控事件處理 -----------------
function handleTouchStart(e) {
  e.preventDefault(); 
  const cell = e.target;
  if (!cell.classList.contains('interactive')) return;

  isDragging = true;
  lastTouchedCell = cell;

  const isPrimary = (currentTouchMode === 'fill');
  if (isPrimary) {
    dragAction = cell.classList.contains('filled') ? 'erase' : 'fill';
  } else {
    dragAction = cell.classList.contains('marked') ? 'erase' : 'mark';
  }

  applyAction(cell, dragAction, isPrimary);
  checkWinCondition();
}

function handleTouchMove(e) {
  if (!isDragging) return;
  e.preventDefault(); // 防止滾動
  
  // 取得手指當前位置下方的 DOM 元素
  const touch = e.touches[0];
  const cell = document.elementFromPoint(touch.clientX, touch.clientY);

  if (!cell || !cell.classList.contains('interactive') || cell === lastTouchedCell) return;
  
  lastTouchedCell = cell;
  const isPrimary = (currentTouchMode === 'fill');
  applyAction(cell, dragAction, isPrimary);
  checkWinCondition();
}

// ----------------- 通關檢查 -----------------
function checkWinCondition() {
  const level = levels[currentLevelIndex];
  const interactiveCells = document.querySelectorAll('.interactive');
  let isWin = true;

  interactiveCells.forEach(cell => {
    let r = parseInt(cell.dataset.row);
    let c = parseInt(cell.dataset.col);
    let isFilled = cell.classList.contains('filled');
    let shouldBeFilled = (level.solution[r][c] === 1);
    if (isFilled !== shouldBeFilled) isWin = false;
  });

  if (isWin) {
    setTimeout(() => winOverlay.classList.remove('hidden'), 150);
  }
}

init();