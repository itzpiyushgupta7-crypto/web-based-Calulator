const display = document.getElementById("answerarea");
const buttons = document.querySelectorAll("button");

let expression = "";

function setDisplay(value) {
    display.value = value;
}

function appendValue(value) {
    expression += value;
    setDisplay(expression);
}

function clearDisplay() {
    expression = "";
    setDisplay("");
}

function evaluateExpression() {
    if (!expression) {
        return;
    }

    // Allow only calculator-safe characters before evaluation.
    const safePattern = /^[0-9+\-*/%.^\s]+$/;
    if (!safePattern.test(expression)) {
        setDisplay("Error");
        expression = "";
        return;
    }

    try {
        const jsExpression = expression.replace(/\^/g, "**");
        const result = Function(`"use strict"; return (${jsExpression});`)();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        expression = String(result);
        setDisplay(expression);
    } catch (error) {
        setDisplay("Error");
        expression = "";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (value === "C") {
            clearDisplay();
            return;
        }

        if (value === "=") {
            evaluateExpression();
            return;
        }

        appendValue(value);
    });
});

clearDisplay();
