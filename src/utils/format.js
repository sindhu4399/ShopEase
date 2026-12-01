export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);
}

export function titleCase(value = '') {
  const formatted = value.toLowerCase().replace(/(^|[\s-])([a-z])/g, (_, boundary, letter) => boundary + letter.toUpperCase());
  return formatted === 'Jewelery' ? 'Jewelry' : formatted;
}
