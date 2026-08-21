import { useEffect, useState } from 'react'
import { fetchProducts } from './services/products'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadProducts = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProducts()
      setProducts(data)
    } catch (err) {
      console.error('Failed to fetch products:', err)
      setError(err.message || 'Failed to load products from database.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    async function initializeProducts() {
      try {
        const data = await fetchProducts()
        if (isMounted) {
          setProducts(data)
        }
      } catch (err) {
        console.error('Failed to fetch products:', err)
        if (isMounted) {
          setError(err.message || 'Failed to load products from database.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    initializeProducts()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-brand">
          <span className="logo-badge">PayPilot</span>
          <span className="header-tagline">Product Catalog</span>
        </div>
      </header>

      <main className="main-content">
        <div className="catalog-header">
          <div className="catalog-title-group">
            <h1>Featured Products</h1>
            <p className="catalog-subtitle">
              Browse items fetched live from Supabase.
            </p>
          </div>
          {!loading && !error && (
            <div className="product-count-badge">
              {products.length} {products.length === 1 ? 'Product' : 'Products'} Available
            </div>
          )}
        </div>

        {loading && (
          <div className="state-container loading-state">
            <div className="spinner"></div>
            <p>Loading products from Supabase...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-container error-state">
            <div className="error-icon">⚠️</div>
            <h3>Unable to load products</h3>
            <p className="error-text">{error}</p>
            <button type="button" className="retry-btn" onClick={loadProducts}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="state-container empty-state">
            <div className="empty-icon">📦</div>
            <h3>No products found</h3>
            <p>There are currently no products available in the database.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                {product.image_url && (
                  <div className="product-image-wrapper">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="product-image"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="product-info">
                  <div className="product-meta-row">
                    <span className="category-pill">{product.category}</span>
                    <span
                      className={`stock-badge ${
                        product.stock > 5
                          ? 'in-stock'
                          : product.stock > 0
                          ? 'low-stock'
                          : 'out-of-stock'
                      }`}
                    >
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>

                  <h2 className="product-name">{product.name}</h2>
                  <p className="product-description">{product.description}</p>

                  <div className="product-footer">
                    <div className="product-price">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>PayPilot &copy; 2026. Connected to Supabase.</p>
      </footer>
    </div>
  )
}

export default App
