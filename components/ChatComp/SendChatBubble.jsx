'use client'
import { useState } from 'react';
import React from 'react'
const formatMessageTimestamp = (timestamp) => {
  if (!timestamp) return "...";

  const messageDate = new Date(timestamp);
  const now = new Date();
  const isToday =
    messageDate.getDate() === now.getDate() &&
    messageDate.getMonth() === now.getMonth() &&
    messageDate.getFullYear() === now.getFullYear();

  if (isToday) {
    return messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else {
    return messageDate.toLocaleDateString();
  }
};
const SendChatBubble = ({message}) => {
  const [open, setOpen] = useState(false);
  const toggleDropdown = () => setOpen(!open);
  return (
    <>
    <div className="flex items-start justify-end gap-2.5 relative">
      <div className='relative w-full flex justify-end h-full'>
        {open && (
        <div
          id="dropdownDots"
          className="z-10 bg-zinc-800 divide-y divide-gray-100 rounded-lg shadow-sm w-40 absolute right-8 top-0 mt-2"
        >
          <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownMenuIconButton">
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-zinc-700">Copy</a>
            </li>
           <li>
              <a href="#" className="block px-4 py-2 hover:bg-zinc-700">Delete</a>
            </li>
          </ul>
        </div>
      )}
      </div>
      <div className="flex flex-col w-full max-w-[320px] leading-1.5 p-4 border-gray-200 bg-green-900 rounded-se-xl rounded-s-xl ">
          <p className="text-sm font-normal py-2.5 text-gray-900 dark:text-white">{message.message_text}</p>
          <div className='flex justify-between items-center'>
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{formatMessageTimestamp(message.created_at)}</span>
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">Delivered</span>
          </div>
      </div>
    </div>
    </>
  )
}

export default SendChatBubble;