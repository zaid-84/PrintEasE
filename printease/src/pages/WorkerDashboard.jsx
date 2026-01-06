import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

function WorkerDashboard() {
  const [orders, setOrders] = useState([]);
  const [pickupCode, setPickupCode] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      alert("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      alert("Status update failed");
    }
  };

  const verifyCode = async (id) => {
    try {
      await api.post(`/orders/${id}/verify`, { code: pickupCode });
      setPickupCode("");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Invalid code");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-8">

        <h2 className="text-2xl font-bold text-primary mb-6">
          Worker Dashboard
        </h2>

        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-5 rounded-xl shadow-sm"
            >
              <p><b>Shop:</b> {order.shopName}</p>
              <p><b>Pages:</b> {order.pages}</p>
              <p><b>Status:</b> {order.status}</p>

              {/* STATUS CONTROLS */}
              {order.status !== "Completed" && (
                <div className="flex gap-2 mt-3">
                  {order.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(order._id, "Printing")}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md"
                    >
                      Start Printing
                    </button>
                  )}

                  {order.status === "Printing" && (
                    <button
                      onClick={() => updateStatus(order._id, "Ready")}
                      className="px-3 py-1 bg-green-600 text-white rounded-md"
                    >
                      Mark Ready
                    </button>
                  )}
                </div>
              )}

              {/* PICKUP CODE VERIFICATION */}
              {order.status === "Ready" && (
                <div className="flex gap-2 mt-3">
                  <input
                    type="text"
                    placeholder="Enter pickup code"
                    value={pickupCode}
                    onChange={(e) => setPickupCode(e.target.value)}
                    className="border px-2 py-1 rounded-md"
                  />
                  <button
                    onClick={() => verifyCode(order._id)}
                    className="px-3 py-1 bg-gray-800 text-white rounded-md"
                  >
                    Verify
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default WorkerDashboard;
