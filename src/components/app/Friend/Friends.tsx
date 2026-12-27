
import useSWR, { mutate } from "swr"
import { Link } from "react-router-dom"
import { Fetcher } from "../../../lib/Fetcher"
import Error from "../../shared/Error"
import { Empty, Skeleton } from "antd"
import HttpIntercepter from "../../../lib/HttpIntercepter"
import CatchError from "../../../lib/CatchError"
import Card from "../../shared/Card"

const Friends = () => {
    const { data, error, isLoading } = useSWR("/friends", Fetcher)

    if (error)
        return <Error message={error.message} />

    if (isLoading)
        return <Skeleton active />

    if (!data || data.length === 0)
        return <Empty />

    const unFriend = async (id: string) => {
        try {
            await HttpIntercepter.delete(`/friends/${id}`)
            mutate("/friends/suggested")
            mutate("/friends")
        } catch (err) {
            CatchError(err)
        }
    }

    return (
        <div className="
            grid
            grid-cols-1
            min-[400px]:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-4
            md:gap-6
        ">
            {data.map((item: any, index: number) => (
                <Card key={index}>
                    {
                        item.status === 'accepted' &&
                            <div className="
                                flex flex-col items-center
                                justify-center
                                gap-3
                                py-3
                                px-2
                                text-center
                            ">
                                <img
                                    src={item.friend.image || "/images/avt.avif"}
                                    alt={item.fullname}
                                    className="
                                        w-16 h-16
                                        rounded-full
                                        object-cover
                                        object-center
                                        border-2 border-gray-100
                                        shrink-0
                                    "
                                />

                                <h1 className="
                                    text-sm md:text-base
                                    font-medium
                                    text-black
                                    capitalize
                                    break-words
                                    max-w-full
                                ">
                                    {item.friend.fullname}
                                </h1>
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
                                <button
                                    onClick={() => unFriend(item._id)}
                                    className="
                                        bg-rose-400 text-white
                                        rounded-lg px-3 py-2
                                        text-xs font-medium
                                        hover:bg-rose-500
                                        transition-colors
                                        w-full max-w-32
                                    "
                                >
                                    <i className="ri-user-minus-line mr-1" />
                                    Unfriend
                                </button>
                            </div>
                        }                
                </Card>
            ))}
        </div>
    )
}

export default Friends
