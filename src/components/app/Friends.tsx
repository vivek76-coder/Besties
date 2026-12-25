
import { Fetcher } from "../../lib/Fetcher"
import Card from "../shared/Card"
import useSWR, { mutate } from "swr"
import Error from "../shared/Error"
import { Empty, Skeleton } from "antd"
import CatchError from "../../lib/CatchError"
import HttpIntercepter from "../../lib/HttpIntercepter"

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
            {data.map((item: any) => (
                <Card key={item._id}>
                    <div className="
                        flex flex-col items-center
                        justify-center
                        gap-3
                        py-3
                        px-2
                        text-center
                    ">

                        <img
                            src={item.image || "/images/avt.avif"}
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
                            {item.fullname}
                        </h1>

                        {item.status === "accepted" ? (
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
                        ) : (
                            <button
                                onClick={() => unFriend(item._id)}
                                className="
                                    bg-green-400 text-white
                                    rounded-lg px-3 py-2
                                    text-xs font-medium
                                    hover:bg-green-500
                                    transition-colors
                                    w-full max-w-32
                                "
                            >
                                <i className="ri-check-double-line mr-1" />
                                Request Sent
                            </button>
                        )}

                    </div>
                </Card>
            ))}
        </div>
    )
}

export default Friends
