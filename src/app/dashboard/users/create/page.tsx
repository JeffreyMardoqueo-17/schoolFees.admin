"use client";

export default function CreateUserModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-96">
        <h3 className="text-xl font-bold mb-4">Crear Usuario</h3>
        <form>
          <input type="text" placeholder="Nombre" className="w-full p-2 mb-4 border rounded" />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Guardar
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 px-4 py-2 rounded border"
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}
