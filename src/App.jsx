import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route,useNavigate} from 'react-router-dom'
import Home from './login/home'
import Reg from './login/Register'
import Login from './login/login'
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/Home' element={<Home></Home>}></Route>
        <Route path='/' element={<Reg></Reg>}></Route>
        <Route path='/Login' element={<Login></Login>}></Route>
        <Route path='*' element={<h1>This page doesnt exist </h1>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
