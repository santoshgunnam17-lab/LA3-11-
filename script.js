// Function to calculate Simple Interest
function calculateSI(p, r, t) {
    return (p * r * t) / 100;
}

// Function to handle input and display
function displaySI() {
    var p = parseFloat(document.getElementById("p").value);
    var r = parseFloat(document.getElementById("r").value);
    var t = parseFloat(document.getElementById("t").value);

    var result = calculateSI(p, r, t);

    document.getElementById("result").innerHTML = "Simple Interest: " + result;
}