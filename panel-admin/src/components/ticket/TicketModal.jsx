// TicketModal.jsx
// import React, { useState } from 'react';
// import { 
//   XIcon, 
//   PaperAirplaneIcon, 
//   UserCircleIcon,
//   ExclamationIcon
// } from '@heroicons/react/outline';

// const TicketModal = ({ ticket, onClose }) => {
//   const [reply, setReply] = useState('');
//   const [conversation, setConversation] = useState([
//     {
//       id: 1,
//       user: 'علی محمدی',
//       role: 'کاربر',
//       message: 'سلام، کتابی که خریدم رو نمی‌تونم دانلود کنم. لطفا راهنمایی کنید.',
//       time: '۱۴:۳۰ امروز',
//       avatar: 'AM',
//     },
//     {
//       id: 2,
//       user: 'پشتیبانی',
//       role: 'ادمین',
//       message: 'سلام، لطفا شماره سفارش و کتاب رو ارسال کنید تا بررسی کنیم.',
//       time: '۱۵:۴۵ امروز',
//       avatar: 'AD',
//     },
//   ]);

//   const handleSendReply = () => {
//     if (!reply.trim()) return;
    
//     const newMessage = {
//       id: conversation.length + 1,
//       user: 'پشتیبانی',
//       role: 'ادمین',
//       message: reply,
//       time: 'هم اکنون',
//       avatar: 'AD',
//     };
    
//     setConversation([...conversation, newMessage]);
//     setReply('');
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
//         {/* هدر مودال */}
//         <div className="flex justify-between items-center p-6 border-b">
//           <div>
//             <h3 className="text-xl font-bold text-gray-800">
//               {ticket ? ticket.subject : 'تیکت جدید'}
//             </h3>
//             {ticket && (
//               <div className="flex items-center space-x-4 space-x-reverse mt-2">
//                 <span className="text-gray-600">
//                   <UserCircleIcon className="h-5 w-5 inline ml-1" />
//                   {ticket.user}
//                 </span>
//                 <span className="text-gray-600">{ticket.email}</span>
//               </div>
//             )}
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100  rounded-lg transition-all"
//           >
//             <XIcon className="h-6 w-6 text-blue-500 hover:text-red-500 " />
//           </button>
//         </div>

//         {/* بدنه مودال */}
//         <div className="p-6 overflow-y-auto max-h-[60vh] ">
//           {/* اطلاعات تیکت */}
//           {ticket && (
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//               <div className="bg-gradient-to-r from-red-400 to-red-100 p-4 rounded-lg">
//                 <p className="text-sm text-white">اولویت</p>
//                 <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
//                   ticket.priority === 'urgent' 
//                     ? 'bg-red-100 text-red-800' 
//                     : 'bg-blue-100 text-blue-800'
//                 }`}>
//                   {ticket.priority === 'urgent' ? 'ضروری' : 'عادی'}
//                 </span>
//               </div>
//               <div className="bg-gradient-to-r from-orange-500 to-orange-100 p-4 rounded-lg">
//                 <p className="text-sm text-white">وضعیت</p>
//                 <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
//                   ticket.status === 'open' 
//                     ? 'bg-yellow-100 text-yellow-800' 
//                     : 'bg-green-100 text-green-800'
//                 }`}>
//                   {ticket.status === 'open' ? 'باز' : 'پاسخ‌داده شده'}
//                 </span>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <p className="text-sm text-gray-600">دپارتمان</p>
//                 <p className="font-medium mt-2">{ticket.department}</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <p className="text-sm text-gray-600">آخرین بروزرسانی</p>
//                 <p className="font-medium mt-2">{ticket.lastUpdate}</p>
//               </div>
//             </div>
//           )}

//           {/* مکالمات */}
//           <div className="space-y-6">
//             <h4 className="font-semibold text-gray-800 mb-4">مکالمات</h4>
            
