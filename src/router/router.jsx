import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import About from "../pages/About";
import Home from "../pages/Home";
import HotelSearchResults from "../pages/HotelSearchResults";
import Login from "../pages/Login";
import Register from "../pages/Register";
import BookingManagement from "../pages/vendor/BookingManagement";
import RoomManagement from "../pages/vendor/RoomManagement";
import VendorDashboard from "../pages/vendor/VendorDashboard";
import ProtectedRoute from "../router/ProtectedRoute";

//user dashboard
import CustomerDashboard from "../pages/customer/CustomerDashboard";

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> }, // 👈 yahan capital R ko small r kar diya
  { path: "/hotel-search", element: <HotelSearchResults /> },

  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
    ],
  },
  {
      path:"/hotels",
      element: <HotelSearchResults />,
  },
  {
      path: "/vendor/dashboard",
      element: <VendorDashboard />  
  },
  ,
  {
      path: "/vendor/booking",
      element: <BookingManagement />  
  },
   {
      path: "/vendor/rommanagement",
      element: <RoomManagement />  
  },
   {
      path: "/customer/dashboard",
  element: (
    <ProtectedRoute allowedRoles={["Customer"]}>
      <CustomerDashboard />
    </ProtectedRoute>
  )
  }
]);

export default router;
