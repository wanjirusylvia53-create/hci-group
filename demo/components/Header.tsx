"use client";
import Contact from "@/components/Contact";
import Link from "next/link";
import { Menu,X } from "lucide-react";
import {SignInButton,SignUpButton,UserButton,SignedIn,SignedOut} from "@clerk/nextjs";
import Image from "next/image";
import { useState } from "react";
export default function Header(){
    const[openMenu,setOpenMenu]=useState(false);
    return (
        <header className="relative bg-purple-50">
            <Contact/>
            <div className="flex pt-12 items-center-safe animate-[from{translate:-150%}to{translate:100%}] text-[clamp(12px,1.5vw,24px)]  justify-between capitalize px-4 md:px-6 lg:px-6">

                <Link href="/" className="p-1">
                <Image className="h-20 w-20   rounded-full" src="/logo.jpg" height={70} width={100} alt="Hospital Logo" />
                </Link>
            
            <nav className="hidden md:block">
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/">home</Link>
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/services">services</Link>
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/about">about</Link>
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/doctors">doctors</Link>
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/facilities">facilities</Link>
                <Link className="m-r-2 px-4 py-2 hover:bg-purple-500 hover:text-white rounded-3xl" href="/blog">blog</Link>
            </nav>
            <div className="flex gap-12">

            <SignedOut>
                <SignInButton>
                    <button className="border border-purple-500 px-4 py-2 hover:bg-purple-600 hover:text-white rounded-2xl">
                        login
                    </button>
                </SignInButton>
                <SignUpButton>
                    <button className="px-3 py-2 rounded-2xl bg-purple-500 hover:bg-purple-600 hover:text-gray-100 text-white">sign up</button>
                </SignUpButton>
            </SignedOut>
            <SignedIn>
                <UserButton />

            </SignedIn>
            <button className="md:hidden bg-white rounded-full px-1.5 py-1 flex items-center-safe transition-all duration-500" onClick={()=>(setOpenMenu(!openMenu))}>
                {openMenu?<X/>:<Menu/>}
            </button>
            </div>
            </div>
        </header>
    )
}