//             {conversation.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex ${msg.role === 'ادمین' ? 'justify-start' : 'justify-end'}`}
//               >
//                 <div
//                   className={`max-w-2xl rounded-2xl p-4 ${
//                     msg.role === 'ادمین'
//                       ? 'bg-blue-50 text-gray-800'
//                       : 'bg-gray-100 text-gray-800'
//                   }`}
//                 >
//                   <div className="flex items-center mb-2">
//                     <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ml-3">
//                       {msg.avatar}
//                     </div>
//                     <div>
//                       <p className="font-medium">{msg.user}</p>
//                       <p className="text-xs text-gray-500">{msg.role} • {msg.time}</p>
//                     </div>
//                   </div>
//                   <p className="text-gray-700">{msg.message}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* پاسخ‌دهی */}
//         <div className="border-t p-6">
//           <div className="flex items-start space-x-4 space-x-reverse">
//             <div className="flex-1">
//               <textarea
//                 value={reply}
//                 onChange={(e) => setReply(e.target.value)}
//                 placeholder="پاسخ خود را بنویسید..."
//                 className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
//                 rows="3"
//               />
//             </div>
//             <button
//               onClick={handleSendReply}
//               disabled={!reply.trim()}
//               className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
//             >
//               <PaperAirplaneIcon className="h-6 w-6" />
//             </button>
//           </div>
          
//           <div className="flex items-center justify-between mt-4">
//             <div className="flex items-center space-x-4 space-x-reverse">
//               <button className="text-gray-600 hover:text-gray-800">
//                 پیوست فایل
//               </button>
//               {ticket && ticket.priority === 'urgent' && (
//                 <div className="flex items-center text-red-600">
//                   <ExclamationIcon className="h-5 w-5 ml-1" />
//                   <span>این تیکت اولویت بالایی دارد</span>
//                 </div>
//               )}
//             </div>
//             <div className="flex items-center space-x-3 space-x-reverse">
//               <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
//                 بستن تیکت
//               </button>
//               <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
//                 ارسال پاسخ
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TicketModal;  
// TicketModal.jsx
import React, { useState } from 'react';
import { 
  XIcon, 
  PaperAirplaneIcon, 
  UserCircleIcon,
  ExclamationIcon
} from '@heroicons/react/outline';
import { MdOutlineAttachFile } from "react-icons/md";


