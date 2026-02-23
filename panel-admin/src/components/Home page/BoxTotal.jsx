// import React from 'react'
// import{ TiWarningOutline } from "react-icons/ti";
// import { FaMoneyBillTrendUp } from "react-icons/fa6";
// import {FaUsers} from "react-icons/fa"
// export default function BoxTotal() {
//   return (
// <div className=' flex flex gap-6 ml-20 mt-10   '>

        
//          <div className=' h-30 w-70 rounded-full shadow-xl bg-gradient-to-r  from-blue-400 to-green-200 '>
//             <p className='text-2xl font-bold text-white mt-8 ml-8' >962</p>
//                 <p className='text-white mt-2 ml-10'>  کاربران وارد شده</p>
//          <span><FaUsers  className='text-5xl text-white translate-x-48 -translate-y-14'/></span>
//          </div>
//          <div className=' h-30 w-70 rounded-full shadow-xl bg-gradient-to-r  from-green-400 to-orange-200  '>
//             <p className='text-2xl font-bold text-white mt-8 ml-8' >962</p>
//                 <p className='text-white mt-2 ml-10'>سود امروز</p>
//                 <span><FaMoneyBillTrendUp className='text-5xl text-white translate-x-48 -translate-y-15'/></span>
//          </div>
//          <div className=' h-30 w-70 rounded-full shadow-xl bg-gradient-to-r  from-orange-400 to-red-200  '>
//             <p className='text-2xl font-bold text-white mt-8 ml-8' >962</p>
//                 <p className='text-white mt-2 ml-10'> تیکت باز</p>
//                 <span><FaMoneyBillTrendUp className='text-5xl text-white translate-x-48 -translate-y-15'/></span>
//          </div>
//          <div className=' h-30 w-70 rounded-full shadow-xl bg-gradient-to-r  from-red-400 '>
//             <p className='text-2xl font-bold text-white mt-8 ml-8' >352</p>
//                 <p className='text-white mt-2 ml-10'> فاکتور پرداخت نشده</p>
//                 <span><TiWarningOutline className='text-5xl text-white translate-x-49 -translate-y-15' /></span>
//          </div>
//     </div>
//   )
// }
import React from 'react'
import {Card} from"antd"
import{ TiWarningOutline } from "react-icons/ti";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import {FaUsers} from "react-icons/fa"
export default function BoxTotal() {
 
 const cards =[
  {
    title:"کاربران وارد شده ",
    value:962,
    gradient:"  !bg-gradient-to-r  from-blue-400 to-green-200",
    icon:<FaUsers  className='text-5xl  '/>
  },
  {
    title:"  سود امروز ",
    value:962,
    gradient:" !bg-gradient-to-r  from-green-400 to-orange-200",
    icon:<FaMoneyBillTrendUp className='text-5xl ' />
  },
  {
    title:"  تیکت باز ",
    value:962,
    gradient:"  !bg-gradient-to-r  from-orange-400 to-red-200",
    icon:<FaMoneyBillTrendUp className='text-5xl  '/>
  },
  {
    title:"  فاکتور پرداخت نشده",
    value:962,
    gradient:" !bg-gradient-to-r  from-red-400",
    icon:<TiWarningOutline className='text-5xl ' />
  },
 ]
 return (
 <div className=' flex flex gap-6 ml-20 mt-10   '>

       {cards.map((card,index)=>(
         <Card 
         key={index}
      className={`w-70 h-30 !rounded-full shadow-xl  ${card.gradient} `}  
>
  <div className='flex justify-between items-start h-full text-white '>
          <div className='font-bold  ml-2'>
            <h2 className='text-2xl'>{card.value}</h2>
            <h2 className='mt-2'>{card.title}</h2>
          </div>
          <div className='self-end'>
            {card.icon}
          </div>
          </div>
         </Card>
       ))}
        
    </div>
  )
}
{/* <div className=' flex flex gap-6 ml-20 mt-10   '>
      <div className=' bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200  h-30 w-70 rounded-3xl shadow-xl'>
    
      <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>کتاب های جدید</span>

    </div>
   
      <div className='translate-x-48 -translate-y-13'>
    <span className='text-5xl text-white '><FaBookOpen />

</span></div>
    </div>
      </div>
      <div className='bg-gradient-to-r from-green-400 via-green-300 to-green-200 h-30 w-70 rounded-3xl  shadow-xl'>
         <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>237</h2>
<div className='pt-1'>
<span className='text-white  '>  سفارش های ثبت شده</span>
  </div>
   </div>
   <div className='translate-x-53 -translate-y-13'>
    <span className='text-5xl text-white '><LuSquareCheckBig />
</span></div>
    
      </div>
      <div className='bg-gradient-to-r from-orange-400 via-orange-300 to-orange-200 h-30 w-70 rounded-3xl shadow-xl'>
         <div className='pt-8 pl-5'>   
    <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>  سفارش های امروز</span>
   
     </div>

 <div className='translate-x-48 -translate-y-15'>
    <span className='text-6xl text-white '><HiOutlineClipboardList />

</span></div>

    </div>
      </div>
      <div className='bg-gradient-to-r from-red-400 via-red-300 to-red-200 h-30 w-70 rounded-3xl shadow-xl'>
         <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>کتاب های مرجوعی</span>
  </div>

  <div className='translate-x-48 -translate-y-14'>
    <span className='text-6xl text-white '><BiUndo />

</span></div>

    </div>
      </div>
    </div> */}