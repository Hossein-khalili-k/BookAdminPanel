// import React from 'react';
// import { 
//   ExclamationIcon, 
//   ChatAltIcon, 
//   ClockIcon, 
//   CheckCircleIcon 
// } from '@heroicons/react/outline';

// const TicketStats = () => {
//   const stats = [
//     { number: 24, label: 'تیکت‌های باز', icon: ChatAltIcon, color: 'blue' },
//     { number: 12, label: 'پاسخ‌داده نشده', icon: ClockIcon, color: 'yellow' },
//     { number: 3, label: 'ضروری', icon: ExclamationIcon, color: 'red' },
//     { number: 156, label: 'کل تیکت‌ها', icon: CheckCircleIcon, color: 'green' },
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//       {stats.map((stat, index) => {
//         const Icon = stat.icon;
//         const colorClasses = {
//           blue: 'bg-blue-100 text-blue-600',
//           yellow: 'bg-yellow-100 text-yellow-600',
//           red: 'bg-red-100 text-red-600',
//           green: 'bg-green-100 text-green-600',
//         };
        
//         return (
//           <div key={index} className=" bg-white rounded-xl shadow-lg p-6">
//             <div className="flex items-center justify-between">
//               <div className=''>
//                 <p className="text-3xl font-bold text-gray-800">{stat.number}</p>
//                 <p className="text-gray-600 mt-2">{stat.label}</p>
//               </div>
//               <div className={`p-3  rounded-full ${colorClasses[stat.color]}`}>
//                 <Icon className="h-8 w-8" />
//               </div>
//             </div>
//             <div className="mt-4">
//               <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div 
//                   className={`h-full ${
//                     stat.color === 'blue' ? 'bg-blue-500' :
//                     stat.color === 'yellow' ? 'bg-yellow-500' :
//                     stat.color === 'red' ? 'bg-red-500' : 'bg-green-500'
//                   }`}
//                   style={{ width: `${Math.min(stat.number, 100)}%` }}
//                 />
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default TicketStats;
// import React from 'react';
// import { 
//   ExclamationIcon, 
//   ChatAltIcon, 
//   ClockIcon, 
//   CheckCircleIcon 
// } from '@heroicons/react/outline';

// const TicketStats = () => {
//   const stats = [
//     { number: 24, label: 'تیکت‌های باز', icon: ChatAltIcon, color: 'blue'  },
//     { number: 12, label: 'پاسخ‌داده نشده', icon: ClockIcon, color: 'yellow' },
//     { number: 3, label: 'ضروری', icon: ExclamationIcon, color: 'red' },
//     { number: 156, label: 'کل تیکت‌ها', icon: CheckCircleIcon, color: 'green' },
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
//       {stats.map((stat, index) => {
//         const Icon = stat.icon;
//         const colorClasses = {
//           blue: 'bg-blue-100 text-blue-600',
//           yellow: 'bg-yellow-100 text-yellow-600',
//           red: 'bg-red-100 text-red-600',
//           green: 'bg-green-100 text-green-600',
//         };
        
//         return (
        
//         <div key={index} className=" bg-white rounded-3xl shadow-lg  p-6">
//             <div className="flex items-center justify-between ">
//               <div className=''>
//                 <p className="text-3xl font-bold text-gray-800">{stat.number}</p>
//                 <p className="text-gray-600 mt-2">{stat.label}</p>
//               </div>
//               <div className={`p-3  rounded-full ${colorClasses[stat.color]}`}>
//                 <Icon className="h-8 w-8" />
//               </div>
//             </div>
//             <div className="mt-4">
//               <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div 
//                   className={` h-full ${
//                     stat.color === 'blue' ? 'bg-blue-500' :
//                     stat.color === 'yellow' ? 'bg-yellow-500' :
//                     stat.color === 'red' ? 'bg-red-500' : 'bg-green-500'
                    
//                   }`}
//                   style={{ width: `${Math.min(stat.number, 100)}%` }}
//                 />
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default TicketStats;

import React from 'react';
import{Card} from 'antd'
import { 
  ExclamationIcon, 
  ChatAltIcon, 
  ClockIcon, 
  CheckCircleIcon 
} from '@heroicons/react/outline';

const TicketStats = () => {
  const stats = [
    { number: 24, label: 'تیکت‌های باز', icon: ChatAltIcon, color: 'blue'  },
    { number: 12, label: 'پاسخ‌داده نشده', icon: ClockIcon, color: 'yellow' },
    { number: 3, label: 'ضروری', icon: ExclamationIcon, color: 'red' },
    { number: 156, label: 'کل تیکت‌ها', icon: CheckCircleIcon, color: 'green' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const colorClasses = {
          blue: 'bg-blue-100 text-blue-600',
          yellow: 'bg-yellow-100 text-yellow-600',
          red: 'bg-red-100 text-red-600',
          green: 'bg-green-100 text-green-600',
        };
        
        return (

<Card
  key={index}
  className="bg-white rounded-3xl shadow-lg p-6"
>
  <div className="">
    <div>
      <p className="text-3xl font-bold text-gray-800">{stat.number}</p>
      <p className="text-gray-600 mt-2">{stat.label}</p>
    </div>

    {/* آیکون با رنگ‌های متغیر */}
    <div
      className={`p-3 ml-45 -mt-16 rounded-full w-15 ${colorClasses[stat.color]}`}
    >
      <Icon className="h-8 w-8" />
    </div>

    {/* نوار پیشرفت */}
    <div className="mt-4">
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${
            stat.color === "blue"
              ? "bg-blue-500"
              : stat.color === "yellow"
              ? "bg-yellow-500"
              : stat.color === "red"
              ? "bg-red-500"
              : "bg-green-500"
          }`}
          style={{ width: `${Math.min(stat.number, 100)}%` }}
        />
      </div>
    </div>
  </div>
</Card>
        );
      })}
    </div>
  );
};

export default TicketStats;

