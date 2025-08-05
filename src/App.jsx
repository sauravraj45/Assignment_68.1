import React  from 'react';
import LoginPage from './LoginPage';
import SignUpPage from './SignUpPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import { Routes, Route } from 'react-router-dom';



function App() {
  let path=window.location.pathname;

 
  return (
     
     
     <div className='flex flex-col bg-gray-200 h-screen'>
          <Routes>
            <Route index  element={<LoginPage />} ></Route>
            <Route path={"/signup"} index element={<SignUpPage />} ></Route>
            <Route path={"/forgotpassword"} element={<ForgotPasswordPage />} ></Route>
          </Routes>
      </div>
   
    
  )
}

export default App








