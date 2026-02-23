// import React from 'react'

// export default function TotalButton() {
//   return (
//     <div className="flex flex-col gap-5 items-center justify-center mt-5">
//    <div className='text-xl font-bold text-center mb-4 text-gray-800'>
//         <h2>دسترسی سریع</h2>

//    </div>
//       <div>
//         <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
//       </div>
//       <div>
//         <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
//       </div>
//       <div>
//         <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
//       </div>
     
//     </div>
//   )
// }
import React, { useReducer } from 'react';
import { Table, Input, Button, Card, Tag, Pagination, Space } from 'antd';
export default function TotalButton() {
  return (
    <div>
      <Card
      className='bg-blue-400 '
      title={<h3 className='font-bold p-3 text-center mb-1 mt-1 w-full text-white shadow-xl text-2xl bg-blue-400 rounded-full rounded-br-none rounded-bl-none'>دسترسی سریع</h3>}
      >
        <div className='flex flex-col gap-4'>
<Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full hover:!bg-blue-600 !text-white hover:scale-110  transition-transform !bg-gradient-to-br !from-blue-400 !via-blue-400 !to-purple-400 !border-none'>
  <h4 className='text-xl'>مشاهده سایت </h4>
</Button>
<Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full hover:!bg-red-200 !text-white hover:scale-110  transition-transform !bg-gradient-to-br !from-red-400 !via-red-400 !to-purple-300 !border-none'>
  <h4 className='text-xl'>  ارتباط با امنیت </h4>
</Button>
<Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full !hover:bg-blue-100 !text-white hover:scale-110  transition-transform !bg-gradient-to-br !from-green-500 !via-green-500 !to-purple-300 !border-none'>
  <h4 className='text-xl'> ادمین های آنلاین </h4>
</Button></div>
      </Card >
    </div> 
  )
}
// export default function TotalButton() {
//   return (
//     <div>
//       <Card
//       className='bg-blue-400 '
//       title={<h3 className='font-bold p-3 text-center mb-1 mt-1 w-full text-white shadow-xl text-2xl bg-blue-400 rounded-full rounded-br-none rounded-bl-none'>دسترسی سریع</h3>}
//       >
//         <div className='flex flex-col gap-4'>
// <Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full hover:!bg-gradient-to-br !from-blue-400 !via-blue-400 !to-purple-400 !bg-gray-400 !text-white hover:scale-110  transition-transform  !border-none'>
//   <h4 className='text-xl'>مشاهده سایت </h4>
// </Button>
// <Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full hover:!bg-gradient-to-br !from-red-400 !via-red-400 !to-purple-300 !text-white hover:scale-110  transition-transform  !border-none !bg-gray-400 '>
//   <h4 className='text-xl'>  ارتباط با امنیت </h4>
// </Button>
// <Button className=' !py-7 !px-10 text-xl text-white !font-bold !rounded-full hover:!bg-gradient-to-br !from-green-500 !via-green-400 !to-orange-400 !text-white hover:scale-110  transition-transform  !border-none !bg-gray-400'>
//   <h4 className='text-xl'> ادمین های آنلاین </h4>
// </Button></div>
//       </Card >
//     </div> 
//   )
// }
