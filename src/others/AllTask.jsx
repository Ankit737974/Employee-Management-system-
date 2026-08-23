import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {


    const [userData, setUserData] = useContext(AuthContext)


    return (
        <div className='p-5 bg-[#1c1c1c] mt-5 h-60  rounded'>
            <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
                <h2 className='text-lg font-medium w-1/6  rounded-2xl px-7' >Employees</h2>
                <h3 className='text-lg font-medium w-1/6  rounded-2xl px-7'>New Task</h3>
                <h5 className='text-lg font-medium w-1/6  rounded-2xl px-7'>Active Task</h5>
                <h5 className='text-lg font-medium w-1/6  rounded-2xl px-7'>Completed</h5>
                <h5 className='text-lg font-medium w-1/6  rounded-2xl px-7'>Failed</h5>
            </div>

            <div id='tasklist' className='h-[80%] overflow-auto'>
                {userData.map(function (elem, idx) {

                    return <div key={idx} className='border border-red-400 mb-2 py-2 px-4 flex justify-between  rounded'>
                        <h2 className='text-lg font-medium px-15 w-1/5 text-white '  > {elem.firstname}</h2 >
                        <h3 className='text-lg font-medium px-15 w-1/5 text-blue-600'  >{elem.taskNumbers.active}</h3>
                        <h5 className='text-lg font-medium px-15 w-1/5 text-yellow-400'  >{elem.taskNumbers.newtask}</h5>
                        <h5 className='text-lg font-medium px-15 w-1/5 text-green-600'  >{elem.taskNumbers.completed}</h5>
                        <h5 className='text-lg font-medium px-15 w-1/5 text-red-600'  >{elem.taskNumbers.failed}</h5>
                    </div>
                })}
            </div>



        </div >
    )
}

export default AllTask
