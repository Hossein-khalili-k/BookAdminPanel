import React, { useState } from 'react'
import SideBar from '../components/layout/SideBar'
import Header from '../components/layout/Header'

export default function HeaderPage() {
 
   const[isOpen , setIsOpen]=useState(true)
    return (
    <div className="overflow-x-hidden overflow-y-hidden w-full max-w-full shadow-2xl">
            <SideBar isOpen={isOpen} setIsOpen={setIsOpen}/>
         
            <Header isOpen={isOpen} setIsOpen={setIsOpen}/>        
    </div>
  )
}
