import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import IssuePage from "./pages/IssuePage";
import VerifyPage from "./pages/VerifyPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0d1117",
            color: "#e6edf3",
            border: "1px solid #21262d",
            fontFamily: "'Syne', sans-serif",
          },
          success: { iconTheme: { primary: "#00ff88", secondary: "#070a0f" } },
          error: { iconTheme: { primary: "#ff4444", secondary: "#070a0f" } },
        }}
      />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/issue" element={<IssuePage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
