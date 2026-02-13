/**
 * العربية للصرافة - Exchange Rates & Currency Converter
 * Handles: Display rates, populate dropdown, currency conversion
 */

// Exchange rates (YER)
const exchangeRates = {
  SAR: { buy: 410, sell: 413, name: "ريال سعودي", symbol: "ر.س" },
  USD: { buy: 1558, sell: 1569, name: "دولار أمريكي", symbol: "$" },
};

// Currency names in Arabic
const currencyNames = {
  SAR: "ريال سعودي",
  USD: "دولار أمريكي",
};

// =====================================================
// Initialize Exchange Rates
// =====================================================
function initExchangeRates() {
  populateRatesTable();
  populateCurrencyDropdown();
  initConverter();
}

// Populate the rates table
function populateRatesTable() {
  const tbody = document.getElementById("rates-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  Object.keys(exchangeRates).forEach((currency) => {
    const rate = exchangeRates[currency];
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>
                <strong>${currency}</strong>
                <div class="currency-name">${currencyNames[currency] || rate.name}</div>
            </td>
            <td class="rate-buy">${rate.buy.toLocaleString("en-US")}</td>
            <td class="rate-sell">${rate.sell.toLocaleString("en-US")}</td>
        `;
    tbody.appendChild(row);
  });
}

// Populate the currency dropdown
function populateCurrencyDropdown() {
  const select = document.getElementById("converter-currency");
  if (!select) return;

  // Keep the first option
  select.innerHTML = '<option value="">اختر العملة</option>';

  Object.keys(exchangeRates).forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency;
    option.textContent = `${currency} - ${currencyNames[currency] || exchangeRates[currency].name}`;
    select.appendChild(option);
  });
}

// =====================================================
// Currency Converter
// =====================================================
function initConverter() {
  const form = document.getElementById("converter-form");
  const currencySelect = document.getElementById("converter-currency");
  const amountInput = document.getElementById("converter-amount");
  const typeRadios = document.querySelectorAll('input[name="converter-type"]');

  if (!form) return;

  // Set default radio
  const buyRadio = document.querySelector('input[value="buy"]');
  if (buyRadio) buyRadio.checked = true;

  // Add event listeners
  currencySelect.addEventListener("change", calculateConversion);
  amountInput.addEventListener("input", calculateConversion);

  typeRadios.forEach((radio) => {
    radio.addEventListener("change", calculateConversion);
  });
}

function calculateConversion() {
  const currencySelect = document.getElementById("converter-currency");
  const amountInput = document.getElementById("converter-amount");
  const resultValue = document.querySelector("#converter-result .result-value");
  const rateUsed = document.getElementById("converter-rate-used");
  const errorDiv = document.getElementById("converter-error");

  const currency = currencySelect.value;
  const amount = parseFloat(amountInput.value);
  const type = document.querySelector(
    'input[name="converter-type"]:checked',
  )?.value;

  // Clear previous results
  if (errorDiv) errorDiv.textContent = "";
  if (amountInput) amountInput.classList.remove("error");

  // Validation
  if (!currency) {
    if (resultValue) resultValue.textContent = "-";
    if (rateUsed) rateUsed.textContent = "";
    return;
  }

  if (!type) {
    if (resultValue) resultValue.textContent = "-";
    if (rateUsed) rateUsed.textContent = "";
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    if (errorDiv) errorDiv.textContent = "الرجاء إدخال مبلغ صحيح";
    if (amountInput) amountInput.classList.add("error");
    if (resultValue) resultValue.textContent = "-";
    if (rateUsed) rateUsed.textContent = "";
    return;
  }

  // Get the rate
  const rate = exchangeRates[currency];
  if (!rate) return;

  // Calculate
  let result;
  let rateUsedValue;

  if (type === "buy") {
    // Buy: Customer buys currency, we sell YER
    result = amount * rate.buy;
    rateUsedValue = rate.buy;
  } else {
    // Sell: Customer sells currency, we buy YER
    result = amount * rate.sell;
    rateUsedValue = rate.sell;
  }

  // Display result - English digits
  if (resultValue) {
    resultValue.textContent = result.toLocaleString("en-US") + " ر.ي";
  }

  if (rateUsed) {
    rateUsed.innerHTML = `السعر المستخدم: ${rateUsedValue.toLocaleString("en-US")} ر.ي لكل ${currency}`;
  }
}

// =====================================================
// Initialize on Page Load
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  initExchangeRates();
});
