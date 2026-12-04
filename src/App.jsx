
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import './App.css'
import AdminPage from '../pages/adminpage'
import Homepage from '../pages/homepage'
import ProductCard from '../components/productCard'
import TrendingProducts from '../components/trending'
import Testpage from '../pages/test'
import LoginPage from '../pages/loginPage'
import { Toaster } from 'react-hot-toast'

function App() {


  return (

      <div className="w-full h-screen ">
            <Toaster position="top-right"/>
            <Routes>
                  <Route path='/*' element={<Homepage />} />
                  <Route path="/admin/*" element={<AdminPage />} />
                  <Route path="/test" element={<Testpage/>} />
                  <Route path="/login" element={<LoginPage/>} />
            </Routes>

      </div>

  )
}

export default App
