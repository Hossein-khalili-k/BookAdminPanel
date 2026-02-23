
import React from 'react';
import { 
  EyeIcon, 
  XIcon, 
  ReplyIcon 
} from '@heroicons/react/outline';

// const TicketsTable = ({ tickets, onViewTicket }) => {
//   const getPriorityBadge = (priority) => {
//     const classes = {
//       urgent: 'bg-red-100 text-red-800',
//       high: 'bg-orange-100 text-orange-800',
//       normal: 'bg-blue-100 text-blue-800',
//       low: 'bg-gray-100 text-gray-800',
//     };
//     const labels = {
//       urgent: 'ضروری',
//       high: 'بالا',
//       normal: 'عادی',
//       low: 'کم',
//     };
//     return (
//       <span className={`px-3 py-1 rounded-full text-xs font-medium ${classes[priority] || classes.normal}`}>
//         {labels[priority] || 'عادی'}
//       </span>
//     );
//   };

//   const getStatusBadge = (status) => {
//     const classes = {
//       open: 'bg-yellow-100 text-yellow-800',
//       answered: 'bg-green-100 text-green-800',
//       closed: 'bg-gray-100 text-gray-800',
//     };
//     const labels = {
//       open: 'باز',
//       answered: 'پاسخ‌داده شده',
//       closed: 'بسته',
//     };
//     return (
//       <span className={`px-3 py-1 rounded-full text-xs font-medium ${classes[status] || classes.open}`}>
//         {labels[status] || 'باز'}
//       </span>
//     );
//   };

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full text-right">
//         <thead>
//           <tr className="bg-gray-50">
//            <th> ID</th>
//             <th> موضوع</th>
//             <th> کاربر</th>
//             <th> دپارتمان</th>
//             <th> اولویت</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">وضعیت</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">آخرین بروزرسانی</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">عملیات</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-200">
//           {tickets.map((ticket) => (
//             <tr 
//               key={ticket.id} 
//               className={`hover:bg-gray-50 ${
//                 ticket.priority === 'urgent' ? 'bg-red-50' : ''
//               }`}
//             >
//               <td className="py-4 px-4 font-medium text-gray-900">{ticket.id}</td>
//               <td className="py-4 px-4">
//                 <div className="max-w-xs truncate" title={ticket.subject}>
//                   {ticket.subject}
//                 </div>
//               </td>
//               <td className="py-4 px-4">{ticket.user}</td>
//               <td className="py-4 px-4">{ticket.department}</td>
//               <td className="py-4 px-4">{getPriorityBadge(ticket.priority)}</td>
//               <td className="py-4 px-4">{getStatusBadge(ticket.status)}</td>
//               <td className="py-4 px-4 text-gray-600">{ticket.lastUpdate}</td>
//               <td className="py-4 px-4">
//                 <div className="flex items-center space-x-2 space-x-reverse">
//                   <button
//                     onClick={() => onViewTicket(ticket)}
//                     className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
//                     title="مشاهده"
//                   >
//                     <EyeIcon className="h-5 w-5" />
//                   </button>
//                   <button
//                     className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all"
//                     title="پاسخ"
//                   >
//                     <ReplyIcon className="h-5 w-5" />
//                   </button>
//                   <button
//                     className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
//                     title="بستن"
//                   >
//                     <XIcon className="h-5 w-5" />
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
      
//       {tickets.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-500 text-lg">هیچ تیکتی یافت نشد</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TicketsTable;

import {
  Table,
  Card,
  Tag,
  Space,
  Button,
  Row,
  Col,
  Statistic,
  Typography,
  Avatar,
  Dropdown,
  Menu,
  ConfigProvider
} from 'antd';
import Title from 'antd/es/skeleton/Title';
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


const getStatusConfig = (status) => {
  switch (status) {
    case "باز":
      return {
        color: "yellow",
        icon: <ClockCircleOutlined className='mr-2 font-bold' />,
        bgColor: "bg-yellow-50",
        textColor: "text-yellow-800  font-bold",
        borderColor: "border-yellow-200"
      };
    case "در انتظار تایید":
      return {
        color: "blue",
        icon: <FileTextOutlined className='mr-2 font-bold' />,
        bgColor: "bg-blue-50",
        textColor: "text-blue-800 font-bold",
        borderColor: "border-blue-200"
      };
    case 'پاسخ داده شده':
      return {
        color: "green",
        icon: <InboxOutlined  className='mr-2 font-bold'/>,
        bgColor: "bg-green-50",
        textColor: "text-green-800 font-bold",
        borderColor: "border-green-200"
      };
    default:
      return {
        color: " black",
        icon: <ClockCircleOutlined  className='mr-2 font-bold'/>,
        bgColor: "bg-gray-100",
        textColor: "text-gray-500 font-bold",
        borderColor: "border-gray-200"
      };
  }
};

