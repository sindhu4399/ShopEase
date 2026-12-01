export const MAX_DEMO_STOCK = 10;

export function getAvailableQuantity(product) {
  const stock = product?.stock;
  return Number.isSafeInteger(stock) && stock >= 0 ? stock : MAX_DEMO_STOCK;
}
