import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Home.css"; // ✅ CSS correctly imported

function Home() {
  const navigate = useNavigate();

  const [pageMode, setPageMode] = useState("all");
  const [pageRange, setPageRange] = useState("");
  const [copies, setCopies] = useState(1);
  const [printType, setPrintType] = useState("bw");
  const [sides, setSides] = useState("single");

  const [shops, setShops] = useState([]);
  const [selectedShop, setSelectedShop] = useState(null);

  const [file, setFile] = useState(null); // ✅ FIX

  // 🔥 Fetch shops
  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await api.get("/shops");
        setShops(res.data);
      } catch (err) {
        alert("Failed to load shops");
      }
    };

    fetchShops();
  }, []);

  // 🔥 Price calculation
  const calculatePrice = () => {
    let pages = 1;

    if (pageMode === "custom" && pageRange) {
      pages = pageRange.split(",").length;
    } else if (pageMode === "all") {
      pages = 10;
    }

    let pricePerPage = 0;

    if (printType === "bw" && sides === "single") pricePerPage = 2;
    else if (printType === "bw" && sides === "double") pricePerPage = 3;
    else if (printType === "color") pricePerPage = 10;

    return pages * pricePerPage * copies;
  };

  // 🔥 Create Order (FIXED)
  const handleCreateOrder = async () => {
    if (!selectedShop) {
      alert("Please select a print shop");
      return;
    }

    if (!file) {
      alert("Please upload a file");
      return;
    }

    try {
      const formData = new FormData(); // ✅ FIX

      formData.append("file", file);
      formData.append("shop", selectedShop._id);
      formData.append("shopName", selectedShop.shopName || selectedShop.name);
      formData.append("copies", copies);
      formData.append("printType", printType);
      formData.append("sides", sides);
      formData.append("paperSize", "A4");
      formData.append(
        "pages",
        pageMode === "all" ? "all" : pageRange
      );
      formData.append("price", calculatePrice());

      const res = await api.post("/orders", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`/payment/${res.data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Order creation failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="home-container">
        <h1 className="home-title">Welcome to PrintEase</h1>

        <div className="home-grid">

          {/* LEFT */}
          <div className="home-left">
            <h2 className="section-title">Upload Document</h2>

            <div className="upload-box">
              <p>Upload your PDF / DOC file</p>
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])} // ✅ FIX
              />
            </div>

            <div className="form-grid">
              <div>
                <label>Copies</label>
                <input
                  type="number"
                  min="1"
                  value={copies}
                  onChange={(e) => setCopies(Number(e.target.value))}
                />
              </div>

              <div>
                <label>Print Type</label>
                <select
                  value={printType}
                  onChange={(e) => setPrintType(e.target.value)}
                >
                  <option value="bw">Black & White</option>
                  <option value="color">Color</option>
                </select>
              </div>

              <div>
                <label>Sides</label>
                <select
                  value={sides}
                  onChange={(e) => setSides(e.target.value)}
                >
                  <option value="single">Single</option>
                  <option value="double">Double</option>
                </select>
              </div>

              <div>
                <label>Paper Size</label>
                <select>
                  <option>A4</option>
                  <option>A3</option>
                </select>
              </div>
            </div>

            {/* Page Selection */}
            <div className="page-section">
              <label>Pages to Print</label>

              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    checked={pageMode === "all"}
                    onChange={() => setPageMode("all")}
                  />
                  All Pages
                </label>

                <label>
                  <input
                    type="radio"
                    checked={pageMode === "custom"}
                    onChange={() => setPageMode("custom")}
                  />
                  Custom Range
                </label>
              </div>

              {pageMode === "custom" && (
                <input
                  type="text"
                  placeholder="1-3,5,8-10"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                />
              )}
            </div>

            {/* Shops */}
            <div className="shop-section">
              <h3>Select Print Shop</h3>

              {shops.map((shop) => (
                <div
                  key={shop._id}
                  onClick={() => setSelectedShop(shop)}
                  className={`shop-card ${
                    selectedShop?._id === shop._id ? "active" : ""
                  }`}
                >
                  <p>{shop.shopName || shop.name}</p>
                  <span>{shop.distance} • ⭐ {shop.rating}</span>
                </div>
              ))}
            </div>

            <div className="price-box">
              <span>Estimated Price</span>
              <b>₹ {calculatePrice()}</b>
            </div>

            <button
              onClick={handleCreateOrder}
              disabled={!selectedShop}
              className="payment-btn"
            >
              Proceed to Payment
            </button>
          </div>

          {/* RIGHT */}
          <div className="home-right">
            <h2 className="section-title">Recent Orders</h2>

            <div className="order-card">
              <b>Order #1023</b>
              <p>Status: Printing</p>
            </div>

            <button
              onClick={() => navigate("/track")}
              className="track-btn"
            >
              Track Current Order
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;