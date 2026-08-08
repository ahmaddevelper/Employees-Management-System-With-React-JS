import React from 'react'

const TaskListNumbers = ({ data }) => {
    
    return (
        <div className='flex justify-between gap-8 mt-10'>
            <div className='py-6 px-9 w-[45%] bg-red-400 rounded-xl'>
                <h1 className='text-3xl font-extrabold'>{data.taskCounts.newTask}</h1>
                <h2 className='text-xl font-bold'>New Task</h2>
            </div>
            <div className='py-6 px-9 w-[45%] bg-blue-400 rounded-xl'>
                <h1 className='text-3xl font-extrabold'>{data.taskCounts.completed}</h1>
                <h2 className='text-xl font-bold'>Completed</h2>
            </div>
            <div className='py-6 px-9 w-[45%] bg-green-400 rounded-xl'>
                <h1 className='text-3xl font-extrabold text-black'>{data.taskCounts.active}</h1>
                <h2 className='text-xl font-extrabold text-black '>Accepted</h2>
            </div>
            <div className='py-6 px-9 w-[45%] bg-red-700 rounded-xl'>
                <h1 className='text-3xl font-extrabold'>{data.taskCounts.active}</h1>
                <h2 className='text-xl font-bold'>Failed</h2>
            </div>
        </div>
    )
}

export default TaskListNumbers