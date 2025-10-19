// src/app/dashboard/users/page.tsx
"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import CreateUserModal from "@/app/dashboard/users/create/page";
import UserDetailModal from "@/app/dashboard/users/[id]/page";

export default function UsersPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [modal, setModal] = useState<"create" | string | null>(null);

  useEffect(() => {
    if (pathname.endsWith("/create")) setModal("create");
    else if (pathname.match(/\/users\/\d+$/)) {
      const id = pathname.split("/").pop();
      setModal(id || null);
    } else setModal(null);
  }, [pathname]);

  const openCreateModal = () => router.push("/dashboard/users/create");
  const closeModal = () => router.push("/dashboard/users");

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Usuarios</h2>
      <button
        onClick={openCreateModal}
        className="mb-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Crear Usuario
      </button>

      <ul>
        {[1, 2, 3].map((user) => (
          <li
            key={user}
            onClick={() => router.push(`/dashboard/users/${user}`)}
            className="cursor-pointer mb-2 hover:text-blue-600"
          >
            Usuario {user}
          </li>
        ))}
      </ul>

      {/* Modales */}
      {modal === "create" && <CreateUserModal onClose={closeModal} />}
      {modal && modal !== "create" && <UserDetailModal userId={modal} onClose={closeModal} />}
    </div>
  );
}
