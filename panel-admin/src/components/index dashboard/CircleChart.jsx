
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CircleChart = () => {

  const bookData = [
    { name: 'داستان', quantity: 40, color: '#0088FE' },
    { name: 'تاریخی', quantity: 25, color: '#00C49F' },
    { name: 'علمی', quantity: 35, color: '#FFBB28' },
    { name: 'فلسفه', quantity: 20, color: '#FF8042' },
    { name: 'هنر', quantity: 15, color: '#8884D8' },
  ];
              
 // تنظیمات tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow">
          <p className="font-semibold">{payload[0].name}</p>
          <p>تعداد: {payload[0].value} جلد</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl  shadow-blue-500/40">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
   نمودار موجودی کتاب‌ ها 
      </h2>
      
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={bookData}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="quantity"
          >
            {bookData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value) => <span className="text-gray-700">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* نمایش جزئیات */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
        {bookData.map((book, index) => (
          <div 
            key={index} 
            className="flex items-center p-3 bg-gray-50 rounded-lg"
          >
            <div 
              className="w-4 h-4 rounded-full mr-3" 
              style={{ backgroundColor: book.color }}
            />
            <div>
              <p className="font-semibold">{book.name}</p>
              <p className="text-gray-600">{book.quantity} جلد</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CircleChart;