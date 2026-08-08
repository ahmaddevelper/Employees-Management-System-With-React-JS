import React from 'react'

const Header = (props) => {
  console.log(props.ChangeUser);
  

  const LogOut = () => {
    localStorage.setItem('loggedInUser', '')
    props.ChangeUser('')
    // window.location.reload()
  }

  return (
    <div className='font-bold flex justify-between items-end'>
      <h1 className='text-2xl'>Hello <br /><span className='text-3xl font-semibold'>{props.data.firstName}👋</span></h1>
      <button onClick={LogOut} className='cursor-pointer px-5 py-2 bg-[#4C4CAF] rounded text-lg'>Log Out</button>
    </div>
  )
}

export default Header