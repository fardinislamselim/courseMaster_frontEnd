   import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { clearToken, getToken } from "../utils/auth";
import { getMe } from "../services/auth.api";

export default function ProtectedRoute({ children, allowedRoles }) {
  const [authState, setAuthState] = useState({ status: "loading", role: null });
  const token = getToken();
  const allowedRolesKey = allowedRoles ? allowedRoles.join(",") : "";

  useEffect(() => {
    localStorage.removeItem("dev_bypass");

    if (!token) {
      setAuthState({ status: "unauthenticated", role: null });
      return;
    }

    let isMounted = true;
    const rolesList = allowedRolesKey ? allowedRolesKey.split(",") : null;
    getMe()
      .then((res) => {
        if (!isMounted) return;
        const userRole = res.data?.role;
        if (rolesList && !rolesList.includes(userRole)) {
          setAuthState({ status: "forbidden", role: userRole });
        } else {
          setAuthState({ status: "authenticated", role: userRole });
        }
      })
      .catch(() => {
        if (!isMounted) return;
        clearToken();
        setAuthState({ status: "unauthenticated", role: null });
      });

    return () => {
      isMounted = false;
    };
  }, [token, allowedRolesKey]);

  if (authState.status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (authState.status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (authState.status === "forbidden") {
    return <Navigate to={authState.role === "admin" ? "/admin" : "/student"} replace />;
  }

  return children;
}
