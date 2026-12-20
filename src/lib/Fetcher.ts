import HttpIntercepter from "./HttpIntercepter"

export const Fetcher = async (url: string)=>{
    try{
        const {data} = await HttpIntercepter.get(url)
        return data
    } catch(err: any){
        throw new Error(err)
    }
}