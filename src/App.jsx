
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
import RegisterPage from '../pages/registerpage'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ForgetPassword from '../pages/forgetPassword'
//916112702083-0shrmjkptg4f9293luisvfs328pva11i.apps.googleusercontent.com

function App() {


  return (
<GoogleOAuthProvider clientId="916112702083-0shrmjkptg4f9293luisvfs328pva11i.apps.googleusercontent.com">
      <div className="w-full h-screen ">
            <Toaster position="top-right"/>
            <Routes>
                  <Route path='/*' element={<Homepage />} />
                  <Route path="/admin/*" element={<AdminPage />} />
                  <Route path="/test" element={<Testpage/>} />
                  <Route path="/login" element={<LoginPage/>} />
                  <Route path="/register" element={<RegisterPage/>} />
                  <Route path="/forgot-password" element={<ForgetPassword/>} />
            </Routes>

      </div>
      </GoogleOAuthProvider>

  )
}

export default App
