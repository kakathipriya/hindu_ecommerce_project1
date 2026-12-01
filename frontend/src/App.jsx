
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8080/api";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load products");
        return response.json();
      })
      .then(setProducts)
      .catch(() => setError("Could not connect to the backend. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, cartQuantity: 1 }];
    });
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.cartQuantity,
    0
  );

  const placeOrder = async () => {
    alert("Order placement will be connected after we complete backend validation.");
  };

  return (
    <div className="app">
      <header className="navbar">
        <h1>ShopEase</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart ({cart.reduce((sum, item) => sum + item.cartQuantity, 0)})</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div>
          <p className="eyebrow">YOUR EVERYDAY SHOPPING DESTINATION</p>
          <h2>Discover products you'll love.</h2>
          <p>Simple shopping. Great products. A better experience.</p>
          <a className="shop-button" href="#products">Explore products</a>
        </div>
      </section>

      <main>
        <section className="products-section" id="products">
          <h2>Our Products</h2>
          <p className="section-description">Explore our latest collection.</p>

          {loading && <p>Loading products...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products available yet. Add products to your database first.</p>
          )}

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">🛍️</div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-bottom">
                    <strong>₹{Number(product.price).toFixed(2)}</strong>
                    <button onClick={() => addToCart(product)}>
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cart-section" id="cart">
          <h2>Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty. Add some products!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>{item.name} × {item.cartQuantity}</span>
                  <strong>
                    ₹{(Number(item.price) * item.cartQuantity).toFixed(2)}
                  </strong>
                </div>
              ))}

              <h3 className="cart-total">Total: ₹{total.toFixed(2)}</h3>
              <button className="checkout-button" onClick={placeOrder}>
                Place Order
              </button>
            </>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 ShopEase | E-commerce Demo Project</p>
      </footer>
    </div>
  );
}

export default App;

