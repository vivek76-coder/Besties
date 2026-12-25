import { Fetcher } from "../../lib/Fetcher"
import Card from "../shared/Card"
import useSWR, { mutate } from 'swr'
import { Empty, Skeleton } from "antd"
import Error from "../shared/Error"
import { useState } from "react"
import CatchError from "../../lib/CatchError"
import HttpIntercepter from "../../lib/HttpIntercepter"

interface LoadingInterface {
    state: boolean
    index: number
}

const FriendRequest = ()=>{
    const [loading, setLoading] = useState<LoadingInterface>({state:false, index: 0})
    const {data, error ,isLoading} = useSWR('/friends/request', Fetcher)
    const updateFriendRequest = async (id: string)=> {
        try{
           await HttpIntercepter.put(`/friends/${id}`, {status: 'accepted'})
           mutate("/friends")
           mutate("/friends/request")
        } catch(err){
            CatchError(err)
        }
    }
    if(error)
        return <Error message={error.message}/>
    if(isLoading)
        return <Skeleton active/>
    if(data.length ===0)
        return <Empty />
    return(
            <Card noBorder noPadding noShadow>
                    <div className="space-y-5">
                        {
                            data.map((item: any, index: number)=>(
                                <div key={index} className="flex gap-4 justify-between items-center">
                                    <div className="flex items-center gap-2">
                                    <img src={item.user.image ||"/images/logo.webp"} alt="webp" className="w-14 h-14 min-w-14 min-h-14 aspect-square rounded-full object-cover object-center"/>
                                        <h1 className="text-black font-medium">{item.user.fullname}</h1>
                                    </div>
                                    <div className="flex justify-around gap-3">
                                        <button className="w-8 h-8 rounded-full border border-rose-500 hover:bg-rose-500 hover:text-white text-rose-500"><i className="ri-close-line"></i></button>                                  
                                        <button onClick={()=>updateFriendRequest(item._id)} className="w-8 h-8 rounded-full border border-amber-500 hover:bg-amber-500 hover:text-white text-amber-500"><i className="ri-check-line"></i></button>      
                                    </div>
                                </div>
                            ))
                        }
                    </div>
            </Card>
    )
}

export default FriendRequest