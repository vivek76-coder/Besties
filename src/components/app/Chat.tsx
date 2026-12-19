import Avatar from "../shared/Avatar"
import Button from "../shared/Button"
import Input from "../shared/Input"

const Chat = ({})=>{
    return(
        <div>
            <div className="h-[450px] overflow-auto space-y-12 pr-6 relative ">
                {
                    Array(20).fill(0).map((item, index)=>(
                        <div key={index} className="flex flex-col gap-4 items-start">
                            <Avatar image="images/logo.webp" size="md" />
                            <div className="relative bg-rose-50 px-4 py-2 rounded-lg flex-1 text-pink-500 border border-rose-100">
                                <h1 className="font-medium text-black">Er Saurav</h1>
                                <label>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Unde deserunt ipsa ex reiciendis nisi similique hic? Recusandae placeat, magnam omnis ipsam repellat nam corrupti?</label>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="relative bg-violet-50 px-4 py-2 rounded-lg flex-1 text-blue-500 border border-violet-100">
                                    <h1 className="font-medium text-black">Er Vivek</h1>
                                    <label>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem ducimus veritatis vel esse error quasi numquam ipsum et asperiores, consequuntur iste, sequi ut excepturi!</label>
                                    <i className="ri-arrow-right-s-fill absolute top-0 -right-5 text-4xl text-violet-50"></i>
                                </div>
                                <Avatar image="images/logo.webp" size="md" />
                            </div>
                        </div>
                    ))
                }
            </div>
            
            <div className="p-3">
                <div className="flex items-cetner gap-4">
                    <form className="flex gap-4 flex-1">
                        <Input name="message" placeholder="type your message here"/>
                        <Button type="secondary" icon="send-phone-fill">send</Button>
                    </form>
                    <button className="w-12 h-12 bg-rose-50 text-rose-50 rounded-full hover:bg-rose-400 hover:text-white"><i className="ri-attachment-2"></i></button>
                </div>
            </div>
        </div>
    )
}
export default Chat