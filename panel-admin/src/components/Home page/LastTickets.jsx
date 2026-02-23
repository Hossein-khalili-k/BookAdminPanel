// import React from 'react';
// import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon } from '@heroicons/react/outline';

// const LatestTickets = () => {
//   // داده‌های نمونه
//   const tickets = [
//     { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' },
//     { id: 2, title: 'خرید ناموفق', customer: 'فاطمه کریمی', status: 'in-progress', time: '۱ روز پیش' },
//     { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش' },
//     { id: 4, title: 'مشکل فنی', customer: 'سارا نظری', status: 'open', time: '۱ ساعت پیش' },
//     { id: 5, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'closed', time: '۴ روز پیش' },
//   ];

//   // رنگ وضعیت
//   const getStatusColor = (status) => {
//     const colors = {
//       'open': 'text-red-600 bg-red-100',
//       'in-progress': 'text-yellow-600 bg-yellow-100',
//       'resolved': 'text-green-600 bg-green-100',
//       'closed': 'text-gray-600 bg-gray-100',
//     };
//     return colors[status] || 'text-blue-600 bg-blue-100';
//   };

//   // آیکون وضعیت
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'open': return <ExclamationCircleIcon className="h-4 w-4 ml-1" />;
//       case 'in-progress': return <ClockIcon className="h-4 w-4 ml-1" />;
//       case 'resolved':
//       case 'closed': return <CheckCircleIcon className="h-4 w-4 ml-1" />;
//       default: return null;
//     }
//   };

//   // متن وضعیت فارسی
//   const getStatusText = (status) => {
//     const texts = {
//       'open': 'باز',
//       'in-progress': 'در حال بررسی',
//       'resolved': 'حل شده',
//       'closed': 'بسته',
//     };
//     return texts[status] || status;
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-4" dir="rtl">
//       {/* هدر ساده */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-lg font-bold text-gray-800">آخرین تیکت‌ها</h2>
//         <span className="text-sm text-gray-500">۵ تیکت</span>
//       </div>

//       {/* لیست تیکت‌ها */}
//       <div className="space-y-3">
//         {tickets.map((ticket) => (
//           <div 
//             key={ticket.id} 
//             className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//           >
//             <div className="flex justify-between items-start">
//               <div className="flex-1">
//                 <div className="flex items-center mb-1">
//                   <span className="text-sm font-medium text-blue-600 ml-2">
//                     #{ticket.id.toString().padStart(3, '0')}
//                   </span>
//                   <h3 className="text-sm font-semibold text-gray-800">{ticket.title}</h3>
//                 </div>
//                 <p className="text-xs text-gray-500 mb-2">{ticket.customer}</p>
                
//                 <div className="flex items-center justify-between">
//                   <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(ticket.status)}`}>
//                     {getStatusIcon(ticket.status)}
//                     {getStatusText(ticket.status)}
//                   </div>
//                   <span className="text-xs text-gray-400">{ticket.time}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* خلاصه وضعیت‌ها */}
//       <div className="mt-4 pt-4 border-t border-gray-200">
//         <div className="flex justify-around text-xs">
//           <div className="text-center">
//             <div className="text-red-600 font-bold">۲</div>
//             <div className="text-gray-500">باز</div>
//           </div>
//           <div className="text-center">
//             <div className="text-yellow-600 font-bold">۱</div>
//             <div className="text-gray-500">درحال بررسی</div>
//           </div>
//           <div className="text-center">
//             <div className="text-green-600 font-bold">۲</div>
//             <div className="text-gray-500">حل شده</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LatestTickets;

// import React from 'react';
// import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon } from '@heroicons/react/outline';

// const LatestTickets = () => {
//   // داده‌های نمونه
//   const tickets = [
//     { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' },
//     { id: 2, title: 'خرید ناموفق', customer: 'فاطمه کریمی', status: 'in-progress', time: '۱ روز پیش' },
//     { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش' },
//     { id: 4, title: 'مشکل فنی', customer: 'سارا نظری', status: 'open', time: '۱ ساعت پیش' },
//     { id: 5, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'closed', time: '۴ روز پیش' },
//   ];

