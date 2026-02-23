export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">📚 Book Admin</h2>
      <ul className="space-y-4">
        <li className="hover:text-yellow-400 cursor-pointer">داشبورد</li>
        <li className="hover:text-yellow-400 cursor-pointer">کتاب‌ها</li>
        <li className="hover:text-yellow-400 cursor-pointer">سفارش‌ها</li>
        <li className="hover:text-yellow-400 cursor-pointer">کاربران</li>
      </ul>
    </div>
  );
}
