import React from 'react'
import {CornerDownRight} from 'lucide-react'
const Navbar = () => {
  return (
    <div className='h-auto p-4 '>
        <div className='flex items-center justify-between'>
                <h4 className='text-white bg-black sm:py-3 sm:px-12 rounded-full uppercase tracking-wider py-2 px-8 text-sm sm:text-xl whitespace-nowrap md:text-sm '>target audience</h4>
                <h4 className='bg-gray-200 uppercase tracking-wider py-3 px-12 rounded-full text-sm sm:text-xl md:text-sm whitespace-nowrap flex items-center justify-center gap-2 '><CornerDownRight size ={15} className='text-black font-bold'/>digital banking platform </h4>
        </div>    
    </div>
      )
}

export default Navbar