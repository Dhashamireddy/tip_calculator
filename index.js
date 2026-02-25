function Calculate() {
    let bill = document.getElementById("billAmount").value;
    let tip = document.getElementById("tipPercentage").value;
    let result = document.getElementById("result");
    let cal = ((1+tip / 100) * bill);
    result.textContent = cal;
}
