
const fashionSizes = ['S', 'M', 'L', 'XL', 'XXL']
const shoeSizes = ['39', '40', '41', '42', '43', '44']
const ringSizes = ['6', '7', '8', '9']

const colorOptions = {
  Electronics: ['Black', 'White', 'Silver', 'Blue'],
  Fashion: ['Black', 'White', 'Blue', 'Grey', 'Beige'],
  'Beauty & Care': ['Original', 'Pink', 'Natural'],
  'Home & Kitchen': ['White', 'Black', 'Silver', 'Cream'],
  'Grocery & Food': ['Standard Pack'],
  'Sports & Outdoors': ['Black', 'Blue', 'Red', 'Grey'],
  'Bags & Accessories': ['Black', 'Brown', 'Beige', 'Navy Blue'],
  'Books & Stationery': ['Black', 'Blue', 'Pink', 'Multicolor'],
  'Travel & Lifestyle': ['Black', 'Grey', 'Blue', 'Green'],
  'Jewelry & Watches': ['Gold', 'Silver', 'Rose Gold', 'Black'],
}

const descriptions = {
  Electronics: 'A practical electronic accessory designed for everyday use.',
  Fashion: 'A comfortable and versatile style for everyday wear.',
  'Beauty & Care': 'A personal care product for your everyday routine.',
  'Home & Kitchen': 'A useful addition to your home and daily routine.',
  'Grocery & Food': 'A convenient grocery essential for your kitchen.',
  'Sports & Outdoors': 'A useful product for fitness, sports and outdoor activities.',
  'Bags & Accessories': 'A practical accessory for everyday use and travel.',
  'Books & Stationery': 'A useful stationery essential for study, work and creativity.',
  'Travel & Lifestyle': 'A convenient companion for travel and everyday lifestyle.',
  'Jewelry & Watches': 'A stylish accessory for everyday use and special occasions.',
}

function getSizes(category, name) {
  if (category === 'Fashion') {
    if (name.toLowerCase().includes('sneakers')) return shoeSizes
    return fashionSizes
  }

  if (category === 'Sports & Outdoors') {
    if (name.toLowerCase().includes('shoes')) return shoeSizes
    if (name.toLowerCase().includes('t-shirt') || name.toLowerCase().includes('shorts')) {
      return fashionSizes
    }
  }

  if (category === 'Jewelry & Watches' && name.toLowerCase().includes('ring')) {
    return ringSizes
  }

  return []
}

export function getProductDetails(category, name) {
  const sizes = getSizes(category, name)
  const colors = colorOptions[category] || ['Standard']

  return {
    description: descriptions[category] || 'A useful everyday product.',
    colors,
    sizes,
    specifications: [
      { label: 'Category', value: category },
      { label: 'Product', value: name },
      { label: 'Options', value: 'Sample selectable variants' },
    ],
  }
}
