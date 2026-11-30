import { getProductDetails } from './productDetails'
const catalog = [
  {
    category: 'Electronics',
    className: 'tech',
    items: [
      ['Wireless Headphones', 5499, 'Bestseller'],
      ['Bluetooth Speaker', 3299, 'Popular'],
      ['Wireless Earbuds', 4199, 'Trending'],
      ['Fast Charging Adapter', 1899, 'Everyday Essential'],
      ['USB-C Charging Cable', 699, 'Essential'],
      ['Power Bank 20000mAh', 4599, 'Popular'],
      ['Smart Watch', 6499, 'Trending'],
      ['Laptop Backpack', 2799, 'Daily Use'],
      ['Mechanical Keyboard', 5999, 'Work & Play'],
      ['Wireless Mouse', 1499, 'Essential'],
      ['Minimal Phone Case', 899, 'New Arrival', 'Nothing-inspired design'],
      ['Portable Mini Projector', 12499, 'Featured'],
    ],
  },
  {
    category: 'Fashion',
    className: 'fashion',
    items: [
      ['Classic Cotton T-Shirt', 5299, 'Everyday Essential'],
      ['Oversized Graphic T-Shirt', 5799, 'Trending'],
      ['Classic Denim Jeans', 3499, 'Popular'],
      ['Casual Hoodie', 6999, 'Bestseller'],
      ['Everyday Sweatshirt', 2499, 'Comfort'],
      ['Sports Track Suit', 3999, 'Active Style'],
      ['Cotton Kurta', 2199, 'Pakistani Pick'],
      ['Lawn Printed Suit', 3299, 'Seasonal Pick'],
      ['Classic Polo Shirt', 1899, 'Smart Casual'],
      ['Canvas Sneakers', 3799, 'Popular'],
      ['Minimalist Sports Cap', 999, 'New Arrival', 'Champion-inspired style'],
      ['Winter Puffer Jacket', 5999, 'Featured'],
    ],
  },
  {
    category: 'Beauty & Care',
    className: 'beauty',
    items: [
      ['Daily Face Cleanser', 899, 'Daily Essential'],
      ['Hydrating Face Moisturizer', 1199, 'Popular'],
      ['Vitamin C Face Serum', 1599, 'Trending'],
      ['Daily Sunscreen SPF 50', 1399, 'Bestseller'],
      ['Gentle Face Toner', 999, 'Skincare'],
      ['Lip Tint', 799, 'New Arrival', 'TIRTIR-inspired style'],
      ['Sheet Face Mask Pack', 699, 'Self Care'],
      ['Body Lotion', 1099, 'Everyday Essential'],
      ['Hair Repair Shampoo', 1299, 'Popular'],
      ['Hair Conditioner', 1299, 'Daily Care'],
      ['Skincare Travel Kit', 1799, 'Featured', 'Yunth-inspired style'],
      ['Makeup Brush Set', 1499, 'Beauty Pick'],
    ],
  },
  {
    category: 'Home & Kitchen',
    className: 'home',
    items: [
      ['Ceramic Coffee Mug', 699, 'Popular'],
      ['Stainless Steel Water Bottle', 1199, 'Everyday Essential'],
      ['Electric Kettle', 2799, 'Kitchen Essential'],
      ['Non-Stick Frying Pan', 1899, 'Popular'],
      ['Storage Container Set', 1499, 'Home Essential'],
      ['Cotton Bedsheet Set', 3299, 'Comfort'],
      ['Decorative Table Lamp', 2199, 'New Arrival'],
      ['Minimal Wall Clock', 1299, 'Home Decor'],
      ['Kitchen Knife Set', 1799, 'Kitchen Pick'],
      ['Food Storage Jars', 1999, 'Organize'],
      ['Ceramic Dinner Set', 7499, 'Featured'],
      ['Soft Cushion Covers', 899, 'Home Decor'],
    ],
  },
  {
    category: 'Grocery & Food',
    className: 'grocery',
    items: [
      ['Premium Basmati Rice 5kg', 1899, 'Pakistani Pick'],
      ['Everyday Cooking Oil 1L', 610, 'Daily Essential'],
      ['Pure Honey 500g', 999, 'Popular'],
      ['Mixed Dry Fruits 250g', 1199, 'Healthy Choice'],
      ['Premium Green Tea', 699, 'Bestseller'],
      ['Instant Coffee Jar', 899, 'Popular'],
      ['Assorted Biscuit Box', 599, 'Snack Time'],
      ['Chocolate Gift Box', 2399, 'Featured'],
      ['Spice Collection Pack', 1499, 'Pakistani Pick'],
      ['Organic Dates 500g', 899, 'Natural Pick'],
      ['Traditional Nimko Mix', 399, 'Local Favourite'],
      ['Premium Pasta Pack', 499, 'Kitchen Essential'],
    ],
  },
  {
    category: 'Sports & Outdoors',
    className: 'sports',
    items: [
      ['Yoga Exercise Mat', 1899, 'Fitness Essential'],
      ['Adjustable Dumbbells', 4999, 'Workout Pick'],
      ['Sports Water Bottle', 899, 'Everyday Essential'],
      ['Running Shoes', 4499, 'Popular'],
      ['Training T-Shirt', 1499, 'Active Style', 'Champion-inspired style'],
      ['Sports Shorts', 1799, 'Comfort'],
      ['Football', 1799, 'Team Favourite'],
      ['Badminton Racket Set', 2499, 'Popular'],
      ['Camping Backpack', 3999, 'Outdoor Pick'],
    
      ['Portable Camping Lantern', 1599, 'Adventure'],
      ['Travel Sleeping Bag', 3299, 'Featured', 'Snow Peak-inspired style'],
      ['Resistance Bands Set', 999, 'Fitness Essential'],
    ],
  },
  {
    category: 'Bags & Accessories',
    className: 'accessories',
    items: [
      ['Everyday Tote Bag', 1999, 'Popular'],
      ['Minimal Crossbody Bag', 2199, 'Trending'],
      ['Laptop Sleeve', 1199, 'Work Essential'],
      ['Travel Duffel Bag', 2799, 'Travel Pick'],
      ['Classic Wallet', 999, 'Everyday Essential'],
      ['Leather-Style Belt', 899, 'Classic'],
      ['Polarized Sunglasses', 1499, 'Summer Pick'],
      ['Minimal Card Holder', 699, 'New Arrival'],
      ['Travel Organizer Pouch', 799, 'Travel Essential'],
      ['Compact Makeup Bag', 899, 'Popular'],
      ['Canvas Shopper Bag', 1099, 'Featured'],
      ['Classic Wrist Watch', 3499, 'Timeless Style'],
    ],
  },
  {
    category: 'Books & Stationery',
    className: 'books',
    items: [
      ['Hardcover Notebook', 499, 'Study Essential'],
      ['Daily Planner', 699, 'Popular'],
      ['Premium Pen Set', 599, 'Desk Essential'],
      ['Highlighter Set', 399, 'Student Pick'],
      ['Sticky Notes Collection', 299, 'Everyday Essential'],
      ['Desk Organizer', 899, 'Work Space'],
      ['Sketchbook A4', 599, 'Creative Pick'],
      ['Colored Pencil Set', 799, 'Art Essential'],
      ['Study Flash Cards', 449, 'Learning'],
      ['Minimal Desk Calendar', 499, 'New Arrival'],
      ['Book Reading Light', 899, 'Featured'],
      ['File & Folder Set', 399, 'Office Essential'],
    ],
  },
  {
    category: 'Travel & Lifestyle',
    className: 'travel',
    items: [
      ['Travel Neck Pillow', 999, 'Travel Essential'],
      ['Luggage Organizer Set', 1499, 'Popular'],
      ['Compact Travel Umbrella', 899, 'Everyday Essential'],
      ['Reusable Coffee Cup', 799, 'Lifestyle Pick'],
      ['Insulated Travel Flask', 1299, 'Popular'],
      ['Weekend Travel Bag', 3299, 'Featured'],
     ['Passport Holder', 699, 'Travel Essential'],
      ['Portable Picnic Mat', 1199, 'Outdoor Pick'],
      ['Mini Aroma Diffuser', 1799, 'Home & Travel'],
      ['Reusable Shopping Bag', 399, 'Eco Pick'],
      ['Stainless Steel Lunch Box', 999, 'Daily Use'],
      ['Compact Travel Kit', 1499, 'New Arrival', 'Paradise City-inspired style'],
    ],
  },
  {
    category: 'Jewelry & Watches',
    className: 'jewelry',
    items: [
      ['Minimal Pendant Necklace', 1299, 'Popular'],
      ['Classic Hoop Earrings', 799, 'Everyday Style'],
      ['Pearl Bracelet', 999, 'Trending'],
      ['Minimal Ring Set', 899, 'New Arrival'],
      ['Classic Analog Watch', 2999, 'Timeless'],
      ['Stainless Steel Chain', 1199, 'Popular'],
      ['Elegant Stud Earrings', 699, 'Everyday Essential'],
      ['Charm Bracelet', 1099, 'Featured'],
      ['Minimal Cuff Bracelet', 999, 'Classic'],
      ['Decorative Jewelry Box', 1499, 'Gift Pick'],
      ['Slim Dress Watch', 3999, 'Premium Style', 'Cartier-inspired design'],
      ['Elegant Sunglasses', 1799, 'Trending', 'CELINE-inspired design'],
    ],
  },
];

