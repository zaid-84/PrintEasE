import Navbar from "../components/Navbar";
import { useState } from "react";

function OrderTracking() {
  const [order] = useState({
    id: "ORD1023",
    shop: "Campus Xerox Center",
    status: "Ready", // Pending | Printing | Ready | Completed
    pickupCode: "482913",
  });

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-bold text-primary mb-4">
            Track Your Order
          </h2>

          <div className="space-y-3 text-sm">
            <p><b>Order ID:</b> {order.id}</p>
            <p><b>Print Shop:</b> {order.shop}</p>

            <div className="flex items-center gap-2">
              <b>Status:</b>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium
                  ${
                    order.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : order.status === "Printing"
                      ? "bg-blue-100 text-blue-700"
                      : order.status === "Ready"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
              >
                {order.status}
              </span>
            </div>
          </div>

          {/* Pickup Code */}
          {order.status === "Ready" && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md text-center">
              <p className="text-sm text-gray-600 mb-1">
                Show this pickup code at the print shop
              </p>
              <p className="text-2xl font-bold text-green-700">
                {order.pickupCode}
              </p>
            </div>
          )}

          {order.status === "Completed" && (
            <p className="mt-6 text-center text-green-700 font-medium">
              Order completed successfully 🎉
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default OrderTracking;
