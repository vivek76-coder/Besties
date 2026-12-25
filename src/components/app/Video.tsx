
import Button from "../shared/Button"

const Video = () => {
    return (
        <div className="w-full space-y-4">

            {/* Main Video */}
            <div className="
                bg-black
                w-full
                aspect-video
                relative
                rounded-xl
                overflow-hidden
            ">
                <video
                    className="w-full h-full object-cover"
                    autoPlay
                    playsInline
                />

                {/* Username */}
                <button
                    className="
                        absolute bottom-3 left-3
                        text-xs sm:text-sm
                        px-3 py-1.5
                        rounded-lg text-white
                        bg-white/20 backdrop-blur-sm
                    "
                >
                    Rahul Kumar
                </button>

                {/* Fullscreen */}
                <button
                    className="
                        absolute bottom-3 right-3
                        w-9 h-9
                        flex items-center justify-center
                        rounded-lg text-white
                        bg-white/20
                        hover:bg-white/40
                        transition
                    "
                >
                    <i className="ri-fullscreen-line text-lg" />
                </button>
            </div>

            {/* Participants and Controls */}
            <div className="
                flex flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-4
            ">

                {/* Participants */}
                <div className="
                    grid
                    grid-cols-2
                    sm:grid-cols-3
                    gap-3
                    flex-1
                ">

                    {/* Participant 1 */}
                    <div className="
                        bg-black
                        aspect-video
                        relative
                        rounded-xl
                        overflow-hidden
                    ">
                        <video
                            className="w-full h-full object-cover"
                            autoPlay
                            playsInline
                        />

                        <span className="
                            absolute bottom-2 left-2
                            text-xs text-white
                            bg-white/20
                            px-2 py-1
                            rounded-md
                        ">
                            Rahul
                        </span>
                    </div>

                    {/* Add Participant */}
                    <div className="
                        border-2 border-dashed
                        border-gray-300
                        rounded-xl
                        aspect-video
                        flex flex-col
                        items-center
                        justify-center
                        gap-2
                    ">
                        <i className="ri-user-add-line text-2xl text-gray-400" />

                        <Button
                            type="primary"
                            icon="user-add-line"
                        >
                            Add
                        </Button>
                    </div>

                </div>

                {/* Video Controls */}
                <div className="
                    flex
                    justify-center
                    items-center
                    gap-3
                    bg-gray-50
                    rounded-xl
                    p-3
                    lg:bg-transparent
                    lg:p-0
                ">

                    {/* Video */}
                    <button className="
                        bg-green-500
                        text-white
                        w-11 h-11 sm:w-12 sm:h-12
                        rounded-full
                        hover:bg-green-400
                        transition
                    ">
                        <i className="ri-video-on-ai-line text-lg" />
                    </button>

                    {/* Microphone */}
                    <button className="
                        bg-amber-500
                        text-white
                        w-11 h-11 sm:w-12 sm:h-12
                        rounded-full
                        hover:bg-amber-400
                        transition
                    ">
                        <i className="ri-mic-line text-lg" />
                    </button>

                    {/* Screen Share */}
                    <button className="
                        bg-blue-500
                        text-white
                        w-11 h-11 sm:w-12 sm:h-12
                        rounded-full
                        hover:bg-blue-400
                        transition
                    ">
                        <i className="ri-bubble-chart-line text-lg" />
                    </button>

                </div>

            </div>
        </div>
    )
}

export default Video
