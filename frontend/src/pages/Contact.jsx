import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center pt-10 text-2xl text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>
      <div className='flex flex-col md:flex-row my-10 justify-center gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
          <p className='text-gray-500'>34332 William Station <br />Suite 545, Washington, USA</p>
          <p className='text-gray-500'>Tel: (453) 333-3434 <br /> Email: dummyDoctor32@gmail.com</p>
          <p className='font-semibold text-lg text-gray-600'>CAREERS AT PRESCRIPTO</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='border border-black px-8 py-4 cursor-pointer hover:bg-black hover:text-white tranisiton-all duration-500 text-sm'>Explore Jobs</button>
        </div>
      </div>
    </div>
  )
}

export default Contact
