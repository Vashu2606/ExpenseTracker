export function formatINR(amount) {
  try {
    return amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
  } catch (e) {
    // fallback
    return '₹' + Number(amount).toFixed(2)
  }
}
