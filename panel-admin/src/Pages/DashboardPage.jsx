
import React from 'react'
import Header from '../components/layout/Header'
import SideBar from '../components/layout/SideBar'
import { useState } from 'react'
import BoxCheck from '../components/index dashboard/BoxCheck'
import Chart from '../components/index dashboard/Chart'
import CircleChart from '../components/index dashboard/CircleChart'
import BarChart from '../components/index dashboard/BarChart'
import AdminPanle from '../components/index dashboard/Adminpanel'
import OrderManagement from '../components/index dashboard/OrderManagement'

export default function DashboardPage() {

  // const[isOpen , setIsOpen]=useState(true)
  return (
    <div className="overflow-x-hidden  w-full max-w-full">
            {/* <SideBar isOpen={isOpen} setIsOpen={setIsOpen}/>
   
      <Header isOpen={isOpen} setIsOpen={setIsOpen}/>
    */}
    
      <BoxCheck/>
     <div className='w-200 mt-10  ml-10 shado-2xl ' >
            <Chart/>

     </div>
 
<div className='w-45 ml-200 h-2  bg-blue-500  translate-y-70 translate-x-50 
  '></div>

     <div className=" w-120 h-10 ml-210  -translate-y-105 h-80 p-4 md:p-8">
      <div className="max-w-xl mx-auto">
      
        
        <CircleChart />
       
      </div>
    </div>

  <div className='-translate-y-10 ml-220  rounded-lg w-100 h-50 '>
   <BarChart/>
 </div>
 <div className='w-150  ml-30 h-2 bg-blue-600 -translate-y-117  animate-pulse hover:animate-bounce transition-all duration-300'></div>
<div className='-translate-y-117 w-200 m-10'>
 <AdminPanle/>
</div>

 <div className='w-150 rounded-xl ml-210 h-2 bg-blue-600 -translate-y-129  animate-pulse hover:animate-bounce transition-all duration-300'></div>

<div className='w-320 m-10 bg-blue-500 rounded-xl  -translate-y-120'>

  <OrderManagement/>

</div>

    </div>
  )
}
