const display = document.getElementById('display');
let currentInput = '0';
let firstOperand = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = currentInput;
}

function appendNum(num) {
    if (currentInput === '0' && num !== '.' && num !== '00') {
        currentInput = num;
    } else if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (num === '.' && currentInput.includes('.')) return;
        currentInput += num;
    }
    updateDisplay();
}

function setOperator(op) {
    if (operator !== null) calculate();
    firstOperand = parseFloat(currentInput);
    operator = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || shouldResetDisplay) return;
    let secondOperand = parseFloat(currentInput);
    let result = 0;

    switch (operator) {
        case '+': result = firstOperand + secondOperand; break;
        case '-': result = firstOperand - secondOperand; break;
        case '*': result = firstOperand * secondOperand; break;
        case '/': 
            result = secondOperand !== 0 ? firstOperand / secondOperand : 'Erro';
            break;
    }

    currentInput = String(result);
    operator = null;
    firstOperand = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function allClear() {
    currentInput = '0';
    firstOperand = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

function backspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calcSqrt() {
    let val = parseFloat(currentInput);
    if (val >= 0) {
        currentInput = String(Math.sqrt(val));
        updateDisplay();
        shouldResetDisplay = true;
    } else {
        currentInput = 'Erro';
        updateDisplay();
    }
}

function percentage() {
    let val = parseFloat(currentInput);
    currentInput = String(val / 100);
    updateDisplay();
    shouldResetDisplay = true;
}

function appendOp(op) {
    // Mantido genérico caso queira expandir as funções de memória posteriormente
    console.log(`Função ${op} pressionada`);
}