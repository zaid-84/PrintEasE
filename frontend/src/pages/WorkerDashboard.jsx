import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import "./WorkerDashboard.css";
import { io } from "socket.io-client";
import FilePreview from "../components/FilePreview";
import "../components/FilePreview.css";

function WorkerDashboard() {
  
  const [orders, setOrders] = useState([]);
  const [codes, setCodes] = useState({});
  const [filter, setFilter] = useState("All");
  const [previewFile, setPreviewFile] = useState(null);
  const name = localStorage.getItem("name");
  // 🔥 Fetch orders
  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔥 Real-time updates
  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("orderUpdated", (updatedOrder) => {
      setOrders((prev) =>
        prev.map((o) =>
          o._id === updatedOrder._id ? updatedOrder : o
        )
      );
    });

    return () => socket.disconnect();
  }, []);

  // 🔥 Filter logic
  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((o) => o.status === filter);

  // 🔥 Handle code input
  const handleCodeChange = (id, value) => {
    setCodes((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // 🔥 FIXED: Instant UI update
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });

      // ✅ instant UI update (no dependency on backend response)
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id ? { ...o, status } : o
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || "Status update failed");
    }
  };

  // 🔥 Verify code
  const verifyCode = async (id) => {
    try {
      await api.post(`/orders/${id}/verify`, {
        code: codes[id],
      });

      setCodes((prev) => ({
        ...prev,
        [id]: "",
      }));

      fetchOrders(); // refresh after verify
    } catch (err) {
      alert(err.response?.data?.message || "Invalid code");
    }
  };
  {previewFile && (
  <FilePreview
    fileName={previewFile.fileName}
    originalName={previewFile.originalName}
    onClose={() => setPreviewFile(null)}
  />
)}

  return (
    <>
      <Navbar />

      <div className="worker-container">
        <h2 className="worker-title">Worker Dashboard</h2>

        {/* 🔥 FILTER */}
        <div className="filter-bar">
          {["All", "Pending", "Printing", "Ready", "Completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={filter === f ? "active" : ""}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="orders-grid">
          {filteredOrders.map((order) => (
            <div key={order._id} className="order-card">

              {/* HEADER */}
              <div className="order-header">
                <h3>{order.shopName}</h3>
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              
              <h2 className="worker-title">
  Welcome, {name || "Worker"} 👋
</h2>

              {/* FILE */}
            {order.fileName && order.fileName !== "No file" ? (
 <a
  href={`http://localhost:5000/uploads/${order.fileName}`}
  target="_blank"
  rel="noreferrer"
  className="file-link"
>
  📄 {order.originalName}
</a>
) : (
  <p>No file uploaded</p>
)}
<p className="order-user">
  Order by: {order.user?.name || "User"}
</p>

              {/* DETAILS */}
              <div className="order-details">
                <p><b>Pages:</b> {order.pages}</p>
                <p><b>Copies:</b> {order.copies}</p>
                <p><b>Type:</b> {order.printType}</p>
                <p><b>Sides:</b> {order.sides}</p>
              </div>

              {/* STATUS BUTTONS */}
              {order.status !== "Completed" && (
                <div className="btn-group">

                  {order.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(order._id, "Printing")}
                      className="btn blue"
                    >
                      Start Printing
                    </button>
                  )}

                  {order.status === "Printing" && (
                    <button
                      onClick={() => updateStatus(order._id, "Ready")}
                      className="btn green"
                    >
                      Mark Ready
                    </button>
                  )}

                </div>
              )}

              {/* VERIFY SECTION */}
              {order.status === "Ready" && (
                <div className="verify-section">
                  <input
                    type="text"
                    placeholder="Enter pickup code"
                    value={codes[order._id] || ""}
                    onChange={(e) =>
                      handleCodeChange(order._id, e.target.value)
                    }
                  />
                  <button
                    onClick={() => verifyCode(order._id)}
                    className="btn dark"
                    disabled={!codes[order._id]}
                  >
                    Verify
                  </button>
                </div>
              )}

              {/* PICKUP CODE */}
              {order.status === "Ready" && (
                <p className="pickup-code">
                  Code: {order.pickupCode}
                </p>
              )}

            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default WorkerDashboard;