export default function Header() {
  return (
    <header className="flex justify-between items-center bg-white px-6 py-4 shadow-sm">
      <h1 className="text-xl font-semibold text-gray-700">Social Overview</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-500">Welcome, User 👋</span>
      </div>
    </header>
  );
}
