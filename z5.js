const output = document.getElementById("output");

document.addEventListener("keydown", function(event) {
    if (event.key.length === 1) {
        output.textContent += event.key.toUpperCase();
    }

    if (event.key === "Backspace") {
        output.textContent = output.textContent.slice(0, -1);
    }
});