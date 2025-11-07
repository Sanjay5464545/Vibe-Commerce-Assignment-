// CheckoutForm.jsx (improved)
import React, { useState } from "react";
import axios from "axios";

export default function CheckoutForm({ cart, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError(null);
    if (!cart || cart.length === 0) {
      setError("Cart is empty. Please add items before checkout.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/checkout", {
        cart,
        name,
        email,
      });
      setLoading(false);
      console.log("checkout response:", res.data);
      if (res.data && res.data.receipt) {
        if (onSuccess) onSuccess(res.data.receipt);
      } else {
        setError("Checkout succeeded but receipt missing from server response.");
      }
    } catch (err) {
      console.error(err);
      setError("Checkout failed. See console.");
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: 20, padding: 10, borderTop: "1px solid #eee" }}>
      <h3>Checkout</h3>
      {error && <p style={{ color: "salmon" }}>{error}</p>}
      <form onSubmit={handleCheckout} style={{ maxWidth: 480 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Name</label>
          <br />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label>
          <br />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            type="email"
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !cart || cart.length === 0}
          style={{
            padding: "8px 12px",
            opacity: !cart || cart.length === 0 ? 0.6 : 1,
            cursor: !cart || cart.length === 0 ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Processing..." : "Place Order (Mock)"}
        </button>
      </form>
    </div>
  );
}
