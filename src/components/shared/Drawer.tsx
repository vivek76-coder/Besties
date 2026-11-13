import { type FC } from "react"
import 'remixicon/fonts/remixicon.css'

interface DrawerInterface{
    children?: string
    title?:string
    open?: boolean
    onClose?: ()=>void
}
const Drawer: FC<DrawerInterface> = ({children="your content goes here", title='drawer title', open=true, onClose})=>{
    return(
        <div className="shadow-lg fixed top-0 w-6/12 h-full overflow-auto p-8 z-[1000] space-y-4" style={{right: open ? 0 : '-50%', transition: '0.3s'}}>
            <h1 className="text-lg font-semibold">{title}</h1>
            <div className="text-gray-500">{children}</div>
            <button className="absolute top-6 right-6" onClick={onClose}>
                <i className="ri-close-circle-fill"></i>
            </button>
        </div>
    )
}

export default Drawer