import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-100">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
