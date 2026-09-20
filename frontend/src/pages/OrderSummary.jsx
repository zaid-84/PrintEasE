import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./OrderSummary.css"; // ✅ import css

function OrderSummary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
  console.error(err);
  alert(err.response?.data?.message || "Something failed");
} finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (loading) {
    return <p className="loading-text">Loading...</p>;
  }

  if (!order) return null;

  return (
    <>
      <Navbar />

      <div className="summary-container">
        <div className="summary-card">

          <h2 className="summary-title">Order Summary</h2>

         <div className="summary-details">
{order.fileName && order.fileName !== "No file" ? (
  <a
    href={`http://localhost:5000/uploads/${order.fileName}`}
    target="_blank"
    rel="noreferrer"
  >
    📄 {order.originalName}
  </a>
) : (
  <p>No file uploaded</p>
)}
  <p><b>Print Shop:</b> {order.shopName}</p>
  <p><b>Copies:</b> {order.copies}</p>
  <p><b>Print Type:</b> {order.printType}</p>
  <p><b>Sides:</b> {order.sides}</p>
  <p><b>Pages:</b> {order.pages}</p>
</div>

          <div className="price-box">
            <span>Total Amount</span>
            <b>₹ {order.price}</b>
          </div>

          <div className="pickup-box">
            <p>Pickup Code</p>
            <h3>{order.pickupCode}</h3>
          </div>

          <button
            onClick={() => navigate("/track")}
            className="track-btn"
          >
            Track Order
          </button>

        </div>
      </div>
    </>
  );
}

export default OrderSummary;