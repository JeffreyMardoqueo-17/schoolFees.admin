import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans">
      {/* Header */}
      <header className="bg-brand-800 text-neutral-100 p-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">My Dashboard</h1>
        <nav className="flex gap-4">
          <button className="bg-brand-600 hover:bg-brand-700 text-neutral-100 px-4 py-2 rounded-md transition">
            Profile
          </button>
          <button className="bg-neutral-900 hover:bg-neutral-700 text-neutral-100 px-4 py-2 rounded-md transition">
            Logout
          </button>
        </nav>
      </header>

      {/* Main content */}
      <main className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-start">
          <h2 className="text-lg font-semibold mb-2 text-brand-800">Users</h2>
          <p className="text-neutral-700 text-sm">1,245 active users</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-start">
          <h2 className="text-lg font-semibold mb-2 text-brand-800">Revenue</h2>
          <p className="text-neutral-700 text-sm">$23,450 this month</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-start">
          <h2 className="text-lg font-semibold mb-2 text-brand-800">Tasks</h2>
          <p className="text-neutral-700 text-sm">12 pending tasks</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-900 text-neutral-100 p-6 mt-8 text-center">
        <p>© 2025 Dashboard Example. All rights reserved.</p>
      </footer>
    </div>
  );
}
