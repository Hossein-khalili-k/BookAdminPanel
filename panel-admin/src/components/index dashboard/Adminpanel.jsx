
// import React, { useReducer } from 'react'

// const usersData = [
//   { id: 1, name: "Ali", email: "ali@gmail.com" },
//   { id: 2, name: "Hossein", email: "Hossein@gmail.com" },
//   { id: 3, name: "Reza", email: "Reza@gmail.com" },
//   { id: 4, name: "Hana", email: "Hana@gmail.com" },
//   { id: 5, name: "Maryam", email: "Maryam@gmail.com" },
//   { id: 6, name: "Tiam", email: "Tiam@gmail.com" },
//   { id: 7, name: "Mohamad", email: "alMohamadi@gmail.com" },
//   { id: 8, name: "Fatemeh", email: "Fatemeh@gmail.com" },
// ];

// const initialState={
//   filter:"",
//   sort:"asc",
//   itemsPage:4 ,
//   currentPage:1,
// }
// function reducer(state , action){
//   switch(action.type){
//     case "SET_FILTER":
//       return {...state,filter:action.payload , currentPage:1};
//     case "TOGGLE_SORT":
//       return {...state ,sort:state.sort === "asc"? "desc":"asc"};
//     case "SET_PAGE":
//       return {...state , currentPage:action.payload};
//       default:
//         return state
//   }
// }
// export default function AdminPanle() {
// const [state , dispatch]= useReducer(reducer , initialState)
  
// const filteredUsers= usersData 
// .filter(user => user.name.toLocaleLowerCase().includes(state.filter.toLocaleLowerCase()))
// .sort((a,b) =>{
//   const compare=a.name.localeCompare(b.name)
//      return state.sort === "asc" ? compare : -compare
// })

// const userId=(state.currentPage -1) * state.itemsPage;
// const paginatedUsers=filteredUsers.slice(userId, userId+ state.itemsPage);
// const totalPages=Math.ceil(filteredUsers.length /state.itemsPage)
// return (
//   <div className=''>
//   <div className='p-6 mx-auto mt-10 bg-blue-100 max-w-4xl  shadow-lg shadow-blue-500/40 rounded-lg' >
//       <h1 className='text-2xl font-bold text-center  text-blue-600  '> کاربران  </h1>
//       <div>
//         <input type='text' placeholder=' filter by name...' value={state.filter}
//         onChange={(e)=> dispatch({type:"SET_FILTER", payload:e.target.value})}
//       className='w-80 bg-white p-2 rounded-lg shadow-lg    transition  duration-300 transform  hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-600'
//       />
//         <button onClick={()=>dispatch({type:"TOGGLE_SORT"})}
//           className='px-4 py-4  translate-x-60 -translate-y-10 text-white font-bold font-mono rounded-lg ml-90 bg-blue-600'
//           >
//                  فیلتر: {state.sort === "asc" ?"A =>Z" :"Z=>A"}
//         </button>
//          <table  className=' border-colapse border border-gray-600 w-full '>
//           <thead>
//             <tr className='bg-gray-100'>
//               <th className='px-4 py-2 border border-gray-300 text-left font-bold'>#</th>
//               <th className='px-4 py-2 border border-gray-300 text-left font-bold'>اسم</th>
//               <th className='px-4 py-2 border border-gray-300 text-left font-bold'>ایمیل</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedUsers.length >0 ? paginatedUsers.map(user=>(
//               <tr key={user.id} className='hover:bg-gray-100 cursor-pointer'>
   
//    <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.id}</td>
//    <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.name}</td>
//    <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.email}</td>
//               </tr>
//              )):(
//                 <tr>
//                   <td className='text-gray-600  text-center bg-gray-100'> no user found</td>
//                 </tr>
//               )}
//           </tbody>
//         </table>
//       </div>
//       <div className='mt-4 flex justify-center gap-2'>
//         {Array.from({length : totalPages}, (_ ,i)=>(
//           <button key={i} onClick={()=>dispatch({type:"SET_PAGE" , payload:i+1})}  
//  className={`px-3 py-1 rounded border border-gray-300 hover:bg-blue-500 hover:text-white transition                         
//              ${state.currentPage === i + 1 ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}>
//     {i+1}
//           </button>
//         ))}
//       </div>
//     </div>

