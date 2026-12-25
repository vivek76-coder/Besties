import { type FC, type ReactElement, type ReactNode } from "react";
import 'remixicon/fonts/remixicon.css'

const ButtonModel = {
    primary: 'bg-blue-500 hover:bg-blue-600 rounded font-medium text-white px-6 py-2',
    secondary: 'bg-indigo-500 hover:bg-indigo-600 rounded font-medium text-white px-6 py-2',
    danger: 'bg-rose-500 hover:bg-rose-600 rounded font-medium text-white px-6 py-2',
    warning: 'bg-amber-500 hover:bg-amber-600 rounded font-medium text-white px-6 py-2',
    dark: 'bg-zinc-500 hover:bg-zinc-600 rounded font-medium text-white px-6 py-2',
    success: 'bg-green-400 hover:bg-green-500 rounded font-medium text-white px-6 py-2',
    info: 'bg-cyan-500 hover:bg-cyan-600 rounded font-medium text-white px-6 py-2'
}

interface ButtonInterface {
    children?: ReactNode
    type?: 'primary' | "secondary" | "danger" | "warning" | "dark" | "success" | "info"
    onClick?: ()=>void
    icon?: string
    loading?: boolean
}

const Button: FC<ButtonInterface> = ({loading,children, type="primary", onClick, icon})=>{
    if(loading){
        return (
            <div>
                <i className="fa fa-spinner fa-spin"></i> Processing..
            </div>
        )
    }
    return(
        <button className={ButtonModel[type]} onClick={onClick}>
            {
                icon && 
                <i className={`ri-${icon} mr-1`}></i>
            }
            {
                children
            }
        </button>
    )
}
export default Button