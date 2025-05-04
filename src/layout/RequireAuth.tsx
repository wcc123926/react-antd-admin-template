import { Suspense } from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom"
import SuspenseLoading from "../components/Loading/SuspenseLoading";
// import useAuth from "../hooks/useAuth";
// import Cookies from "js-cookie";


const RequireAuth = () => {

    const location = useLocation();
    // const [isAuthenticated] = useAuth();
    // const isAuthenticated = true;
    const isAuthenticated = localStorage.getItem("log") === "x";

    if (isAuthenticated === null) {
        return <SuspenseLoading className="h-screen" />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />;
    }

    return (
        <Suspense fallback={<SuspenseLoading className="h-screen" />}>
            <Outlet />
        </Suspense>
    );
}
export default RequireAuth