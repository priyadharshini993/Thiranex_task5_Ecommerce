
import { useState, useEffect } from 'react'
import './App.css'

const initialProducts = [
  { name: 'Wireless Headphones', price: 1499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  { name: 'Smart Watch', price: 1999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { name: 'Digital Camera', price: 8999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500' },
  { name: 'Bluetooth Speaker', price: 1299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500' },
  { name: 'Laptop', price: 45999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500' },
  { name: 'Keyboard', price: 999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },

  { name: 'Running Shoes', price: 2499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
  { name: 'Backpack', price: 999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' },
  { name: 'Sunglasses', price: 799, category: 'Fashion', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' },
  { name: 'Handbag', price: 1599, category: 'Fashion', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500' },
  { name: 'Wrist Watch', price: 1899, category: 'Fashion', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500' },
  { name: 'Sneakers', price: 2199, category: 'Fashion', image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500' },

  { name: 'Coffee Mug', price: 399, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500' },
  { name: 'Desk Lamp', price: 799, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500' },
  { name: 'Indoor Plant', price: 499, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500' },
  { name: 'Chair', price: 2999, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=500' },
  { name: 'Table Lamp', price: 1199, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500' },
  { name: 'Home Decor', price: 899, category: 'Home & Living', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500' },

  { name: 'Skincare Cream', price: 599, category: 'Beauty', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500' },
  { name: 'Perfume', price: 1299, category: 'Beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500' },
  { name: 'Makeup Products', price: 899, category: 'Beauty', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500' },
  { name: 'Face Serum', price: 699, category: 'Beauty', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500' },
  { name: 'Beauty Brushes', price: 499, category: 'Beauty', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500' },
  { name: 'Skincare Set', price: 1499, category: 'Beauty', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500' }
]

const API_URL = 'http://localhost:5000/api/products'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showCart, setShowCart] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load products from MongoDB through backend
  useEffect(() => {
    const loadProducts = async () => {
      try {
        let response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to connect to backend')
        }

        let data = await response.json()

        // If database is empty, add the initial 24 products
        if (data.length === 0) {
          await Promise.all(
            initialProducts.map(product =>
              fetch(API_URL, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify(product)
              }).then(res => {
                if (!res.ok) {
                  throw new Error('Unable to save products')
                }
                return res.json()
              })
            )
          )

          response = await fetch(API_URL)
          data = await response.json()
        }

        // MongoDB uses _id; React cart uses id
        setProducts(
          data.map(product => ({
            ...product,
            id: product._id || product.id
          }))
        )
      } catch (err) {
        console.error(err)
        setError('Cannot connect to backend. Please check your server.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (id, amount) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter(item => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || product.category === category)
  )

  return (
    <div className="app">

      <header className="navbar">
        <a href="#home" className="logo">ShopEase<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <button className="cart" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({totalItems})
        </button>
      </header>

      {showCart && (
        <section className="cart-section">
          <div className="cart-heading">
            <h2>Your Shopping Cart</h2>
            <button onClick={() => setShowCart(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toLocaleString('en-IN')}</p>

                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <h3>Total: ₹{totalPrice.toLocaleString('en-IN')}</h3>
              </div>
            </>
          )}
        </section>
      )}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">WELCOME TO SHOPEASE</p>
          <h1>Discover Your <span>Perfect Style</span></h1>
          <p>Explore amazing products at prices you'll love.</p>
          <a href="#products" className="shop-btn">Shop Now →</a>
        </div>
        <div className="hero-image">🛍️</div>
      </section>

      <section className="products-section" id="products">
        <p className="tagline">OUR COLLECTION</p>
        <h2>Explore Our Products</h2>

        <input
          className="search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="categories">
          {['All', 'Electronics', 'Fashion', 'Home & Living', 'Beauty'].map(item => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading && <p>Loading products...</p>}

        {error && <p className="empty">{error}</p>}

        {!loading && !error && (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="empty">No products found.</p>
        )}
      </section>

      <section className="about" id="about">
        <h2>Why Shop With Us?</h2>
        <p>Quality products, affordable prices and a simple shopping experience.</p>

        <div className="features">
          <div>🚚 <h3>Fast Delivery</h3></div>
          <div>💎 <h3>Quality Products</h3></div>
          <div>🔒 <h3>Secure Shopping</h3></div>
        </div>
      </section>

      <footer>
        <h2>ShopEase.</h2>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
