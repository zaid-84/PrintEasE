import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../api/axios";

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
        navigate("/home");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (!order) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-bold mb-4 text-primary">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <p><b>Print Shop:</b> {order.shopName}</p>
            <p><b>Copies:</b> {order.copies}</p>
            <p>
              <b>Print Type:</b>{" "}
              {order.printType === "bw" ? "Black & White" : "Color"}
            </p>
            <p>
              <b>Sides:</b>{" "}
              {order.sides === "single" ? "Single Side" : "Double Side"}
            </p>
            <p><b>Pages:</b> {order.pages}</p>
          </div>

          <div className="mt-4 p-4 bg-gray-100 rounded-md flex justify-between">
            <span className="font-medium">Total Amount</span>
            <span className="font-bold text-primary">₹ {order.price}</span>
          </div>

          <div className="mt-4 p-4 bg-green-50 rounded-md text-center">
            <p className="text-sm text-gray-600">Pickup Code</p>
            <p className="text-2xl font-bold text-green-700">
              {order.pickupCode}
            </p>
          </div>

          <button
            onClick={() => navigate("/track")}
            className="mt-6 w-full bg-primary text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Track Order
          </button>

        </div>
      </div>
    </>
  );
}

export default OrderSummary;
