import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashBoard from './components/Dashboard/EmployeeDashBoard'
import AdminDashBoard from './components/Dashboard/AdminDashBoard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { DataContext } from './context/AuthProvider'

const App = () => {
  const [User, setUser] = useState('')
  const [LoggedInUser, setLoggedInUser] = useState(null)
  const [UserDate,setUserDate] = useContext(DataContext)

  useEffect(() => {
    const LoggedInUser = localStorage.getItem('loggedInUser')
    if (LoggedInUser) {
      const Userdata = JSON.parse(LoggedInUser)
      // setUser(Userdata.role);
      // setUser(Userdata.role);
      setLoggedInUser(Userdata.data)
    }

  }, [])



  // useEffect(() => {
  //   if (AuthContext) {
  //     const loggedInUser = localStorage.getItem('loggedInUser')
  //     if (loggedInUser) {
  //       setUser(loggedInUser.role)
  //     }
  //   }
  // }, [AuthContext])


  const LoginHandler = (email, password) => {
    if (email == "admin.me@gmail.com" && password == '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))

    }
    else if (UserDate) {
      const employee = UserDate.find((e) => email == e.email && password == e.password)
      // console.log(employee);

      if (employee) {
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employees', data: LoggedInUser }))
        setLoggedInUser(employee)
        setUser('employee')
        console.log(employee);


      }
    } else {
      alert('Invalid Credentials');
    }
  }


  // useEffect(() => {
  //   // setLocalStorage()
  //   getLocalStorage()
  // },)

  return (
    <>
      {!User ? <Login LoginHandler={LoginHandler} /> : ''}
      {User == 'admin' ? <AdminDashBoard ChangeUser={setUser} /> : (User == 'employee' ? <EmployeeDashBoard ChangeUser={setUser} data={LoggedInUser} /> : null)}
      {/* <EmployeeDashBoard/>
    <AdminDashBoard/> */}
    </>
  )
}
export default App