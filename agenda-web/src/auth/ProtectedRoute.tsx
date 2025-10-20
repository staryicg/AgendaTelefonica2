import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute() {
  const { token, initializing } = useAuth();
  if (initializing) return null;              // espera a cargar localStorage
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