//   // رنگ وضعیت
//   const getStatusColor = (status) => {
//     const colors = {
//       'open': 'text-red-600 bg-red-100',
//       'in-progress': 'text-yellow-600 bg-yellow-100',
//       'resolved': 'text-green-600 bg-green-100',
//       'closed': 'text-gray-600 bg-gray-100',
//     };
//     return colors[status] || 'text-blue-600 bg-blue-100';
//   };

//   // آیکون وضعیت
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'open': return <ExclamationCircleIcon className="h-4 w-4 ml-1" />;
//       case 'in-progress': return <ClockIcon className="h-4 w-4 ml-1" />;
//       case 'resolved':
//       case 'closed': return <CheckCircleIcon className="h-4 w-4 ml-1" />;
//       default: return null;
//     }
//   };

//   // متن وضعیت فارسی
//   const getStatusText = (status) => {
//     const texts = {
//       'open': 'باز',
//       'in-progress': 'در حال بررسی',
//       'resolved': 'حل شده',
//       'closed': 'بسته',
//     };
//     return texts[status] || status;
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-xl  shadow-blue-500/40 p-4 " dir="rtl">
//       {/* هدر ساده */}
//       <div className=" flex  justify-between bg-blue-400 p-2 rounded-xl  rounded-br-none rounded-bl-none mb-4">
//         <h2 className="text-lg font-bold text-white">آخرین تیکت‌ها</h2>
//         <span className="text-sm text-gray-700">۵ تیکت</span>
//       </div>
//       {/* <div className="flex justify-between items-center  mb-4">
//         <h2 className="text-lg font-bold text-gray-800">آخرین تیکت‌ها</h2>
//         <span className="text-sm text-gray-500">۵ تیکت</span>
//       </div> */}

//       {/* لیست تیکت‌ها */}
//       <div className="space-y-3">
//         {tickets.map((ticket) => (
//           <div 
//             key={ticket.id} 
//             className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//           >
//             <div className="flex justify-between items-start">
//               <div className="flex-1">
//                 <div className="flex items-center mb-1">
//                   <span className="text-sm font-medium text-blue-600 ml-2">
//                     #{ticket.id.toString().padStart(3, '0')}
//                   </span>
//                   <h3 className="text-sm font-semibold text-gray-800">{ticket.title}</h3>
//                 </div>
//                 <p className="text-xs text-gray-500 mb-2">{ticket.customer}</p>
                
//                 <div className="flex items-center justify-between">
//                   <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(ticket.status)}`}>
//                     {getStatusIcon(ticket.status)}
//                     {getStatusText(ticket.status)}
//                   </div>
//                   <span className="text-xs text-gray-400">{ticket.time}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* خلاصه وضعیت‌ها */}
//       <div className="mt-4 pt-4 border-t border-gray-200">
//         <div className="flex justify-around text-xs">
//           <div className="text-center">
//             <div className="text-red-600 font-bold">۲</div>
//             <div className="text-gray-500">باز</div>
//           </div>
//           <div className="text-center">
//             <div className="text-yellow-600 font-bold">۱</div>
//             <div className="text-gray-500">درحال بررسی</div>
//           </div>
//           <div className="text-center">
//             <div className="text-green-600 font-bold">۲</div>
//             <div className="text-gray-500">حل شده</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LatestTickets;

// import React from 'react';
// import { 
//   ExclamationCircleIcon, 
//   ClockIcon, 
//   CheckCircleIcon,
//   UserCircleIcon
// } from '@heroicons/react/outline';

// const LatestTickets = () => {
//   const tickets = [
//     { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' },
//     { id: 2, title: 'خرید ناموفق', customer: 'فاطمه کریمی', status: 'in-progress', time: '۱ روز پیش' },
//     { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش' },
//     // { id: 4, title: 'مشکل فنی', customer: 'سارا نظری', status: 'open', time: '۱ ساعت پیش' },
//     // { id: 5, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'closed', time: '۴ روز پیش' },
//   ];

