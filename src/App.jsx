
import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
