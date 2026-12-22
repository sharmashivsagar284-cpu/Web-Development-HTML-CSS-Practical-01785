// Read the two input values and check that both are valid numbers.
function getNumbers() {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    if (first === "" || second === "") {
        showResult("Please enter both numbers.");
        return null;
    }
    return [Number(first), Number(second)];
}

function showResult(value) {
    document.getElementById("result").textContent = "Result: " + value;
}

function add() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] + numbers[1]);
}

function subtract() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] - numbers[1]);
}

function multiply() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] * numbers[1]);
}

function divide() {
    const numbers = getNumbers();
    if (!numbers) return;
    if (numbers[1] === 0) {
        showResult("Cannot divide by zero.");
    } else {
        showResult(numbers[0] / numbers[1]);
    }
}

// Attach click handlers using addEventListener().
document.getElementById("add").addEventListener("click", add);
document.getElementById("subtract").addEventListener("click", subtract);
document.getElementById("multiply").addEventListener("click", multiply);
document.getElementById("divide").addEventListener("click", divide);
