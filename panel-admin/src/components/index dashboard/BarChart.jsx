// import React from 'react'

// export default function BarChart() {
//   return (
//    <>
   
   
//    <div className='shadow-lg w-100 h-50  shadow-2xl  shadow-blue-500/40' >
//     <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
//         <div className='w-70 h-5 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 rounded-full'></div>
//     </div>
//     </div>
//    <div className=' w-100 h-50 -translate-y-45 ' >
//     <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
//         <div className='w-50 h-5  bg-gradient-to-r from-orange-400 via-orange-500 to-green-600 rounded-full'></div>
//     </div>
//     </div>
//    <div className=' w-100 h-50 -translate-y-90 ' >
//     <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
//         <div className='w-30 h-5     bg-gradient-to-r from-purple-400 via-purple-500 to-red-600
//  rounded-full'></div>
//     </div>
//     </div>
  
//   <div className='-translate-y-128 ml-4  '>
//     <div className=' h-4 w-4 rounded-full  bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600  '></div>
//   <div className='flex flex-col '>
//   <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'> سالواتور</p>
//   <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 245</h2>
//   </div> </div> 
 
//    <div className='-translate-y-146 ml-40  '>

//     <div className=' h-4 w-4 rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-green-600  '></div>
//   <div className='flex flex-col '>
//   <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'> پسرک</p>
//   <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 118</h2>
//   </div></div>
 

//    <div className='-translate-y-164 ml-70  '>

//     <div className=' h-4 w-4 rounded-full   bg-gradient-to-r from-purple-400 via-purple-500 to-red-600'></div>
//   <div className='flex flex-col '>
//   <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'>دخمه </p>
//   <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 245</h2>
//   </div>
//  </div>

//     </>
//   )
// }
import React from 'react';
import { Card, Row, Col } from 'antd';

export default function BarChart() {
  return (
   <>
  
    <Card 
      className="
        w-full max-w-[400px] h-[290px] 
        rounded-xl 
        p-5
      
        shadow-2xl shadow-blue-500/40
        relative
      "
    
    >
        <h2 className='text-2xl font-bold mb-10 translate-x-10 -translate-y-'> پرفروش ترین کتاب های هفته</h2>

      {/* Bars Container */}
      <div className="absolute top-20 left-5 right-5">
        {/* Bar 1 */}
        <div className="mb-5">
          <div className="w-full h-5 rounded-full bg-gray-200">
            <div className="w-7/12 h-5 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 rounded-full"></div>
          </div>
        </div>
        
        {/* Bar 2 */}
        <div className="mb-5">
          <div className="w-full h-5 rounded-full bg-gray-200">
            <div className="w-5/12 h-5 bg-gradient-to-r from-orange-400 via-orange-500 to-green-600 rounded-full"></div>
          </div>
        </div>
        
        {/* Bar 3 */}
        <div>
          <div className="w-full h-5 rounded-full bg-gray-200">
            <div className="w-3/12 h-5 bg-gradient-to-r from-purple-400 via-purple-500 to-red-600 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Legends */}
      <div className="absolute bottom-2 left-5 right-5">
        <Row gutter={[16, 16]} justify="space-between">
          <Col xs={8} sm={8} md={8}>
            <div className="flex flex-col">
              <div className="flex items-center mb-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 mr-2"></div>
                <p className="font-bold text-gray-400 text-xs sm:text-sm">سالواتور</p>
              </div>
              <h2 className="font-bold text-xl sm:text-2xl ml-6">245</h2>
            </div>
          </Col>
       
          <Col xs={8} sm={8} md={8}>
            <div className="flex flex-col items-center">
              <div className="flex items-center mb-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-green-600 mr-2"></div>
                <p className="font-bold text-gray-400 text-xs sm:text-sm">پسرک</p>
              </div>
              <h2 className="font-bold text-xl sm:text-2xl">118</h2>
            </div>
          </Col>
          
          <Col xs={8} sm={8} md={8}>
            <div className="flex flex-col items-end">
              <div className="flex items-center mb-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 via-purple-500 to-red-600 mr-2"></div>
                <p className="font-bold text-gray-400 text-xs sm:text-sm">دخمه</p>
              </div>
              <h2 className="font-bold text-xl sm:text-2xl">245</h2>
            </div>
          </Col>
        </Row>
      </div>
    </Card>
    </>
  );
}