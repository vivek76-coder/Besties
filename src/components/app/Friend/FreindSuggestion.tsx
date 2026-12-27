import useSWR, { mutate } from 'swr'
import { Empty, Skeleton } from "antd"
import { useState } from "react"
import { Fetcher } from '../../../lib/Fetcher'
import HttpIntercepter from '../../../lib/HttpIntercepter'
import CatchError from '../../../lib/CatchError'
import Error from '../../shared/Error'
import Card from '../../shared/Card'
import SmallButton from '../../shared/SmallButton'
interface LoadingInterface {
    state: boolean
    index: number
}

const FriendSuggestion = ()=>{
    const [loading, setLoading] = useState<LoadingInterface>({state:false, index: 0})
    const {data, error ,isLoading} = useSWR('/friends/suggested', Fetcher)
    const sendFriendsRequest = async(id: any, index:number)=>{
        try{
            setLoading({state:true, index})
            await HttpIntercepter.post("/friends", {friend: id})
            mutate("/friends/suggested")
            mutate("/friends")
        } 
        catch(err){
            CatchError(err)
        }
        finally{
            setLoading({state:false, index: 0})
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
    )
}

export default FriendSuggestion