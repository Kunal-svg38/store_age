"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Dock, Icon, LogOut, Menu } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Separator } from "./ui/separator"
import { navItems } from "@/constants"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import FileUploder from "./FileUploader"
import { signOutUser } from "@/lib/actions/user.actions"

interface Props{
    $id: string,
    accountId: string,
    fullName: string,
    avatar: string,
    email: string
}

const MobileNavigation = ({fullName, email ,avatar, $id: ownerId,accountId} : Props) => {
    const [open, setOpen] = useState(false)
    const pathName = usePathname()

    return(
        <header className="mobile-header">
            <Dock height={100} width={52} className=" h-auto"/>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger>
                    <Menu size={30}/>
                </SheetTrigger>
                <SheetContent className="shad-sheet h-screen px-3">
                    <SheetHeader>
                    <SheetTitle>
                        <div className="header-user">
                            <Image src={avatar} alt="avatar" height={44} width={44} className="header-user-avatar"/>
                            <div className=" sm:hidden lg:block">
                                <p className="subtitle-2 capitalize text-left">{fullName}</p>
                                <p className="caption">{email}</p>
                            </div>
                        </div>

                        <Separator className=" mb-4 bg-light-200/20"/>
                    </SheetTitle>
                    <nav className="mobile-nav">
                        <ul className="mobile-nav-items">
                            {navItems.map(({url, name, icon}) => {
                                const active = pathName === url

                                return (
                                    <Link key={name} href={url} className=" lg:w-full">
                                        <li className={cn("mobile-nav-item",pathName === url && "shad-active")}>
                                            <Image 
                                                src={icon} 
                                                alt={name} 
                                                height={24} 
                                                width={24} 
                                                className={cn("nav-icon", pathName === url && "nav-icon-active")}
                                            />
                                            <p>{name}</p>
                                        </li>
                                    </Link>
                                )
                            })}
                        </ul>
                    </nav>

                    <Separator className=" my-5 bg-light-200/20"/>
                    
                    <div className=" flex flex-col justify-between  gap-5 pb-5">
                        <FileUploder ownerId={ownerId} accountId={accountId}/>
                        <Button type="submit" className="mobile-sign-out-button" onClick={async() => await signOutUser()}>
                            <LogOut size={24} className=" w-6"/>
                            <p>Logout</p>
                        </Button>
                    </div>


                    </SheetHeader>
                </SheetContent>
            </Sheet>
        </header>
    )
}

export default MobileNavigation