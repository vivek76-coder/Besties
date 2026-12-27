
import { useEffect } from "react"
import Avatar from "../shared/Avatar"
import Button from "../shared/Button"
import Input from "../shared/Input"
import socket from "../../lib/socket"

const Chat = () => {

    return (
        <div className="flex flex-col h-[calc(100dvh-140px)] min-h-[400px]">

            {/* Chat Messages */}
            <div className="
                flex-1 min-h-0
                overflow-y-auto overflow-x-hidden
                space-y-6
                px-2 sm:px-4
                py-4
            ">
                {Array(20).fill(0).map((_, index) => (
                    <div key={index} className="space-y-5">

                        {/* Received Message */}
                        <div className="flex items-start gap-2 sm:gap-3 max-w-[90%] sm:max-w-[80%]">

                            <div className="shrink-0">
                                <Avatar
                                    image="/images/logo.webp"
                                    size="md"
                                />
                            </div>

                            <div className="
                                min-w-0
                                bg-rose-50
                                px-3 sm:px-4
                                py-2
                                rounded-xl
                                text-pink-500
                                border border-rose-100
                                break-words
                                [overflow-wrap:anywhere]
                            ">
                                <h1 className="font-medium text-black text-sm">
                                    Er Saurav
                                </h1>

                                <p className="text-sm leading-6">
                                    Lorem, ipsum dolor sit amet consectetur
                                    adipisicing elit. Unde deserunt ipsa ex
                                    reiciendis nisi similique hic?
                                    Recusandae placeat, magnam omnis ipsam
                                    repellat nam corrupti?
                                </p>
                            </div>
                        </div>

                        {/* Sent Message */}
                        <div className="
                            flex items-start justify-end
                            gap-2 sm:gap-3
                            ml-auto
                            max-w-[90%] sm:max-w-[80%]
                        ">

                            <div className="
                                min-w-0
                                bg-violet-50
                                px-3 sm:px-4
                                py-2
                                rounded-xl
                                text-blue-500
                                border border-violet-100
                                break-words
                                [overflow-wrap:anywhere]
                            ">
                                <h1 className="font-medium text-black text-sm">
                                    Er Vivek
                                </h1>

                                <p className="text-sm leading-6">
                                    Lorem ipsum dolor sit amet consectetur
                                    adipisicing elit. Quidem ducimus
                                    veritatis vel esse error quasi numquam
                                    ipsum et asperiores, consequuntur iste.
                                </p>
                            </div>

                            <div className="shrink-0">
                                <Avatar
                                    image="/images/logo.webp"
                                    size="md"
                                />
                            </div>

                        </div>

                    </div>
                ))}
            </div>

            {/* Message Input */}
            <div className="
                shrink-0
                border-t border-gray-100
                bg-white
                p-2 sm:p-4
            ">
                <form
                    className="flex items-center gap-2 sm:gap-3"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="flex-1 min-w-0">
                        <Input
                            name="message"
                            placeholder="Type your message..."
                        />
                    </div>

                    <Button
                        type="secondary"
                        icon="send-plane-fill"
                    />

                    <button
                        type="button"
                        className="
                            shrink-0
                            w-10 h-10 sm:w-12 sm:h-12
                            flex items-center justify-center
                            bg-rose-50
                            text-rose-500
                            rounded-full
                            hover:bg-rose-400
                            hover:text-white
                            transition-colors
                        "
                    >
                        <i className="ri-attachment-2 text-xl" />
                    </button>
                </form>
            </div>

        </div>
    )
}

export default Chat
