import { products } from './products.js';
import { renderProducts } from './rendering.js';

function addProduct(event) {
  event.preventDefault();

  import('./product-management.js').then((mod) => {
    mod.addProduct(event);
  });
}

function deleteProduct(productId) {
  import('./product-management.js').then((mod) => {
    mod.deleteProduct(productId);
  });
}

function initProducts() {
  renderProducts(products, deleteProduct);
}

const addProductForm = document.getElementById('new-product');

initProducts();

addProductForm.addEventListener('submit', addProduct);
