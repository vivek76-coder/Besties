
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import Avatar from "../shared/Avatar"
import Card from "../shared/Card"
import { useContext, useState } from "react"
import Context from "../../Context"
import HttpIntercepter from "../../lib/HttpIntercepter"
import type { AxiosRequestConfig } from "axios"
import { v4 as uuid } from "uuid"
import useSWR, { mutate } from "swr"
import { Fetcher } from "../../lib/Fetcher"
import FriendSuggestion from "./FreindSuggestion"
import FriendRequest from "./FriendRequest"
import axios from "axios"

axios.defaults.baseURL = 'http://localhost:8080'

const EightminutInMs = 8 * 60 * 1000

const Layout = () => {
    const {error} = useSWR("/auth/refresh-token", Fetcher, {
        refreshInterval: EightminutInMs,
        shouldRetryOnError: false
    })

    const { session, setSession } = useContext(Context)

    const [mobileMenu, setMobileMenu] = useState(false)
    const [rightMenu, setRightMenu] = useState(false)
    const [collapsed, setCollapsed] = useState(false)
    // const mainSectionDimention = {
    //     width: 
    // }
    console.log(rightMenu, collapsed)
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const menus = [
        { icon: "ri-home-9-line", href: "/app/dashboard", label: "dashboard" },
        { icon: "ri-chat-smile-3-line", href: "/app/posts", label: "my post" },
        { icon: "ri-group-line", href: "/app/friends", label: "friends" }
    ]

    const getpathname = (path: string) =>
        path.split("/").pop()?.split("-").join(" ")

    const uploadImage = () => {
        const input = document.createElement("input")
        input.type = "file"
        input.accept = "image/*"
        input.click()

        input.onchange = async () => {
            const file = input.files?.[0]
            if (!file) return

            const payload = {
                path: `picture-storages/${uuid()}.png`,
                type: file.type,
                status: "public-read"
            }

            try {
                const options: AxiosRequestConfig = {
                    headers: { "Content-Type": file.type }
                }

                const { data } = await HttpIntercepter.post(
                    "/storage/upload", payload
                )

                await HttpIntercepter.put(data.url, file, options)

                const { data: user } = await HttpIntercepter.put(
                    "/auth/profile-picture", payload
                )

                setSession({ ...session, image: user.image })
                mutate("/auth/refresh-token")
            } catch (err) {
                console.log(err)
            }
        }
    }

    const logout = async () => {
        try {
            await HttpIntercepter.post("/auth/logout")
            navigate("/login")
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white shadow-sm h-16 flex items-center justify-between px-4">
                <button
                    onClick={() => setMobileMenu(!mobileMenu)}
                    className="text-2xl"
                >
                    <i className="ri-menu-line" />
                </button>

                <h1 className="font-semibold capitalize">
                    {getpathname(pathname)}
                </h1>

                <button
                    onClick={() => setRightMenu(!rightMenu)}
                    className="text-2xl"
                >
                    <i className="ri-user-3-line" />
                </button>
            </header>

            {/* Overlay */}
            {(mobileMenu || rightMenu) && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={() => {
                        setMobileMenu(false)
                        setRightMenu(false)
                    }}
                />
            )}

            {/* Left Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 z-50 h-screen
                    bg-white p-4
                    transition-all duration-300
                    w-72
                    ${mobileMenu ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                    ${collapsed ? "lg:w-25" : "lg:w-72"}
                `}
            >
                <div className="h-full rounded-2xl p-5 bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900 flex flex-col">

                    <div className={`mb-8 ${collapsed?'-m-2.5 w-40': ''}`}>
                        <Avatar
                            onClick={uploadImage}
                            title={collapsed ? "" : session.fullname}
                            subtitle={collapsed ? "" : session.email}
                            image={session.image || "/images/logo.webp"}
                            titleColor="white"
                            subtitleColor="#ddd"
                        />
                    </div>

                    <nav className="space-y-3 flex-1">
                        {menus.map((item) => (
                            <Link
                                key={item.href}
                                to={item.href}
                                onClick={() => setMobileMenu(false)}
                                className="flex items-center gap-4 text-gray-300 py-3 px-2 hover:text-white hover:bg-white/10 rounded-lg"
                            >
                                <i className={`${item.icon} text-xl`} />
                                <span className={`capitalize ${collapsed ? "lg:hidden" : ""}`}>
                                    {item.label}
                                </span>
                            </Link>
                        ))}
                    </nav>

                    <button
                        onClick={logout}
                        className="flex items-center gap-4 text-gray-300 py-3 px-2 hover:text-white"
                    >
                        <i className="ri-logout-circle-r-line text-xl" />
                        <span className={`capitalize ${collapsed ? "lg:hidden" : ""}`}>
                            Logout
                        </span>
                    </button>

                </div>
            </aside>

            {/* Main Content */}
            <main
                className={`
                    pt-20 px-3 pb-6
                    lg:pt-8 lg:px-5
                    transition-all duration-300
                    lg:ml-12 lg:mr-[400px]
                    ${collapsed ? "" : "lg:ml-72"}
                `}
            >
                <div className="max-w-full">
                    <Card
                        title={
                            <button className="flex items-center gap-3" onClick={() => setCollapsed(!collapsed)}>
                                <i className="hidden lg:flex bg-gray-100 w-10 h-10 rounded-full items-center justify-center hover:bg-slate-200 ri-menu-fold-line" />
                                <h1 className="capitalize">
                                    {getpathname(pathname)}
                                </h1>
                            </button>
                        }
                    >
                        <Outlet />
                    </Card>
                </div>
            </main>

            {/* Right Sidebar */}
            <aside
                className={`
                    fixed top-0 right-0 z-50
                    h-screen w-80 sm:w-96
                    bg-white p-5 overflow-y-auto
                    transition-transform duration-300
                    ${rightMenu ? "translate-x-0" : "translate-x-full"}
                    lg:translate-x-0 lg:w-[400px]
                `}
            >
                <div className="flex justify-between items-center mb-5 lg:hidden">
                    <h2 className="font-semibold">Friends & Requests</h2>
                    <button onClick={() => setRightMenu(false)}>
                        <i className="ri-close-line text-2xl" />
                    </button>
                </div>

                <div className="h-[250px] overflow-y-auto rounded-2xl border shadow-sm p-4 space-y-3 mb-5">
                    <h1 className="text-lg font-semibold">Suggested</h1>
                    <FriendSuggestion />
                </div>

                <div className="h-[250px] overflow-y-auto rounded-2xl border shadow-sm p-4 space-y-3 mb-5">
                    <h1 className="text-lg font-semibold">Friend Request</h1>
                    <FriendRequest />
                </div>

                <Card title="Friends" divider>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto">
                        {Array(20).fill(0).map((_, index) => (
                            <div
                                key={index}
                                className="bg-gray-50 p-3 rounded-lg flex justify-between items-center gap-2"
                            >
                                <Avatar
                                    size="md"
                                    image="/images/logo.webp"
                                    title="saurav kumar"
                                    subtitle={
                                        <small className={`font-medium ${index % 2 === 0 ? "text-zinc-400" : "text-green-400"}`}>
                                            {index % 2 === 0 ? "offline" : "online"}
                                        </small>
                                    }
                                />

                                <div className="flex gap-3">
                                    <Link to="/app/chat" className="text-blue-500">
                                        <i className="ri-chat-ai-line" />
                                    </Link>
                                    <Link to="/app/voice-chat" className="text-green-500">
                                        <i className="ri-phone-line" />
                                    </Link>
                                    <Link to="/app/video-call" className="text-amber-500">
                                        <i className="ri-video-on-ai-line" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </aside>

        </div>
    )
}

export default Layout
