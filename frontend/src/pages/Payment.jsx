
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Payment.css"; // ✅ make sure this is imported

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
        alert("Failed to load order");
      }
    };

    fetchOrder();
  }, [id]);

  const handlePayment = () => {
    navigate(`/summary/${id}`);
  };

  if (!order) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <>
      

      <div className="payment-container">
        <div className="payment-card">

          <h2 className="payment-title">
            Complete Payment
          </h2>

          {/* ORDER DETAILS */}
          <div className="payment-text" style={{ textAlign: "left" }}>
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
)}           <p><b>Shop:</b> {order.shopName}</p>
            <p><b>Copies:</b> {order.copies}</p>
            <p><b>Type:</b> {order.printType}</p>
            <p><b>Sides:</b> {order.sides}</p>
            <p><b>Pages:</b> {order.pages}</p>
          </div>

          {/* PRICE */}
          <div style={{
            background: "#f3f4f6",
            padding: "10px",
            borderRadius: "6px",
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "15px"
          }}>
            <span>Total</span>
            <b>₹ {order.price}</b>
          </div>

          <button
            onClick={handlePayment}
            className="payment-btn"
          >
            Pay Now
          </button>

          <p className="payment-footer">
            Payments powered by Razorpay
          </p>

        </div>
      </div>
    </>
  );
}

export default Payment;