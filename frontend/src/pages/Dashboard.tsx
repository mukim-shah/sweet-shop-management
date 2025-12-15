import { useEffect, useState } from "react";
import api from "../api";
import "./dashboard.css";

type Sweet = {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

export default function Dashboard() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [selectedSweet, setSelectedSweet] = useState<Sweet | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api
      .get("/sweets", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setSweets(res.data))
      .catch((err) => console.error(err));
  }, []);

  const changeQty = (id: string, delta: number) => {
    setSweets((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, quantity: Math.max(1, s.quantity + delta) }
          : s
      )
    );
  };

  if (selectedSweet) {
    const total = selectedSweet.price * selectedSweet.quantity;

    return (
      <div className="dashboard">
        <div className="card center">
          <h1>🎉 Thank You for Purchasing!</h1>

          <p><b>Item:</b> {selectedSweet.name}</p>
          <p><b>Quantity:</b> {selectedSweet.quantity}</p>
          <p><b>Total Amount:</b> ₹{total}</p>

          <button
            className="purchase"
            onClick={() => setSelectedSweet(null)}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="card">
        <div className="header">
          <h1>🍬 Sweet Shop Dashboard</h1>
          <button
            className="logout"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price (₹)</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {sweets.map((sweet) => (
              <tr key={sweet.id}>
                <td className="name">{sweet.name}</td>

                <td>
                  <span className="badge">{sweet.category}</span>
                </td>

                <td>₹{sweet.price}</td>

                <td>
                  <div className="qty-box">
                    <button
                      className="qty-btn"
                      onClick={() => changeQty(sweet.id, -1)}
                    >
                      −
                    </button>
                    <span>{sweet.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => changeQty(sweet.id, +1)}
                    >
                      +
                    </button>
                  </div>
                </td>

                <td className="price">
                  ₹{sweet.price * sweet.quantity}
                </td>

                <td className="actions">
                  <button
                    className="purchase"
                    onClick={() => setSelectedSweet(sweet)}
                  >
                    Purchase
                  </button>
                  <button className="edit">Edit</button>
                  <button className="delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
