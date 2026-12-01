
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { categories, products as localProducts } from './data/products'

const formatPrice = price =>
  `Rs. ${Number(price).toLocaleString('en-PK')}`

const colorOptions = ['Black', 'White', 'Navy Blue', 'Red', 'Pink', 'Green']

const colorCodes = {
  Black: '#222222',
  White: '#f4f4f4',
  'Navy Blue': '#243b70',
  Red: '#dc3545',
  Pink: '#f2a7bd',
  Green: '#39845b',
  Blue: '#3979c5',
  Beige: '#d8c3a5',
  Brown: '#805333',
  Silver: '#bfc5cc',
  Gold: '#d5ad43',
  Purple: '#8b5cf6'
}

const categoryIcons = {
  Electronics: '📱',
  Fashion: '👕',
  'Beauty & Care': '✨',
  'Home & Kitchen': '🏠',
  'Grocery & Food': '🛒',
  'Sports & Outdoors': '⚽',
  'Bags & Accessories': '🎒',
  'Books & Stationery': '📚',
  'Travel & Lifestyle': '✈️',
  'Jewelry & Watches': '⌚'
}

function App() {
  const [products, setProducts] = useState(localProducts)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(12)
  const [sortBy, setSortBy] = useState('featured')
  const [maxPrice, setMaxPrice] = useState('')

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopease-cart')) || []
    } catch {
      return []
    }
  })

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopease-wishlist')) || []
    } catch {
      return []
    }
  })

  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState(null)

  const [shipping, setShipping] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')

  useEffect(() => {
    let cancelled = false

    async function loadProducts() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`
        )
        if (!response.ok) throw new Error(`API request failed (${response.status})`)

        const data = await response.json()
        if (!data.success || !Array.isArray(data.products) || data.products.length === 0) {
          throw new Error('The API did not return a product list.')
        }

        const localByName = new Map(
          localProducts.map(product => [product.name.trim().toLowerCase(), product])
        )
        const apiProducts = data.products.map(item => {
          const local = localByName.get(String(item.name || '').trim().toLowerCase())
          return {
            ...local,
            ...item,
            id: String(item._id || item.id || local?.id || item.name),
            price: Number(item.price ?? local?.price ?? 0),
            image: item.image || local?.image || '',
            label: item.label || local?.label || '',
            details: local?.details || {
              description: item.description || 'Product information will be updated soon.',
              colors: colorOptions,
              sizes: []
            }
          }
        })

        if (!cancelled) {
          setProducts(apiProducts)
        }
      } catch (error) {
        console.warn('ShopEase is using its local catalogue:', error.message)
      }
    }

    loadProducts()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    localStorage.setItem('shopease-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('shopease-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const search = searchTerm.toLowerCase()

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory

      const matchesPrice =
        maxPrice === '' || Number(product.price) <= Number(maxPrice)

      return matchesSearch && matchesCategory && matchesPrice
    })

    if (sortBy === 'low') {
      result = [...result].sort((a, b) => a.price - b.price)
    }

    if (sortBy === 'high') {
      result = [...result].sort((a, b) => b.price - a.price)
    }

    if (sortBy === 'name') {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      )
    }

    return result
  }, [searchTerm, selectedCategory, maxPrice, sortBy])

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0
  )

  const deliveryFee = subtotal === 0 || subtotal >= 5000 ? 0 : 250
  const grandTotal = subtotal + deliveryFee

  const flashProducts = products.slice(0, 6)
  const recommendedProducts = products.slice(30, 42)

  const chooseCategory = category => {
    setSelectedCategory(category)
    setVisibleCount(12)

    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('All')
    setMaxPrice('')
    setSortBy('featured')
    setVisibleCount(12)
  }

  const openProduct = product => {
    const colors = product.details?.colors || colorOptions
    const sizes = product.details?.sizes || []

    setSelectedProduct(product)
    setSelectedColor(colors[0] || 'Standard')
    setSelectedSize(sizes[0] || '')
    setQuantity(1)
  }

  const closeProduct = () => setSelectedProduct(null)

  const toggleWishlist = product => {
    setWishlist(previous =>
      previous.some(item => item.id === product.id)
        ? previous.filter(item => item.id !== product.id)
        : [...previous, product]
    )
  }

  const isWishlisted = product =>
    wishlist.some(item => item.id === product.id)

  const addItemToCart = (product, color, size, qty) => {
    const cartKey = `${product.id}-${color}-${size || 'standard'}`

    setCart(previous => {
      const existing = previous.find(item => item.cartKey === cartKey)

      if (existing) {
        return previous.map(item =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + qty }
            : item
        )
      }

      return [
        ...previous,
        { cartKey, product, color, size, quantity: qty }
      ]
    })
  }

  const addToCart = () => {
    if (!selectedProduct) return

    addItemToCart(
      selectedProduct,
      selectedColor,
      selectedSize,
      quantity
    )

    setSelectedProduct(null)
    setShowCart(true)
  }

  const buyNow = () => {
    if (!selectedProduct) return

    addItemToCart(
      selectedProduct,
      selectedColor,
      selectedSize,
      quantity
    )

    setSelectedProduct(null)
    setShowCheckout(true)
  }

  const updateCartQuantity = (cartKey, amount) => {
    setCart(previous =>
      previous.map(item =>
        item.cartKey === cartKey
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    )
  }

  const removeFromCart = cartKey => {
    setCart(previous => previous.filter(item => item.cartKey !== cartKey))
  }

  const updateShipping = event => {
    const { name, value } = event.target

    setShipping(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const placeOrder = event => {
    event.preventDefault()
    if (cart.length === 0) return

    const newOrder = {
      number: `SE-${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString(),
      customer: shipping,
      payment: paymentMethod,
      items: cart,
      total: grandTotal
    }

    setOrderConfirmation(newOrder)
    setCart([])
    setShowCheckout(false)
    setShowCart(false)
  }

  const closeAll = () => {
    setSelectedProduct(null)
    setShowCart(false)
    setShowCheckout(false)
    setShowWishlist(false)
    setOrderConfirmation(null)
  }

  const getImageStyle = color => {
    const filters = {
      Black: 'brightness(0.65)',
      White: 'brightness(1.3) saturate(0.5)',
      'Navy Blue': 'hue-rotate(190deg) saturate(1.2)',
      Red: 'hue-rotate(320deg) saturate(1.4)',
      Pink: 'hue-rotate(290deg) saturate(0.8)',
      Green: 'hue-rotate(80deg) saturate(1.2)',
      Blue: 'hue-rotate(180deg)',
      Beige: 'sepia(0.35)',
      Brown: 'sepia(0.6)',
      Silver: 'grayscale(0.7) brightness(1.1)',
      Gold: 'sepia(0.8) saturate(1.5)',
      Purple: 'hue-rotate(230deg) saturate(1.2)'
    }

    return color && color !== 'Standard'
      ? { filter: filters[color] || 'none' }
      : {}
  }

  const ProductCard = ({ product }) => (
    <article className="product-card" key={product.id}>
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={event => {
            event.currentTarget.src =
              'https://placehold.co/600x600/f5f2ff/1e1b4b?text=ShopEase'
          }}
        />

        <span className="product-label">
          {product.label}
        </span>

        <button
          className={`wishlist-btn ${isWishlisted(product) ? 'wish-active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Add to wishlist"
        >
          {isWishlisted(product) ? '❤️' : '♡'}
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>

        <div className="product-price">
          {formatPrice(product.price)}
        </div>

        <div className="product-bottom">
          <button
            className="add-button"
            onClick={() => openProduct(product)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  )

  return (
    <div className="app">

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="top-strip">
        <div>Save More on ShopEase</div>
        <div className="top-strip-links">
          <a href="#about">About Us</a>
          <a href="#customer-care">Help & Support</a>
          <a href="#footer">Contact Us</a>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          ShopEase<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button onClick={() => setShowWishlist(true)}>
            ♡ Wishlist ({wishlist.length})
          </button>

          <button
            className="cart-nav-button"
            onClick={() => setShowCart(true)}
          >
            🛒 Cart ({cartCount})
          </button>

          <a href="#products" className="nav-button">
            Shop Now
          </a>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">WELCOME TO SHOPEASE</span>
            <h1>
              Everything You Need,
              <span> All in One Place.</span>
            </h1>
            <p>
              Discover electronics, fashion, beauty, home essentials
              and much more. Enjoy a simpler shopping experience.
            </p>
            <a href="#products" className="primary-button">
              Explore ShopEase →
            </a>
          </div>

          <div className="hero-side">
            <div className="hero-decoration">✦</div>
            <div className="hero-offer">
              <span>YOUR EVERYDAY</span>
              <strong>SHOPPING</strong>
              <strong>DESTINATION</strong>
            </div>
          </div>
        </section>

        {/* SHOPPING BENEFITS */}
        <section className="benefits">
          <div className="benefit-item">
            <span>🚚</span>
            <div>
              <h4>Free Delivery</h4>
              <p>On orders Rs. 5,000+</p>
            </div>
          </div>

          <div className="benefit-item">
            <span>🎟️</span>
            <div>
              <h4>Exclusive Offers</h4>
              <p>Discover special deals</p>
            </div>
          </div>

          <div className="benefit-item">
            <span>🛡️</span>
            <div>
              <h4>Easy Shopping</h4>
              <p>Simple shopping experience</p>
            </div>
          </div>
        </section>

        {/* FLASH SALE */}
        <section className="section" id="flash-sale">
          <div className="flash-sale">
            <div className="section-header">
              <div>
                <span className="flash-label">⚡ SPECIAL COLLECTION</span>
                <h2>Flash Sale</h2>
                <p>Explore selected products and everyday essentials.</p>
              </div>
              <a href="#products">Shop All →</a>
            </div>

            <div className="product-grid">
              {flashProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="categories-section section" id="categories">
          <div className="section-heading">
            <div>
              <span>EXPLORE</span>
              <h2>Shop by Category</h2>
              <p>Find everything you need in your favourite categories.</p>
            </div>
            <button
              className="secondary-btn"
              onClick={() => chooseCategory('All')}
            >
              View All
            </button>
          </div>

          <div className="category-grid">
            <button
              className={`category-card ${selectedCategory === 'All' ? 'active-category' : ''}`}
              onClick={() => chooseCategory('All')}
            >
              <span className="category-icon">🛍️</span>
              <h3>All Products</h3>
              <p>Explore everything</p>
            </button>

            {categories.map(category => (
              <button
                className={`category-card ${selectedCategory === category.name ? 'active-category' : ''}`}
                key={category.name}
                onClick={() => chooseCategory(category.name)}
              >
                <span className="category-icon">
                  {categoryIcons[category.name] || '✦'}
                </span>
                <h3>{category.name}</h3>
                <p>{category.subtitle}</p>
              </button>
            ))}
          </div>
        </section>

        {/* PROMOTIONAL BANNERS */}
        <section className="section promo-grid">
          <div className="promo-card">
            <span>DISCOVER MORE</span>
            <h3>Upgrade Your Everyday</h3>
            <p>Explore electronics and useful accessories.</p>
            <a href="#products">Explore Products →</a>
          </div>

          <div className="promo-card promo-card-second">
            <span>STYLE & LIFESTYLE</span>
            <h3>Find Your Favourite</h3>
            <p>Discover fashion, beauty and lifestyle products.</p>
            <a href="#categories">Shop Categories →</a>
          </div>
        </section>

        {/* MAIN PRODUCTS */}
        <section className="products-section section" id="products">
          <div className="section-heading">
            <div>
              <span>OUR COLLECTION</span>
              <h2>Explore Products</h2>
              <p>Discover products for your everyday needs.</p>
            </div>
          </div>

          <div className="product-controls">
            <input
              type="search"
              className="product-search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={event => {
                setSearchTerm(event.target.value)
                setVisibleCount(12)
              }}
            />

            <select
              className="category-filter"
              value={selectedCategory}
              onChange={event => {
                setSelectedCategory(event.target.value)
                setVisibleCount(12)
              }}
            >
              <option value="All">All Categories</option>
              {categories.map(category => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>

            <select
              className="category-filter"
              value={sortBy}
              onChange={event => setSortBy(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

            <select
              className="category-filter"
              value={maxPrice}
              onChange={event => setMaxPrice(event.target.value)}
            >
              <option value="">All Prices</option>
              <option value="1000">Under Rs. 1,000</option>
              <option value="3000">Under Rs. 3,000</option>
              <option value="5000">Under Rs. 5,000</option>
              <option value="10000">Under Rs. 10,000</option>
            </select>
          </div>

          <div className="results-info">
            <p>{filteredProducts.length} products found</p>

            {(searchTerm || selectedCategory !== 'All' || maxPrice) && (
              <button className="clear-filters" onClick={clearFilters}>
                Clear Filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <>
              <div className="product-grid">
                {filteredProducts.slice(0, visibleCount).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="load-more-wrapper">
                  <button
                    className="load-more-button"
                    onClick={() => setVisibleCount(value => value + 12)}
                  >
                    Load More Products
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try another search or category.</p>
              <button onClick={clearFilters}>Show All Products</button>
            </div>
          )}
        </section>

        {/* RECOMMENDED PRODUCTS */}
        <section className="section">
          <div className="section-header">
            <div>
              <span>DISCOVER MORE</span>
              <h2>Just For You</h2>
              <p>Explore more products from our collection.</p>
            </div>
            <a href="#products">View All →</a>
          </div>

          <div className="product-grid">
            {recommendedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        
        {/* ABOUT */}
        <section className="about-section section" id="about">
          <div className="section-heading">
            <div>
              <span>ABOUT US</span>
              <h2>Welcome to ShopEase</h2>
              <p>
                ShopEase brings different shopping categories together
                in one convenient place. Explore products, find everyday
                essentials and enjoy a simpler shopping experience.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <div className="footer-grid">
          <div>
            <a href="#home" className="logo">ShopEase<span>.</span></a>
            <p>Your everyday shopping destination.</p>
          </div>

          <div id="customer-care">
            <h3>Customer Care</h3>
            <a href="#about">Help Center</a>
            <a href="#about">How to Buy</a>
            <a href="#about">Returns & Refunds</a>
            <a href="#about">Contact Us</a>
          </div>

          <div>
            <h3>ShopEase</h3>
            <a href="#about">About Us</a>
            <a href="#categories">All Categories</a>
            <a href="#products">All Products</a>
            <a href="#flash-sale">Special Collection</a>
          </div>

          <div>
            <h3>Payment Methods</h3>
            <p>Cash on Delivery</p>
            <p>Online Payment (Demo)</p>
            <p>Secure Checkout Interface</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ShopEase. All rights reserved.</p>
          <p>Happy Shopping!</p>
        </div>
      </footer>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={closeProduct}>
          <div className="product-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={closeProduct}>×</button>

            <div className="detail-image-wrap">
              <img
                src={selectedProduct.details?.colorImages?.[selectedColor] || selectedProduct.image}
                alt={selectedProduct.name}
                style={getImageStyle(selectedColor)}
                className="detail-image"
              />
            </div>

            <div className="detail-content">
              <span className="detail-category">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>
              <h3 className="detail-price">{formatPrice(selectedProduct.price)}</h3>

              <p className="detail-description">
                {selectedProduct.details?.description ||
                  `Discover ${selectedProduct.name}, a useful addition to your everyday collection.`}
              </p>

              <div className="option-group">
                <strong>Choose Color: {selectedColor}</strong>
                <div className="color-options">
                  {(selectedProduct.details?.colors || colorOptions).map(color => (
                    <button
                      key={color}
                      className={`color-option ${selectedColor === color ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    >
                      <span style={{ background: colorCodes[color] || color }} />
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {selectedProduct.details?.sizes?.length > 0 && (
                <div className="option-group">
                  <strong>Choose Size: {selectedSize}</strong>
                  <div className="size-options">
                    {selectedProduct.details.sizes.map(size => (
                      <button
                        key={size}
                        className={selectedSize === size ? 'selected' : ''}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="quantity-row">
                <strong>Quantity</strong>
                <div className="quantity-control">
                  <button onClick={() => setQuantity(value => Math.max(1, value - 1))}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(value => Math.min(10, value + 1))}>+</button>
                </div>
              </div>

              <p className="detail-total">
                Total: <strong>{formatPrice(Number(selectedProduct.price) * quantity)}</strong>
              </p>

              <div className="detail-actions">
                <button className="action-primary" onClick={addToCart}>Add to Cart</button>
                <button className="action-secondary" onClick={buyNow}>Buy Now</button>
              </div>

              {selectedProduct.details?.specifications?.length > 0 && (
                <div className="specifications">
                  <h3>Product Specifications</h3>
                  {selectedProduct.details.specifications.map(item => (
                    <div className="spec-row" key={item.label}>
                      <strong>{item.label}</strong>
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {showCart && (
        <div className="modal-backdrop" onClick={() => setShowCart(false)}>
          <div className="cart-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCart(false)}>×</button>
            <span className="detail-category">YOUR SHOPPING BAG</span>
            <h2>Shopping Cart ({cartCount})</h2>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>
                <h3>Your cart is empty</h3>
                <p>Explore our products and add something you love.</p>
                <button className="action-primary" onClick={() => setShowCart(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.cartKey}>
                      <img src={item.product.image} alt={item.product.name} />
                      <div className="cart-item-info">
                        <h3>{item.product.name}</h3>
                        <p>Color: {item.color}</p>
                        {item.size && <p>Size: {item.size}</p>}
                        <strong>{formatPrice(item.product.price)}</strong>
                        <div className="quantity-control">
                          <button onClick={() => updateCartQuantity(item.cartKey, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.cartKey, 1)}>+</button>
                        </div>
                      </div>
                      <button className="remove-item" onClick={() => removeFromCart(item.cartKey)}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                  <div>
                    <span>Delivery</span>
                    <strong>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</strong>
                  </div>
                  <div className="summary-total">
                    <span>Total</span><strong>{formatPrice(grandTotal)}</strong>
                  </div>
                  <p className="delivery-note">
                    {subtotal >= 5000
                      ? 'You have qualified for free delivery!'
                      : 'Free delivery on orders of Rs. 5,000 or more.'}
                  </p>
                  <button
                    className="action-primary checkout-button"
                    onClick={() => {
                      setShowCart(false)
                      setShowCheckout(true)
                    }}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* WISHLIST */}
      {showWishlist && (
        <div className="modal-backdrop" onClick={() => setShowWishlist(false)}>
          <div className="cart-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowWishlist(false)}>×</button>
            <span className="detail-category">YOUR FAVOURITES</span>
            <h2>My Wishlist ({wishlist.length})</h2>

            {wishlist.length === 0 ? (
              <div className="empty-cart">
                <div>♡</div>
                <h3>Your wishlist is empty</h3>
                <p>Save products here to find them easily later.</p>
              </div>
            ) : (
              <div className="product-grid">
                {wishlist.map(product => (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <strong>{formatPrice(product.price)}</strong>
                      <button className="add-button" onClick={() => {
                        setShowWishlist(false)
                        openProduct(product)
                      }}>
                        View Product
                      </button>
                      <button className="remove-item" onClick={() => toggleWishlist(product)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT */}
      {showCheckout && (
        <div className="modal-backdrop" onClick={() => setShowCheckout(false)}>
          <div className="checkout-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCheckout(false)}>×</button>
            <span className="detail-category">SECURE CHECKOUT</span>
            <h2>Complete Your Order</h2>

            <form onSubmit={placeOrder}>
              <div className="checkout-layout">
                <div>
                  <h3>Shipping Information</h3>

                  <label>Full Name</label>
                  <input name="fullName" value={shipping.fullName} onChange={updateShipping} required placeholder="Your full name" />

                  <label>Email Address</label>
                  <input type="email" name="email" value={shipping.email} onChange={updateShipping} required placeholder="you@example.com" />

                  <label>Phone Number</label>
                  <input type="tel" name="phone" value={shipping.phone} onChange={updateShipping} required pattern="[0-9+\-\s]{7,20}" placeholder="03XX XXXXXXX" />

                  <label>Complete Address</label>
                  <textarea name="address" value={shipping.address} onChange={updateShipping} required rows="3" placeholder="House number, street, area..." />

                  <div className="form-two-columns">
                    <div>
                      <label>City</label>
                      <input name="city" value={shipping.city} onChange={updateShipping} required placeholder="City" />
                    </div>
                    <div>
                      <label>Postal Code</label>
                      <input name="postalCode" value={shipping.postalCode} onChange={updateShipping} required placeholder="Postal code" />
                    </div>
                  </div>

                  <h3 className="payment-heading">Payment Method</h3>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={() => setPaymentMethod('Cash on Delivery')}
                    />
                    Cash on Delivery
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Online Payment (Demo)'}
                      onChange={() => setPaymentMethod('Online Payment (Demo)')}
                    />
                    Online Payment (Demo)
                  </label>

                  {paymentMethod === 'Online Payment (Demo)' && (
                    <p className="demo-notice">
                      Demo only. No real payment is processed. Do not enter card or bank details.
                    </p>
                  )}
                </div>

                <aside className="checkout-summary">
                  <h3>Order Summary</h3>

                  {cart.map(item => (
                    <div className="checkout-product" key={item.cartKey}>
                      <span>{item.product.name} × {item.quantity}</span>
                      <strong>{formatPrice(Number(item.product.price) * item.quantity)}</strong>
                    </div>
                  ))}

                  <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                  <div><span>Delivery</span><strong>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</strong></div>
                  <div className="summary-total">
                    <span>Total</span><strong>{formatPrice(grandTotal)}</strong>
                  </div>

                  <button type="submit" className="action-primary checkout-button">
                    Place Order
                  </button>
                  <p className="secure-note">Front-end demo checkout.</p>
                </aside>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ORDER CONFIRMATION */}
      {orderConfirmation && (
        <div className="modal-backdrop">
          <div className="confirmation-modal">
            <div className="success-icon">✓</div>
            <span className="detail-category">ORDER RECEIVED</span>
            <h2>Thank You for Shopping!</h2>
            <p>Your demo order has been placed successfully.</p>

            <div className="order-number">
              <span>Order Number</span>
              <strong>{orderConfirmation.number}</strong>
            </div>

            <div className="confirmation-details">
              <p><strong>Name:</strong> {orderConfirmation.customer.fullName}</p>
              <p><strong>Phone:</strong> {orderConfirmation.customer.phone}</p>
              <p><strong>City:</strong> {orderConfirmation.customer.city}</p>
              <p><strong>Payment:</strong> {orderConfirmation.payment}</p>
              <p><strong>Total:</strong> {formatPrice(orderConfirmation.total)}</p>
            </div>

            <button className="action-primary checkout-button" onClick={closeAll}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default App