//     </div>
//   )
// }

// //hossein khalili kave

import React, { useReducer } from 'react';
import { Table, Input, Button, Card, Tag, Pagination, Space } from 'antd';
import { SearchOutlined, SortAscendingOutlined, SortDescendingOutlined } from '@ant-design/icons';

const usersData = [
  { id: 1, name: "علی", email: "ali@gmail.com" },
  { id: 2, name: "حسین", email: "hossein@gmail.com" },
  { id: 3, name: "رضا", email: "reza@gmail.com" },
  { id: 4, name: "هانا", email: "hana@gmail.com" },
  { id: 5, name: "مریم", email: "maryam@gmail.com" },
  { id: 6, name: "تیام", email: "tiam@gmail.com" },
  { id: 7, name: "محمد", email: "mohamad@gmail.com" },
  { id: 8, name: "فاطمه", email: "fatemeh@gmail.com" },
];

const initialState = {
  filter: "",
  sort: "asc",
  itemsPage: 4,
  currentPage: 1,
}

function reducer(state, action) {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filter: action.payload, currentPage: 1 };
    case "TOGGLE_SORT":
      return { ...state, sort: state.sort === "asc" ? "desc" : "asc" };
    case "SET_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state
  }
}

export default function AdminPanel() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const filteredUsers = usersData
    .filter(user => user.name.toLocaleLowerCase().includes(state.filter.toLocaleLowerCase()))
    .sort((a, b) => {
      const compare = a.name.localeCompare(b.name)
      return state.sort === "asc" ? compare : -compare
    })

  const startIndex = (state.currentPage - 1) * state.itemsPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + state.itemsPage);

  const columns = [
    {
      title: '#',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <Tag color="blue" className="text-lg font-bold">{id}</Tag>,
    },
    {
      title: 'نام کاربر',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-bold text-gray-800">{text}</span>,
    },
    {
      title: 'ایمیل',
      dataIndex: 'email',
      key: 'email',
      render: (email) => (
        <a href={`mailto:${email}`} className="text-blue-600 hover:text-blue-800 hover:underline">
          {email}
        </a>
      ),
    },
  ];



  return (
    <div>
      <Card 
        className="mx-auto !bg-blue-100 max-w-4xl  !rounded-xl shadow-2xl shadow-blue-500/40 "
        title={
          <div className="text-left ">
            <h1 className="text-2xl font-bold text-blue-700">پنل مدیریت کاربران</h1>
          </div>
        }
      >
        {/* Controls */}
        <div className="mb-6 ">
          <Space direction="horizontal" className="w-full flex flex-wrap justify-between">
            <Input
              placeholder="جستجو بر اساس نام..."
              prefix={<SearchOutlined  className='!text-blue-400'/>}
              value={state.filter}
              onChange={(e) => dispatch({ type: "SET_FILTER", payload: e.target.value })}
              className="w-64 hover:scale-105 ring ring-1 ring-blue-200"
            />
            <Button
              type="primary"
              icon={state.sort === "asc" ? <SortAscendingOutlined /> : <SortDescendingOutlined />}
              onClick={() => dispatch({ type: "TOGGLE_SORT" })}
              className="bg-gradient-to-r from-blue-600 to-blue-800 border-0"
            >
              {state.sort === "asc" ? "صعودی" : "نزولی"}
            </Button>
          </Space>
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={paginatedUsers}
          rowKey="id"
          locale={{ emptyText: "کاربری یافت نشد" }}
          pagination={false}
          className="rounded-lg overflow-hidden"
          rowClassName={(record, index) => 
            index % 2 === 0 ? 'bg-gray-50 hover:bg-blue-50' : 'bg-white hover:bg-blue-50'
          }
        />

        {/* Pagination */}
        {filteredUsers.length > state.itemsPage && (
          <div className="mt-6 flex justify-center">
            <Pagination
              current={state.currentPage}
              total={filteredUsers.length}
              pageSize={state.itemsPage}
              onChange={(page) => dispatch({ type: "SET_PAGE", payload: page })}
              showSizeChanger={false}
              className="text-center"
            />
          </div>
        )}
      </Card>
    </div>
  );
}