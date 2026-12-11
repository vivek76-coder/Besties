import { Link, useNavigate } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, {type FormDataType} from "./shared/Form"
import CatchError from "../lib/CatchError"
import HttpIntercepter from "../lib/HttpIntercepter"
import { toast } from "react-toastify"

const Signup = ({})=>{
    const navigate = useNavigate()
    const signup = async (value: FormDataType)=>{
        try{
           const {data} = await HttpIntercepter.post("/auth/signup", value)
           toast.success(data.message)
           setTimeout(()=>navigate('/login'),1000)
        } catch(err : unknown) {
            CatchError(err, "top-center")
        }
    }
    return(
        <div className="bg-gray-100 flex items-center justify-center h-screen">
            <div className="w-6/12 animate__animated animate__fadeIn">
                <Card noPadding>
                    <div className="grid grid-cols-2">
                        <Form className="space-y-6 p-8" onValue={signup}>
                            <div>
                                <h1 className="text-xl font-bold text-black">SIGN UP</h1>
                                <p className="text-gray-500">start your first chat</p>
                            </div>
                            <Input name="fullname" placeholder="fullname" />
                            <Input name="email" placeholder="email" />
                            <Input name="password" type="password" placeholder="password" />
                            <Input name="mobile" placeholder="Mobile No." />
                            <Button icon="arrow-right-up-line" type="danger">SignUp</Button>
                            <div className="flex gap-2">
                                <p>Already have an account?</p>
                                <Link to="/login" className="hover text-green-400 font-medium hover:underline">SignIn</Link>
                            </div>
                        </Form>
                        <div className="overflow-hidden h-[500px] bg-linear-to-t from-sky-500 to-indigo-500 flex items-center justify-center rounded-r-xl">
                            <img src="/images/signup.svg" alt="svg" className="w-full animate__animated animate__slideInUp animate__faster"/>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default Signup