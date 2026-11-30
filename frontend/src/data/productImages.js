
const API_URL = "https://dummyjson.com/products?limit=0";

export async function fetchProductImages() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to load product images");
    }

    const data = await response.json();

    return data.products || [];
  } catch (error) {
    console.error("Product image loading error:", error);
    return [];
  }
}

export function findProductImage(product, apiProducts) {
  if (!product || !product.name || !Array.isArray(apiProducts)) {
    return null;
  }

  const name = product.name
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "");

  const keywords = name
    .split(" ")
    .filter(word => word.length > 2);

  let bestMatch = null;
  let bestScore = 0;

  apiProducts.forEach(item => {
    if (!item.title || !item.thumbnail) {
      return;
    }

    const title = item.title.toLowerCase();

    const matches = keywords.filter(word =>
      title.includes(word)
    ).length;

    const score = matches / Math.max(keywords.length, 1);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  });

  if (bestScore >= 0.5 && bestMatch) {
    return bestMatch.thumbnail;
  }

  return null;
}