//   const getStatusConfig = (status) => {
//     const configs = {
//       'open': { 
//         color: 'text-red-600 bg-red-100 border-red-200',
//         icon: <ExclamationCircleIcon className="h-4 w-4 ml-1" />,
//         text: 'باز',
//         progress: 30
//       },
//       'in-progress': { 
//         color: 'text-yellow-600 bg-yellow-100 border-yellow-200',
//         icon: <ClockIcon className="h-4 w-4 ml-1" />,
//         text: 'در حال بررسی',
//         progress: 60
//       },
//       'resolved': { 
//         color: 'text-green-600 bg-green-100 border-green-200',
//         icon: <CheckCircleIcon className="h-4 w-4 ml-1" />,
//         text: 'حل شده',
//         progress: 90
//       },
//       'closed': { 
//         color: 'text-gray-600 bg-gray-100 border-gray-200',
//         icon: <CheckCircleIcon className="h-4 w-4 ml-1" />,
//         text: 'بسته',
//         progress: 100
//       },
//     };
//     return configs[status] || configs.open;
//   };

//   return (
//     <div className="
//       bg-white 
//       rounded-xl 
//       shadow-2xl 
//       shadow-blue-500/40 
//       p-6 
//       hover:shadow-2xl
//       transition-all
//       duration-300
//     " dir="rtl">
      
//       {/* Header */}
//       <div className="
        // flex 
        // justify-between 
        // items-center 
        // mb-6 
        // pb-4 
        // border-b 
        // border-gray-200
        // bg-blue-400
        // rounded-xl
        // rounded-br-none
        // rounded-bl-none
//       ">
//         <div className='mr-5'>
//           <h2 className="text-xl font-bold text-white">آخرین تیکت‌ها</h2>
//           <p className="text-sm text-gray-50 mt-1">3 تیکت جدید</p>
//         </div>
//         <span className="
//           px-3 
//           py-1 
//           bg-blue-100 
//           text-blue-600 
//           rounded-full 
//           text-sm 
//           font-bold
//           ml-5
//         ">
//           3 تیکت
//         </span>
//       </div>

//       {/* Tickets List */}
//       <div className="space-y-4">
//         {tickets.map((ticket) => {
//           const config = getStatusConfig(ticket.status);
          
//           return (
//             <div
//               key={ticket.id}
//               className="
//                 p-4 
//                 border 
//                 border-gray-200 
//                 rounded-lg 
//                 hover:border-blue-300 
//                 hover:shadow-sm 
//                 transition-all 
//                 duration-200
//               "
//             >
//               <div className="flex items-start justify-between">
//                 {/* Ticket Info */}
//                 <div className="flex-1">
//                   <div className="flex items-center mb-2">
//                     <span className="
//                       text-sm 
//                       font-bold 
//                       text-blue-600 
//                       ml-2 
//                       bg-blue-50 
//                       px-2 
//                       py-1 
//                       rounded
//                     ">
                      // #{ticket.id.toString().padStart(3, '0')}
//                     </span>
//                     <h3 className="text-sm font-semibold text-gray-800 truncate">
//                       {ticket.title}
//                     </h3>
//                   </div>
                  
//                   <div className="flex items-center mb-3">
//                     <UserCircleIcon className="h-4 w-4 text-gray-400 ml-2" />
//                     <span className="text-xs text-gray-600">{ticket.customer}</span>
//                     <span className="text-xs text-gray-400 mr-auto">• {ticket.time}</span>
//                   </div>
                  
//                   <div className="flex items-center justify-between">
//                     <span className={`
//                       inline-flex 
//                       items-center 
//                       px-3 
//                       py-1 
//                       rounded-full 
//                       text-xs 
//                       border 
//                       ${config.color}
//                     `}>
//                       {config.icon}
//                       {config.text}
//                     </span>
                    
