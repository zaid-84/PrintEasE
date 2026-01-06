import Navbar from "../components/Navbar";
import { useState } from "react";
import api from "../api/axios";

import { useNavigate } from "react-router-dom";


function Home() {
    const navigate = useNavigate();
    
    const handleCreateOrder = async () => {
  if (!selectedShop) {
    alert("Please select a print shop");
    return;
  }

  try {
    const res = await api.post("/orders", {
      shopName: selectedShop.name,
      copies,
      printType,
      sides,
      pages: pageMode === "all" ? "all" : pageRange,
      price: calculatePrice(),
    });

    navigate(`/summary/${res.data._id}`);

  } catch (err) {
    alert(err.response?.data?.message || "Order creation failed");
  }
};


  // Page range
  const [pageMode, setPageMode] = useState("all");
  const [pageRange, setPageRange] = useState("");

  // Print options
  const [copies, setCopies] = useState(1);
  const [printType, setPrintType] = useState("bw");
  const [sides, setSides] = useState("single");

  // Price calculation
  const calculatePrice = () => {
    let pages = 1;

    if (pageMode === "custom" && pageRange) {
      pages = pageRange.split(",").length;
    }

    let pricePerPage = 0;

    if (printType === "bw" && sides === "single") {
      pricePerPage = 2;
    } else if (printType === "bw" && sides === "double") {
      pricePerPage = 3;
    } else if (printType === "color") {
      pricePerPage = 10;
    }

    return pages * pricePerPage * copies;
  };

  const [selectedShop, setSelectedShop] = useState(null);

const shops = [
  {
    id: 1,
    name: "Campus Xerox Center",
    distance: "150m",
    rating: 4.5,
  },
  {
    id: 2,
    name: "QuickPrint Services",
    distance: "300m",
    rating: 4.2,
  },
  {
    id: 3,
    name: "Smart Print Hub",
    distance: "500m",
    rating: 4.7,
  },
];


  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-2xl font-bold text-primary mb-6">
          Welcome to PrintEase
        </h1>
            
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* LEFT SECTION */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Upload Document</h2>

            {/* File Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-6">
              <p className="text-gray-500 mb-2">Upload your PDF / DOC file</p>
              <input type="file" />
            </div>

            {/* Print Options */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Copies</label>
                <input
                  type="number"
                  min="1"
                  value={copies}
                  onChange={(e) => setCopies(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 border rounded-md"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Print Type</label>
                <select
                  value={printType}
                  onChange={(e) => setPrintType(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-md"
                >
                  <option value="bw">Black & White</option>
                  <option value="color">Color</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Sides</label>
                <select
                  value={sides}
                  onChange={(e) => setSides(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-md"
                >
                  <option value="single">Single Side</option>
                  <option value="double">Double Side</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Paper Size</label>
                <select className="w-full mt-1 px-3 py-2 border rounded-md">
                  <option>A4</option>
                  <option>A3</option>
                </select>
              </div>
            </div>

            {/* Page Selection */}
            <div className="mt-4">
              <label className="text-sm font-medium block mb-2">
                Pages to Print
              </label>

              <div className="flex gap-4 mb-2">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={pageMode === "all"}
                    onChange={() => setPageMode("all")}
                    className="accent-primary"
                  />
                  All Pages
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={pageMode === "custom"}
                    onChange={() => setPageMode("custom")}
                    className="accent-primary"
                  />
                  Custom Range
                </label>
              </div>

              {pageMode === "custom" && (
                <>
                  <input
                    type="text"
                    placeholder="e.g. 1-3, 5, 8-10"
                    value={pageRange}
                    onChange={(e) => setPageRange(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-md
                               focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Example: 1-3, 6, 9-12
                  </p>
                </>
              )}
            </div>

            {/* Shop Selection */}
<div className="mt-6">
  <h3 className="text-md font-semibold mb-3">
    Select Print Shop
  </h3>

  <div className="space-y-3">
    {shops.map((shop) => (
      <div
        key={shop.id}
        onClick={() => setSelectedShop(shop)}
        className={`p-4 border rounded-lg cursor-pointer transition
          ${
            selectedShop?.id === shop.id
              ? "border-primary bg-green-50"
              : "hover:border-gray-400"
          }`}
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium">{shop.name}</p>
            <p className="text-sm text-gray-500">
              {shop.distance} • ⭐ {shop.rating}
            </p>
          </div>

          <input
            type="radio"
            checked={selectedShop?.id === shop.id}
            readOnly
            className="accent-primary"
          />
        </div>
      </div>
    ))}
  </div>
</div>


            {/* Price */}
            <div className="mt-4 p-4 bg-gray-100 rounded-md flex justify-between">
              <span className="font-medium">Estimated Price</span>
              <span className="font-bold text-primary">
                ₹ {calculatePrice()}
              </span>
            </div>

            <button
  onClick={handleCreateOrder}
  disabled={!selectedShop}
  className={`mt-6 px-6 py-2 rounded-md text-white transition
    ${
      selectedShop
        ? "bg-primary hover:bg-green-700"
        : "bg-gray-400 cursor-not-allowed"
    }`}
>
  Proceed to Payment
</button>



          </div>

          {/* RIGHT SECTION */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>

            <div className="space-y-3 text-sm">
              <div className="p-3 border rounded-md">
                <b>Order #1023</b>
                <p className="text-gray-500">Status: Printing</p>
              </div>
              <div className="p-3 border rounded-md">
                <b>Order #1022</b>
                <p className="text-gray-500">Status: Ready</p>
              </div>
              <div className="p-3 border rounded-md">
                <b>Order #1021</b>
                <p className="text-gray-500">Status: Completed</p>
              </div>

            <button
            onClick={() => navigate("/track")}
            className="text-primary text-sm underline"
            >
            Track Current Order
            </button>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
