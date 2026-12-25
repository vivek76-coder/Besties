import { useContext, useEffect } from "react"
import HttpIntercepter from "../lib/HttpIntercepter"
import Context from "../Context"
import { Navigate, Outlet } from "react-router-dom"

const AuthGuard = ()=>{
    const {session, setSession } = useContext(Context)
    useEffect(()=>{
        getSession()
    }, [])

    const getSession = async ()=>{
        try{
            const { data } = await HttpIntercepter.get("/auth/session")
            if(!data.token)
                return setSession(false)
            setSession(data.token)

        } catch(err) {
            setSession(false)   
        }     
    }
    if(session === null)
        return null;
    if(session === false)
        return <Navigate to='/login' />
    

    return <Outlet/>
}

export default AuthGuard