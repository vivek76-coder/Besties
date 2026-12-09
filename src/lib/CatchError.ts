import { isAxiosError } from 'axios'
import { toast, type ToastPosition } from 'react-toastify'

const CatchError = (err: any, position: ToastPosition = "bottom-center")=>{
    if(isAxiosError(err))
        toast.error(err.response?.data.message, {position})

    if(err instanceof Error)
        toast.error(err.message)
    
}

export default CatchError