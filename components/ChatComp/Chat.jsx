import Link from 'next/link';
import ChatBox from './ChatBox';
import { createClient } from '@/utils/supabase/client';
const supabase = createClient();

const ChatPage = async ({ id }) => {

  const { data: leadData, error: leadError } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .single();
  if (leadError) {
    return <div>Error loading chat data.</div>;
  }

  return (
    <div className="w-full h-full flex flex-col justify-between overflow-hidden bg-[#161717]">
      <div className="text-white h-1/12 items-center flex justify-between px-6">
        <h1 className="text-lg font-bold tracking-wide">{leadData.name || 'Unknown'}</h1>
        <Link href="/chats"><svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 24 24"><path fill="#fff" d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"/></svg></Link>
      </div>
    <ChatBox lead={leadData} />
    </div>
  );
};

export default ChatPage;
