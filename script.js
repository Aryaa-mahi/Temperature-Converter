document.getElementById("convertBtn").addEventListener("click", function() {
  const tempInput = document.getElementById("temp").value;
  const unit = document.getElementById("unit").value;
  const result = document.getElementById("result");

  if (tempInput === "" || isNaN(tempInput)) {
    result.textContent = "Please enter a valid number";
    result.style.color = "red";
    return;
  }

  let convertedTemp;
  if (unit === "fahrenheit") {
    convertedTemp = ((tempInput - 32) * 5) / 9;
    result.textContent = `${convertedTemp.toFixed(2)} °C`;
  } else {
    convertedTemp = (tempInput * 9) / 5 + 32;
    result.textContent = `${convertedTemp.toFixed(2)} °F`;
  }

  result.style.color = "#1a73e8";
});
