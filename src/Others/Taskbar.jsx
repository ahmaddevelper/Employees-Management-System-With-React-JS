import React, { useContext, useState } from 'react'
import { DataContext } from '../context/AuthProvider'

const Taskbar = () => {


  const [UserDate, setUserDate] = useContext(DataContext)

  const [TaskTitle, setInput1] = useState('')
  const [taskDate, setInput2] = useState('')
  const [AsignTo, setInput3] = useState('')
  const [category, setInput4] = useState('')
  const [taskDescription, setInput5] = useState('')
  const [Newtask, setNewTask] = useState({})
  const FromHandler = (e) => {
    e.preventDefault()
    setNewTask({ TaskTitle, taskDate, category, taskDescription, active: true, failed: false, newTask: true, });

    const Data = UserDate

    Data.forEach((elem) => {
      if (AsignTo == elem.firstName) {
        elem.tasks.push(Newtask)
        elem.taskCounts.newTask = elem.taskCounts.newTask + 1;
      }
    });
    setUserDate(Data)
    console.log(Data);



    setInput1('')
    setInput2('')
    setInput3('')
    setInput4('')
    setInput5('')

  }
  return (
    <div>
      <form onSubmit={(e) => { FromHandler(e) }} className='flex w-full h-[22vw] flex-wrap p-4 bg-[#1C1C1C] items-start justify-between rounded mt-2'>
        <div className='w-1/2 h-full  flex flex-col  gap-3'>

          <div>
            <h3 className='text-sm font-light font-Poppins tracking-wider'>Task Title</h3>
            <input value={TaskTitle} onChange={(e) => {
              setInput1(e.target.value);
            }} className='outline-none font-Poppins text-sm w-4/5 border px-2 py-1 border-gray-400 rounded' type="text" placeholder='Make a UI Design' />
          </div>

          <div>
            <h3 className='text-sm font-Poppins font-light tracking-wider'>Date</h3>
            <input value={taskDate} onChange={(e) => { setInput2(e.target.value) }} className='outline-none font-Poppins border-gray-400 w-4/5 border px-2 py-1 rounded  text-sm' type="date" />
          </div>

          <div>
            <h3 className='text-sm font-Poppins font-light tracking-wider'>Assign to</h3>
            <input value={AsignTo} onChange={(e) => {
              setInput3(e.target.value);
            }} className='outline-none px-2 w-4/5 border border-gray-400 rounded py-1 font-Poppins text-sm' type="text" placeholder='employer' />
          </div>

          <div>
            <h3 className='text-sm font-Poppins font-light tracking-wider'>Category</h3>
            <input value={category} onChange={(e) => {
              setInput4(e.target.value)
            }} className='outline-none px-2 py-1 border w-4/5 rounded border-gray-400 font-Poppins text-sm' type="text" placeholder='Design, dev, etc' />
          </div>

        </div>

        <div className='w-1/2 h-full'>
          <div className='flex flex-col items-end justify-start'>
            <h3 className='text-sm font-bold tracking-wider relative right-97'>Description</h3>
            <textarea value={taskDescription} onChange={(e) => { setInput5(e.target.value) }} className='outline-none font-Poppins text-sm bg-transparent border rounded h-39 w-120' cols='30' rows='5'></textarea>
            <button className='cursor-pointer active:scale-95 rounded font-Poppins px-48 mt-3 py-3 bg-[#54B586]'>Create Task</button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Taskbar