//                     {/* Progress Bar */}
//    <div className="w-24">
//                       <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                         <div 
//                           className={`
//                             h-full 
//                             rounded-full 
//                             ${ticket.status === 'open' ? 'bg-red-500' :
//                               ticket.status === 'in-progress' ? 'bg-yellow-500' :
//                               ticket.status === 'resolved' ? 'bg-green-500' : 'bg-gray-500'}
//                           `}
//                           style={{ width: `${config.progress}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>             
//             </div>
//           );
//         })}
//       </div>

//       {/* Status Summary */}
      // <div className="mt-8 pt-6 border-t border-gray-200">
      //   <div className="grid grid-cols-3 gap-4">
      //     {[
      //       { count: 2, label: 'باز', color: 'red', icon: <ExclamationCircleIcon className="h-5 w-5" /> },
      //       { count: 1, label: 'درحال بررسی', color: 'yellow', icon: <ClockIcon className="h-5 w-5" /> },
      //       { count: 2, label: 'حل شده', color: 'green', icon: <CheckCircleIcon className="h-5 w-5" /> },
      //     ].map((item, index) => (
      //       <div
      //         key={index}
      //         className={`
      //           flex 
      //           flex-col 
      //           items-center 
      //           p-3 
      //           rounded-lg 
      //           bg-${item.color}-50 
      //           border 
      //           border-${item.color}-100
      //         `}
      //       >
      //         <div className={`text-${item.color}-500 mb-2`}>
      //           {item.icon}
      //         </div>
      //         <div className={`text-lg font-bold text-${item.color}-600`}>
      //           {item.count}
      //         </div>
      //         <div className="text-xs text-gray-600 mt-1">
      //           {item.label}
      //         </div>
      //       </div>
      //     ))}
      //   </div>
      // </div>

//       {/* View All Button */}
//       <div className="mt-6 text-center">
//         <button className="
//           w-full 
//           py-2 
//           text-blue-600 
//           hover:text-blue-800 
//           text-sm 
//           font-medium 
//           border 
//           border-blue-200 
//           hover:border-blue-300 
//           rounded-lg 
//           transition-colors 
//           duration-200
//         ">
//           مشاهده همه تیکت‌ها →
//         </button>
//       </div>
//     </div>
//   );
// };

// export default LatestTickets;



import React from 'react'
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  MoreOutlined,
  PhoneOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CarOutlined,
  InboxOutlined,
  PlusOutlined,
  DownloadOutlined
} from '@ant-design/icons';
import { 
  ExclamationCircleIcon, 
  ClockIcon, 
  CheckCircleIcon,
  UserCircleIcon
} from '@heroicons/react/outline';
import{Card,Table,Tag,Button,Space,Menu,Avatar,Dropdown,ConfigProvider, Switch}from"antd"

        
const getStatusColor=(status)=>{
  switch(status) {
    case "باز":
      return{
        coler:"red",
        icon:<ExclamationCircleIcon className="h-5 w-5" />,
        bgColor:"bg-red-100",
        textColor:"text-red-800",
        borderColor:"border-red-200"
      };
    case "درحال بررسی":
      return{
        coler:"orange",
       icon: <ClockIcon className="h-5 w-5" /> ,
        bgColor:"bg-orange-100",
        textColor:"text-orange-800",
        borderColor:"border-orange-200"
      };
    case "پاسخ داده":
      return{
        coler:"green",
        icon:<ExclamationCircleIcon className="h-5 w-5" />,
        bgColor:"bg-green-100",
        textColor:"text-green-800",
        borderColor:"border-green-200"
      };
        default:
      return {
        color: "default",
        icon: <ClockCircleOutlined />,
        bgColor: "bg-gray-50",
        textColor: "text-gray-800",
        borderColor: "border-gray-200"
      };
  }
}



