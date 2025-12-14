'use client';
import React, { useEffect, useState, useRef } from 'react';
import ReceivedChatBubble from './ReceivedChatBubble';
import SendChatBubble from './SendChatBubble';
import { createClient } from '@/utils/supabase/client';

const ChatBox = ({ lead }) => {
  const supabase = createClient();
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([]);
  const messagesRef = useRef(messages);
  const [message, setMessage] = useState('');

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const fetchChats = async () => {
    if (!lead?.id) return;

    const { data: chatsData, error: chatsError } = await supabase
      .from('chats')
      .select('*')
      .eq('lead_id', lead.id)
      .order('created_at', { ascending: true });

    if (chatsError) {
      setError(chatsError);
    } else {
      setMessages(chatsData || []);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim()) {
      alert('Please enter a message');
      return;
    }

    try {
      const toNumber = lead.number;
      const queryParams = new URLSearchParams({
        leadId: lead.id,
        to_number: toNumber,
        msg: message,
      }).toString();

      const response = await fetch(`/api/send_message?${queryParams}`, {
        method: 'GET',
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data.error || 'Failed to send message');
        return;
      }

      setMessage('');
      console.log('Message sent and stored:', data);
      // No need to call fetchChats here; realtime will update automatically
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message: ' + error.message);
    }
  };

  useEffect(() => {
    fetchChats();

    if (!lead?.id) return;

    const channel = supabase.channel('public:chats');

    channel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'chats',
        filter: `lead_id=eq.${lead.id}`,
      },
      (payload) => {
        // Prevent duplicates
        if (!messagesRef.current.some(m => m.message_id === payload.new.message_id)) {
          setMessages(prev => [...prev, payload.new]);
        }
      }
    );

    channel.subscribe()

    return () => {
      supabase.removeChannel(channel);
    };
  }, [lead?.id]);

  if (error) {
    return <p className="text-red-600">Error loading chats: {error.message}</p>;
  }

  return (
    <>
      <div className="overflow-y-scroll h-10/12 relative hide-scrollbar overflow-x-hidden px-4 gap-2 flex flex-col ">
        {messages.length === 0 && <div className="text-gray-500 text-center mt-4">No chats yet</div>}
        {messages.map(chat =>
          chat.direction === 'received' ? (
            <ReceivedChatBubble key={chat.message_id} message={chat} />
          ) : (
            <SendChatBubble key={chat.message_id} message={chat} />
          )
        )}
      </div>
      <div className="text-white h-1/12 flex items-center px-6 w-full">
        <div className="flex w-full h-fit justify-between items-center z-2 bg-zinc-800 gap-2 px-4 py-2 rounded-3xl">
          <button
            type="button"
            className="p-2 rounded-full hover:bg-zinc-700 transition-colors duration-200 hover:cursor-pointer"
          >
            {/* + icon svg */}
            <svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24">
              <path fill="#fff" d="M11 13H6q-.425 0-.712-.288T5 12t.288-.712T6 11h5V6q0-.425.288-.712T12 5t.713.288T13 6v5h5q.425 0 .713.288T19 12t-.288.713T18 13h-5v5q0 .425-.288.713T12 19t-.712-.288T11 18z" />
            </svg>
          </button>
          <input
            type="text"
            placeholder="Type a message"
            className="w-full focus:outline-none text-white"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="button"
            className="bg-green-900 hover:bg-green-800 transition-colors duration-200 w-fit px-6 py-2 rounded-xl hover:cursor-pointer flex items-center justify-center"
            onClick={handleSendMessage}
          >
            {/* send icon svg */}
            <svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24">
              <path fill="#fff" d="m3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12L2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatBox;
