"use client"
import { UserDetailContext } from '@/app/_context/USerDetailContext'
import { Button } from '@/components/ui/button'
import { Gem } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext } from 'react'

const DashboardHeader = () => {

  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  return (
    <div className='p-7 bg-primary text-white flex justify-between items-center'>
      <h2 className='font-bold text-3xl'>My Stories</h2>
      <div className='flex gap-3 items-center'>
        <Gem />
        <span className='text-2xl'>{userDetail?.credit} Credit left</span>
        <Link href={'/buy-credits'}>
          <Button className='bg-secondary text-secondary-foreground hover:bg-secondary/80'>Buy More Credit</Button>
        </Link>
      </div>
    </div>
  )
}

export default DashboardHeader