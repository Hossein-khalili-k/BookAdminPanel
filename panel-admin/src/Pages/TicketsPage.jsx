// import React, { useState } from 'react';
// import TicketModal from '../components/ticket/TicketModal';
// import TicketStats from '../components/ticket/TicketStats';
// import TicketsTable from'../components/ticket/TicketsTable';


// import { 
//   FaPlus, 
//   FaFilter, 
//   FaSearch,
//   FaChevronLeft,
//   FaChevronRight 
// } from 'react-icons/fa';

// const TicketsPage = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [filter, setFilter] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   const ticketsData = [
//     {
//       id: '#1254',
//       subject: 'مشکل در دانلود کتاب خریداری شده',
//       user: 'علی محمدی',
//       department: 'پشتیبانی فنی',
//       priority: 'urgent',
//       status: 'open',
//       lastUpdate: '۲ ساعت پیش',
//       email: 'ali.mohammadi@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۵',
//       assignee: 'مدیر سیستم'
//     },
//     {
//       id: '#1253',
//       subject: 'سوال درباره شرایط بازگشت کتاب',
//       user: 'فاطمه کریمی',
//       department: 'فروش',
//       priority: 'normal',
//       status: 'answered',
//       lastUpdate: '۱ روز پیش',
//       email: 'fatima.karimi@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۴',
//       assignee: 'پشتیبانی فروش'
//     },
//     {
//       id: '#1252',
//       subject: 'پیشنهاد کتاب جدید',
//       user: 'رضا احمدی',
//       department: 'پیشنهادات',
//       priority: 'low',
//       status: 'closed',
//       lastUpdate: '۳ روز پیش',
//       email: 'reza.ahmadi@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۲',
//       assignee: 'تیم محتوا'
//     },
//     {
//       id: '#1251',
//       subject: 'مشکل در پرداخت آنلاین',
//       user: 'سارا نظری',
//       department: 'پشتیبانی فنی',
//       priority: 'high',
//       status: 'open',
//       lastUpdate: '۴ ساعت پیش',
//       email: 'sara.nazari@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۵',
//       assignee: 'مدیر سیستم'
//     },
//     {
//       id: '#1250',
//       subject: 'سوال درباره اشتراک ویژه',
//       user: 'محمد رضایی',
//       department: 'فروش',
//       priority: 'normal',
//       status: 'open',
//       lastUpdate: '۶ ساعت پیش',
//       email: 'mohammad.rezaei@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۵',
//       assignee: 'پشتیبانی فروش'
//     },
//     {
//       id: '#1249',
//       subject: 'گزارش خطا در اپلیکیشن موبایل',
//       user: 'نازنین جعفری',
//       department: 'پشتیبانی فنی',
//       priority: 'urgent',
//       status: 'answered',
//       lastUpdate: '۲ روز پیش',
//       email: 'nazanin.jafari@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۳',
//       assignee: 'تیم فنی'
//     },
//     {
//       id: '#1248',
//       subject: 'درخواست همکاری',
//       user: 'امیر حسینی',
//       department: 'منابع انسانی',
//       priority: 'normal',
//       status: 'open',
//       lastUpdate: '۱ هفته پیش',
//       email: 'amir.hosseini@example.com',
//       createdAt: '۱۴۰۳/۰۱/۰۸',
//       assignee: 'مدیر منابع انسانی'
//     },
//     {
//       id: '#1247',
//       subject: 'انتقاد درباره قیمت‌ها',
//       user: 'لیلا محمودی',
//       department: 'مدیریت',
//       priority: 'high',
//       status: 'answered',
//       lastUpdate: '۵ روز پیش',
//       email: 'leila.mahmoudi@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۰',
//       assignee: 'مدیر فروش'
//     },
//     {
//       id: '#1246',
//       subject: 'تشکر از خدمات',
//       user: 'حسن کرمانی',
//       department: 'مدیریت',
//       priority: 'low',
//       status: 'closed',
//       lastUpdate: '۲ هفته پیش',
//       email: 'hasan.kermani@example.com',
//       createdAt: '۱۴۰۳/۰۱/۰۱',
//       assignee: 'مدیر سیستم'
//     },
//     {
//       id: '#1245',
//       subject: 'مشکل در ثبت نام',
//       user: 'مریم صادقی',
//       department: 'پشتیبانی فنی',
//       priority: 'urgent',
//       status: 'open',
//       lastUpdate: '۸ ساعت پیش',
//       email: 'maryam.sadeghi@example.com',
//       createdAt: '۱۴۰۳/۰۱/۱۵',
//       assignee: 'مدیر سیستم'
//     },
//   ];

