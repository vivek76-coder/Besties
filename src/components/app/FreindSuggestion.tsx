import { Fetcher } from "../../lib/Fetcher"
import Card from "../shared/Card"
import useSWR, { mutate } from 'swr'
import { Skeleton } from "antd"
import Error from "../shared/Error"

import { useState } from "react"
import CatchError from "../../lib/CatchError"
import HttpIntercepter from "../../lib/HttpIntercepter"
import SmallButton from "../shared/SmallButton"

interface LoadingInterface {
    state: boolean
    index: number
}

const FriendSuggestion = ()=>{
    const [loading, setLoading] = useState<LoadingInterface>({state:false, index: 0})
    const {data, error ,isLoading} = useSWR('/friends', Fetcher)
    const sendFriendsRequest = async(id: any, index:number)=>{
        try{
            setLoading({state:true, index})
            await HttpIntercepter.post("/friends", {friend: id})
            mutate("/friends")
            mutate("/friends/fetch")
        } 
        catch(err){
            CatchError(err)
        }
        finally{
            setLoading({state:false, index: 0})
        }
    }
    return(
        <div className="h-[250px] overflow-auto rounded-2xl border border-red-200 shadow-sm max-w-md mx-auto">
            <Card title="suggestedd" divider>
                {isLoading && <Skeleton active/>}
                {error && <Error message={error.message}/>}
                    <div className="space-y-5">
                        { data &&
                            data.map((item: any, index: number)=>(
                                <div key={index} className="flex gap-4 items-center">
                                    <img src={item.image ||"/images/logo.webp"} alt="webp" className="w-14 h-14 min-w-14 min-h-14 aspect-square rounded-full object-cover object-center"/>
                                    <div>
                                        <h1 className="text-black font-medium">{item.fullname}</h1>
                                        <SmallButton loading={loading.state=== true && loading.index === index  } type="success" icon="user-add-line" onClick={()=>sendFriendsRequest(item._id, index)}>add User</SmallButton>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
            </Card>
        </div>
    )
}

export default FriendSuggestion