
import Card from "../shared/Card"
import Divider from "../shared/Divider"
import IconButton from "../shared/IconButton"

const Post = () => {
    const posts = Array.from({ length: 20 }, (_, index) => index)

    return (
        <div className="w-full space-y-5 md:space-y-8">

            {posts.map((item) => (
                <Card key={item}>
                    <div className="w-full min-w-0 space-y-4">

                        {/* Post Content */}
                        <p className="
                            text-sm sm:text-base
                            leading-relaxed
                            break-words
                            [overflow-wrap:anywhere]
                        ">
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                            Odit repudiandae ad odio aspernatur magnam amet ipsum
                            consequuntur numquam, aperiam neque eos vel labore,
                            dolorum minus recusandae? Blanditiis nam, deserunt dolore,
                            adipisci enim maiores atque error ullam, culpa quas animi
                            quisquam! Quaerat dolor vitae excepturi neque, amet repellat
                            eligendi officiis doloremque eius debitis! Error veritatis
                            quo voluptatum!
                        </p>

                        {/* Date and Actions */}
                        <div className="
                            flex flex-col
                            min-[400px]:flex-row
                            min-[400px]:justify-between
                            min-[400px]:items-center
                            gap-3
                        ">
                            <label className="text-xs sm:text-sm text-gray-500">
                                Jan 2, 2030 07:00 PM
                            </label>

                            <div className="flex items-center gap-2">
                                <IconButton
                                    type="info"
                                    icon="edit-line"
                                />

                                <IconButton
                                    type="danger"
                                    icon="delete-bin-4-line"
                                />
                            </div>
                        </div>

                        <Divider />

                        {/* Post Actions */}
                        <div className="
                            flex flex-wrap
                            items-center
                            gap-5 sm:gap-6
                        ">

                            {/* Like */}
                            <button
                                type="button"
                                aria-label="Like post"
                                className="
                                    flex items-center gap-2
                                    text-amber-500
                                    hover:text-amber-600
                                    transition
                                "
                            >
                                <i className="ri-thumb-up-line text-xl" />
                                <span className="text-sm font-medium">20K</span>
                            </button>

                            {/* Dislike */}
                            <button
                                type="button"
                                aria-label="Dislike post"
                                className="
                                    flex items-center gap-2
                                    text-rose-500
                                    hover:text-rose-600
                                    transition
                                "
                            >
                                <i className="ri-thumb-down-line text-xl" />
                                <span className="text-sm font-medium">20K</span>
                            </button>

                            {/* Comment */}
                            <button
                                type="button"
                                aria-label="View comments"
                                className="
                                    flex items-center gap-2
                                    text-cyan-500
                                    hover:text-cyan-600
                                    transition
                                "
                            >
                                <i className="ri-chat-ai-line text-xl" />
                                <span className="text-sm font-medium">20K</span>
                            </button>

                        </div>

                    </div>
                </Card>
            ))}

        </div>
    )
}

export default Post
