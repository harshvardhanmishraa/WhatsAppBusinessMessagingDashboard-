'use client'
import React, { useEffect } from 'react';
import { useState } from 'react';
import ChatCard from './ChatCard';
import { createClient } from '@/utils/supabase/client';

const Navbar = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient()

  useEffect(()=>{
    const fetchLeads = async()=>{
      const {data,error} = await supabase.from('leads_with_last_message').select('*')
      if(error){
        return ( 
            <p className='text-white'>Error loading the data :(</p>
        )
      }else{
        setLeads(data);
      }
      setLoading(false)
    }
    fetchLeads()
  },[supabase])
  if(loading){
    return (
      <><div className="flex flex-col h-full border-r bg-[#161717]  border-zinc-700 "> 
            <p className='text-zinc-200 font-bold'>Loading...</p>
          </div></>
    )
  }
  return (
    <>
      <div className="flex flex-col h-full border-r bg-[#161717]  border-zinc-700 "> {/* Set full viewport height */}
        <div className="text-white items-center  flex justify-between px-6 pt-2">
          <h1 className="text-xl font-bold tracking-wide">Chats</h1>
          <div className="flex justify-center items-center">
            <button className="p-1 hover:cursor-pointer transform hover:scale-125 transition-all duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24"><path fill="#fff" d="M6.455 19L2 22.5V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1zM11 10H8v2h3v3h2v-3h3v-2h-3V7h-2z"/></svg>
            </button>
          </div>
        </div>

        <div className='bg-zinc-800 font-bold mx-4 mb-2 mt-3 rounded-3xl flex gap-2 items-center justify-between px-4 h-12'>
          <input type="text" className="w-full placeholder:text-zinc-500 outline-none caret-green-600 text-zinc-50 rounded" placeholder="Search"/>
          <button className='py-2'><svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24"><path fill="#fff" d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg></button>
        </div>
        {console.log(leads)}
        {/* Chats code start */}
        <div className="text-white flex-grow overflow-y-auto hide-scrollbar gap-2">
            {leads.map((item,idx)=>(
                <ChatCard key={idx} lead={item}/>
            ))}
        </div>
        {/* Chats code end */}
      </div>
    </>
  );
};

const ChatsList = () => {
  return (
    <div className="w-full h-full">
      <Navbar />
    </div>
  );
};

export default ChatsList;
