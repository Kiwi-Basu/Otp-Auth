import React, { useState } from 'react'
import { CiMail } from "react-icons/ci";
import axios from 'axios'
import { useNavigate } from 'react-router';

const Success = () => {
  const navigate = useNavigate();
  const backtoMail = async () => {
    navigate("/")
  }
  return (
    <div className='border border-black/1 flex flex-col gap-10  p-5 rounded-xl shadow-md shadow-[#11111193]'>
      <div className='flex gap-5 flex-col items-center'>
        <CiMail className=' flex justify-center w-fit rounded-full text-[80px] p-2 bg-[#0e5df156] '/>
        <h4 className='font-semibold text-[30px]'>Email verification</h4>
        <p className='text-green-600 font-bold text-[25px]'>Success</p>

        <button className='border px-3 rounded-full py-2 bg-blue-400 text-white font-bold text-shadow-xs text-shadow-[#111] cursor-pointer' 
        onClick={backtoMail}
        > Sign in</button>

      </div>

    </div>
  )
}

export default Success