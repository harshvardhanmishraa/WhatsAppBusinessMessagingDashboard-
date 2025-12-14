import Link from 'next/link';
import React from 'react';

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

const ChatCard = ({ lead }) => {
  const words = lead.message_text?.split(' ') || [];
  const truncatedMessage =
    words.length > 9 ? words.slice(0, 9).join(' ') + '...' : lead.message_text || "No message";

  return (
    <Link
      href={`/chats/${lead.id}`}
      className='block hover:bg-zinc-800 mx-4 px-4 py-2 rounded-2xl cursor-pointer duration-100 transition ease-in-out'
    >
      <div className='flex justify-between'>
        <h1 className='text-base font-bold tracking-wide'>{lead.name || "Unknown"}</h1>
        <span className='text-sm text-zinc-200 tracking-wide'>
          {formatMessageTimestamp(lead.last_message_time)}
        </span>
      </div>
      <p className='text-sm text-zinc-200'>{truncatedMessage}</p>
    </Link>
  );
};

export default ChatCard;
