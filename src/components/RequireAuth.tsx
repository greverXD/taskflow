import { Navigate, Outlet } from "react-router"
import { useAuthStore } from "../stores/useAuthStore"



function RequireAuth(){
    const user = useAuthStore((state)=>(state.user))
    if(!user){
        return <Navigate to="/login" replace/>
    }
    return <Outlet/>
}

export default RequireAuth