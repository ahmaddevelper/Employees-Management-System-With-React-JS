import React from 'react'
import Header from '../../Others/Header'
import TaskListNumbers from '../../Others/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashBoard = (props) => {
  console.log(props.ChangeUser);
  

  return (
    <div className='font-NeueMachina h-screen w-full bg-[#1C1C1C] p-10'>
      <Header ChangeUser={props.ChangeUser} data={props.data} />
      <TaskListNumbers data={props.data} />
      <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashBoard