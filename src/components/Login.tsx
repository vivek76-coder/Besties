
import { Link, useNavigate } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, { type FormDataType } from "./shared/Form"
import HttpIntercepter from "../lib/HttpIntercepter"
import CatchError from "../lib/CatchError"
import socket from "../lib/socket"

const Login = () => {
    const navigate = useNavigate()

    const login = async (value: FormDataType) => {
        try {
            await HttpIntercepter.post("/auth/login", value)
            socket.connect()
            navigate("/app")
        } catch (err) {
            CatchError(err, "top-center")
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6">

            <div className="w-full max-w-4xl animate__animated animate__fadeIn">

                <Card noPadding>
                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Image Section */}
                        <div className="
                            order-1
                            md:order-2
                            bg-linear-to-t from-sky-500 to-indigo-500
                            flex items-center justify-center
                            rounded-t-xl md:rounded-t-none md:rounded-r-xl
                            min-h-40 sm:min-h-52 md:min-h-[450px]
                            overflow-hidden
                            p-6
                        ">
                            <img
                                src="/images/login.svg"
                                alt="Login illustration"
                                className="
                                    w-36 sm:w-48 md:w-[85%]
                                    max-h-52 md:max-h-96
                                    object-contain
                                    animate__animated animate__slideInUp
                                    animate__faster
                                "
                            />
                        </div>

                        {/* Form Section */}
                        <Form
                            className="
                                order-2 md:order-1
                                p-5 sm:p-8 md:p-10
                                space-y-5 sm:space-y-6
                            "
                            onValue={login}
                        >
                            <div>
                                <h1 className="text-xl sm:text-2xl font-bold text-black">
                                    SIGN IN
                                </h1>

                                <p className="text-sm sm:text-base text-gray-500">
                                    Start your first chat
                                </p>
                            </div>

                            <Input
                                name="email"
                                placeholder="Email"
                            />

                            <Input
                                name="password"
                                type="password"
                                placeholder="Password"
                            />

                            <Button
                                icon="arrow-right-up-line"
                                type="danger"
                            >
                                Sign In
                            </Button>

                            <div className="flex flex-wrap gap-2 text-sm sm:text-base">
                                <p>Don't have an account?</p>

                                <Link
                                    to="/signup"
                                    className="text-blue-500 font-medium hover:underline"
                                >
                                    Sign up
                                </Link>
                            </div>
                        </Form>

                    </div>
                </Card>

            </div>
        </div>
    )
}

export default Login
