import { Navigate, useNavigate } from "react-router"
import { useAuthStore } from "../stores/useAuthStore"
import type { User } from "../types"


const FAKE_USER: User = {
      id:"1",
      name:"Аня",
      email:"wfwefew"
}
function LoginPage(){
        const login = useAuthStore((state)=> state.login)
        
        const user = useAuthStore((state)=> state.user)
        const navigate = useNavigate()
        if(user){
            return(
                <Navigate to="/" replace></Navigate>
            )
        }
        
        function handleLogin(){
            login(FAKE_USER,"Fake-token")
            navigate("/",{replace:true})

        }

    return(
        <>
        <h2>Вход</h2>
        <button onClick={handleLogin}>Войти как Аня</button>
        </>
    )
}

export default LoginPage