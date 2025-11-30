// Grab elements
const totalAmountInput = document.getElementById("totalAmount");
const peopleCountInput = document.getElementById("peopleCount");
const extraTypeSelect = document.getElementById("extraType");
const extraValueInput = document.getElementById("extraValue");
const upiNameInput = document.getElementById("upiName");

const splitBtn = document.getElementById("splitBtn");
const errorEl = document.getElementById("error");

const resultBox = document.getElementById("result");
const perPersonEl = document.getElementById("perPerson");
const totalWithExtraEl = document.getElementById("totalWithExtra");
const messageBox = document.getElementById("messageBox");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

// Reset result when inputs change
function resetResult() {
  errorEl.textContent = "";
  copyStatus.textContent = "";
  resultBox.classList.add("hidden");
}

[totalAmountInput, peopleCountInput, extraTypeSelect, extraValueInput, upiNameInput]
  .forEach(el => el.addEventListener("input", resetResult));

splitBtn.addEventListener("click", () => {
  resetResult();

  const totalAmount = parseFloat(totalAmountInput.value);
  const peopleCount = parseInt(peopleCountInput.value, 10);
  const extraType = extraTypeSelect.value;
  const extraValue = parseFloat(extraValueInput.value);
  const upiName = upiNameInput.value.trim();

  // Basic validation
  if (isNaN(totalAmount) || totalAmount <= 0) {
    errorEl.textContent = "Please enter a valid total amount.";
    return;
  }

  if (isNaN(peopleCount) || peopleCount <= 0) {
    errorEl.textContent = "Please enter a valid number of people.";
    return;
  }

  let extraAmount = 0;

  if (extraType === "fixed") {
    if (!isNaN(extraValue) && extraValue > 0) {
      extraAmount = extraValue;
    }
  } else if (extraType === "percent") {
    if (!isNaN(extraValue) && extraValue > 0) {
      extraAmount = (totalAmount * extraValue) / 100;
    }
  }

  const finalTotal = totalAmount + extraAmount;
  const perPerson = finalTotal / peopleCount;

  const perPersonRounded = perPerson.toFixed(2);
  const finalTotalRounded = finalTotal.toFixed(2);

  perPersonEl.textContent = `Each person should pay: ₹${perPersonRounded}`;
  totalWithExtraEl.textContent = `Total (including extra): ₹${finalTotalRounded}`;

  const namePart = upiName ? ` to ${upiName}` : "";
  const message =
    `Hey! Each person should pay ₹${perPersonRounded}${namePart} via UPI. ` +
    `Total bill (including extra): ₹${finalTotalRounded}.`;

  messageBox.value = message;

  resultBox.classList.remove("hidden");
});

copyBtn.addEventListener("click", async () => {
  copyStatus.textContent = "";

  if (!messageBox.value.trim()) {
    copyStatus.textContent = "Nothing to copy yet. Calculate first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(messageBox.value);
    copyStatus.textContent = "Copied to clipboard ✅";
  } catch (err) {
    copyStatus.textContent = "Could not copy automatically. Please copy manually.";
  }
});
