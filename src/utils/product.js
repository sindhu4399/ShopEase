export function isValidProduct(product) {
  return Boolean(
    product &&
    typeof product === 'object' &&
    !Array.isArray(product) &&
    ((typeof product.id === 'string' && product.id.trim()) || (typeof product.id === 'number' && Number.isFinite(product.id))) &&
    typeof product.title === 'string' &&
    product.title.trim() &&
    typeof product.price === 'number' &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    typeof product.category === 'string' &&
    product.category.trim() &&
    typeof product.description === 'string' &&
    typeof product.image === 'string' &&
    product.image.trim() &&
    (product.rating == null || (
      typeof product.rating === 'object' &&
      Number.isFinite(product.rating.rate) &&
      product.rating.rate >= 0 &&
      product.rating.rate <= 5 &&
      Number.isFinite(product.rating.count) &&
      product.rating.count >= 0
    ))
  );
}
