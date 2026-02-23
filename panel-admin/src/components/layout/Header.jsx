import React, { useState } from "react";
import profile from "../../assets/download.png";
import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import { IoMdNotifications } from "react-icons/io";
import { BsChatRightText } from "react-icons/bs";
import { LiaSearchSolid } from "react-icons/lia";
import { FaBarsStaggered } from "react-icons/fa6";




export default function Header({isOpen , setIsOpen}) {
  const [darkMode, setDarkMode] = useState(false);
  const [input, setInput] = useState("");
  return (
  
   <div className={`  w-full h-12 shadow-2xl `}  >
      {/* profile box */}
      <div className=" w-60  h-11 ml-10 shadow-xl flex mt-4">
        <div className="w-60 ">
          <img src={profile} alt="profile" className="w-10 translate-x-10" />
        </div>

        <div className=" flex flex-col  w-40 -translate-x-12">
          <h2 className="font-bold text-md">حسین خلیلی </h2>
          <h4 className="text-xs text-gray-400">Superadmin</h4>
        </div>
      </div>

      {/* button */}
      <div className="flex gap-3">
        <button className="hover:bg-blue-100  text-blue-500 text-2xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 ">
          <IoMdNotifications />
        </button>
        <button className=" hover:bg-blue-100  text-blue-500 text-xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 ">
          <BsChatRightText />
        </button>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className=" hover:bg-blue-100 text-blue-500 text-xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 "
        >
          {darkMode ? (
            <MdDarkMode className="text-xl text-blue-500" />
          ) : (
            <CiLight className="text-xl text-yellow-500" />
          )}
        </button>
      </div>
      <div className="">
        <input
          type="text"
          value={input}
          placeholder="جستجو کنید..."
          onChange={(e) => setInput(e.target.value)}
          className="
       p-2 border border border-gray-300 rounded-lg text-right focus:outline-none   hover: focus:ring-4  ring-blue-500 shadow-2xl translate-x-130 -translate-y-23 w-60 rounded-full font-bold text-sm
    "
        />
        <LiaSearchSolid className="   text-blue-500 text-lg translate-x-135 -translate-y-30" />
      </div>

      <div className="">
        <h2 className="font-bold  text-3xl text-black translate-x-290 -translate-y-37  ">
          Dashboard
        </h2>
      </div>
      <div className="absolute right-5 top-6 text-2xl">
        <button onClick={()=>setIsOpen(!isOpen)}><FaBarsStaggered  className="text-blue-500 "/>
</button>
      </div>
    </div>
  );
}




// import React, { useState } from "react";
// import profile from "../../assets/download.png";
// import { MdDarkMode } from "react-icons/md";
// import { CiLight } from "react-icons/ci";
// import { IoMdNotifications } from "react-icons/io";
// import { BsChatRightText } from "react-icons/bs";
// import { LiaSearchSolid } from "react-icons/lia";
// import { FaBarsStaggered } from "react-icons/fa6";




// export default function Header({isOpen , setIsOpen}) {
//   const [darkMode, setDarkMode] = useState(false);
//   const [input, setInput] = useState("");
//   return (
   
//    <div className="w-full h-12 shadow-2xl  ">
//       {/* profile box */}
//       <div className=" w-60  h-11 ml-10 shadow-xl flex mt-4">
//         <div className="w-60 ">
//           <img src={profile} alt="profile" className="w-10 translate-x-10" />
//         </div>

//         <div className=" flex flex-col -translate-x-20">
//           <h2 className="font-bold text-md">حسین خلیلی </h2>
//           <h4 className="text-xs text-gray-400">Superadmin</h4>
//         </div>
//       </div>

