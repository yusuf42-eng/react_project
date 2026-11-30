import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Page/Home'
import {Routes,BrowserRouter,Route} from 'react-router-dom'
import ProductServices from './Page/ProductServices'
import Contacts from './Page/Contacts'
import Layout from './Components/layout/Layout'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
 <BrowserRouter>

      {/* Routes */}
      <Routes>

      <Route path="/login" element={<Home />} />
      <Route path="/register" element={<Home />} />

        <Route element={<Layout />} >
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<ProductServices />} />
        <Route path="/contact" element={<Contacts />} />
        </Route>
      </Routes>
    </BrowserRouter>
       
    </>
  )
}

export default App
