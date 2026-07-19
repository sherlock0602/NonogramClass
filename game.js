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

function init() {
  refreshSelectMenu();

  levelSelect.addEventListener('change', (e) => {
    if (e.target.value === 'import') {
      fileUpload.click(); // 喚起檔案選擇視窗
      e.target.value = currentLevelIndex; // 暫時恢復原本的選單值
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

  loadLevel(currentLevelIndex);
}

// 重新生成下拉選單
function refreshSelectMenu() {
  levelSelect.innerHTML = '';
  levels.forEach((lvl, index) => {
    let option = document.createElement('option');
    option.value = index;
    option.textContent = lvl.name;
    levelSelect.appendChild(option);
  });
  
  // 加入載入檔案的選項
  let importOption = document.createElement('option');
  importOption.value = 'import';
  importOption.textContent = '📁 從資料夾選取 JSON 關卡...';
  importOption.style.color = '#ffd700'; // 讓它看起來特別一點
  levelSelect.appendChild(importOption);
}

// 處理 JSON 檔案上傳
function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const importedLevel = JSON.parse(event.target.result);
      
      // 基本格式驗證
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
    fileUpload.value = ''; // 清空選擇器，以便下次能選同一個檔案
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
      
      cell.addEventListener('mousedown', handleInteraction);
      cell.addEventListener('contextmenu', e => e.preventDefault());
      boardEl.appendChild(cell);
    }
  }
}

function handleInteraction(e) {
  e.preventDefault(); 
  const cell = e.target;
  if (!cell.classList.contains('interactive')) return;

  if (e.button === 0) {
    if (cell.classList.contains('marked')) cell.classList.remove('marked');
    cell.classList.toggle('filled');
  } else if (e.button === 2) {
    if (cell.classList.contains('filled')) cell.classList.remove('filled');
    cell.classList.toggle('marked');
  }
  
  checkWinCondition();
}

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