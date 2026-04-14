import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export default function ProtectedRoute({ children, role, allowedRoles }) {
  const { user } = useAuth();
  const location = useLocation();
  const targetRoles = allowedRoles || (role ? [role] : null);

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  if (targetRoles && !targetRoles.includes(user.role)) {
    return <Navigate to={user.role === "ADMIN" ? "/admin" : "/dashboard"} replace />;
  }

  return children;
}