export default function LastTickets() {
   const tickets = [ 
    { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' ,
      situ:
      <Tag className='!flex !gap-2 !bg-red-100 !text-red-600 !py-2 border !border-red-300 !font-bold  !px-5 !rounded-full translate-x-10'>
باز <ClockIcon className="h-5 w-5 !font-bold !text-lg" /> </Tag> } ,
 
{ id: 2, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'in-progress', time: '۴ روز پیش' , 
                  situ:
      <Tag className='!flex !gap-2 !bg-yellow-100 !text-yellow-600 !py-2 border !border-yellow-200 !font-bold  !px-5 !rounded-full '>
درحال بررسی <ClockIcon className="h-5 w-5 !font-bold !text-lg" /> </Tag> 
          },
    { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش',
            situ:
      <Tag className='!flex !gap-2 !bg-green-100 !text-green-600 !py-2 border !border-green-300 !font-bold  !px-5 !rounded-full '>
حل شده <ClockIcon className="h-5 w-5 !font-bold !text-lg" /> </Tag> ,

     },

  ];
 
  return (
   
    <div className='     
     bg-white 
       rounded-xl 
       shadow-2xl 
       shadow-blue-500/40 
       p-4 
       hover:shadow-2xl
       transition-all
       duration-300
     " dir="rtl'>
      
      {/* Header */}
<div className=' flex flex-col        
        justify-between 
        items-end 
        mb-6
        mt-12
        pb-4 
        border-b 
        border-gray-200
        bg-blue-400
        rounded-xl
        rounded-br-none
        rounded-bl-none 
        '>
          <div className='mr-5'>
  <h1 className='text-white font-bold text-xl  mt-2'>آخرین تیکت ها</h1>
<p className='text-sm text-gray-100 font-bold mt-2 ml-8 items-end '> 3 تیکت جدید   </p>
</div>
<div className='mr-170 -mt-5 -translate-y-6 '>
  <span className='py-2 rounded-full font-bold text-blue-600 px-3 bg-blue-100 '> 9 تیکت </span>

</div>

</div>



{tickets.map((ticket , index)=>{
const config=getStatusColor(ticket.status);
return(
<Card
 key={index}

  
  className='!flex !mb-3  !border !border-gray-300 !py-2 hover:!shadow-lg !h-35' 
  >
    <div className='flex -translate-y-5 translate-x-23 text-right !gap-2 !ml-110'>
       <h3 className='font-bold mt-1'>{ticket.title}</h3>
    <Tag 
    color="blue"
    className='!mr-20 !px-2 !h-8  !rounded  !font-bold'
    >
   #{ticket.id.toString().padStart(3,"0")}
    </Tag >
  </div>
  <Space>
    <div className='!-translate-y-15'>
      <span className='text-gray-500 '>{ticket.time}</span>

    </div>
      <div className='flex gap-2 text-gray-500 translate-x-135 -translate-y-17'>
        <span>{ticket.customer}</span>
        <UserCircleIcon className="h-5 w-5 text-gray-400 " />

  </div>

<div className='ml-100 mt-25 -translate-y-19'>
  {ticket.situ}
</div>
{ticket.bar}

  </Space>
  </Card>
)})}

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-3">
         
          {[
            { count: 2, label: 'باز', color: 'red',icon: <ExclamationCircleIcon className="h-5 w-5" /> },
            { count: 1, label: 'درحال بررسی', color: 'yellow', icon: <ClockIcon className="h-5 w-5" /> },
            { count: 2, label: 'حل شده', color: 'green', icon: <CheckCircleIcon className="h-5 w-5" /> },
          ].map((item, index) => (
         <Card 
         key={index}
         className={`
                flex 
                flex-col 
                items-center 
                p-3 
                rounded-lg 
                bg-${item.color}-100
                !border
                !border-${item.color}-200
                
              `}
       >
            
              <div className={`text-${item.color}-500 mb-2`}>
                {item.icon}
              </div>
              <div className={`text-lg font-bold text-${item.color}-600`}>
                {item.count}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                {item.label}
              </div>
            
            </Card>
          ))}
        </div>
      </div>
<div className='mt-3 w-full text-center'>
      <Button className='!bg-blue-400 !w-full !text-white !font-bold hover:!scale-101 hover:!bg-blue-500 !duraition-300 '>مشاهده همه تیکت‌ها →</Button>
      </div>
    </div>
  )
}



