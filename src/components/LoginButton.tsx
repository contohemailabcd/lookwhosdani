"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { UserCircle } from "lucide-react";

interface LoginButtonProps {
  variant?: "mobile" | "desktop";
}

const LoginButton: React.FC<LoginButtonProps> = ({ variant = "desktop" }) => {
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const response = await fetch("/login", {
        method: "POST",
      });

      if (response.ok) {
        router.push("/dashboard");
      } else {
        console.error("Login failed:", response.statusText);
      }
    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  // Variant untuk mobile (bisa digunakan di dalam sidebar/menu)
  if (variant === "mobile") {
    return (
      <button
        onClick={handleLogin}
        className="w-full py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all"
      >
        Login
      </button>
    );
  }

  // Variant untuk desktop (fixed di kanan atas dengan responsive positioning)
  return (
    <button
      onClick={handleLogin}
      className="fixed top-3 right-3 sm:top-6 sm:right-6 z-[60] flex items-center gap-2 p-2.5 sm:px-4 sm:py-2.5 rounded-lg  group"
      aria-label="Login"
    >
      <UserCircle
        size={24}
        className="group-hover:scale-110 transition-transform duration-200"
      />
      <span className="hidden sm:inline text-sm font-medium">Login</span>
    </button>
  );
};

export default LoginButton;
