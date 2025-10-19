"use client";

export default function UserDetailModal({
  userId,
  onClose,
}: {
  userId: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-96">
        <h3 className="text-xl font-bold mb-4">Detalle Usuario {userId}</h3>
        <p>Aquí va la información del usuario {userId}...</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 rounded border">
          Cerrar
        </button>
      </div>
    </div>
  );
}
