import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, token, user } = useSelector(
    (state) => state.auth
  );

  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0) {
    const userRoles = Array.isArray(user?.roles)
      ? user.roles.map((role) => String(role).toLowerCase())
      : user?.role
        ? [String(user.role).toLowerCase()]
        : [];

    const allowed = allowedRoles.some((role) =>
      userRoles.includes(role.toLowerCase())
    );

    if (!allowed) {
      return <Navigate to="/access-denied" replace />;
    }
  }

  return children;
}