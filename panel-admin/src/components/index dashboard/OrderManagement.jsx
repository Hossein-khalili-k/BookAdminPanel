// import React from 'react';

// const orders = [
//   { id: 1, ordercode: "78958", phonNumber: "0912753145", situation: "در انتظار پرداخت", name: "رضا محمدی" },
//   { id: 2, name: "علی پارسایی", ordercode: "15934", phonNumber: "0912753145", situation: "در انتظار تایید" },
//   { id: 3, name: "مانی فرجی", ordercode: "91735", phonNumber: "0912753145", situation: "در حال ارسال" },
//   { id: 4, name: "الهام کرمی", ordercode: "32578", phonNumber: "0912753145", situation: "تحویل به پست" },
// ];

// // تابع برای تعیین رنگ وضعیت
// const getStatusColor = (status) => {
//   switch (status) {
//     case "در انتظار پرداخت":
//       return { bg: "bg-yellow-50", text: "text-yellow-800", border: "border-yellow-200", dot: "bg-yellow-500" };
//     case "در انتظار تایید":
//       return { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-200", dot: "bg-blue-500" };
//     case "در حال ارسال":
//       return { bg: "bg-purple-50", text: "text-purple-800", border: "border-purple-200", dot: "bg-purple-500" };
//     case "تحویل به پست":
//       return { bg: "bg-green-50", text: "text-green-800", border: "border-green-200", dot: "bg-green-500" };
//     default:
//       return { bg: "bg-gray-50", text: "text-gray-800", border: "border-gray-200", dot: "bg-gray-500" };
//   }
// };

// export default function OrderManagement() {
//   return (
//     <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
//       <div className="max-w-6xl mx-auto">
//         {/* هدر */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2 text-right">مدیریت سفارشات</h1>
//           <p className="text-gray-600 text-right">نمایش و مدیریت تمام سفارشات سیستم</p>
//         </div>

//         {/* کارت اصلی */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
//           {/* هدر جدول */}
//           <div className="px-6 py-4 bg-blue-500">
//             <div className="flex justify-between items-center">
//               <div className="text-white">
//                 <span className="font-semibold">تعداد سفارشات: </span>
//                 <span className="font-bold">{orders.length}</span>
//               </div>
//               <div className="flex items-center space-x-4 space-x-reverse">
//                 <span className="text-white font-semibold">لیست سفارشات</span>
//                 <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
//                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* جدول */}
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gray-50 border-b border-gray-200">
//                   <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">نام مشتری</th>
//                   <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">شماره تماس</th>
//                   <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">کد سفارش</th>
//                   <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">وضعیت سفارش</th>
//                   <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">عملیات</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {orders.map((item) => {
//                   const statusColors = getStatusColor(item.situation);
//                   return (
//                     <tr 
//                       key={item.id} 
//                       className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
//                     >
//                       {/* نام مشتری */}
//                       <td className="py-5 px-6">
//                         <div className="flex items-center space-x-3 space-x-reverse">
//                           <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
//                             <span className="font-bold text-blue-600">
//                               {item.name.split(' ').map(n => n[0]).join('')}
//                             </span>
//                           </div>
//                           <div>
//                             <div className="font-semibold text-gray-800">{item.name}</div>
//                             <div className="text-sm text-gray-500">مشتری #{item.id}</div>
//                           </div>
//                         </div>
//                       </td>

//                       {/* شماره تماس */}
//                       <td className="py-5 px-6">
//                         <div className="flex items-center space-x-2 space-x-reverse">
//                           <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                             <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//                           </svg>
//                           <span className="font-medium text-gray-700">{item.phonNumber}</span>
//                         </div>
//                       </td>

//                       {/* کد سفارش */}
//                       <td className="py-5 px-6">
//                         <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
//                           <span className="font-bold text-blue-600">#{item.ordercode}</span>
//                         </div>
//                       </td>

//                       {/* وضعیت سفارش */}
//                       <td className="py-5 px-6">
//                         <div className={`inline-flex items-center px-4 py-2 rounded-lg ${statusColors.bg} ${statusColors.border} border`}>
//                           <div className={`w-2 h-2 rounded-full ${statusColors.dot} mr-2`}></div>
//                           <span className={`font-semibold ${statusColors.text}`}>{item.situation}</span>
//                         </div>
//                       </td>

