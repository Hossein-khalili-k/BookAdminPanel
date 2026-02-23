// import React, { useState } from "react";
// import { FaHome } from "react-icons/fa";
// import { LuChartColumn } from "react-icons/lu";
// import { MdOutlineSupportAgent } from "react-icons/md";
// import { IoClose, IoMenu } from "react-icons/io5";
// import { FaTicketAlt } from "react-icons/fa";
// import{Link}from"react-router-dom"

// export default function SideBar({isOpen , setIsOpen}) {
//   const menuItems = [
//     { name: "خانه", icon: <FaHome />, link: "/" },
//     { name: "داشبورد", icon: <LuChartColumn />, link: "/dashboard" },
//     { name: "تیکت ها", icon: <FaTicketAlt />,link:"/tickets"},
//     // { name: "پشتیبانی", icon: <MdOutlineSupportAgent />, link:"/support"  },
//   ];


//   return (
//     <>
    

//       {/* Sidebar */}
//       <aside
//         dir="rtl"
//         className={`
//           fixed top-0 right-0 h-full w-50 z-25
//           bg-gradient-to-br from-white via-blue-100 to-white
//           shadow-[-20px_0_60px_rgba(0,0,0,0.15)]
//           border-l border-slate-200
//           transform transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]
//           ${isOpen ? "translate-x-0" : "translate-x-full"}
//         `}
//       >
//         {/* Header */}
//         <div className="relative px-6 py-6 border-b border-slate-200">
//           <div className="absolute inset-0 " />

//           <div className="relative flex items-center justify-between">
//             <h2 className="text-2xl font-black tracking-tight text-slate-800">
//               منوی اصلی
//             </h2>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="px-5 py-6 space-y-3">
//           {menuItems.map((item, index) => (
//             <a
//               key={index}
//               href={item.link}
//               className="
//                 group relative flex items-center gap-5 px-6 py-4
//                 rounded-2xl text-slate-700 font-semibold
//                 overflow-hidden
//                 transition-all duration-300
//                 hover:translate-x-[-4px]
//               "
//             >
//               {/* Hover background */}
//               <span className="
//                 absolute inset-0
//                 bg-gradient-to-r from-blue-600 to-indigo-600
//                 opacity-0 group-hover:opacity-100
//                 transition-opacity duration-300
//               " />

//               {/* Icon */}
//               <span className="
//                 relative z-10 text-2xl
//                 text-blue-600 group-hover:text-white
//                 transition-colors duration-300
//               ">
//                 {item.icon}
//               </span>

//               {/* Text */}
//               <span className="
//                 relative z-10
//                 group-hover:text-white
//                 transition-colors duration-300
//               ">
//                 {item.name}
//               </span>

//               {/* Glow */}
//               <span className="
//                 absolute -inset-1 rounded-2xl
//                 bg-gradient-to-r from-blue-500 to-indigo-500
//                 opacity-0 group-hover:opacity-30 blur-xl
//                 transition
//               " />
//             </a>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="absolute bottom-0 w-full px-6 py-4 border-t border-slate-200">
//           <p className="text-xs text-slate-400 text-center">
//            کتاب فروشی 
//           </p>
//         </div>
//       </aside>
//     </>
//   );
// }


import React, { useState } from "react";
import { FaHome } from "react-icons/fa";
import { LuChartColumn } from "react-icons/lu";
import { MdOutlineSupportAgent } from "react-icons/md";
import { IoClose, IoMenu } from "react-icons/io5";
import { FaTicketAlt } from "react-icons/fa";
import { Link,useLocation } from "react-router-dom"; // تغییر اینجا

export default function SideBar({ isOpen, setIsOpen }) {
   const location = useLocation(); // برای هایلایت کردن آیتم فعال
  
  const menuItems = [
    { name: "خانه", icon: <FaHome />, link: "/" },
    { name: "داشبورد", icon: <LuChartColumn />, link: "/dashboard" },
    { name: "تیکت ها", icon: <FaTicketAlt />, link: "/tickets" },
    // { name: "پشتیبانی", icon: <MdOutlineSupportAgent />, link: "/support" },
  ];


  // بررسی آیا لینک فعال است
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        dir="rtl"
        className={`
          fixed top-0 right-0 h-full w-50 z-25
          bg-gradient-to-br from-white via-blue-100 to-white
          shadow-[-20px_0_60px_rgba(0,0,0,0.15)]
          border-l border-slate-200
          transform transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="relative px-6 py-6 border-b border-slate-200">
          <div className="absolute inset-0" />

          <div className="relative flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight text-slate-800">
              منوی اصلی
            </h2>
          </div>
        </div>

        {/* Menu */}
        <nav className="px-5 py-6 space-y-3">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className={`
                group relative flex items-center gap-5 px-6 py-4
                rounded-2xl text-slate-700 font-semibold
                overflow-hidden
                transition-all duration-300
                hover:translate-x-[-4px]
                ${isActive(item.link) ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" : ""}
              `}
            >
              {/* Hover background - فقط برای آیتم‌های غیرفعال */}
              {!isActive(item.link) && (
                <span className="
                  absolute inset-0
                  bg-gradient-to-r from-blue-600 to-indigo-600
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                " />
              )}

              {/* Icon */}
              <span className={`
                relative z-10 text-2xl
                ${isActive(item.link) 
                  ? "text-white" 
                  : "text-blue-600 group-hover:text-white"
                }
                transition-colors duration-300
              `}>
                {item.icon}
              </span>

              {/* Text */}
              <span className={`
                relative z-10
                ${isActive(item.link)
                  ? "text-white"
                  : "group-hover:text-white"
                }
                transition-colors duration-300
              `}>
                {item.name}
              </span>

              {/* Glow - فقط برای آیتم‌های غیرفعال */}
              {!isActive(item.link) && (
                <span className="
                  absolute -inset-1 rounded-2xl
                  bg-gradient-to-r from-blue-500 to-indigo-500
                  opacity-0 group-hover:opacity-30 blur-xl
                  transition
                " />
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 w-full px-6 py-4 border-t border-slate-200">
          <p className="text-xs text-slate-400 text-center">
            کتاب فروشی
          </p>
        </div>
      </aside>
    </>
  );
}
