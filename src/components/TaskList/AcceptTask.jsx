import React from 'react'

const AcceptTask = ({data}) => {    
    return (
        <div className='shrink-0 h-full w-83 bg-red-400 rounded-xl p-4'>
            <div className='flex justify-between items-center '>
                <h3 className='bg-red-700 px-2 py-2 font-bold rounded'>{data.category}</h3>
                <h4 className='font-bold text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='font-bold mt-4 text-xl tracking-wide'>{data.TaskTitle}</h2>
            <p className='text-sm font-light mt-4 font-Poppins'>{data.taskDescription}</p>
            <div className='flex justify-between gap-5 mt-4 font-bold'>
                <button className='bg-green-500 px-3 py-3 whitespace-nowrap rounded text-sm '>Mark as Completed</button>
                <button className='bg-red-500 px-2 py-1 whitespace-nowrap rounded text-sm'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask