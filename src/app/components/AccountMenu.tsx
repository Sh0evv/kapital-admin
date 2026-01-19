"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    setLoggedIn(!!user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLoggedIn(false);
    setOpen(false);
    router.push("/");
  };

  if (!loggedIn) return null;

  return (
    <div className="relative">
      <div
        className="flex items-center justify-center w-[40px] h-[40px] rounded-full border-2 border-[#111827] hover:bg-[#FFA900] hover:border-[#FFA900] cursor-pointer transition"
        onClick={() => setOpen(!open)}
      >
        <User className="w-5 h-5 text-[#111827] hover:text-white transition" />
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-[180px] bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-3 border-b border-gray-200">
            <p className="text-gray-700 font-semibold">My Account</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 hover:bg-[#FFA900] hover:text-white transition rounded-b-lg"
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}
