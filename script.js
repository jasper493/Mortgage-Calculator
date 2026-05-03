const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");

const monthlyEl = document.getElementById("monthly");
const totalEl = document.getElementById("total");

const result = document.getElementById("result");
const emptyState = document.getElementById("emptyState");

calculateBtn.addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const years = parseFloat(document.getElementById("years").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const type = document.querySelector("input[name='type']:checked").value;

  if (!amount || !years || !rate) return;

  const monthlyRate = rate / 100 / 12;
  const payments = years * 12;

  let monthly;

  if (type === "repayment") {
    // Mortgage formula
    monthly =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, payments)) /
      (Math.pow(1 + monthlyRate, payments) - 1);
  } else {
    // Interest only
    monthly = amount * monthlyRate;
  }

  const total = monthly * payments;

  monthlyEl.textContent = `£${monthly.toFixed(2)}`;
  totalEl.textContent = `£${total.toFixed(2)}`;

  emptyState.classList.add("hidden");
  result.classList.remove("hidden");
});

clearBtn.addEventListener("click", () => {
  document.getElementById("amount").value = "";
  document.getElementById("years").value = "";
  document.getElementById("rate").value = "";

  result.classList.add("hidden");
  emptyState.classList.remove("hidden");
});