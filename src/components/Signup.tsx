
import { Link, useNavigate } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, { type FormDataType } from "./shared/Form"
import CatchError from "../lib/CatchError"
import HttpIntercepter from "../lib/HttpIntercepter"
import { toast } from "react-toastify"

const Signup = () => {
    const navigate = useNavigate()

    const signup = async (value: FormDataType) => {
        try {
            const { data } = await HttpIntercepter.post("/auth/signup", value)
            toast.success(data.message)
            setTimeout(() => navigate("/login"), 1000)
        } catch (err: unknown) {
            CatchError(err, "top-center")
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6">

            <div className="w-full max-w-4xl animate__animated animate__fadeIn">

                <Card noPadding>
                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Form */}
                        <Form
                            className="order-2 md:order-1 p-5 sm:p-8 md:p-10 space-y-5 sm:space-y-6"
                            onValue={signup}
                        >
                            <div>
                                <h1 className="text-xl font-bold text-black">
                                    SIGN UP
                                </h1>
                                <p className="text-gray-500">
                                    Start your first chat
                                </p>
                            </div>

                            <Input name="fullname" placeholder="fullname" />
                            <Input name="email" placeholder="email" />
                            <Input name="password" type="password" placeholder="password" />
                            <Input name="mobile" placeholder="Mobile No." />

                            <Button icon="arrow-right-up-line" type="danger">
                                SignUp
                            </Button>

                            <div className="flex flex-wrap gap-2">
                                <p>Already have an account?</p>
                                <Link
                                    to="/login"
                                    className="text-green-400 font-medium hover:underline"
                                >
                                    SignIn
                                </Link>
                            </div>
                        </Form>

                        {/* Image */}
                        <div className="
                            order-1 md:order-2
                            min-h-40 sm:min-h-52 md:min-h-[500px]
                            overflow-hidden
                            bg-linear-to-t from-sky-500 to-indigo-500
                            flex items-center justify-center
                            rounded-t-xl md:rounded-t-none md:rounded-r-xl
                            p-6
                        ">
                            <img
                                src="/images/signup.svg"
                                alt="signup"
                                className="
                                    w-36 sm:w-48 md:w-[85%]
                                    max-h-52 md:max-h-96
                                    object-contain
                                    animate__animated animate__slideInUp
                                    animate__faster
                                "
                            />
                        </div>

                    </div>
                </Card>

            </div>
        </div>
    )
}

export default Signup
