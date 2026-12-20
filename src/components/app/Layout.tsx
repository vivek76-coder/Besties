import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import Avatar from '../shared/Avatar'
import Card from "../shared/Card"
import { useContext, useState } from "react"
import Context from "../../Context"
import HttpIntercepter from "../../lib/HttpIntercepter"
import type { AxiosRequestConfig } from "axios"
import {v4 as uuid} from 'uuid'
import useSWR, { mutate } from 'swr'
import { Fetcher } from "../../lib/Fetcher"
const EightminutInMs =8*60*1000
import axios from "axios"
axios.defaults.baseURL = 'http://localhost:8080'

const Layout = ()=>{
    const {error} = useSWR("/auth/refresh-token", Fetcher,{
        refreshInterval: EightminutInMs,
        shouldRetryOnError: false
    })
    const {session, setSession} = useContext(Context)
    const [leftAsidesize, setleftAsideSize] = useState(140)
    const rightAsideSize = 450
    const  collapseSize = 140
    const {pathname} = useLocation()
    const navigate = useNavigate()
    
    const getpathname = (path:string)=>{
        return path.split("/").pop()?.split("-").join("")
    }

    const sectionDimention = {
        width: `calc(100% - ${leftAsidesize+rightAsideSize}px)`,
        marginLeft: leftAsidesize,
        transition: '0.2s' 

    }

    const menus = [
        {
            icon: 'ri-home-9-line',
            href:'/app/dashboard',
            label: 'dashboard'
        },
        {
            icon: 'ri-chat-smile-3-line',
            href:'/app/posts',
            label: 'my post'
        },
        {
            icon: 'ri-group-line',
            href:'/app/friends',
            label: 'friends'
        }
    ]

    const uploadImage = ()=>{
        const input = document.createElement("input")
        input.type = 'file'
        input.accept = 'image/*'
        input.click()
        input.onchange = async ()=>{
            const file = input.files[0]
            const payload = {
                path: `picture-storages/${uuid()}.png`,
                type: file.type
            }
            try{
                const options: AxiosRequestConfig<File, any> = {
                    headers: {
                        'Content-Type': file.type
                    }
                }
                const {data} = await HttpIntercepter.post('/storage/upload', payload)
                await HttpIntercepter.put(data.url, file, options)
               const {data: user} =  await HttpIntercepter.put('/auth/profile-picture', payload)
               setSession({...session, image: user.url})
               console.log(user.url)
               mutate("/auth/refresh-token")
            } catch(err) {
                console.log(err)
            }
        }
    }

    const logout = async()=>{
        try{
            const {data} = await HttpIntercepter.post('/auth/logout')
            navigate('/login')
        } catch(err) {
            console.log(err)
        }
    }
    return(
        <div className="min-h-screen">
            <aside className="bg-white fixed top-0 left-0 h-full p-8 overflow-auto" style={{width:leftAsidesize, transition: '0.2s'}}>
                <div className="space-y-8 h-full rounded-2xl p-8 bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900">
                    {
                        leftAsidesize === collapseSize 
                            ? <i className="ri-user-fill text-xl text-white animate__animated animate__fadeIn"></i>
                            : <div className="animate__animated animate__fadeIn">
                                <Avatar onClick={uploadImage}
                                        title={session.fullname}
                                        subtitle={session.email}
                                        image={session.image || "/images/logo.webp"}
                                        titleColor="white"
                                        subtitleColor="#ddd"/>
                               </div>
                    }
                    <>
                    {
                        menus.map((item, index)=>(
                            <Link key={index} to={item.href} className="flex items-center gap-3 text-gray-300 py-3 hover:text-white">
                                <i className={`${item.icon} text-xl`}></i>
                                <label className={`capitalize ${leftAsidesize === collapseSize? 'hidden': ''}`}>{item.label}</label>
                            </Link>
                        ))
                    }
                    </>

                    <button onClick={logout} className="flex items-center gap-2 text-gray-300 py-3 hover:text-white">
                        <i className="ri-logout-circle-r-line text-xl"></i>
                        <label className={`capitalize ${leftAsidesize===collapseSize?"hidden": ''}`}>Logout</label>
                    </button>
                </div>
            </aside>
            
            <section className="py-8 px-1" style={sectionDimention}>
                <Card title={<div className="flex gap-4 items-center">
                    <button className="bg-gray-100 w-10 h-10 rounded-full hover:bg-sllate-200" onClick={()=>setleftAsideSize(leftAsidesize === 350 ? collapseSize : 350)}><i className="ri-arrow-left-line"></i></button>
                    <h1>{getpathname(pathname)}</h1></div>}> <Outlet/>
                </Card>
            </section>

            <aside className="bg-white fixed top-0 right-0 h-fulll p-8 overflow-auto" style={{width:rightAsideSize, transition:'0.2s'}}>
                <div className="h-[250px] overflow-auto">
                <Card title="suggestedd" divider>
                    <div className="space-y-5">
                        {
                            Array(20).fill(0).map((item, index)=>(
                                <div key={index} className="flex gap-4">
                                    <img src="/images/logo.webp" alt="webp" className="w-16 h-16 rounded objet-cover"/>
                                    <div>
                                        <h1 className="text-black font-medium">Ravi ranjan kumar</h1>
                                        <button className="bg-green-400 text-white rounded px-2 py-1 text-xs hover:bg-green-500 mt-1"> <i className="ri-user-add-line mr-1"> Add Friend</i> </button>

                                    </div>
                                </div>

                            ))
                        }
                    </div>
                </Card>
                </div>
                <Card title='friends' divider>
                    <div className="space-y-5 overflow-auto">
                        {
                            Array(20).fill(0).map((item, index)=>(
                                <div key={index} className="bg-gray-50 p-3 rounded-lg flex justify-between">
                                    <Avatar size="md"
                                            image="/images/logo.webp"
                                            title="saurav kumar"
                                            subtitle={
                                                <small className={`${index % 2 === 0 ? 'text-zinc-400' : "text-green-400"} font-medium`}>{index % 2 === 0 ? 'online' : "offline"}</small>
                                    }/>
                                    
                                    <div className="space-x-3">
                                        <Link to='/app/chat' className="hover:text-blue-600 text-blue-500">
                                            <i className="ri-chat-ai-line"></i>
                                        </Link>
                                        <Link to='/app/voice-chat' className="hover:text-green-400 text-green-500">
                                            <i className="ri-phone-line"></i>
                                        </Link>
                                        <Link to='/app/video-call' className="hover:text-amber-600 text-amber-500">
                                            <i className="ri-video-on-ai-line"></i>
                                        </Link>
                                    </div>

                                </div>
                            ))
                        }
                    </div>
                </Card>
            </aside>
        </div>
    )
}

export default Layout