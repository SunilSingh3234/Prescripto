import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/* ---------------left section------------------- */}
        <div>
            <img className='mb-5 w-40' src={assets.logo} alt="" />
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus consequuntur harum error blanditiis fuga esse enim magnam laudantium aperiam. Fugiat excepturi saepe laboriosam maiores aperiam ipsum quae. Est, voluptates dolor?</p>
        </div>

        {/* ---------------center section------------------- */}
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>


        {/* ---------------right section------------------- */}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+91-89982-88382</li>
                <li>doctorsweb@gamil.com</li>
            </ul>
        </div>
      </div>
      {/* --------------------copyright----------------- */}
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2026@ Prescripto - All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
