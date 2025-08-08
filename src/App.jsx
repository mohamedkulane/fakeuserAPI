import { Route, Router, Routes } from "react-router-dom"
import Header from "./pages/header"
import Home from "./pages/home"
import User from "./pages/user"
import About from "./pages/about"

function App (){
  return <>
  <Header/>
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/users" element={<User/>} />
    <Route path="/about" element={<About/>} />
  </Routes>
  </>
}
export default App