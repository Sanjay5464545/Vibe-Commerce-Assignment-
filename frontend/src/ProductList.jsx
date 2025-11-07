import React, { useEffect, useState } from "react";
import axios from "axios";
import CheckoutForm from "./CheckoutForm";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cart");
      setCart(res.data.items || []);
    } catch (err) {
      console.error("Failed to load cart", err);
    }
  };

  const addToCart = async (productId) => {
    try {
      const res = await axios.post("http://localhost:5000/api/cart", {
        productId,
        qty: 1,
      });
      setMessage(" " + res.data.message);
      loadCart();
      setTimeout(() => setMessage(""), 2000);
    } catch (error) {
      console.error(error);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${cartItemId}`);
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  // inside ProductList component, alongside addToCart/removeFromCart
const updateQty = async (cartItemId, newQty) => {
  try {
    // if newQty is less than 1, remove item
    if (newQty < 1) {
      await axios.delete(`http://localhost:5000/api/cart/${cartItemId}`);
      loadCart();
      return;
    }
    const res = await axios.put(`http://localhost:5000/api/cart/${cartItemId}`, {
      qty: newQty,
    });
    setMessage("✅ " + res.data.message);
    loadCart();
    setTimeout(() => setMessage(""), 1500);
  } catch (err) {
    console.error("Failed to update qty", err);
  }
};


  const handleCheckoutSuccess = (receiptData) => {
    // receiptData is from backend
    setReceipt(receiptData);
    // cart already reset from backend; refresh
    loadCart();
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛍️ Products</h2>
      {message && (
        <p
          style={{
            background: "#e0ffe0",
            padding: "10px",
            borderRadius: "5px",
            color: "green",
          }}
        >
          {message}
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            }}
          >
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p.id)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        <h3>Cart</h3>
        {cart.length === 0 ? (
          <p>No items in cart yet.</p>
        ) : (
          <ul>
          {cart.map((item) => (
  <li key={item.id} style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
    <div style={{ flex: 1 }}>
      <strong>{item.name}</strong>
      <div style={{ fontSize: 14, color: "#ddd" }}>₹{item.price} each</div>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
      <div style={{ minWidth: 28, textAlign: "center" }}>{item.qty}</div>
      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
    </div>

    <div style={{ minWidth: 120, textAlign: "right" }}>
      ₹{item.price * item.qty}
    </div>

    <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 12 }}>
      Remove
    </button>
  </li>
))}

          </ul>
        )}
      </div>

      {/* Checkout form */}
      <CheckoutForm cart={cart} onSuccess={handleCheckoutSuccess} />

      {/* Receipt modal (very simple inline) */}
      {receipt && (
        <div
          style={{
            position: "fixed",
            right: 20,
            bottom: 20,
            background: "#fff",
            border: "1px solid #ddd",
            padding: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
            zIndex: 9999,
            maxWidth: 360,
          }}
        >
          <h4>Receipt</h4>
          <p>
            <strong>ID:</strong> {receipt.receiptId}
          </p>
          <p>
            <strong>Name:</strong> {receipt.name}
          </p>
          <p>
            <strong>Total:</strong> ₹{receipt.total}
          </p>
          <p>
            <strong>Time:</strong>{" "}
            {new Date(receipt.createdAt).toLocaleString()}
          </p>
          <button onClick={() => setReceipt(null)} style={{ marginTop: 8 }}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductList;
