import React from 'react'
import EmailComponent from './components/EmailComponent'
import OtpComponent from './components/OtpComponent'
import Success from './components/Success'
import Failure from './components/Failure'
import { Routes, Route } from 'react-router'

const App = () => {
  return (
    <>
    <div className='h-screen w-auto  flex justify-center items-center'>
      <Routes>
      <Route path= "/" element ={ <EmailComponent /> } />
      <Route path= "/otp" element ={ <OtpComponent /> } />
      <Route path= "/success" element ={ <Success /> } />
      <Route path= "/failure" element ={ <Failure /> } />   
      </Routes>  
    </div>
    
    <div>
      
    </div>


    </>
  )
}

export default App