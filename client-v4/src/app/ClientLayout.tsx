"use client";

import { useState } from "react";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AuthModal from "./components/auth/AuthModal";
import { Toaster } from "react-hot-toast";
import AddExpertModal from "./components/experts/AddExpertModal";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authOpen, setAuthOpen] = useState(false);
  const [addExpertOpen, setAddExpertOpen] = useState(false);

  return (
    <AuthProvider>
      <Navbar
        onLoginClick={() => setAuthOpen(true)}
        onAddExpert={() => setAddExpertOpen(true)}
      />
      {children}
      <Footer />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <AddExpertModal
        isOpen={addExpertOpen}
        onClose={() => setAddExpertOpen(false)}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1E1E3A",
            color: "#fff",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: "600",
            padding: "12px 16px",
            border: "1px solid rgba(131, 112, 254, 0.3)",
          },
          success: {
            iconTheme: {
              primary: "#8370FE",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
    </AuthProvider>
  );
}
