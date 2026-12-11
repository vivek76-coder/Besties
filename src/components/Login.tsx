import { data, Link, Navigate, useNavigate } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, { type FormDataType } from "./shared/Form"
import HttpIntercepter from "../lib/HttpIntercepter"
import CatchError from "../lib/CatchError"
import { toast } from "react-toastify"


const Login = ()=>{
    const navigate = useNavigate()
    const login = async (value: FormDataType)=>{
        try{
            const {data} = await HttpIntercepter.post("/auth/login", value)
            toast.success(data.message, {position: "top-center"})
            setTimeout(()=>navigate("/app"),1000)
        } catch(err) {
            CatchError(err, "top-center")
        }
    }
 

    return(
        <div className="bg-gray-100 flex items-center justify-center h-screen">
            <div className="w-6/12 animated__animate animated__fadeIn">
                <Card noPadding> 
                    <div className="grid grid-cols-2">
                        <Form className="p-8 space-y-6" onValue={login}>
                            <div>
                                <h1 className="text-xl font-bold text-black">SIGN IN</h1>
                                <p className="text-gray-500">start your first chat</p>
                            </div>
                            <Input name="email" placeholder="email" />
                            <Input name="password" type="password" placeholder="password" />
                            <Button icon="arrow-right-up-line" type="danger">SignIn</Button> 
                            <div className="flex gap-2">
                                <p>Don`t an have account</p>
                                <Link to="/signup" className="text-blue-500 font-medium hover:underline">signup</Link>
                            </div>
                        </Form>
                        <div className="overflow-hidden bg-linear-to-t from-sky-500 to-indigo-500 flex intems-center justify-center rounded-r-xl">
                            <img src="/images/login.svg" alt="svg" className="w-[70%] animate__animated animate__slideInUp animate__faster"/>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}
export default Login