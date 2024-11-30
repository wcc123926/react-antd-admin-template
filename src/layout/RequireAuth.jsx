import { useLocation, Navigate, Outlet } from "react-router-dom"


const RequireAuth = () => {

    const location = useLocation()
    const accessToken = true

    return (
        accessToken ?
            <Outlet />
            :
            <Navigate to="/login" state={{ from: location.pathname }} replace />
    )
}
export default RequireAuth