//                       {/* عملیات */}
//                       <td className="py-5 px-6">
//                         <div className="flex space-x-2 space-x-reverse"> 
//                           <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                             </svg>
//                           </button>
//                           <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200">
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                             </svg>
//                           </button>
//                           <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200">
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                             </svg>
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           {/* فوتر جدول */}
//           <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
//             <div className="flex justify-between items-center">
//               <div className="text-gray-600 text-sm">
//                 نمایش <span className="font-semibold">1</span> تا <span className="font-semibold">{orders.length}</span> از <span className="font-semibold">{orders.length}</span> نتیجه
//               </div>
//               <div className="flex space-x-2 space-x-reverse">
//                 <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
//                   قبلی
//                 </button>
//                 <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-200">
//                   بعدی
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* خلاصه وضعیت‌ها */}
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[
//             { status: "در انتظار پرداخت", count: 1, color: "bg-yellow-500" },
//             { status: "در انتظار تایید", count: 1, color: "bg-blue-500" },
//             { status: "در حال ارسال", count: 1, color: "bg-purple-500" },
//             { status: "تحویل به پست", count: 1, color: "bg-green-500" },
//           ].map((item, index) => (
//             <div key={index} className="bg-white rounded-xl p-5 shadow border border-gray-100">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <div className="text-2xl font-bold text-gray-800">{item.count}</div>
//                   <div className="text-sm text-gray-600 mt-1">{item.status}</div>
//                 </div>
//                 <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center`}>
//                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



import React from 'react';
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
import faIR from 'antd/lib/locale/fa_IR';

const { Title, Text } = Typography;

const orders = [
  { 
    id: 1, 
    orderCode: "78958", 
    phoneNumber: "0912753145", 
    status: "در انتظار پرداخت", 
    customerName: "رضا محمدی",
    orderDate: "۱۴۰۲/۱۰/۱۵",
    amount: "۱۵۰,۰۰۰ تومان"
  },
  { 
    id: 2, 
    customerName: "علی پارسایی", 
    orderCode: "15934", 
    phoneNumber: "0912753145", 
    status: "در انتظار تایید",
    orderDate: "۱۴۰۲/۱۰/۱۴",
    amount: "۲۳۰,۰۰۰ تومان"
  },
  { 
    id: 3, 
    customerName: "مانی فرجی", 
    orderCode: "91735", 
    phoneNumber: "0912753145", 
    status: "در حال ارسال",
    orderDate: "۱۴۰۲/۱۰/۱۳",
    amount: "۱۸۵,۰۰۰ تومان"
  },
  { 
    id: 4, 
    customerName: "الهام کرمی", 
    orderCode: "32578", 
    phoneNumber: "0912753145", 
    status: "تحویل به پست",
    orderDate: "۱۴۰۲/۱۰/۱۲",
    amount: "۳۲۰,۰۰۰ تومان"
  },
];

// تعیین رنگ و آیکون وضعیت
const getStatusConfig = (status) => {
  switch (status) {
    case "در انتظار پرداخت":
      return {
        color: "orange",
        icon: <ClockCircleOutlined />,
        bgColor: "bg-orange-50",
        textColor: "text-orange-800",
        borderColor: "border-orange-200"
      };
    case "در انتظار تایید":
      return {
        color: "blue",
        icon: <FileTextOutlined />,
        bgColor: "bg-blue-50",
        textColor: "text-blue-800",
        borderColor: "border-blue-200"
      };
    case "در حال ارسال":
      return {
        color: "purple",
        icon: <CarOutlined />,
        bgColor: "bg-purple-50",
        textColor: "text-purple-800",
        borderColor: "border-purple-200"
      };
    case "تحویل به پست":
      return {
        color: "green",
        icon: <InboxOutlined />,
        bgColor: "bg-green-50",
        textColor: "text-green-800",
        borderColor: "border-green-200"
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
};

// منوی عملیات
const actionMenu = (record) => (
  <Menu className="font-vazir">
    <Menu.Item key="view" icon={<EyeOutlined />} className="font-vazir">
      مشاهده جزییات
    </Menu.Item>
    <Menu.Item key="edit" icon={<EditOutlined />} className="font-vazir">
      ویرایش سفارش
    </Menu.Item>
    <Menu.Item key="print" icon={<FileTextOutlined />} className="font-vazir">
      چاپ فاکتور
    </Menu.Item>
    <Menu.Divider />
    <Menu.Item key="delete" icon={<DeleteOutlined />} danger className="font-vazir">
      حذف سفارش
    </Menu.Item>
  </Menu>
);

// تم سفارشی آنت دیزاین با فونت فارسی
const customTheme = {
  token: {
    fontFamily: 'Vazir, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSize: 14,
    colorPrimary: '#3b82f6',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    colorInfo: '#3b82f6',
  },
};

// کامپوننت Card سفارشی با Tailwind
const CustomCard = ({ title, children, extra, className = "", ...props }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`} {...props}>
    {(title || extra) && (
      <div className="px-6 py-4 border-b border-gray-100 flex bg-blue-500 justify-between items-center">
        {title && (
          <div className="flex  items-center ml-30 space-x-2 space-x-reverse h-13 rounded bg-blue-500 ">
            <span className="text-lg font-semibold text-white font-vazir  ">{title}</span>
          </div>
        )}
<div className=''>
      {extra && <div className="-translate-x-260">{extra}</div>}
      </div>
      
      </div>
    )}
    <div className="p-6 ">{children}</div>
  </div>                                      
);

// کامپوننت Statistic سفارشی با Tailwind
const CustomStatistic = ({ title, value, prefix, valueStyle = {}, className = "" }) => (
  <div className={`${className}`}>
    <div className="text-sm text-gray-600 font-vazir mb-2">{title}</div>
    <div className="flex items-center">
      {prefix && <div className="ml-2">{prefix}</div>}
      <div 
        className="text-2xl font-bold text-gray-800 font-vazir" 
        style={valueStyle}
      >
        {value}
      </div>
    </div>
  </div>
);

export default function OrderManagement() {
  const columns = [
    {
      title: 'نام مشتری',
      dataIndex: 'customerName',
      key: 'customerName',
      render: (text, record) => (
        <Space>
          <Avatar 
            className="bg-blue-500 text-white font-vazir"
          >
            {record.customerName.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <div>
            <div className="font-medium text-gray-800 font-vazir">{text}</div>
            <Text type="secondary" className="font-vazir text-xs">
              مشتری #{record.id}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'شماره تماس',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
      render: (text) => (
        <Space className="font-vazir">
          <PhoneOutlined className="text-gray-400" />
          <span className="text-gray-700">{text}</span>
        </Space>
      ),
    },
    {
      title: 'کد سفارش',
      dataIndex: 'orderCode',
      key: 'orderCode',
      render: (text) => (
        <Tag 
          icon={<ShoppingOutlined />} 
          color="blue"
          className="px-3 py-1 font-vazir font-medium"
        >
          #{text}
        </Tag>
      ),
    },
    {
      title: 'تاریخ سفارش',
      dataIndex: 'orderDate',
      key: 'orderDate',
      render: (text) => (
        <span className="font-vazir text-gray-700">{text}</span>
      ),
    },
    {
      title: 'مبلغ',
      dataIndex: 'amount',
      key: 'amount',
      render: (text) => (
        <Text strong className="text-blue-600 font-vazir">
          {text}
        </Text>
      ),
    },
    {
      title: 'وضعیت سفارش',
      dataIndex: 'status',
      key: 'status',
      render: (text) => {
        const config = getStatusConfig(text);
        return (
          <div className={`inline-flex items-center px-3 py-1.5 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
            <div className={`ml-2 ${config.textColor}`}>{config.icon}</div>
            <span className={`font-medium ${config.textColor} `}>
              {text}
            </span>
          </div>
        );
      },
    },
    {
      title: 'عملیات',
      key: 'action',
      render: (_, record) => (
        <Space className="font-vazir">
          <Button 
            type="text" 
            icon={<EyeOutlined className='!text-blue-500'/>} 
            className="text-blue-600 hover:bg-blue-50"
            title="مشاهده"
          />
          <Button 
            type="text" 
            icon={<EditOutlined className='!text-green-500'/>} 
            className="text-green-600 hover:bg-green-50"
            title="ویرایش"
          />
          <Button 
            type="text" 
            icon={<DeleteOutlined className="!text-red-500"  />} 
            className="text-red-600 hover:bg-red-50 "
            title="حذف"
          />
          <Dropdown overlay={actionMenu(record)} placement="bottomRight">
            <Button 
              type="text" 
              icon={<MoreOutlined className=''/>}
              className="font-vazir"
            />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <ConfigProvider
      locale={faIR}
      direction="rtl"
      theme={customTheme}
    >
      <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen font-vazir">
        <div className="max-w-7xl mx-auto">
          
          {/* هدر صفحه */}
          <div >
            <h1 className="text-3xl font-bold text-gray-800 mb-2 text-right font-vazir">
              مدیریت سفارشات
            </h1>
            <p className="text-gray-600 text-right font-vazir">
              نمایش و مدیریت تمام سفارشات سیستم
            </p>
          </div>


          {/* جدول سفارشات */}
          
          
          <CustomCard 
            
               title={
              // <div className="  flex  ">
               <div className="  translate-x-228 flex items-center space-x-2 space-x-reverse  "> 
             
                <span className="">لیست سفارشات</span>
                                <FileTextOutlined className="text-blue-500 ml-2 text-xl " />

              </div>
            }
            extra={
              <Space className="font-vazir">
                <Button 
                  icon={<DownloadOutlined className=''/>}
                  className=" border border-blue-300 hover:bg-gray-50"
                >
                  خروجی Excel
                </Button>
              </Space>
            }
            // className="mb-8 bg-blue-500"
              className="mb-8 " 

          >
            <div className="overflow-x-auto">
              <Table
                columns={columns}
                dataSource={orders}
                rowKey="id"
                pagination={{
                  total: orders.length,
                  showTotal: (total, range) => (
                    <span className="font-vazir text-sm text-gray-600">
                      نمایش {range[0]}-{range[1]} از {total} سفارش
                    </span>
                  ),
                  showSizeChanger: true,
                  pageSizeOptions: ['5', '10', '20', '50'],
                  defaultPageSize: 10,
                  
                }}
                locale={{
                  emptyText: (
                    <div className="py-12 text-center">
                      <InboxOutlined className="text-4xl text-gray-300 mb-4" />
                      <p className="text-gray-500 font-vazir">هیچ سفارشی یافت نشد</p>
                    </div>
                  )
                }}
                className="font-vazir"
              />
            </div>
          </CustomCard>

          {/* کارت‌های وضعیت‌ها با Tailwind */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { 
                status: "در انتظار پرداخت", 
                count: 1, 
                color: "orange",
                bgColor: "bg-orange-50",
                borderColor: "border-orange-200 border-t-10",
                icon: <ClockCircleOutlined className=" text-2xl text-orange-500" />
              },
              { 
                status: "در انتظار تایید", 
                count: 1, 
                color: "blue",
                bgColor: "bg-blue-50",
                borderColor: "border-blue-200 border-t-10",
                icon: <FileTextOutlined className="text-2xl text-blue-500" />
              },
              { 
                status: "در حال ارسال", 
                count: 1, 
                color: "purple",
                bgColor: "bg-purple-50",
                borderColor: "border-purple-200 border-t-10",
                icon: <CarOutlined className="text-2xl text-purple-500" />
              },
              { 
                status: "تحویل به پست", 
                count: 1, 
                color: "green",
                bgColor: "bg-green-50",
                borderColor: "border-green-200 border-t-10",
                icon: <InboxOutlined className="text-2xl text-green-500" />
              },
            ].map((item, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl shadow-sm  border ${item.borderColor} p-6 hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-2xl font-bold text-gray-800 font-vazir mb-1">
                      {item.count}
                    </div>
                    <div className={`text-sm font-medium  ${
                      item.color === 'orange' ? 'text-orange-700' :
                      item.color === 'blue' ? 'text-blue-700' :
                      item.color === 'purple' ? 'text-purple-700' :
                      'text-green-700'
                    }`}>
                      {item.status}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${item.bgColor}`}>
                    {item.icon}
                  </div> 
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-sm text-gray-600 hover:text-gray-800 font-vazir w-full text-right">
                    مشاهده همه →
                  </button>
                </div>
              </div>
            ))}
          </div>

    
         
          
        </div> 
      </div>
    </ConfigProvider>
  );
}