//       {/* button */}
//       <div className="flex gap-3">
//         <button className="hover:bg-blue-100  text-blue-500 text-2xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 ">
//           <IoMdNotifications />
//         </button>
//         <button className=" hover:bg-blue-100  text-blue-500 text-xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 ">
//           <BsChatRightText />
//         </button>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className=" hover:bg-blue-100 text-blue-500 text-xl translate-x-80 -translate-y-13 rounded-md shadow-xl p-3 "
//         >
//           {darkMode ? (
//             <MdDarkMode className="text-xl text-blue-500" />
//           ) : (
//             <CiLight className="text-xl text-yellow-500" />
//           )}
//         </button>
//       </div>
//       <div className="">
//         <input
//           type="text"
//           value={input}
//           placeholder="جستجو کنید..."
//           onChange={(e) => setInput(e.target.value)}
//           className="
//        p-2 border border border-gray-300 rounded-lg text-right focus:outline-none   hover: focus:ring-4  ring-blue-500 shadow-2xl translate-x-130 -translate-y-23 w-60 rounded-full font-bold text-sm
//     "
//         />
//         <LiaSearchSolid className="   text-blue-500 text-lg translate-x-135 -translate-y-30" />
//       </div>

//       <div className="">
//         <h2 className="font-bold  text-3xl text-black translate-x-320 -translate-y-37  ">
//           Dashboard
//         </h2>
//       </div>
//       <div className="absolute right-5 top-6 text-2xl">
//         <button onClick={()=>setIsOpen(!isOpen)}><FaBarsStaggered  className="text-blue-500 "/>
// </button>
//       </div>
//     </div>
//   );
// }




// import React, { useState } from 'react'
// import profile from "../../assets/download.png";
// import { MdDarkMode } from "react-icons/md";
// import { CiLight } from "react-icons/ci";
// import { IoMdNotifications } from "react-icons/io";
// import { BsChatRightText } from "react-icons/bs";
// import { LiaSearchSolid } from "react-icons/lia";

// export default function Header() {
//  const[darkMode , setDarkMode]=useState(false)
//   const[input , setInput]=useState('')
//  return (
//     <div className='w-full h-16 shadow-2xl  '>
//    {/* profile box */}
//  <div className='  ml-10 shadow-xl w-60 h-15 shadoe-xl'>
//     <div className='w-30 '>
//           <img src={profile} alt="profile" className='w-12 translate-y-1 translate-x-10'/>

//      <div className=' flex flex-col  -translate-y-10 translate-x-25 '>
//        <h2 className='font-bold text-xl'>حسین خلیلی </h2>
//             <h4 className='text-sm   text-gray-400'>Superadmin</h4>

//    </div>
// </div>
//   </div>

//   {/* button */}
//   <div>
// <button  className='text-blue-500 text-xl translate-x-150 -translate-y-20 rounded-md shadow-xl p-4 '><IoMdNotifications  /></button>
// <button  className='text-blue-500 text-xl translate-x-160 -translate-y-20 rounded-md shadow-xl p-4 '><BsChatRightText />
// </button>
// <button onClick={()=>setDarkMode(!darkMode)} className=' text-xltranslate-x-170 -translate-y-18 shadow-xl p-2 rounded-md' >{darkMode? <MdDarkMode  className='text-xl text-blue-500'/>:<CiLight  className='text-5xl text-yellow-500'/>}</button>

//   </div>
//   <div className=''>
//     <input type='text' value={input} placeholder='جستجو کنید...' onChange={(e)=>setInput(e.target.value)} className='
//     p-6 border border-none rounded-lg text-right focus:outline-none   hover: focus:ring-4  ring-blue-500 shadow-2xl translate-x-240 -translate-y-39 w-110 rounded-xl font-bold text-2xl font-mono
//     '/><LiaSearchSolid  className=' text-blue-500 text-xl translate-x-245 -translate-y-52 '/>
//   </div>

//   <div className=''>
//       <h2 className='font-bold  text-3xl text-black translate-x-380 -translate-y-65 '>Dashboard</h2>

//   </div>
//     </div>
//   )
// }

