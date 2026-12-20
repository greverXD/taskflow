import { NavLink,Outlet } from "react-router";
import { useThemeStore } from "../stores/useThemeStore";
import { useAuthStore } from "../stores/useAuthStore";
import type { User } from "../types";
const FAKE_USER: User = {
      id:"1",
      name:"Аня",
      email:"wfwefew"
}
function Layout(){
    
    // const { toggleDark, color } = useVolume();
    const isDark = useThemeStore((state)=> state.isDark)
    const toggleDark = useThemeStore((state)=> state.toggleTheme)
    const login = useAuthStore((state)=> state.login)
    const logout = useAuthStore((state)=>state.logout)
    const user = useAuthStore((state)=> state.user)
    return(
      
    <div className={isDark ?  "board_dark": "board_white"}>
      <h1 className={isDark ?  "h_dark": "h_white"}>TaskFlow</h1>
      <nav>
        <NavLink to="/">Мои Доски</NavLink>
        <NavLink to="/about">О проекте</NavLink>
        {user ? (<><button onClick={logout}>Выйти</button> <span>Привет, {user.name}</span></>) : <button onClick={()=> login(FAKE_USER,"fake-token")}>Войти как Аня</button> }
      </nav>
      <Outlet/>
      <button onClick={toggleDark}>Переключить тему</button>
    </div>
  
)
}
export default Layout;