const getPriorityStatus=(prio)=>{
 switch(prio){
  case"ضروری":
  return{
    textColor:"text-red-600 font-bold",
    bgColor:"bg-red-100 py-2 px-2 rounded-xl text-center justify-center"
  };
  case"بالا":
  return{
    textColor:"text-orange-600 font-bold",
        bgColor:"bg-orange-100 py-2 px-2 rounded-xl text-center justify-center"

  };
  case"متوسط":
  return{
    textColor:"text-blue-600 font-bold",
        bgColor:"bg-blue-100 py-2 px-2 rounded-xl text-center justify-center"

  };
  default:
    return{
      textColor:"text-gray-600"
    }

 }
}
export default function TicketsTable({tickets, onViewTicket}) {
const { Title, Text } = Typography;


 const columns=[
  
  {title:"ID",
      dataIndex:"id",
   key: 'customerName',
   
 render:(tickets)=>(
     <Tag color="blue" className='!text-lg font-bold'> {tickets}</Tag>
 )
    },
    {
      title:"موضوع",
         dataIndex:"subject",
   key: 'subject',
   render:(tickets)=>(
    <Space>
      <Text > {tickets}</Text>
    </Space>
   )
    },
    {
      title:"دپارتمان",
      dataIndex:"department",
      key:"department",
      render:(tickets)=>(
<Text>{tickets}</Text>
      )
    },
    {
      title:"کاربر",
      dataIndex:"user",
      key:"user",
      render:(tickets)=>(
<Text>{tickets}</Text>
      )
    },
    {
      title:"اولویت",
      dataIndex:"priority",
      key:"priority",
      render:(tickets)=>{
 const priorit=getPriorityStatus(tickets)
            return(
              <div className={`${priorit.bgColor}`}>
                
                  <span className={priorit.textColor}>{tickets}</span>
                </div>
              
            )
          }},
    {
      title:"وضعیت",
      dataIndex:"status",
      key:"status",
      render:(tickets)=>{
        const config=getStatusConfig(tickets)
        return(
   <div className={`inline-flex items-center px-3 py-1.5 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
            <div className={`ml-2 ${config.textColor}`}>{config.icon}</div>
            <span className={`font-medium ${!config.textColor} `}>
              {tickets}
            </span>
          </div>
      )}
    },
    {
      title:" آخرین بروزرسانی",
      dataIndex:"lastUpdate",
      key:"lastUpdate",
      render:(tickets)=>(
<Text>{tickets}</Text>
      )
    },
    {
      title:"عملیات ",
      dataIndex:"action",
      key:"asction",
      render:(tickets)=>(
<Space>
  <Button
  type='text'
  icon={<EyeIcon className="h-5 w-5"  />}
  title='مشاهده'
   className="p-2 !text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
 onClick={()=>onViewTicket(tickets)}
 />
  <Button
  type='text'
  icon={<ReplyIcon className="h-5 w-5" />}
  title='پاسخ'
   className="p-2 !text-green-600 hover:bg-blue-50 rounded-lg transition-all"
 
 />
  <Button
  type='text'
  icon={  <XIcon className="h-5 w-5" />}
  title='مشاهده'
   className="p-2 !text-red-600 hover:bg-blue-50 rounded-lg transition-all"
 />
</Space>
      )
    },
  ]
  
  const CustomCard=({title, children, extra, className = "", ...props })=>(
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`} {...props}>
    {(title || extra) && (
      <div className="px-6 py-4 border-b border-gray-100 flex bg-blue-500 justify-between items-center ">
        {title && (
          <div className="flex  items-center ml-30 space-x-2 space-x-reverse h-13 rounded bg-blue-500 ">
            <span className="text-lg font-semibold text-white font-vazir  ">{title}</span>
          </div>
        )}
<div className=''>
      {extra && <div className="-translate-x-260 ">{extra}</div>}
      </div>
      
      </div>
    )}
    <div className="p-6 ">{children}</div>
  </div> 
  )  
  return (
    
      <div className=''>
    <CustomCard>
      <Table
       columns={columns}
       dataSource={tickets}
  rowKey="id"
  pagination={{
    total:tickets.length,
    showTotal:(total,range)=>(
      <span>
       نمایش {range[0]}-{range[1]}از{total} سفارش
      </span>
    ),
    showSizeChanger:true,
pageSizeOptions: ['5', '10', '20', '50'],
                  defaultPageSize: 10,
        

  }}
    locale={{
                  emptyText: (
                    <div className="py-12 text-center">
                      <InboxOutlined className="text-4xl !text-blue-300 mb-4" />
                      <p className="text-blue-500 font-vazir">هیچ تیکتی یافت نشد</p>
                    </div>
                  )
                }}
                
      />
     </CustomCard>

    </div>

)
}
