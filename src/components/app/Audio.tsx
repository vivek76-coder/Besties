
import Button from "../shared/Button"
import Card from "../shared/Card"

const Audio = () => {
    const participants = Array.from({ length: 20 }, (_, index) => index)

    return (
        <div className="w-full space-y-6 md:space-y-8">

            {/* Participants */}
            <div className="
                grid
                grid-cols-1
                min-[400px]:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-4
                md:gap-6
            ">
                {participants.map((item) => (
                    <Card key={item} title="Er Saurav">
                        <div className="
                            flex flex-col
                            items-center
                            justify-center
                            gap-4
                            py-4
                        ">
                            <img
                                src="/images/logo.webp"
                                alt="Er Saurav"
                                className="
                                    w-24 h-24
                                    sm:w-28 sm:h-28
                                    md:w-32 md:h-32
                                    lg:w-36 lg:h-36
                                    rounded-full
                                    object-cover
                                    object-center
                                    aspect-square
                                    border-4 border-gray-100
                                    shrink-0
                                "
                            />

                            <span className="text-sm text-green-500 font-medium">
                                <i className="ri-mic-line mr-1" />
                                Connected
                            </span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Audio Controls */}
            <div className="
                flex flex-col
                sm:flex-row
                items-center
                justify-center
                sm:justify-between
                gap-4
                bg-gray-50
                rounded-xl
                p-4
                sticky bottom-0
            ">

                {/* Microphone */}
                <button
                    type="button"
                    aria-label="Toggle microphone"
                    className="
                        w-12 h-12
                        shrink-0
                        rounded-full
                        flex items-center justify-center
                        bg-amber-500
                        text-white
                        hover:bg-amber-400
                        active:scale-95
                        transition
                    "
                >
                    <i className="ri-mic-line text-xl" />
                </button>

                {/* End Call */}
                <Button
                    icon="close-circle-fill"
                    type="danger"
                >
                    End Call
                </Button>

            </div>

        </div>
    )
}

export default Audio
