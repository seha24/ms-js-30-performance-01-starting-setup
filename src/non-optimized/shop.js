import { initProducts, addProduct } from './product-management.js';

const addProductForm = document.getElementById('new-product');

initProducts();

addProductForm.addEventListener('submit', addProduct);
