import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ isLoggedIn, isAuthChecking, children }) {

    if (isAuthChecking) {
        return <h2>Checking authentication...</h2>;
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;