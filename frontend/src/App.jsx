import axios from 'axios'
import { BrowserRouter, Route, Routes } from 'react-router'
import { useState } from 'react'
import AuthContext from './Contexts/AuthContext'
import HomePage from './Pages/HomePage'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import authService from './Services/authServices'
import Header from './Components/Header'
import './App.css'

const token = window.localStorage.getItem('token')
if (token && authService.isConnected()) {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`
}

function App() {
  const [isConnected, setIsConnected] = useState(authService.isConnected());

  return (
    <AuthContext.Provider value={{ isConnected, setIsConnected }}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}

export default App