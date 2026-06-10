import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const styles = `
  :root { --primary: #1d4ed8; --dark: #0f172a; --light: #f8fafc; }
  body { font-family: Arial, sans-serif; background: var(--light); margin: 0; color: var(--dark); }
  .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
  nav { background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.05); padding: 15px; display: flex; justify-content: space-between; align-items: center; }
  .nav-links span { margin-left: 20px; cursor: pointer; font-weight: bold; color: #64748b; }
  .nav-links span:hover { color: var(--primary); }
  .hero { text-align: center; padding: 60px 20px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; margin-top: 20px; }
  .card { background: white; border-radius: 8px; padding: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.02); border: 1px solid #e2e8f0; text-align: center; display: flex; flex-direction: column; justify-content: space-between; align-items: center; }
  
  .product-box { 
    width: 100%; 
    height: 140px; 
    border-radius: 6px; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    color: white; 
    font-weight: bold; 
    font-size: 16px; 
    margin-bottom: 15px;
  }
  
  .card h3 { font-size: 14px; margin: 10px 0; min-height: 40px; }
  .btn { background: var(--primary); color: white; border: none; padding: 10px; border-radius: 4px; cursor: pointer; width: 100%; font-weight: bold; margin-top: auto; }
  
  /* 🛒 Shopping Cart Page Layout Styles */
  .cart-item { display: flex; justify-content: space-between; align-items: center; background: white; padding: 15px; margin-bottom: 10px; border-radius: 6px; border: 1px solid #e2e8f0; }
  .cart-badge { background: #ea580c; color: white; padding: 2px 8px; border-radius: 10px; font-size: 12px; margin-left: 4px; }
  .empty-msg { text-align: center; color: #64748b; padding: 40px; }
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

const localProducts = [
  { id: 1, title: "Fjallraven Backpack", price: 109.95, label: "🎒 Bag", color: "#1d4ed8" },
  { id: 2, title: "Premium Cotton T-Shirt", price: 22.30, label: "👕 Shirt", color: "#16a34a" },
  { id: 3, title: "Mens Cotton Jacket", price: 55.99, label: "🧥 Jacket", color: "#ea580c" },
  { id: 4, title: "Slim Fit Casual Shirt", price: 15.99, label: "👔 Shirt", color: "#7c3aed" }
];

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]); // State to hold items added to the cart

  // Add Item to Cart Function
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.title} added to your cart!`);
  };

  // Calculate Total Cart Price
  const totalPrice = cart.reduce((total, item) => total + item.price, 0).toFixed(2);

  return (
    <div>
      <nav>
        <h2>ShopCentral</h2>
        <div className="nav-links">
          <span onClick={() => setPage('home')}>Home</span>
          <span onClick={() => setPage('catalog')}>Shop Catalog</span>
          {/* New Interactive Cart Button */}
          <span onClick={() => setPage('cart')} style={{ color: page === 'cart' ? '#1d4ed8' : '#64748b' }}>
            🛒 Cart <span className="cart-badge">{cart.length}</span>
          </span>
        </div>
      </nav>

      <div className="container">
        {page === 'home' && (
          <section className="hero">
            <h1>Welcome to ShopCentral</h1>
            <p>Discover professional-grade web products curated just for you.</p>
            <button className="btn" style={{ width: 'auto', padding: '10px 30px' }} onClick={() => setPage('catalog')}>
              Explore Catalog
            </button>
          </section>
        )}

        {page === 'catalog' && (
          <section>
            <h1>Our Product Catalog</h1>
            <div className="grid">
              {localProducts.map(item => (
                <div className="card" key={item.id}>
                  <div className="product-box" style={{ backgroundColor: item.color }}>{item.label}</div>
                  <h3>{item.title}</h3>
                  <p style={{ color: '#16a34a', fontWeight: 'bold' }}>${item.price}</p>
                  <button className="btn" onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 🛒 New Dynamic Cart Page View */}
        {page === 'cart' && (
          <section>
            <h1>Your Shopping Cart</h1>
            {cart.length === 0 ? (
              <div className="empty-msg">
                <h3>Your cart is completely empty!</h3>
                <p>Go back to the Shop Catalog to add some goodies.</p>
              </div>
            ) : (
              <div>
                {cart.map((item, index) => (
                  <div className="cart-item" key={index}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ fontSize: '24px' }}>{item.label.split(' ')[0]}</span>
                      <strong>{item.title}</strong>
                    </div>
                    <span style={{ color: '#16a34a', fontWeight: 'bold' }}>${item.price}</span>
                  </div>
                ))}
                <div style={{ textAlign: 'right', marginTop: '20px', padding: '15px', borderTop: '2px dashed #cbd5e1' }}>
                  <h3>Total Cost: <span style={{ color: '#16a34a' }}>${totalPrice}</span></h3>
                  <button className="btn" style={{ width: 'auto', padding: '12px 40px' }} onClick={() => alert('Order Placed Successfully!')}>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
