// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const salesData = [
//   { day: "شنبه", sales: 12 },
//   { day: "یکشنبه", sales: 18 },
//   { day: "دوشنبه", sales: 9 },
//   { day: "سه‌شنبه", sales: 22 },
//   { day: "چهارشنبه", sales: 15 },
//   { day: "پنجشنبه", sales: 30 },
//   { day: "جمعه", sales: 25 },
// ];

// const BookSalesChart = () => {
//   return (
//     <div className="w-full h-96 bg-white rounded-xl shadow p-4">
//       <h2 className="text-lg font-bold mb-4 text-gray-700">
//         📚 نمودار فروش کتاب برحسب روز
//       </h2>

//       <ResponsiveContainer width="100%" height="100%">
//         <AreaChart data={salesData}>
//           <defs>
//             <linearGradient id="blueShadow" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
//               <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
//             </linearGradient>
//           </defs>

//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="day" />
//           <YAxis />
//           <Tooltip />

//           <Area
//             type="monotone"
//             dataKey="sales"
//             stroke="#6366f1"
//             strokeWidth={3}
//             fill="url(#blueShadow)"
//           />
//         </AreaChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default BookSalesChart;
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { day: "شنبه", sales: 12 },
  { day: "یکشنبه", sales: 18 },
  { day: "دوشنبه", sales: 9 },
  { day: "سه‌شنبه", sales: 22 },
  { day: "چهارشنبه", sales: 15 },
  { day: "پنجشنبه", sales: 30 },
  { day: "جمعه", sales: 25 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-md shadow-lg  rounded-lg px-4 py-2 border border-blue-100">
        <p className="font-semibold text-gray-700">{label}</p>
        <p className="text-blue-600 font-bold">
          فروش: {payload[0].value} جلد
        </p>
      </div>
    );
  }
  return null;
};

const BookSalesChart = () => {
  return (
    <div className="w-full max-w-4xl h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-xl  shadow-blue-500/40 p-6">
      <h2 className="text-xl font-extrabold mb-6 text-blue-700">
        📘 فروش کتاب در هفته
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={salesData}>
          <defs>
            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.05} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 6" stroke="#dbeafe" />
          <XAxis
            dataKey="day"
            tick={{ fill: "#1e40af", fontWeight: 500 }}
          />
          <YAxis tick={{ fill: "#1e40af" }} />
          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="sales"
            stroke="#2563eb"
            strokeWidth={4}
            fill="url(#blueGradient)"
            dot={{
              r: 6,
              fill: "#ffffff",
              stroke: "#2563eb",
              strokeWidth: 3,
            }}
            activeDot={{
              r: 8,
              fill: "#2563eb",
            }}
            animationDuration={1200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BookSalesChart;
