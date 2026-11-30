import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/app/Layout"
import 'remixicon/fonts/remixicon.css'

const App = () =>{
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App