//   const handleViewTicket = (ticket) => {
//     setSelectedTicket(ticket);
//     setShowModal(true);
//   };

//   const handleCloseTicket = (ticketId) => {
//     // منطق بستن تیکت
//     console.log('بستن تیکت:', ticketId);
//   };

//   const handleAssignTicket = (ticketId, assignee) => {
//     // منطق اختصاص تیکت
//     console.log('اختصاص تیکت:', ticketId, 'به', assignee);
//   };

//   const filteredTickets = ticketsData.filter(ticket => {
//     if (filter !== 'all') {
//       if (filter === 'urgent' && ticket.priority !== 'urgent') return false;
//       if (filter === 'open' && ticket.status !== 'open') return false;
//       if (filter === 'answered' && ticket.status !== 'answered') return false;
//       if (filter === 'closed' && ticket.status !== 'closed') return false;
//     }
    
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       return (
//         ticket.subject.toLowerCase().includes(query) ||
//         ticket.user.toLowerCase().includes(query) ||
//         ticket.id.toLowerCase().includes(query) ||
//         ticket.email.toLowerCase().includes(query) ||
//         ticket.department.toLowerCase().includes(query)
//       );
//     }
    
//     return true;
//   });

//   // محاسبه صفحات
//   const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//   };

//   const handlePreviousPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const getStatusCounts = () => {
//     const counts = {
//       open: ticketsData.filter(t => t.status === 'open').length,
//       answered: ticketsData.filter(t => t.status === 'answered').length,
//       closed: ticketsData.filter(t => t.status === 'closed').length,
//       urgent: ticketsData.filter(t => t.priority === 'urgent').length,
//     };
//     return counts;
//   };

//   return (
//     <div className="pr-64 mt-20 p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
//       {/* هدر صفحه */}
//       <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8">
//         <div className="mb-6 lg:mb-0">
//           <h1 className="text-3xl font-bold text-gray-800">مدیریت تیکت‌ها</h1>
//           <p className="text-gray-600 mt-2">مدیریت و پاسخگویی به تیکت‌های کاربران</p>
//         </div>
        
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 sm:space-x-reverse">
//           <div className="relative">
//             <select
//               value={filter}
//               onChange={(e) => setFilter(e.target.value)}
//               className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2.5 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
//             >
//               <option value="all">همه تیکت‌ها</option>
//               <option value="open">باز ({getStatusCounts().open})</option>
//               <option value="answered">پاسخ‌داده شده ({getStatusCounts().answered})</option>
//               <option value="closed">بسته ({getStatusCounts().closed})</option>
//               <option value="urgent">ضروری ({getStatusCounts().urgent})</option>
//             </select>
//             <FaFilter className="h-4 w-4 absolute left-3 top-3.5 text-gray-400 pointer-events-none" />
//           </div>
          
//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center justify-center transition-all duration-200 hover:shadow-lg"
//           >
//             <FaPlus className="h-4 w-4 ml-2" />
//             <span>تیکت جدید</span>
//           </button>
//         </div>
//       </div>

//       {/* آمار کلی */}
//       <TicketStats ticketsData={ticketsData} />

//       {/* بخش جستجو و لیست */}
//       <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
//         <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 space-y-4 lg:space-y-0">
//           <h2 className="text-xl font-semibold text-gray-800">لیست تیکت‌ها ({filteredTickets.length} مورد)</h2>
          
//           <div className="relative w-full lg:w-96">
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="جستجوی تیکت‌ها بر اساس موضوع، کاربر، ایمیل..."
//               className="w-full border border-gray-300 rounded-lg py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 placeholder-gray-400"
//             />
//             <FaSearch className="h-4 w-4 absolute right-4 top-3 text-gray-400" />
//           </div>
//         </div>

//         {/* جدول تیکت‌ها */}
//         <TicketsTable 
//           tickets={currentTickets} 
//           onViewTicket={handleViewTicket}
//           onCloseTicket={handleCloseTicket}
//           onAssignTicket={handleAssignTicket}
//         />

//         {/* صفحه‌بندی */}
//         {totalPages > 1 && (
//           <div className="flex justify-center items-center mt-8 space-x-2 space-x-reverse">
//             <button
//               onClick={handlePreviousPage}
//               disabled={currentPage === 1}
//               className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               aria-label="صفحه قبلی"
//             >
//               <FaChevronRight className="h-5 w-5 text-gray-600" />
//             </button>
            
//             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//               let pageNum;
//               if (totalPages <= 5) {
//                 pageNum = i + 1;
//               } else if (currentPage <= 3) {
//                 pageNum = i + 1;
//               } else if (currentPage >= totalPages - 2) {
//                 pageNum = totalPages - 4 + i;
//               } else {
//                 pageNum = currentPage - 2 + i;
//               }
              
//               return (
//                 <button
//                   key={pageNum}
//                   onClick={() => handlePageChange(pageNum)}
//                   className={`h-10 w-10 rounded-lg font-medium transition-all ${
//                     currentPage === pageNum
//                       ? 'bg-blue-600 text-white shadow-md'
//                       : 'text-gray-700 hover:bg-gray-100'
//                   }`}
//                 >
//                   {pageNum}
//                 </button>
//               );
//             })}
            
//             <button
//               onClick={handleNextPage}
//               disabled={currentPage === totalPages}
//               className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               aria-label="صفحه بعد"
//             >
//               <FaChevronLeft className="h-5 w-5 text-gray-600" />
//             </button>
            
//             <span className="text-gray-500 text-sm mr-4">
//               صفحه {currentPage} از {totalPages}
//             </span>
//           </div>
//         )}
//       </div>

//       {/* مودال نمایش تیکت */}
//       {showModal && (
//         <TicketModal
//           ticket={selectedTicket}
//           onClose={() => {
//             setShowModal(false);
//             setSelectedTicket(null);
//           }}
//           onTicketUpdate={(updatedTicket) => {
//             // منطق به‌روزرسانی تیکت
//             console.log('تیکت به‌روزرسانی شد:', updatedTicket);
//           }}
//         />
//       )}

//       {/* اطلاعات اضافی */}
//       <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-xl shadow-lg p-6">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">راهنمای وضعیت تیکت‌ها</h3>
//           <div className="space-y-3">
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-yellow-500 ml-3"></div>
//               <span className="text-gray-700">باز: نیاز به پاسخ دارد</span>
//             </div>
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-green-500 ml-3"></div>
//               <span className="text-gray-700">پاسخ‌داده شده: منتظر تایید کاربر</span>
//             </div>
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-gray-500 ml-3"></div>
//               <span className="text-gray-700">بسته: حل شده</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="bg-white rounded-xl shadow-lg p-6">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">اولویت‌بندی</h3>
//           <div className="space-y-3">
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-red-500 ml-3"></div>
//               <span className="text-gray-700">ضروری: پاسخ در ۲ ساعت</span>
//             </div>
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-orange-500 ml-3"></div>
//               <span className="text-gray-700">بالا: پاسخ در ۸ ساعت</span>
//             </div>
//             <div className="flex items-center">
//               <div className="w-3 h-3 rounded-full bg-blue-500 ml-3"></div>
//               <span className="text-gray-700">عادی: پاسخ در ۲۴ ساعت</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TicketsPage;
import React, { useState } from 'react';
import TicketModal from '../components/ticket/TicketModal';
import TicketStats from '../components/ticket/TicketStats';
import TicketsTable from'../components/ticket/TicketsTable';


import { 
  FaPlus, 
  FaFilter, 
  FaSearch,
  FaChevronLeft,
  FaChevronRight 
} from 'react-icons/fa';

const TicketsPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const ticketsData = [
    {
      id: '#1254',
      subject: 'مشکل در دانلود کتاب خریداری شده',
      user: 'علی محمدی',
      department: 'پشتیبانی فنی',
      priority: 'ضروری',
      status: 'باز',
      lastUpdate: '۲ ساعت پیش',
      email: 'ali.mohammadi@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۵',
      assignee: 'مدیر سیستم'
    },
    {
      id: '#1253',
      subject: 'سوال درباره شرایط بازگشت کتاب',
      user: 'فاطمه کریمی',
      department: 'فروش',
      priority: 'متوسط',
      status: 'پاسخ داده شده',
      lastUpdate: '۱ روز پیش',
      email: 'fatima.karimi@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۴',
      assignee: 'پشتیبانی فروش'
    },
    {
      id: '#1252',
      subject: 'پیشنهاد کتاب جدید',
      user: 'رضا احمدی',
      department: 'پیشنهادات',
      priority: 'کم',
      status: 'بسته',
      lastUpdate: '۳ روز پیش',
      email: 'reza.ahmadi@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۲',
      assignee: 'تیم محتوا'
    },
    {
      id: '#1251',
      subject: 'مشکل در پرداخت آنلاین',
      user: 'سارا نظری',
      department: 'پشتیبانی فنی',
      priority: 'بالا',
      status: 'باز',
      lastUpdate: '۴ ساعت پیش',
      email: 'sara.nazari@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۵',
      assignee: 'مدیر سیستم'
    },
    {
      id: '#1250',
      subject: 'سوال درباره اشتراک ویژه',
      user: 'محمد رضایی',
      department: 'فروش',
      priority: 'متوسط',
      status: 'باز',
      lastUpdate: '۶ ساعت پیش',
      email: 'mohammad.rezaei@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۵',
      assignee: 'پشتیبانی فروش'
    },
    {
      id: '#1249',
      subject: 'گزارش خطا در اپلیکیشن موبایل',
      user: 'نازنین جعفری',
      department: 'پشتیبانی فنی',
      priority: 'ضروری',
      status: 'پاسخ داده شده',
      lastUpdate: '۲ روز پیش',
      email: 'nazanin.jafari@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۳',
      assignee: 'تیم فنی'
    },
    {
      id: '#1248',
      subject: 'درخواست همکاری',
      user: 'امیر حسینی',
      department: 'منابع انسانی',
      priority: 'متوسط',
      status: 'باز',
      lastUpdate: '۱ هفته پیش',
      email: 'amir.hosseini@example.com',
      createdAt: '۱۴۰۳/۰۱/۰۸',
      assignee: 'مدیر منابع انسانی'
    },
    {
      id: '#1247',
      subject: 'انتقاد درباره قیمت‌ها',
      user: 'لیلا محمودی',
      department: 'مدیریت',
      priority: 'بالا',
      status: 'پاسخ داده شده',
      lastUpdate: '۵ روز پیش',
      email: 'leila.mahmoudi@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۰',
      assignee: 'مدیر فروش'
    },
    {
      id: '#1246',
      subject: 'تشکر از خدمات',
      user: 'حسن کرمانی',
      department: 'مدیریت',
      priority: 'کم',
      status: 'بسته',
      lastUpdate: '۲ هفته پیش',
      email: 'hasan.kermani@example.com',
      createdAt: '۱۴۰۳/۰۱/۰۱',
      assignee: 'مدیر سیستم'
    },
    {
      id: '#1245',
      subject: 'مشکل در ثبت نام',
      user: 'مریم صادقی',
      department: 'پشتیبانی فنی',
      priority: 'ضروری',
      status: 'باز',
      lastUpdate: '۸ ساعت پیش',
      email: 'maryam.sadeghi@example.com',
      createdAt: '۱۴۰۳/۰۱/۱۵',
      assignee: 'مدیر سیستم'
    },
  ];

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setShowModal(true);
  };

  const handleCloseTicket = (ticketId) => {
    // منطق بستن تیکت
    console.log('بستن تیکت:', ticketId);
  };

  const handleAssignTicket = (ticketId, assignee) => {
    // منطق اختصاص تیکت
    console.log('اختصاص تیکت:', ticketId, 'به', assignee);
  };

  const filteredTickets = ticketsData.filter(ticket => {
    if (filter !== 'all') {
      if (filter === 'urgent' && ticket.priority !== 'ضروری') return false;
      if (filter === 'open' && ticket.status !== 'باز') return false;
      if (filter === 'answered' && ticket.status !== 'پاسخ داده شده') return false;
      if (filter === 'closed' && ticket.status !== 'بسته') return false;
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        ticket.subject.toLowerCase().includes(query) ||
        ticket.user.toLowerCase().includes(query) ||
        ticket.id.toLowerCase().includes(query) ||
        ticket.email.toLowerCase().includes(query) ||
        ticket.department.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // محاسبه صفحات
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const getStatusCounts = () => {
    const counts = {
      open: ticketsData.filter(t => t.status === 'باز').length,
      answered: ticketsData.filter(t => t.status === 'پاسخ داده شده').length,
      closed: ticketsData.filter(t => t.status === 'بسته').length,
      urgent: ticketsData.filter(t => t.priority === 'ضروری').length,
    };
    return counts;
  };
 
  return (
<div className='overflow-hidden'>
    {/* آمار کلی */}
    <div className="  ml-20 mt-10 w-300  ">
      <TicketStats ticketsData={ticketsData}  />
</div> 
  <div className="  pr-64 mt-4 p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
     
      
      {/* هدر صفحه */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8  translate-x-250">
        <div className="mb-6 lg:mb-0">
          <h1 className="text-3xl font-bold text-gray-800 text-right">مدیریت تیکت‌ها</h1>
          <p className="text-gray-600 mt-2">مدیریت و پاسخگویی به تیکت‌های کاربران</p>
        </div>
        
        {/* <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 sm:space-x-reverse  "> */}
        <div className=" flex gap-4 -translate-x-520 sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 sm:space-x-reverse">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full text-right sm:w-auto border border-gray-300 rounded-lg px-6 py-2.5 pl-10 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
            >
              <option value="all">همه تیکت‌ها</option>
              <option value="open">باز ({getStatusCounts().open})</option>
              <option value="answered" >   پاسخ‌داده({getStatusCounts().answered})</option>
              <option value="closed">بسته ({getStatusCounts().closed})</option>
              <option value="urgent">ضروری ({getStatusCounts().urgent})</option>
            </select>
          
            <FaFilter className="h-4 w-4 absolute left-5 top-3.5  pointer-events-none text-blue-500" />
          </div>
          
         
        </div>
      </div>

      
      {/* بخش جستجو و لیست */}
      <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 space-y-4 lg:space-y-0">
          <h2 className="text-xl font-semibold text-gray-800">لیست تیکت‌ها ({filteredTickets.length} مورد)</h2>
          
          <div className="relative w-full lg:w-96">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی تیکت‌ها بر اساس موضوع، کاربر، ایمیل..."
              className="w-full border border-blue-300 rounded-lg py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 placeholder-gray-400"
            />
            <FaSearch className="h-4 w-4 absolute right-4 top-3 text-gray-400" />
          </div>
        </div>

        {/* جدول تیکت‌ها */}
        <TicketsTable 
          tickets={currentTickets} 
          onViewTicket={handleViewTicket}
          onCloseTicket={handleCloseTicket}
          onAssignTicket={handleAssignTicket}
        />

        {/* صفحه‌بندی */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-8 space-x-2 space-x-reverse">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="صفحه قبلی"
            >
              <FaChevronRight className="h-5 w-5 text-gray-600" />
            </button>
            
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`h-10 w-10 rounded-lg font-medium transition-all ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="صفحه بعد"
            >
              <FaChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            
            <span className="text-gray-500 text-sm mr-4">
              صفحه {currentPage} از {totalPages}
            </span>
          </div>
        )}
      </div>

      {/* مودال نمایش تیکت */}
      {showModal && (
        <TicketModal
          ticket={selectedTicket}
          onClose={() => {
            setShowModal(false);
            setSelectedTicket(null);
          }}
          onTicketUpdate={(updatedTicket) => {
            // منطق به‌روزرسانی تیکت
            console.log('تیکت به‌روزرسانی شد:', updatedTicket);
          }}
        />
      )}

      {/* اطلاعات اضافی */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">راهنمای وضعیت تیکت‌ها</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-yellow-500 ml-3"></div>
              <span className="text-gray-700">باز: نیاز به پاسخ دارد</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 ml-3"></div>
              <span className="text-gray-700">پاسخ‌داده شده: منتظر تایید کاربر</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-gray-500 ml-3"></div>
              <span className="text-gray-700">بسته: حل شده</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">اولویت‌بندی</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-red-500 ml-3"></div>
              <span className="text-gray-700">ضروری: پاسخ در ۲ ساعت</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-orange-500 ml-3"></div>
              <span className="text-gray-700">بالا: پاسخ در ۸ ساعت</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 ml-3"></div>
              <span className="text-gray-700">عادی: پاسخ در ۲۴ ساعت</span>
            </div>
          </div>
        </div>
      </div>
    </div></div>
  );
};

export default TicketsPage;



{/* <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center justify-center transition-all duration-200 hover:shadow-lg"
          >
            <FaPlus className="h-4 w-4 ml-2" />
            <span>تیکت جدید</span>
          </button> */}