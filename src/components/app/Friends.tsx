import { Fetcher } from "../../lib/Fetcher"
import Card from "../shared/Card"
import useSWR, { mutate } from 'swr'
import Error from "../shared/Error"
import { Empty, Skeleton } from "antd"
import CatchError from "../../lib/CatchError"
import HttpIntercepter from "../../lib/HttpIntercepter"
const Friends = ()=>{
    const {data, error, isLoading} = useSWR('/friends', Fetcher)
    console.log(data)
    if(error)
        return <Error message={error.message}/>
    if(isLoading)
        return <Skeleton active/>
    if(data.length === 0)
        return <Empty/>
    const unFriend = async (id: string)=>{
        try{
            await HttpIntercepter.delete(`/friends/${id}`)
            mutate("/friends/suggested")
            mutate("/friends")
        } catch(err){
            CatchError(err)
        }
    }
    return(
        <div className="grid grid-cols-3 gap-8">
            {
                data.map((item: any, index: number)=>(
                    <Card key={index}>
                        <div className="flex flex-col items-center gap-3">
                            <img src={item.image || "/images/avt.avif"} alt="avif" className="w-16 h-16 rounded-full object-cover"/>
                            <h1 className="text-base font-medium text-black">{item.fullname}</h1>
                           {
                            item.status === 'accepted' ? 
                            <button onClick={()=>unFriend(item._id)} className="bg-rose-400 text-white rounded px-2 py-1 text-xs hover:bg-rose-500 mt-1 font-medium">
                                <i className="ri-user-minus-line mr-1"></i>
                                Unfriend
                            </button>
                            :
                             <button onClick={()=>unFriend(item._id)} className="bg-green-400 text-white rounded px-2 py-1 text-xs hover:bg-gray-500 mt-1 font-medium">
                                <i className="ri-check-double-line mr-1"></i>
                                request sent
                            </button>
                           }
                        </div>
                    </Card>
                ))
            }
        </div>
    )
}

export default Friends