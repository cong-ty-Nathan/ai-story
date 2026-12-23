"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { MenuIcon } from "lucide-react"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { UserButton, useUser } from "@clerk/nextjs"

const Header = () => {
    const { user, isSignedIn } = useUser();
    const [open, setOpen] = useState(false)

    const menus = [
        { name: 'Home', path: '/' },
        { name: 'Create Story', path: '/create-story' },
        { name: 'Explore More', path: '/explore' },
        { name: 'Contact', path: '/contact' }
    ]

    return (
        <header className="w-full border-b border-border/70 bg-[#f7f1f3]">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2" aria-label="Kids Story home">
                    <Image
                        src="/logo.png"
                        alt="Kids Story logo"
                        width={32}
                        height={32}
                        className="size-7"
                    />
                    <h2 className="text-xl font-semibold sm:text-2xl">Kids Story</h2>
                </Link>

                <div className="hidden md:block">
                    <NavigationMenu>
                        <NavigationMenuList className="gap-1">
                            {menus.map((item) => (
                                <NavigationMenuItem key={item.path}>
                                    <NavigationMenuLink
                                        className=" hover:bg-primary-foreground/10 hover:text-pink-400"
                                        render={
                                            <Link
                                                href={item.path}
                                                className="flex-row items-center gap-2"
                                            >
                                                {item.name}
                                            </Link>
                                        }
                                    />
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <div className="hidden md:flex gap-2">
                    <Link href={'/dashboard'}>
                        <Button variant="outline" className="text-primary">
                            {isSignedIn ? 'Dashboard' : 'Get Started'}
                        </Button>
                    </Link>
                    <UserButton />
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger
                        render={
                            <Button
                                variant="ghost"
                                size="icon"
                                className=" hover:bg-primary-foreground/10 md:hidden"
                                aria-label="Open navigation menu"
                            />
                        }
                    >
                        <MenuIcon />
                    </SheetTrigger>

                    <SheetContent
                        side="right"
                        className="w-[min(85vw,20rem)] p-0 md:hidden"
                    >
                        <SheetHeader className="border-b pr-14">
                            <SheetTitle>Navigation</SheetTitle>
                        </SheetHeader>
                        <div className="flex flex-col gap-1 p-4">
                            {menus.map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={() => setOpen(false)}
                                    className="rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <Button className="mt-3 w-full">Get Started</Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    )
}

export default Header