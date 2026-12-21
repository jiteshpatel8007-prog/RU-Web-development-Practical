// Separate arithmetic functions
function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  if (b === 0) {
    return { error: "Cannot divide by zero. Enter a non-zero second number." };
  }
  return { value: a / b };
}

// DOM references
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const resultExpr = document.getElementById("resultExpr");
const resultValue = document.getElementById("resultValue");
const historyList = document.getElementById("historyList");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearInputsBtn = document.getElementById("clearInputsBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const historyEntries = [];

function formatNumber(val) {
  if (!Number.isFinite(val)) return String(val);
  return Number(val.toFixed(8)).toString();
}

function showError(message, exprText = "Invalid Input") {
  resultBox.classList.add("error");
  resultExpr.textContent = exprText;
  resultValue.textContent = message;
}

function showResult(exprText, value) {
  const formatted = formatNumber(value);
  resultBox.classList.remove("error");
  resultExpr.textContent = exprText;
  resultValue.textContent = formatted;
  addToHistory(exprText, formatted);
}

function addToHistory(exprText, formattedResult) {
  historyEntries.unshift({ expr: exprText, ans: formattedResult });
  if (historyEntries.length > 20) {
    historyEntries.pop();
  }
  renderHistory();
}

function renderHistory() {
  if (historyEntries.length === 0) {
    historyList.innerHTML =
      '<li class="empty-state">No calculations yet. Click any operation to log history.</li>';
    return;
  }

  historyList.innerHTML = "";
  historyEntries.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history-item";

    const exprSpan = document.createElement("span");
    exprSpan.className = "expr";
    exprSpan.textContent = item.expr;

    const ansSpan = document.createElement("span");
    ansSpan.className = "ans";
    ansSpan.textContent = `= ${item.ans}`;

    li.appendChild(exprSpan);
    li.appendChild(ansSpan);

    li.addEventListener("click", () => {
      num1Input.value = item.ans;
      num1Input.focus();
    });

    historyList.appendChild(li);
  });
}

function readInputs() {
  const rawA = num1Input.value.trim();
  const rawB = num2Input.value.trim();

  if (rawA === "" || rawB === "") {
    return { error: "Please enter both numbers first." };
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return { error: "Please enter valid numeric values." };
  }

  return { a, b };
}

// Event listeners using addEventListener()
addBtn.addEventListener("click", () => {
  const parsed = readInputs();
  if (parsed.error) return showError(parsed.error);
  const res = addNumbers(parsed.a, parsed.b);
  showResult(`${parsed.a} + ${parsed.b}`, res);
});

subBtn.addEventListener("click", () => {
  const parsed = readInputs();
  if (parsed.error) return showError(parsed.error);
  const res = subtractNumbers(parsed.a, parsed.b);
  showResult(`${parsed.a} − ${parsed.b}`, res);
});

mulBtn.addEventListener("click", () => {
  const parsed = readInputs();
  if (parsed.error) return showError(parsed.error);
  const res = multiplyNumbers(parsed.a, parsed.b);
  showResult(`${parsed.a} × ${parsed.b}`, res);
});

divBtn.addEventListener("click", () => {
  const parsed = readInputs();
  if (parsed.error) return showError(parsed.error);
  const res = divideNumbers(parsed.a, parsed.b);
  if (res.error) {
    return showError(res.error, `${parsed.a} ÷ ${parsed.b}`);
  }
  showResult(`${parsed.a} ÷ ${parsed.b}`, res.value);
});

clearInputsBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  resultBox.classList.remove("error");
  resultExpr.textContent = "Waiting for input...";
  resultValue.textContent = "0";
  num1Input.focus();
});

clearHistoryBtn.addEventListener("click", () => {
  historyEntries.length = 0;
  renderHistory();
});
