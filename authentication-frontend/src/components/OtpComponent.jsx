import React, { useState } from 'react'
import { MdOutlineShield } from "react-icons/md";
import axios from 'axios';
import { useNavigate } from 'react-router';

const OtpComponent = () => {
  const navigate = useNavigate();
  const [otpNumber, setOtpNumber] = useState("");
  const email = localStorage.getItem("email");

  const handleResetClick = async () => {
    try{
      const response = await axios.post("http://localhost:4000/resendOtp",
        {email},
        {headers : {"Content-Type" : "application/json"}}
      )
    }catch (err) {
      console.log(err)
    }
  }

  const handleClick = async () => {
    try{

      const response = await axios.post("http://localhost:4000/verifyOtp",
        { Otp : otpNumber },
        {
          headers: {"Content-Type": "application/json"}
        }
      )
      console.log(response.data);
  
      if(response.data.success){
        navigate("/success")
      }
    }
  catch(err){
    console.log(err)
    navigate("/failure")
  }
  }  

  return (
    <div className='border border-black/1 flex flex-col gap-10  p-5 rounded-xl shadow-md shadow-[#11111193]'>
          <div className='flex gap-5 flex-col items-center'>
            <MdOutlineShield className=' flex justify-center w-fit rounded-full text-[80px] p-2 bg-[#0ef1b956] '/>
            <h4 className='font-semibold text-[30px]'>OTP Verification</h4>
          </div>
    
          <div className='flex'>
            <div >
              <input
              className='border py-2 px-2  border-black/20 rounded-md mx-3 my-2 '
              onChange={(e) => {setOtpNumber(e.target.value)}}
              type="number" name="Otp" onKeyDownCapture={(e) => {
                if(e.key =="Enter") {
                  handleClick()
                }
              }} placeholder='Enter your otp' /> 
              <p onClick={handleResetClick} className='hover:text-blue-300   mx-4 underline text-blue-600 cursor-pointer'>resend otp</p>
            </div>
            
            <button
              className='border rounded-full w-fit h-fit my-2 cursor-pointer  px-3 py-2 bg-[#AEFAE7] text-black font-semibold border-black/10'
            onClick={handleClick}>VERIFY</button>
          </div>
        </div>
  )
}

export default OtpComponent