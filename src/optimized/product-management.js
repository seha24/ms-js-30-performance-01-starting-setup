import { updateProducts } from './rendering.js';
import { products } from './products.js';

export function deleteProduct(prodId) {
  const deleteProductIndex = products.findIndex((prod) => prod.id === prodId);
  const deletedProduct = products[deleteProductIndex];
  products.splice(deleteProductIndex, 1);
  updateProducts(deletedProduct, prodId, deleteProduct, false);
}

export function addProduct(event) {
  // event.preventDefault();
  const titleEl = document.querySelector('#new-product #title');
  const priceEl = document.querySelector('#new-product #price');

  const title = titleEl.value;
  const price = priceEl.value;

  if (title.trim().length === 0 || price.trim().length === 0 || +price < 0) {
    alert('Please enter some valid input values for title and price.');
    return;
  }

  const newProduct = {
    id: new Date().toString(),
    title: title,
    price: price,
  };

  products.unshift(newProduct);
  updateProducts(newProduct, newProduct.id, deleteProduct, true);
}
