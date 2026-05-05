let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldReset = false;

const mainEl = document.getElementById('main');
const exprEl = document.getElementById('expr');
const opSymbols = { '/': '÷', '*': '×', '-': '−', '+': '+' };

function updateDisplay(val) {
  let display = parseFloat(val);
  if (isNaN(display)) { mainEl.textContent = 'Error'; return; }
  let str = display.toLocaleString('en-US', { maximumFractionDigits: 9 });
  if (val.includes('.') && !str.includes('.')) str += '.';
  const afterDot = val.split('.')[1];
  if (afterDot !== undefined) {
    const strAfterDot = str.split('.')[1] || '';
    if (afterDot.length > strAfterDot.length)
      str = str.split('.')[0] + '.' + afterDot;
  }
  mainEl.textContent = str.length > 12
    ? parseFloat(display.toPrecision(10)).toString()
    : str;
}

function flash() {
  mainEl.classList.add('flash');
  setTimeout(() => mainEl.classList.remove('flash'), 150);
}

function inputNum(n) {
  if (shouldReset) { currentInput = n; shouldReset = false; }
  else if (currentInput === '0' && n !== '.') currentInput = n;
  else if (currentInput.length < 12) currentInput += n;
  updateDisplay(currentInput);
}

function inputDot() {
  if (shouldReset) { currentInput = '0.'; shouldReset = false; }
  else if (!currentInput.includes('.')) currentInput += '.';
  updateDisplay(currentInput);
}

function inputOp(op) {
  if (operator && !shouldReset) calculate(true);
  previousInput = currentInput;
  operator = op;
  shouldReset = true;
  exprEl.textContent = `${mainEl.textContent} ${opSymbols[op]}`;
}

function calculate(chain = false) {
  if (!operator || !previousInput) return;
  const a = parseFloat(previousInput);
  const b = parseFloat(currentInput);
  let result;
  if (operator === '/' && b === 0) {
    mainEl.textContent = 'Error';
    exprEl.textContent = '';
    operator = null;
    return;
  }
  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = a / b; break;
  }
  if (!chain) {
    exprEl.textContent = `${previousInput} ${opSymbols[operator]} ${currentInput} =`;
    flash();
  }
  currentInput = parseFloat(result.toPrecision(12)).toString();
  updateDisplay(currentInput);
  operator = chain ? operator : null;
  shouldReset = true;
}

function clearAll() {
  currentInput = '0'; previousInput = ''; operator = null; shouldReset = false;
  mainEl.textContent = '0'; exprEl.textContent = '';
}

function toggleSign() {
  currentInput = (parseFloat(currentInput) * -1).toString();
  updateDisplay(currentInput);
}

function percentage() {
  currentInput = (parseFloat(currentInput) / 100).toString();
  updateDisplay(currentInput);
}

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') inputNum(e.key);
  else if (e.key === '.') inputDot();
  else if (e.key === '+') inputOp('+');
  else if (e.key === '-') inputOp('-');
  else if (e.key === '*') inputOp('*');
  else if (e.key === '/') { e.preventDefault(); inputOp('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    if (currentInput.length > 1) currentInput = currentInput.slice(0, -1);
    else currentInput = '0';
    updateDisplay(currentInput);
  }
});