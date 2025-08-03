let display = document.getElementById("display");
let expression = "";

function press(value) {
  if (display.innerText === "0" || display.innerText === "Error") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
  expression += value;
}

function calculate() {
  try {
    let result = eval(expression);
    display.innerText = result;
    expression = result.toString();
  } catch {
    display.innerText = "Error";
    expression = "";
  }
}

function clearDisplay() {
  display.innerText = "0";
  expression = "";
}

document.addEventListener("keydown", (e) => {
  const validKeys = "0123456789/*-+.";
  if (validKeys.includes(e.key)) {
    press(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    display.innerText = display.innerText.slice(0, -1) || "0";
  } else if (e.key.toLowerCase() === "c") {
    clearDisplay();
  }
});
