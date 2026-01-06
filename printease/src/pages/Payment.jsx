import Navbar from "../components/Navbar";

function Payment() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-sm text-center w-[350px]">
          <h2 className="text-xl font-bold text-primary mb-4">
            Complete Payment
          </h2>

          <p className="text-gray-600 mb-6">
            You will be redirected to the secure payment gateway.
          </p>

          <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-green-700 transition">
            Pay Now
          </button>

          <p className="text-xs text-gray-500 mt-4">
            Payments powered by Razorpay
          </p>
        </div>
      </div>
    </>
  );
}

export default Payment;
