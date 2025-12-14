import ChatPage from "@/components/ChatComp/Chat";

export default async function Ch({ params }) {
    const { id } = await params;
    return (
        <div className='w-full h-full'><ChatPage id={id}/></div>
    );
}