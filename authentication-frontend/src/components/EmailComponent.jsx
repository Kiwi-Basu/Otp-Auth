import React, { useState } from 'react'
import { CiMail } from "react-icons/ci";
import axios from 'axios'
import { useNavigate } from 'react-router';

const EmailComponent = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleClick = async() => {
    const response = await axios.post('http://localhost:4000/sendEmail',
      {email},
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )

    if(response.data.success)
    {
      localStorage.setItem("email",email);
      navigate("/otp")
    }else 
    {
      alert("sending email failed");
    }
  }

  return (
    <div className='border border-black/1 flex flex-col gap-10  p-5 rounded-xl shadow-md shadow-[#11111193]'>
      <div className='flex gap-5 flex-col items-center'>
        <CiMail className=' flex justify-center w-fit rounded-full text-[80px] p-2 bg-[#0e5df156] '/>
        <h4 className='font-semibold text-[30px]'>Email verification</h4>
      </div>

      <div className=''>
        <input
          className='border py-2  px-2  border-black/20 rounded-md mx-3 my-2 '
          onChange={(e) => {setEmail(e.target.value)}}
          type="email" name="email" onKeyDownCapture={(e) => {
            if(e.key =="Enter") {
              handleClick()
            }
          }} placeholder='Enter your email' /> 
        <button
          className='border rounded-full px-3 py-2.5 cursor-pointer  bg-blue-500 text-white'
        onClick={handleClick}>GET OTP</button>
      </div>
    </div>
  )
}

export default EmailComponent