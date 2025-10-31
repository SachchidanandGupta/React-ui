import React from 'react'
import LeftContext from './LeftContext'
import RightContext from './RightContext'

const Context1Page = () => {
  return (
    <div className='flex items-center justify-between h-[90vh] w-full p-4 gap-4'>
        <LeftContext/>
        <RightContext/>
    </div>
  )
}

export default Context1Page