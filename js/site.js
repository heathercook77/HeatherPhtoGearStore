document.addEventListener("DOMContentLoaded", () => {
  // Enable Bootstrap tooltips anywhere they're used (index.html product images).
  const tooltipTriggers = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggers.forEach(el => new bootstrap.Tooltip(el));

  // Flatpickr datepicker for the credit-card expiration field (checkout.html).
  const ccExp = document.querySelector("#ccExp");
  if (ccExp) {
    flatpickr(ccExp, {
      dateFormat: "m/d/Y",
      allowInput: true,
      minDate: "today"
    });
  }
});
