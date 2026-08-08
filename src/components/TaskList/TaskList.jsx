import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    console.log(data);
    
    // const User = JSON.parse(localStorage.getItem('employees'))
    // console.log(User);
    


    return (
        <div id='TaskList' className='overflow-x-auto flex justify-start items-center gap-4 h-[56%] w-full mt-8 py-5'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} />
                }

            })}

        </div>
    )
}

export default TaskList