document.addEventListener("DOMContentLoaded", function () {

  const destinations = document.querySelectorAll(".destination");
  const activities = document.querySelectorAll(".activity");
  const totalDisplay = document.getElementById("total");
  const confirmBtn = document.getElementById("confirmBtn");

  function calculateBudget() {
    let total = 0;

    destinations.forEach(d => {
      if (d.checked) {
        total += Number(d.value);
      }
    });

    activities.forEach(a => {
      if (a.checked) {
        total += Number(a.value);
      }
    });

    totalDisplay.textContent = total;
  }

  // Event listeners
  destinations.forEach(d => {
    d.addEventListener("change", calculateBudget);
  });

  activities.forEach(a => {
    a.addEventListener("change", calculateBudget);
  });

  // Date validation
  confirmBtn.addEventListener("click", function () {
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    if (!start || !end) {
      alert("Please select both dates!");
      return;
    }

    if (new Date(start) > new Date(end)) {
      alert("End date must be after start date!");
    } else {
      alert("Trip Planned Successfully!");
    }
  });

});


const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function () {

  document.querySelectorAll(".destination").forEach(d => d.checked = false);

  document.querySelectorAll(".activity").forEach(a => a.checked = false);

  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";

  document.getElementById("total").textContent = "0";

});