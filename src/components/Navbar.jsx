import React from 'react'

const Navbar = () => {
    return (
        <nav className='flex justify-between items-center mt-10'>
            <div>
                <h1 className='text-2xl font-bold'>Recipe Calories</h1>
            </div>
            <div className='hidden md:flex'>
                <ul className='flex gap-10 text-[12px] font-medium text-[#666666]'>
                    <li>Home</li>
                    <li>Recipes</li>
                    <li>About</li>
                    <li>Search</li>
                </ul>
            </div>

            <div className='flex gap-3'>
                <div className='md:flex gap-2 items-center bg-gray-100 px-4 rounded-3xl hidden'>
                         <button><img src="./img/search.png" alt="" /></button>
                         <input className='bg-gray-100 text-[12px] outline-none' type="text" name="" id="" placeholder='Search'/> 
                </div>


                <div className='bg-green-400 w-[40px] h-[40px] rounded-full flex justify-center items-center'>
                      <button><img src="./img/user.png" alt="" /></button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar