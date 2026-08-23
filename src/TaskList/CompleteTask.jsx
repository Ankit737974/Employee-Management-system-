import React from 'react'

const CompleteTask = ({ data }) => {
    return (
        <div className='shrink-0 p-5 h-full w-[300px] bg-blue-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='test-sm'>{data.taskdate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.tasktitle}</h2>
            <p className='text-sm mt-2'>{data.taskdescription}</p>
            <div className='mt-4 '>
                <button className='bg-green-500 py-1 px-2 text-sm w-full'>
                    Completed
                </button>
            </div>
        </div>
    )
}

export default CompleteTask
