import type { FC, ReactElement, ReactNode } from "react"
interface CardInterface{
    children?: ReactNode
    title?: ReactNode
    footer?: ReactElement
    divider?: boolean
    noPadding?:boolean
    noBorder?: boolean 
    noShadow?: boolean
}
const Card: FC<CardInterface>  = ({children, title, footer, divider=false, noPadding=false, noBorder=false, noShadow=false})=>{
    return( 
        <div className={`{bg-white ${noShadow?'':'shadow-lg'} ${noPadding ? '' :'px-5 py-4'} rounded-lg ${noBorder ? '': 'border border-gray-100 '}space-y-2`}>
            {
                title && 
                <h1 className="text-lg font-semibold">{title}</h1>
            }

            {
                divider && 
                <div className="boder-b border-b-gray-100 -mx-5 my-4"/>
            }

            {
                children && 
                <div className="text-gray-500">{children}</div>
            }

            {
                footer &&
                <div className="mt-4">{footer}</div>
            }
        </div>
    )
}

export default Card