const TicketModal = ({ ticket, onClose }) => {
  const [reply, setReply] = useState('');
  const [conversation, setConversation] = useState([
    {
      id: 1,
      user: 'علی محمدی',
      role: 'کاربر',
      message: 'سلام، کتابی که خریدم رو نمی‌تونم دانلود کنم. لطفا راهنمایی کنید.',
      time: '۱۴:۳۰ امروز',
      avatar: 'AM',
    },
    {
      id: 2,
      user: 'پشتیبانی',
      role: 'ادمین',
      message: 'سلام، لطفا شماره سفارش و کتاب رو ارسال کنید تا بررسی کنیم.',
      time: '۱۵:۴۵ امروز',
      avatar: 'AD',
    },
  ]);

  const handleSendReply = () => {
    if (!reply.trim()) return;
    
    const newMessage = {
      id: conversation.length + 1,
      user: 'پشتیبانی',
      role: 'ادمین',
      message: reply,
      time: 'هم اکنون',
      avatar: 'AD',
    };
    
    setConversation([...conversation, newMessage]);
    setReply('');
  };

  return (
    <div className="fixed inset-0 absolute  backdrop-blur-lg bg-black/30 bg-opacity-50  flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* هدر مودال */}
        <div className="flex justify-between items-center p-6 border-b border-gray-300">
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {ticket ? ticket.subject : 'تیکت جدید'}
            </h3>
            {ticket && (
              <div className="flex items-center space-x-4 space-x-reverse mt-2">
                <span className="text-gray-600">
                  <UserCircleIcon className="h-5 w-5 inline ml-1 " />
                  {ticket.user}
                </span>
                <span className="text-gray-600 ">{ticket.email}</span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100  rounded-lg transition-all"
          >
            <XIcon className="h-6 w-6 text-blue-500 hover:text-red-500 " />
          </button>
        </div>

        {/* بدنه مودال */}
        <div className="p-6 overflow-y-auto max-h-[60vh] ">
          {/* اطلاعات تیکت */}
          {ticket && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-r from-red-400 to-red-100 p-4 rounded-lg">
                <p className="text-sm text-white">اولویت</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
                  ticket.priority === 'urgent' 
                    ? 'bg-red-100 text-red-800'                                                                     
                    : 'bg-blue-100 text-blue-800'                        
                }`}>
                  { ticket.priority === 'urgent' ? 'ضروری'   :   'عادی' }
                </span>
              </div>
              <div className="bg-gradient-to-r from-orange-500 to-orange-100 p-4 rounded-lg">
                <p className="text-sm text-white">وضعیت</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
                  ticket.status === 'open' 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {ticket.status === 'open' ? 'باز' : 'پاسخ‌داده شده'}
                </span>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-sm text-gray-600">دپارتمان</p>
                <p className="font-medium  text-sm mt-2 text-black">{ticket.department}</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-sm text-gray-600">آخرین بروزرسانی</p>
                <p className="font-medium mt-2">{ticket.lastUpdate}</p>
              </div>
            </div>
          )}
 {/* <div className='inset-0 w-190 translate-y-3 h-1 bg-blue-500 '></div> */}
          {/* مکالمات */}
          <div className="space-y-6 text-right  ">
            {/* <h4 className="font-semibold text-gray-800 mb-4 border border-none border-b">مکالمات</h4> */}
            
            {conversation.map((msg) => (
              <div
                key={msg.id}
                // className={`flex ${msg.role === 'ادمین' ? 'justify-start' : 'justify-end'}`}
                className={`flex ${msg.role === 'ادمین' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl p-4 ${
                    msg.role === 'ادمین'
                      ? 'bg-blue-50 text-gray-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center mb-2 ">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ml-3">
                      {msg.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{msg.user}</p>
                      <p className="text-xs text-gray-500">{msg.role} • {msg.time}</p>
                    </div>
                  </div>
                  <p className="text-gray-700">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* پاسخ‌دهی */}
        {/* <div className="border-t border-gray-300  p-6">
          <div className="flex items-start space-x-4 space-x-reverse">
            <div className="flex-1">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="پاسخ خود را بنویسید..."
                className="ml-40 border-none  shadow-2xl text-right border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows="2"
                cols="70"
              />

            </div>
            <button
              onClick={handleSendReply}
              disabled={!reply.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <PaperAirplaneIcon className="h-6 w-6" />
            </button>
          </div>
          
          <div className="flex items-center  -translate-y-15 ml-13 ">
            <div className="flex items-center ">
              <button className="bg-blue-600 py-3 px-5 rounded-lg  text-white hover:text-gray-800">
<MdOutlineAttachFile className="h-6 w-6" />

              </button>
         <div className='-translate-y-125 ml-100'>
             {ticket && ticket.priority === 'urgent' && (
                <div className="flex items-center text-red-600">
                  <ExclamationIcon className="h-5 w-5 ml-1" />
                  <span>این تیکت اولویت بالایی دارد</span>
              
                </div>
              )}
</div>
            </div>
       
          </div>
        </div> */}
        <div className="  rounded-tl-full  rounded-tr-full shadow-2xl p-6 bg-gray-200 h-25">
          <div className="flex items-start space-x-4 space-x-reverse">
            <div className="flex-1">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="پاسخ خود را بنویسید"
                className="ml-30 border-none ring-2 ring-blue-400  shadow-xl   text-right  border border-gray-300 rounded-lg rounded-br-none p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows="2"
                cols="70"
              />

            </div>
           <button
              onClick={handleSendReply}
              disabled={!reply.trim()}
              className="bg-blue-500 -translate-x-12 hover:bg-blue-700 text-white p-4 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <PaperAirplaneIcon className="h-6 w-6" />
            </button>
          </div>
          
          <div className="flex items-center  -translate-y-15 ml-13 ">
            <div className="flex items-center ">
              <button className="ml-20  -translate-y-2  py-3 px-5 rounded-lg  text-white hover:text-gray-800">
<MdOutlineAttachFile className="h-6 w-6 text-2xl text-blue-400 " />

              </button>
         <div className='-translate-y-125 ml-100'>
             {ticket && ticket.priority === 'urgent' && (
                <div className="flex items-center text-red-600">
                  <ExclamationIcon className="h-5 w-5 ml-1" />
                  <span>این تیکت اولویت بالایی دارد</span>
              
                </div>
              )}
</div>
            </div>
       
          </div>
        </div>
       
      </div>
    </div>
  );
};

export default TicketModal;


     {/* <div className="flex items-center space-x-3 space-x-reverse">
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                بستن تیکت
              </button>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                ارسال پاسخ
              </button>
            </div> */}
