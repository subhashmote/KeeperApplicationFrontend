import React from 'react'
import { LeftBarGraph } from './LeftBarGraph'
import { RightBarGraph } from './RightBarGraph'

const Dashboard = () => {
  return (
    <div className='flex justify-center items-center p-6'>
      <div className='flex w-full gap-4 m-4'>
        <div className='w-full h-full'><LeftBarGraph /></div>
        <div className='w-full h-full'><RightBarGraph /></div>
      </div>

    </div>
  )
}

export default Dashboard
