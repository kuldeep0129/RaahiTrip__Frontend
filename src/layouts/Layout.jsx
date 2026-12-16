import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import RaahiTripHero from "../components/HeroSection";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <RaahiTripHero />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
