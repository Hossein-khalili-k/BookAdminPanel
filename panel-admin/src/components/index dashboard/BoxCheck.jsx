// import React from 'react'
// import { LuSquareCheckBig } from "react-icons/lu";
// import { FaBookOpen } from "react-icons/fa";
// import { HiOutlineClipboardList } from "react-icons/hi";
// import { BiUndo } from "react-icons/bi";




// export default function BoxCheck() {
//   return (
//     <div className=' flex flex gap-6 ml-20 mt-10   '>
//       <div className=' bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200  h-30 w-70 rounded-3xl shadow-xl'>
    
//       <div className='pt-8 pl-5'>   
//      <h2 className='text-white font-bold text-2xl'>963</h2>
// <div className='pt-1'>

// <span className='text-white  '>کتاب های جدید</span>

//     </div>
   
//       <div className='translate-x-48 -translate-y-13'>
//     <span className='text-5xl text-white '><FaBookOpen />

// </span></div>
//     </div>
//       </div>
//       <div className='bg-gradient-to-r from-green-400 via-green-300 to-green-200 h-30 w-70 rounded-3xl  shadow-xl'>
//          <div className='pt-8 pl-5'>   
//      <h2 className='text-white font-bold text-2xl'>237</h2>
// <div className='pt-1'>
// <span className='text-white  '>  سفارش های ثبت شده</span>
//   </div>
//    </div>
//    <div className='translate-x-53 -translate-y-13'>
//     <span className='text-5xl text-white '><LuSquareCheckBig />
// </span></div>
    
//       </div>
//       <div className='bg-gradient-to-r from-orange-400 via-orange-300 to-orange-200 h-30 w-70 rounded-3xl shadow-xl'>
//          <div className='pt-8 pl-5'>   
//     <h2 className='text-white font-bold text-2xl'>963</h2>
// <div className='pt-1'>

// <span className='text-white  '>  سفارش های امروز</span>
   
//      </div>

//  <div className='translate-x-48 -translate-y-15'>
//     <span className='text-6xl text-white '><HiOutlineClipboardList />

// </span></div>

//     </div>
//       </div>
//       <div className='bg-gradient-to-r from-red-400 via-red-300 to-red-200 h-30 w-70 rounded-3xl shadow-xl'>
//          <div className='pt-8 pl-5'>   
//      <h2 className='text-white font-bold text-2xl'>963</h2>
// <div className='pt-1'>

// <span className='text-white  '>کتاب های مرجوعی</span>
//   </div>

//   <div className='translate-x-48 -translate-y-14'>
//     <span className='text-6xl text-white '><BiUndo />

// </span></div>

//     </div>
//       </div>
//     </div>
//   )
// }

import React from 'react';
import { Card } from 'antd';
import { LuSquareCheckBig } from "react-icons/lu";
import { FaBookOpen } from "react-icons/fa";
import { HiOutlineClipboardList } from "react-icons/hi";
import { BiUndo } from "react-icons/bi";
import { icons } from 'antd/es/image/PreviewGroup';

export default function BoxCheck() {
  const cards = [
    {
      title: "کتاب های جدید",
      value: 963,
      gradient: "linear-gradient(to right, #60a5fa, #93c5fd, #bfdbfe)",
      icon: <FaBookOpen className="text-5xl text-white opacity-80" />,
    },
    {
      title: "سفارش های ثبت شده",
      value: 237,
      gradient: "linear-gradient(to right, #34d399, #6ee7b7, #a7f3d0)",
      icon: <LuSquareCheckBig className="text-5xl text-white opacity-80" />,
    },
    {
      title: "سفارش های امروز",
      value: 963,
      gradient: "linear-gradient(to right, #fb923c, #fdba74, #fed7aa)",
      icon: <HiOutlineClipboardList className="text-6xl text-white opacity-80 -mt-2" />,
    },
    {
      title: "کتاب های مرجوعی",
      value: 963,
      gradient: "linear-gradient(to right, #f87171, #fca5a5, #fecaca)",
      icon: <BiUndo className="text-6xl text-white opacity-80 -mt-2" />,
    },
  ];

  return (
    <div className="flex flex-wrap gap-6 ml-20 mt-10">
      {cards.map((card, index) => (
        <Card 
          key={index}
          style={{
            borderRadius: '24px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: 'none',
            background: card.gradient,
            width: '280px',
            height: '120px',
            overflow: 'hidden'
          }}
          bodyStyle={{ 
            padding: '32px 20px',
            position: 'relative',
            height: '100%'
          }}
        >
          <div className="flex justify-between items-start h-full">
            <div>
              <h2 className="text-white font-bold text-2xl mb-2">{card.value}</h2>
              <p className="text-white text-base">{card.title}</p>
            </div>
            <div className="self-end ">
              {card.icon}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}


