import { isValidProduct } from '../utils/product.js';

const API_URL = (import.meta.env.VITE_PRODUCTS_API_URL || 'https://fakestoreapi.com/products').replace(/\/+$/, '');

async function parseJson(response, message) {
  try {
    return await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error(message);
    throw error;
  }
}

export async function getProducts(signal) {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`We couldn't load products (server returned ${response.status}).`);
  }
  const products = await parseJson(response, 'The product catalog returned an unreadable response. Please try again.');
  if (!Array.isArray(products) || products.length === 0) {
    throw new Error('No products are available right now. Please try again shortly.');
  }
  if (!products.every(isValidProduct)) {
    throw new Error('The product catalog returned incomplete product data. Please try again.');
  }
  return products;
}

export async function getProduct(id, signal) {
  const response = await fetch(`${API_URL}/${id}`, { signal });
  if (!response.ok) {
    throw new Error(`We couldn't load this product (server returned ${response.status}).`);
  }
  const product = await parseJson(response, 'This product returned an unreadable response. Please try again.');
  if (!isValidProduct(product)) {
    throw new Error('This product is not available right now.');
  }
  return product;
}
