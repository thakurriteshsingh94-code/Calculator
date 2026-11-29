// Get the display element
let display = document.getElementById("display");

// Function to add value to display
function appendValue(value) {
    display.value += value;
}

// Function to clear display
function clearDisplay() {
    display.value = "";
}

// Function to delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculate() {
    try {
        display.value = eval(display.value); // Simple calculation
    } catch {
        display.value = "Error"; // If invalid input
    }
}