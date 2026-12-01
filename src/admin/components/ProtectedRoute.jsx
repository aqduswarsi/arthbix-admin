import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const API_URL = "https://arthbix-backend.onrender.com/api";

export default function ProtectedRoute() {
  const location = useLocation();
  const token = localStorage.getItem("adminToken");
  const [status, setStatus] = useState(token ? "checking" : "unauthorized");

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;

    const verifyAdmin = async () => {
      try {
        const res = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (!res.ok || data.user?.role !== "admin") {
          throw new Error("Invalid admin session");
        }

        if (active) setStatus("authorized");
      } catch {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        if (active) setStatus("unauthorized");
      }
    };

    verifyAdmin();
    return () => {
      active = false;
    };
  }, [token]);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-body">
        Verifying admin session...
      </div>
    );
  }

  if (status === "unauthorized") {
    return (
      <Navigate
        to="/admin-portal/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}
