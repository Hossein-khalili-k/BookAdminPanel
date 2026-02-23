// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// const data = [
//      { name: "فروردین", value: 38 }, 
//      { name: "اسفند", value: 20 }, 
//      { name: "بهمن", value: 40 }, 
//      { name: "دی", value: 14 }, 
//     { name: "آذر", value: 19 },
//      { name: "آبان", value: 8 },
//     { name: "مهر", value: 20 },
//  ];
// export default function BarChartHome() {
//      return ( 
// <div className="w-full h-64">
//      <ResponsiveContainer width="100%" height="100%">
//          <BarChart data={data}>
//              <XAxis dataKey="name" />
//               <YAxis /> <Tooltip />
//                <Bar dataKey="value" radius={[8, 8, 0, 0]} />
//                 </BarChart>
//                  </ResponsiveContainer>
//                   </div>
                    
// ); }
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "فروردین", value: 38 },
  { name: "اسفند", value: 20 },
  { name: "بهمن", value: 40 },
  { name: "دی", value: 14 },
  { name: "آذر", value: 19 },
  { name: "آبان", value: 8 },
  { name: "مهر", value: 20 },
];

export default function BarChartHome() {
  return (
    <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100 p-4 shadow-xl  shadow-blue-500/40">
    
     <h2 className="text-xl font-extrabold mb-6 text-blue-700">
        📘  سود حساب شده در هر ماه
      </h2>

      <ResponsiveContainer width="100%" height="100%">

        <BarChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
        >
          
          <CartesianGrid strokeDasharray="3 3" stroke="#bae6fd" />

          <XAxis
            dataKey="name"
            tick={{ fill: "#0369a1", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fill: "#0369a1", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            cursor={{ fill: "rgba(56,189,248,0.15)" }}
            contentStyle={{
              backgroundColor: "#e0f2fe",
              borderRadius: "12px",
              border: "1px solid #7dd3fc",
              color: "#0369a1",
            }}
            labelStyle={{ color: "#075985" }}
          />

          <Bar
            dataKey="value"
            radius={[12, 12, 0, 0]}
            fill="url(#colorUv)"
            animationDuration={1000}
            animationEasing="ease-out"
          />
          
          {/* گرادینت آبی */}
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}