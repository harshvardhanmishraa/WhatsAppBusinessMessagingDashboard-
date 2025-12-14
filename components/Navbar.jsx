import SignOutButton from '@/utils/LogOutBtn'
import React from 'react'

const Navbar = () => {
  return (
    <div className='px-6 h-full bg-[#161717] border-b border-zinc-700 py-2 flex items-center justify-between'>
        <h1 className="text-xl font-bold tracking-wide text-white">GKT Meditech</h1>
        <ul className='flex items-center justify-center'>
            <li><a href="#" className='text-zinc-200 hover:bg-zinc-800 px-4 py-2 rounded-2xl transition-all duration-200 font-semibold text-base'>Priority chats</a></li>
            <li><a href="#" className='text-zinc-200 hover:bg-zinc-800 px-4 py-2 rounded-2xl transition-all duration-200 font-semibold text-base'>Broadcast</a></li>
            <li><SignOutButton/></li>
        </ul>

    </div>
  )
}

export default Navbar