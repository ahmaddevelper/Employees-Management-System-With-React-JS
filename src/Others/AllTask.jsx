import React, { useContext } from 'react'
import { DataContext } from '../context/AuthProvider'

const AllTask = () => {


    const [UserDate,setUserDate] = useContext(DataContext)

    return (
        <div id='Div' className='bg-[#1C1C1C] mt-4 p-4 rounded font-Poppins'>
            <div className=' bg-red-400 mt-1 mb-2 flex justify-between px-4 py-2 rounded'>
                <h2 className='text-lg w-1/5 bg'>Employee Name</h2>
                <h3 className='text-lg w-1/5'>New Tasks</h3>
                <h5 className='text-lg w-1/5'>Active Task</h5>
                <h5 className='text-lg w-1/5'>Completed</h5>
                <h5 className='text-lg w-1/5'>Failed</h5>
            </div>
            <div id='flex'>
                {UserDate.map((elem,idx) => {
                return <div key={idx} className='border-emerald-500 border-2 mt-2  flex justify-between px-4 py-2 rounded'>
                    <h2 className='text-xl font-Poppins w-1/5'>{elem.firstName}</h2>
                    <h3 className='text-xl font-NeueMachina w-1/5 text-blue-400'>{elem.taskCounts.newTask}</h3>
                    <h5 className='text-xl font-NeueMachina w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
                    <h5 className='text-xl font-NeueMachina w-1/5 text-white'>{elem.taskCounts.completed}</h5>
                    <h5 className='text-xl font-NeueMachina w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
                </div>

            })}
            </div>

        </div>
    )
}

export default AllTask