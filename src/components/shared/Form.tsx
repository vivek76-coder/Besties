import type { FC } from "react"

interface FormInterface {
    children?: any
    onValue?: any
}
const Form: FC<FormInterface> = ({children, onValue}) =>{
    const getValue = (e: any) =>{
        e.preventDefault()
        const form = e.target
        const inputs = form.getElementByTagName('input')
        const formData = {}
        for(let input of inputs){
            const key = input.name
            const value = input.value
            formData[key] = value
        }
        onValue(formData)
    }
    return(
        <form onSubmit={getValue}>
            {children}
        </form>
    )
}
export default Form