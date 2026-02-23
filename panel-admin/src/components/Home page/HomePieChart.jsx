// import React from "react";
// import { Pie } from "@ant-design/plots";

// const HomePieChart = () => {
//   const data = [
//     { type: "کاهش قیمت", value: 40 },
//     { type: "کتاب های جدید", value: 21 },
//     { type: "مشکل دانلود", value: 17 },
//     { type: "تاخییر در تحویل", value: 12 },
//     { type: "دیگر", value: 10 },
//   ];

//   const config = {
//     data,
//     angleField: "value",
//     colorField: "type",
//     radius: 0.9,
//     innerRadius: 0.6, 
//     label: {
//       type: "inner",
//       offset: "-50%",
//       content: "{value}%",
//       style: {
//         textAlign: "center",
//         fontSize: 14,
//         fill: "#fff",
//         fontWeight: "bold",
//       },
//     },
//     interactions: [
//       { type: "element-active" },
//       { type: "element-selected" },
//     ],
//     statistic: {
//       title: {
//         content: "داده",
//         style: {
//           fontSize: "16px",
//           color: "#6b7280",

//         },
//       },
//       content: {
//         content: "Usage",
//         style: {
//           fontSize: "20px",
//           fontWeight: "bold",
//         },
//       },
//     },
//     animation: {
//       appear: {
//         animation: "wave-in", 
//         duration: 3000,
//       },
//     },
//   };

//   return (
//     <div className="w-full max-w-md mx-auto p-7 bg-white rounded-2xl shadow-xl">
//       <h2 className="text-xl font-bold text-center mb-4 text-gray-800">
//      بیشترین  درخواست کاربرها
//       </h2>
//       <Pie {...config} />
//     </div>
//   );
// };

// export default HomePieChart;
import React from "react";
import { Pie } from "@ant-design/plots";

const HomePieChart = () => {
  const data = [
    { type: "کاهش قیمت", value: 40 },
    { type: "کتاب های جدید", value: 21 },
    { type: "مشکل دانلود", value: 17 },
    { type: "تاخییر در تحویل", value: 12 },
    { type: "دیگر", value: 10 },
  ];

  // محاسبه مجموع برای درصد
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const config = {
    data,
    angleField: "value",
    colorField: "type",
    radius: 0.9,
    innerRadius: 0.6,
    // غیرفعال کردن تمامی لیبل‌های روی نمودار
    label: false,
    interactions: [
      { type: "element-active" },
      { type: "element-selected" },
    ],
    statistic: {
      title: {
        content: "داده",
        style: {
          fontSize: "16px",
          color: "#6b7280",
        },
      },
      content: {
        content: "Usage",
        style: {
          fontSize: "20px",
          fontWeight: "bold",
        },
      },
    },
    animation: {
      appear: {
        animation: "wave-in",
        duration: 3000,
      },
    },
  };

  return (
    <div className="w-full max-w-md mx-auto p-7 bg-white rounded-2xl shadow-xl  shadow-blue-500/40">
      <h2 className="text-xl font-bold text-center mb-4 text-gray-800">
        بیشترین درخواست کاربرها
      </h2>
      
      {/* نمودار */}
      <Pie {...config} />
      
      {/* لیبل‌های سفارشی در زیر نمودار */}
      <div className="mt-6">
        {data.map((item, index) => {
          const percentage = ((item.value / total) * 100).toFixed(0);
          return (
            <div 
              key={item.type} 
              className="flex items-center justify-between mb-3 last:mb-0"
            >
              <div className="flex items-center">
                <div 
                  className="w-4 h-4 rounded mr-3"
                  style={{
                    backgroundColor: `hsl(${index * 60}, 70%, 50%)`
                  }}
                />
                <span className="text-gray-700 font-medium">{item.type}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-800 font-bold ml-2">{percentage}%</span>
                <span className="text-gray-500 text-sm">({item.value})</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomePieChart;