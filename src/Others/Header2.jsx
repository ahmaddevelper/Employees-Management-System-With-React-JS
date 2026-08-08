import React from 'react'
import Login from '../components/Auth/Login'

const Header2 = (props) => {

  const LogOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.ChangeUser('')
  }


  return (
    <div className='font-bold flex justify-between items-end'>
      <h1 className='text-2xl'>Hello <br /><span className='text-3xl font-semibold'>Admin👋</span></h1>
      <button onClick={LogOutUser} className='px-5 py-2 bg-[#4C4CAF] rounded text-lg cursor-pointer active:scale-95'>Log Out</button>
    </div>
  )
}

export default Header2