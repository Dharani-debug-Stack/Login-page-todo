import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter,Route,Routes} from 'react-router'
import Sign from './pages/Sign'
import Login from './pages/Login'
import Landing from './pages/Landing'
function App() {
   const [suser,setuser]=useState([
    {
      user:"abc",
      password:123
    }
  ])

  return (
    <div>
     <BrowserRouter>
             <Routes>
              <Route path="/" element={<Login suser={suser} setuser={setuser} />}></Route>
               <Route path="/Sign" element={<Sign suser={suser} setuser={setuser}/>}></Route>
<Route path="/Landing" element={<Landing/>}></Route>
              </Routes></BrowserRouter>

    </div>
  )
}

export default App
