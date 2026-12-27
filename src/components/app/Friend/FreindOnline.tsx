import { Link } from "react-router-dom"
import Avatar from "../../shared/Avatar"
import Card from "../../shared/Card"
import { useContext, useEffect, useState } from "react"
import socket from "../../../lib/socket"
import Context from "../../../Context"

const FriendOnline = ()=>{
    const [user, setUSer] = useState([])
    const {session} = useContext(Context)
    console.log(user)
    useEffect(()=>{
    socket.on("online", (item)=>{
        setUSer(item)
    })
    socket.emit("get-online")

    return ()=>{
        socket.off("online", (item)=>{
        setUSer(item)
    })
    }
    },[])
    return(
        <Card noBorder noPadding noShadow>
                    <div className="space-y-4">
                        {session && user.filter((item: any)=>item.id !== session.id).map((item, index) => (
                            <div
                                key={index}
                                className="bg-gray-50 p-3 rounded-lg flex justify-between items-center gap-2"
                            >
                                <Avatar
                                    size="md"
                                    image={ item.image ||"/images/logo.webp"}
                                    title={item.fullname}
                                    subtitle={
                                        <small className="font-medium text-green-400">
                                           Online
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
    )
}

export default FriendOnline