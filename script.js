let counter = 0;
let counterResult = document.getElementById('count');
let addCount = document.getElementById('add');
let saveBtn = document.getElementById('save');
let counted = document.getElementById('counted');
let savedNumbers = [];
let lastSaved = 0;
let isUndoMode = false;
let sumDisplay = document.createElement('p');
sumDisplay.id = "sumDisplay";
sumDisplay.style.fontWeight = "bold";
sumDisplay.style.marginTop = "10px";
document.querySelector('.counter').appendChild(sumDisplay);
counterResult.textContent = counter;
sumDisplay.textContent = "Total saved: 0";
function updateCounterColor() {
  if (counter >= 10) {
    counterResult.style.color = "lightgreen";
  } else {
    counterResult.style.color = "white";
  }
}
function renderPreviousEntries() {
  if (savedNumbers.length === 0) {
    counted.textContent = "previous entries:";
    sumDisplay.textContent = "Total saved: 0";
    return;
  }
  counted.innerHTML = "previous entries:";
  savedNumbers.forEach(n => {
    let span = document.createElement('span');
    span.textContent = ` ${n}-`;
    if (n >= 10) {
      span.style.color = 'lightgreen';
      span.style.fontWeight = "bold";
    }
    counted.appendChild(span);
  });
  const total = savedNumbers.reduce((a, b) => a + b, 0);
  sumDisplay.textContent = `Total saved: ${total}`;
}
addCount.addEventListener('click', () => {
  counter++;
  counterResult.textContent = counter;
  updateCounterColor();

  if (isUndoMode) {
    saveBtn.textContent = "SAVE";
    isUndoMode = false;
  }
});
saveBtn.addEventListener('click', () => {
  if (!isUndoMode) {
    lastSaved = counter;
    savedNumbers.push(lastSaved);
    counter = 0;
    counterResult.textContent = counter;
    updateCounterColor();

    renderPreviousEntries();

    saveBtn.textContent = "UNDO";
    isUndoMode = true;

  } else {
    counter = lastSaved;
    counterResult.textContent = counter;
    updateCounterColor();
    savedNumbers.pop();
    renderPreviousEntries();
  }
});