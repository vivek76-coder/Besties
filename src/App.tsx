import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/app/Layout"
import 'remixicon/fonts/remixicon.css'
import Login from "./components/Login"
import Home from "./components/Home"
import Signup from "./components/Signup"
import Chat from "./components/app/Chat"
import Video from "./components/app/Video"
import Audio from "./components/app/Audio"
import NotFound from "./components/NotFound"
import Post from "./components/app/Post"
import Dashboard from "./components/app/Dashboard"
import Context from "./Context"
import { useState } from "react"
import 'font-awesome/css/font-awesome.min.css'
import { ToastContainer } from "react-toastify"
import AuthGuard from "./Guards/AuthGuard"
import RedirectGuard from "./Guards/RedirectGuard"
import Friends from "./components/app/Friend/Friends"

const App = () =>{
  const [session, setSession] = useState(null)  
  return(
    <Context.Provider value={{session, setSession}}>
      <BrowserRouter>
      
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route element={<RedirectGuard/>}>
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
          </Route>
          <Route element={<AuthGuard/>}>
            <Route path="/app" element={<Layout/>}>
              <Route path="Dashboard" element={<Dashboard/>}/>
              <Route path="chat" element={<Chat/>}/>
              <Route path="video-call" element={<Video/>}/>
              <Route path="voice-chat" element={<Audio/>} />
              <Route path="friends" element={<Friends/>}/>
              <Route path="posts" element={<Post/>}/>
            </Route>
          </Route>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </Context.Provider>
  )
}
export default App