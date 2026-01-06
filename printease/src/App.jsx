import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import WorkerDashboard from "./pages/WorkerDashboard";
import OrderSummary from "./pages/OrderSummary";
import Payment from "./pages/Payment";
import OrderTracking from "./pages/OrderTracking";
import ProtectedRoute from "./routes/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/home"
  element={
    <ProtectedRoute role="user">
      <Home />
    </ProtectedRoute>
  }
/>

<Route
  path="/worker"
  element={
    <ProtectedRoute role="worker">
      <WorkerDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/summary/:id"
  element={
    <ProtectedRoute role="user">
      <OrderSummary />
    </ProtectedRoute>
  }
/>


<Route
  path="/payment"
  element={
    <ProtectedRoute role="user">
      <Payment />
    </ProtectedRoute>
  }
/>

<Route
  path="/track"
  element={
    <ProtectedRoute role="user">
      <OrderTracking />
    </ProtectedRoute>
  }
/>


      </Routes>
    </BrowserRouter>
  );
}

export default App;
