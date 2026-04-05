"use client"

import { avatarPlaceholderUrl, navItems } from "@/constants"
import { cn } from "@/lib/utils"
import { Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props{
    fullName: string,
    avatar: string,
    email: string
}

const SideBar = ({fullName, email, avatar}: Props) => {
    const pathName = usePathname()
    return(
        <aside className="sidebar">
            <Link href="/" >
                <Home height={50} width={50} className=" hidden h-auto lg:block"/>
                <Home size={50} className=" lg:hidden"/>
            </Link>

            <nav className="sidebar-nav">
                <ul className=" flex flex-1 flex-col gap-6">
                    {navItems.map(({url, name, icon}) => {
                        const active = pathName === url

                        return (
                            <Link key={name} href={url} className=" lg:w-full">
                                <li className={cn("sidebar-nav-item",pathName === url && "shad-active")}>
                                    <Image 
                                        src={icon} 
                                        alt={name} 
                                        height={24} 
                                        width={24} 
                                        className={cn("nav-icon", pathName === url && "nav-icon-active")}
                                    />
                                    <p className=" hidden lg:block">{name}</p>
                                </li>
                            </Link>
                        )
                    })}
                </ul>
            </nav>

            <Image src="/doc.svg" alt="logo" width={506} height={418} className=" w-full"/>

            <div className="sidebar-user-info">
                <Image src={avatar} alt="avater" height={44} width={44}/>
                <div className=" hidden lg:block">
                    <p className="subtitle-2 capitalize">{fullName}</p>
                    <p className="caption">{email}</p>
                </div>
            </div>
        </aside>
    )
}

export default SideBar