





import React from 'react'
import { Button } from "@/components/ui/button";
import { DragHandleHorizontalIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { 
  Avatar, 
  AvatarImage, 
  AvatarFallback 
} from "@/components/ui/avatar";
import Sidebar from './Sidebar';
import { store } from '../Auth/State/Store';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const {auth}=useSelector(store=>store)
  return (
    <div className='px-2 py-3 border-b z-50 bg-background sticky top-0 left-0 right-0 flex justify-between items-center'>
      
      {/* বামদিকের সেকশন: মেনু এবং লোগো */}
      <div className='flex items-center gap-3'>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-11 w-11">
              <DragHandleHorizontalIcon className="h-7 w-7" />
            </Button>
          </SheetTrigger>
          
          <SheetContent
            className="w-72 border-r-0 flex flex-col"
            side="left">
            <SheetHeader>
              <SheetTitle>
                <div className="text-3xl flex justify-center items-center gap-1">
                  <Avatar>
                    <AvatarImage src="https://cdn.pixabay.com/photo/2021/04/30/16/47/binance-logo-6219389_1280.png" />
                    <AvatarFallback>BT</AvatarFallback>
                  </Avatar>
                  <div>
                    <span className="font-bold text-orange-700">Sasmal</span>
                    <span className="font-semibold text-violet-700">Trading</span>
                  </div>
                </div>
              </SheetTitle>
            </SheetHeader>
            <Sidebar/>
          </SheetContent>
        </Sheet>
        
        <p className="text-sm lg:text-base cursor-pointer font-semibold">
           Sasmal Trading
        </p>

        {/* সার্চ বাটন */}
        <div className="p-0 ml-9">
          <Button variant="outline" className="flex items-center gap-3">
            <MagnifyingGlassIcon />
            <span>Search</span>
          </Button>
        </div>
      </div>

      {/* ডানদিকের সেকশন: ইউজার প্রোফাইল */}
      <div>
        <Avatar className="cursor-pointer">
          <AvatarFallback>
            {auth.user?.fullName[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>

    </div>
  )
}

export default Navbar;