export const categories = catalog.map((group) => ({
  name: group.category,
  className: group.className,
  subtitle: `Explore ${group.category.toLowerCase()}`,
}));

export const products = catalog.flatMap((group) =>
  group.items.map(([name, price, label, inspiredBy], index) => ({
    id: `${group.className}-${index + 1}`,
    name,
    category: group.category,
    price,
            image:
      group.className === 'tech' && index === 0
        ? '/images/headphone.webp'
        : group.className === 'tech' && index === 1
          ? '/images/bluetooth-speaker.jpg'
          : group.className === 'tech' && index === 2
            ? '/images/wireless-earbuds.jpg'
            : group.className === 'tech' && index === 3
            ? '/images/fast-charging-adapter.png'
            : group.className === 'tech' && index === 4
            ? '/images/usb-c-charging-cable.jpg'
            : group.className === 'tech' && index === 5
            ? '/images/power-bank-20000mah.jpg'
            : group.className === 'tech' && index === 6
            ? '/images/smart-watch.jpg'
            : group.className === 'tech' && index === 7
            ? '/images/laptop-backpack.jpg'
            : group.className === 'tech' && index === 8
            ? '/images/mechanical-keyboard.jpg'
            : group.className === 'tech' && index === 9
            ? '/images/wireless-mouse.jpg'
            : group.className === 'tech' && index === 10
            ? '/images/minimal-phone-case.jpg'
            : group.className === 'tech' && index === 11
            ? '/images/portable-mini-projector.jpg'
            : group.className === 'fashion' && index === 0
            ? '/images/classic-cotton-t-shirt.jpg'
            : group.className === 'fashion' && index === 1
            ? '/images/oversized-graphic-t-shirt.jpg'
            : group.className === 'fashion' && index === 2
           ? '/images/classic-denim-jeans.jpg'
           : group.className === 'fashion' && index === 3
            ? '/images/casual-hoodie.jpg'
            : group.className === 'fashion' && index === 4
            ? '/images/everyday-sweatshirt.jpg'
            : group.className === 'fashion' && index === 5
            ? '/images/sports-track-suit.jpg'
            : group.className === 'fashion' && index === 6
            ? '/images/cotton-kurta.jpg'
            : group.className === 'fashion' && index === 7
            ? '/images/lawn-printed-suit.jpg'
            : group.className === 'fashion' && index === 8
            ? '/images/classic-polo-shirt.jpg'
            : group.className === 'fashion' && index === 9
            ? '/images/canvas-sneakers.jpg'
            : group.className === 'fashion' && index === 10
            ? '/images/minimalist-sports-cap.jpg'
            : group.className === 'fashion' && index === 11
            ? '/images/winter-puffer-jacket.jpg'
            : group.className === 'beauty' && index === 0
            ? '/images/daily-face-cleanser.jpg'
            : group.className === 'beauty' && index === 1
  ? '/images/hydrating-face-moisturizer.jpg'
  : group.className === 'beauty' && index === 2
  ? '/images/vitamin-c-face-serum.jpg'
  : group.className === 'beauty' && index === 3
  ? '/images/daily-sunscreen-spf-50.jpg'
  : group.className === 'beauty' && index === 4
  ? '/images/gentle-face-toner.jpg'
  : group.className === 'beauty' && index === 5
  ? '/images/lip-tint.jpg'
  : group.className === 'beauty' && index === 6
  ? '/images/sheet-face-mask-pack.jpg'
  : group.className === 'beauty' && index === 7
  ? '/images/body-lotion.jpg'
  : group.className === 'beauty' && index === 8
  ? '/images/hair-repair-shampoo.jpg'
  : group.className === 'beauty' && index === 9
  ? '/images/hair-conditioner.jpg'
  : group.className === 'beauty' && index === 10
  ? '/images/skincare-travel-kit.jpg'
  : group.className === 'beauty' && index === 11
  ? '/images/makeup-brush-set.jpg'
  : group.className === 'home' && index === 0
  ? '/images/ceramic-coffee-mug.jpg'
  : group.className === 'home' && index === 1
  ? '/images/stainless-steel-water-bottle.jpg'
  : group.className === 'home' && index === 2
  ? '/images/electric-kettle.jpg'
  : group.className === 'home' && index === 3
  ? '/images/non-stick-frying-pan.jpg'
  : group.className === 'home' && index === 4
  ? '/images/storage-container-set.jpg'
  : group.className === 'home' && index === 5
  ? '/images/cotton-bedsheet-set.jpg'
  : group.className === 'home' && index === 6
  ? '/images/decorative-table-lamp.jpg'
  : group.className === 'home' && index === 7
  ? '/images/minimal-wall-clock.jpg'
  : group.className === 'home' && index === 8
? '/images/kitchen-knife-set.jpg'
: group.className === 'home' && index === 9
? '/images/food-storage-jars.jpg'
: group.className === 'home' && index === 10
? '/images/ceramic-dinner-set.jpg'
: group.className === 'home' && index === 11
? '/images/soft-cushion-covers.jpg'
: group.className === 'grocery' && index === 0
? '/images/premium-basmati-rice-5kg.jpg'
: group.className === 'grocery' && index === 1
? '/images/everyday-cooking-oil-1l.jpg'
: group.className === 'grocery' && index === 2
? '/images/pure-honey-500g.jpg'
: group.className === 'grocery' && index === 3
? '/images/mixed-dry-fruits-250g.jpg'
: group.className === 'grocery' && index === 4
? '/images/premium-green-tea.jpg'
: group.className === 'grocery' && index === 5
? '/images/instant-coffee-jar.jpg'
: group.className === 'grocery' && index === 6
? '/images/assorted-biscuit-box.jpg'
: group.className === 'grocery' && index === 7
? '/images/chocolate-gift-box.jpg'
: group.className === 'grocery' && index === 8
? '/images/spice-collection-pack.jpg'
: group.className === 'grocery' && index === 9
? '/images/organic-dates-500g.jpg'
: group.className === 'grocery' && index === 10
? '/images/traditional-nimko-mix.jpg'
: group.className === 'grocery' && index === 11
? '/images/premium-pasta-pack.jpg'
: group.className === 'sports' && index === 0
? '/images/yoga-exercise-mat.jpg'
: group.className === 'sports' && index === 1
? '/images/adjustable-dumbbells.jpg'
: group.className === 'sports' && index === 2
? '/images/sports-water-bottle.jpg'
: group.className === 'sports' && index === 3
? '/images/running-shoes.jpg'
: group.className === 'sports' && index === 4
? '/images/training-t-shirt.jpg'
: group.className === 'sports' && index === 5
? '/images/sports-shorts.jpg'
: group.className === 'sports' && index === 6
? '/images/football.jpg'
: group.className === 'sports' && index === 7
? '/images/badminton-racket-set.jpg'
: group.className === 'sports' && index === 8
? '/images/camping-backpack.jpg'
: group.className === 'sports' && index === 9
? '/images/portable-camping-lantern.jpg'
: group.className === 'sports' && index === 10
? '/images/travel-sleeping-bag.jpg'
: group.className === 'sports' && index === 11
? '/images/resistance-bands-set.jpg'
: group.className === 'accessories' && index === 0
  ? '/images/everyday-tote-bag.jpg'
  : group.className === 'accessories' && index === 1
  ? '/images/minimal-crossbody-bag.jpg'
  : group.className === 'accessories' && index === 2
  ? '/images/laptop-sleeve.jpg'
  : group.className === 'accessories' && index === 3
  ? '/images/travel-duffel-bag.jpg'
  : group.className === 'accessories' && index === 4
  ? '/images/classic-wallet.jpg'
  : group.className === 'accessories' && index === 5
  ? '/images/leather-style-belt.jpg'
  : group.className === 'accessories' && index === 6
  ? '/images/polarized-sunglasses.jpg'
  : group.className === 'accessories' && index === 7
  ? '/images/minimal-card-holder.jpg'
  : group.className === 'accessories' && index === 8
  ? '/images/travel-organizer-pouch.jpg'
  : group.className === 'accessories' && index === 9
  ? '/images/compact-makeup-bag.jpg'
  : group.className === 'accessories' && index === 10
  ? '/images/canvas-shopper-bag.jpg'
  : group.className === 'accessories' && index === 11
  ? '/images/classic-wrist-watch.jpg'
 : group.className === 'books' && index === 0
  ? '/images/hardcover-notebook.jpg'
  : group.className === 'books' && index === 1
  ? '/images/daily-planner.jpg'
  : group.className === 'books' && index === 2
  ? '/images/premium-pen-set.jpg'
  : group.className === 'books' && index === 3
  ? '/images/highlighter-set.jpg'
  : group.className === 'books' && index === 4
  ? '/images/sticky-notes-collection.jpg'
  : group.className === 'books' && index === 5
  ? '/images/desk-organizer.jpg'
  : group.className === 'books' && index === 6
  ? '/images/sketchbook-a4.jpg'
  : group.className === 'books' && index === 7
  ? '/images/colored-pencil-set.jpg'
  : group.className === 'books' && index === 8
  ? '/images/study-flash-cards.jpg'
  : group.className === 'books' && index === 9
  ? '/images/minimal-desk-calendar.jpg'
  : group.className === 'books' && index === 10
  ? '/images/book-reading-light.jpg'
  : group.className === 'books' && index === 11
  ? '/images/file-folder-set.jpg'
  : group.className === 'travel' && index === 0
  ? '/images/travel-neck-pillow.jpg'
  : group.className === 'travel' && index === 1
  ? '/images/luggage-organizer-set.jpg'
  : group.className === 'travel' && index === 2
  ? '/images/compact-travel-umbrella.jpg'
  : group.className === 'travel' && index === 3
  ? '/images/reusable-coffee-cup.jpg'
  : group.className === 'travel' && index === 4
  ? '/images/insulated-travel-flask.jpg'
  : group.className === 'travel' && index === 5
  ? '/images/weekend-travel-bag.jpg'
  : group.className === 'travel' && index === 6
  ? '/images/passport-holder.jpg'
  : group.className === 'travel' && index === 7
  ? '/images/portable-picnic-mat.jpg'
  : group.className === 'travel' && index === 8
  ? '/images/mini-aroma-diffuser.jpg'
  : group.className === 'travel' && index === 9
  ? '/images/reusable-shopping-bag.jpg'
  : group.className === 'travel' && index === 10
  ? '/images/stainless-steel-lunch-box.jpg'
  : group.className === 'travel' && index === 11
  ? '/images/compact-travel-kit.jpg'
  : group.className === 'jewelry' && index === 0
  ? '/images/minimal-pendant-necklace.jpg'
  : group.className === 'jewelry' && index === 1
  ? '/images/classic-hoop-earrings.jpg'
  : group.className === 'jewelry' && index === 2
  ? '/images/pearl-bracelet.jpg'
  : group.className === 'jewelry' && index === 3
  ? '/images/minimal-ring-set.jpg'
  : group.className === 'jewelry' && index === 4
  ? '/images/classic-analog-watch.jpg'
  : group.className === 'jewelry' && index === 5
  ? '/images/stainless-steel-chain.jpg'
  : group.className === 'jewelry' && index === 6
  ? '/images/elegant-stud-earrings.jpg'
  : group.className === 'jewelry' && index === 7
  ? '/images/charm-bracelet.jpg'
  : group.className === 'jewelry' && index === 8
  ? '/images/minimal-cuff-bracelet.jpg'
  : group.className === 'jewelry' && index === 9
  ? '/images/decorative-jewelry-box.jpg'
  : group.className === 'jewelry' && index === 10
  ? '/images/slim-dress-watch.jpg'
  : group.className === 'jewelry' && index === 11
  ? '/images/elegant-sunglasses.jpg'
            : `https://picsum.photos/seed/shopease-${group.className}-${index + 1}/600/600`,
    imageKeyword: name,
    label,
    inspiredBy: inspiredBy || null,
    imageKeyword: name,
details: getProductDetails(group.category, name),
  }))
);
