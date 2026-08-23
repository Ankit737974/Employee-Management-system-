import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    //to prevent form reload
    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail('')
        setPassword('')
    }

    // input 


    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 rounded-xl border-emerald-600 p-20'>
                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col items-center justify-center'
                >
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                        className='border-2 border-emerald-600 rounded-full py-3 px-4 text-xl outline-none bg-transparent placeholder:text-gray-400' type="email" placeholder='Email'
                    />
                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required
                        className='border-2 border-emerald-600 rounded-full py-3 px-4 text-xl outline-none bg-transparent mt-2   placeholder:text-gray-400' type="password" placeholder='Password'
                    />
                    <button className=' border-none bg-emerald-600 rounded-full py-3 px-4 mt-5 text-xl outline-none  placeholder:text-white'>Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login
