// src/app/dashboard/components/Sidebar.tsx
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-800 text-white p-4">
      <h2 className="text-xl font-bold mb-4">Mi Dashboard</h2>
      <ul>
        <li className="mb-2 hover:bg-blue-700 p-2 rounded cursor-pointer">
          <Link href="/dashboard">Inicio</Link>
        </li>
        <li className="mb-2 hover:bg-blue-700 p-2 rounded cursor-pointer">
          <Link href="/dashboard/users">Usuarios</Link>
        </li>
        <li className="mb-2 hover:bg-blue-700 p-2 rounded cursor-pointer">
          <Link href="/dashboard/config">Configuración</Link>
        </li>
      </ul>
    </aside>
  );
}
