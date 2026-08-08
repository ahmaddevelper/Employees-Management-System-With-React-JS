import React from 'react'
import Header from '../../Others/Header'
import Taskbar from '../../Others/Taskbar'
import AllTask from '../../Others/AllTask'
import Header2 from '../../Others/Header2'

const AdminDashBoard = (props) => {


  return (
    <div id='Admin_Dashboard' className='h-screen w-full bg-black font-NeueMachina p-10'>
      <Header2 ChangeUser={props.ChangeUser} />
      <Taskbar />
      <AllTask />
    </div>
  )
}

export default AdminDashBoard