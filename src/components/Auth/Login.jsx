import React, { useState } from 'react'

const Login = ({ LoginHandler }) => {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')


    const FormHandler = (e) => {
        e.preventDefault()
        LoginHandler(email, password)
        setemail('')
        setpassword('')
    }
    return (
        <div className='font-NeueMachina font-medium flex justify-center items-center h-screen w-full '>
            <div className='border-2 border-emerald-700 px-19 py-30 rounded-xl'>
                <form onSubmit={(e) => { FormHandler(e) }} className='flex flex-col items-center justify-center'>
                    <input
                        required
                        value={email}
                        onChange={(e) => {
                            setemail(e.target.value);
                        }}
                        className='border-2 border-emerald-600 rounded-full px-7 py-3 text-xl  text-white outline-none bg-transparent placeholder:text-gray-400 font-Poppins' type="email" placeholder='Enter Your email' />
                    <input
                        required
                        value={password}
                        onChange={(e) => {
                            setpassword(e.target.value);

                        }}
                        className='border-2 border-emerald-600 rounded-full px-7 py-3 text-xl  text-white outline-none bg-transparent placeholder:text-gray-400 mt-3 font-Poppins' type="password" placeholder='Enter password' />
                    <button className='px-32 py-3 cursor-pointer active:scale-95 rounded-full bg-red-500 mt-6 uppercase font-bold tracking-widest'>Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login