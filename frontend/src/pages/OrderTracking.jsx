import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../api/axios";

function OrderTracking() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/orders/my");
        setOrders(res.data);
      } catch (err) {
        alert("Failed to load orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />

      <div className="track-container">
        <h2>Track Your Orders</h2>

        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="track-card">

              <p><b>Order ID:</b> {order._id}</p>
              <p><b>Shop:</b> {order.shopName}</p>

              <p>
                <b>Status:</b>{" "}
                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </p>

              {order.status === "Ready" && (
                <div className="pickup-box">
                  <p>Pickup Code</p>
                  <h3>{order.pickupCode}</h3>
                </div>
              )}

              {order.status === "Completed" && (
                <p className="done">Order Completed ✅</p>
              )}

            </div>
          ))
        )}
      </div>
    </>
  );
}

export default OrderTracking;