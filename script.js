const form = document.getElementById("procurementForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Inputs
  const itemName = document.getElementById("itemName");
  const quantity = document.getElementById("quantity");
  const budget = document.getElementById("budget");
  const supplier = document.getElementById("supplier");

  // Error fields
  const itemError = document.getElementById("itemError");
  const quantityError = document.getElementById("quantityError");
  const budgetError = document.getElementById("budgetError");
  const supplierError = document.getElementById("supplierError");

  const successMessage = document.getElementById("successMessage");

  // Reset
  [itemName, quantity, budget, supplier].forEach(el => el.classList.remove("error-border"));
  [itemError, quantityError, budgetError, supplierError].forEach(el => el.textContent = "");
  successMessage.textContent = "";

  let hasError = false;

  // Error Simulation Rules

  if (itemName.value.trim() === "") {
    itemError.textContent = "Item name is required.";
    itemName.classList.add("error-border");
    hasError = true;
  }

  if (quantity.value <= 0 || quantity.value > 1000) {
    quantityError.textContent = "Quantity must be between 1 and 1000.";
    quantity.classList.add("error-border");
    hasError = true;
  }

  if (budget.value < 100) {
    budgetError.textContent = "Minimum budget is $100.";
    budget.classList.add("error-border");
    hasError = true;
  }

  if (supplier.value === "") {
    supplierError.textContent = "Please select a supplier.";
    supplier.classList.add("error-border");
    hasError = true;
  }

  if (!hasError) {
    successMessage.textContent = "Procurement request submitted successfully.";
    form.reset();
  }
});
