import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./PrintPage.css";

function PrintPage() {
  const { id } = useParams();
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

  if (!order) return <p>Loading...</p>;

  const fileUrl = `http://localhost:5000/uploads/${order.fileName}`;

const handlePrint = () => {
  const fileUrl = `http://localhost:5000/uploads/${order.fileName}`;

  const printWindow = window.open(fileUrl);

  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print(); // ✅ THIS opens dialog like screenshot
  };
};
// const handlePrint = () => {
//   window.open(
//     `http://localhost:5000/uploads/${order.fileName}`
//   );
// };

  return (
    <div className="print-container">

      <div className="print-header">
        <h2>{order.originalName}</h2>
        <button onClick={handlePrint} className="print-btn">
          🖨️ Print
        </button>
      </div>
      <div className="pdf-toolbar">

  <button onClick={handlePrint}>🖨️</button>

  <a
  href={`http://localhost:5000/uploads/${order.fileName}`}
  download={order.originalName}
  className="download-btn"
>
  ⬇ Download
</a>

  <button onClick={() => window.open(fileUrl, "_blank")}>
    ⛶
  </button>

</div>

      <iframe
        id="print-frame"
        src={fileUrl}
        title="Print Preview"
        className="print-frame"
      />

    </div>
  );
}

export default PrintPage;