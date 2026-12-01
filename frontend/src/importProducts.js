
import { products } from './data/products.js';

const output = document.getElementById('result');

async function importProducts() {
  try {
    output.textContent = `Found ${products.length} products. Checking database...`;

    const check = await fetch('http://localhost:5000/api/products');
    const existing = await check.json();

    if (!check.ok) throw new Error('Database check failed.');

    if (existing.count > 0) {
      output.textContent = `Database already has ${existing.count} products. Import cancelled to prevent duplicates.`;
      return;
    }

    const response = await fetch('http://localhost:5000/api/products/bulk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products })
    });

    const result = await response.json();

    if (!response.ok) throw new Error(result.message || 'Import failed');

    output.textContent = `${result.message}\nImported: ${result.count}`;
  } catch (error) {
    output.textContent = 'ERROR: ' + error.message;
  }
}

importProducts();
