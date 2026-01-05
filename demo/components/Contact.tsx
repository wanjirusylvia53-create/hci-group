import {X,Instagram,Twitter,Linkedin,Facebook,MapPin,Phone} from "lucide-react";
function Contact (){
return (
    <div className="fixed top-0 right-0 left-0 py-1 px-4 md:px-6 lg:px-8 dark:bg-zinc-800/60 dark:text-white text-[clamp(12px,1.5vw,14px)] bg-neutral-200/80 justify-between  flex items-center-safe">
        <div className=" flex items-center-safe">
            <span className="p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 h-8 dark:bg-zinc-800 items-center-safe flex bg-white rounded-full">
            <MapPin className="h-4" />
                    
                </span>
            <span className="px-2 dark:text-slate-200 text-neutral-500/80">    
            Tom Mboya street, Moi avenue,Nairobi
            </span>
            </div>
        <div className="  flex items-center-safe gap-8 ">
            <div className=" flex items-center-safe ">
                <span className="p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 h-8 w-8 dark:bg-zinc-800 items-center-safe flex bg-white rounded-full">

                <Phone className="h-4"/>
                </span>
                <span className="px-1 dark:text-slate-200 text-neutral-500/80">
                +254789345362
                </span>
                </div>
            <div className="hidden h-8 md:flex gap-6 ">
                <span className=" p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 text-blue-600 items-center-safe dark:bg-zinc-800 flex bg-white rounded-full">
                    <Facebook className="h-4"/>
                </span>
                <span className="p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 items-center-safe flex dark:bg-zinc-800 bg-white rounded-full">
                    <Twitter className="h-4 "/>    
                </span>        
                 <span className="p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 text-blue-400 items-center-safe flex bg-white dark:bg-zinc-800 rounded-full">            
                    <Linkedin className="h-4"/>
                </span>                    
                <span className="p-1 hover:bg-blue-600 hover:text-white transition-all duration-300 text-pink-600 dark:bg-zinc-800 items-center-safe flex bg-white rounded-full">
                    <Instagram className="h-4"/>
                </span>
                
            </div>
        </div>

    </div>
)
}
export default Contact;