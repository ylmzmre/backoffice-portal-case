import React from "react";
import toast from "react-hot-toast";

interface User {
  id: string;
  name: string;
  role: string;
}

interface HeaderProps {
  users: User[];
  currentUser: User;
  onUserChange: (user: User) => void;
}

export const Header: React.FC<HeaderProps> = ({
  users,
  currentUser,
  onUserChange,
}) => {
  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const user = users.find((u) => u.id === e.target.value);
    if (user) {
      onUserChange(user);
      toast(`Giriş: ${user.name}`, {
        icon: "👤",
        style: {
          borderRadius: "1rem",
          background: "#334155",
          color: "#fff",
          fontSize: "12px",
          fontWeight: "bold",
        },
      });
    }
  };

  return (
    <header className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <h1 className="text-xl font-black text-blue-600 tracking-tighter leading-none">
            SHIFTPRO
          </h1>
          <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase mt-1">
            Vardiya Yönetimi
          </span>
        </div>

        <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden md:block" />

        <div className="relative group">
          <select
            value={currentUser.id}
            onChange={handleUserChange}
            className="text-xs font-black bg-slate-100 border-2 border-transparent rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all appearance-none cursor-pointer pr-10"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role.toUpperCase()})
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col text-right">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
            Aktif Kullanıcı
          </span>
          <span className="text-sm font-black text-slate-700">
            {currentUser.name}
          </span>
        </div>

        <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-200 border-2 border-white">
          {currentUser.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
      </div>
    </header>
  );
};
