import Header from "@/components/Header";

import Appointments from "@/components/Appointment";
export default function HomePage() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
   
    <Header/>
      <main className="px-4 md:px-6 ">
<Appointments />
      </main>
      
    </div>
  );
}
