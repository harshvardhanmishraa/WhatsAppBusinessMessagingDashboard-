import ChatsList from "@/components/ChatComp/ChatList";
import Navbar from "@/components/Navbar";

export default function Layout({children}){
    return(
        <div className="h-screen flex flex-col w-full overflow-hidden">
            <div className="w-full h-1/12">
                <Navbar/>
            </div>
            <div className="w-full flex h-11/12">
                <div className="w-3/12">
                    <ChatsList/>
                </div>
                <div className="w-9/12 ">
                    {children}
                </div>
            </div>
        </div>
    )
}