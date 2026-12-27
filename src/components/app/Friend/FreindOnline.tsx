import { Link } from "react-router-dom"
import Avatar from "../../shared/Avatar"
import Card from "../../shared/Card"

const FriendOnline = ()=>{
    return(
        <Card noBorder noPadding noShadow>
                    <div className="space-y-4">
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
    )
}

export default FriendOnline