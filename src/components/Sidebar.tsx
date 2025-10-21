import React, { useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Award,
  Code,
  BookOpen,
  MessageSquare,
  LogOut,
  Menu,
  X,
  FileText,
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { icon: Home, label: "Home", href: "#home", active: true },
    { icon: User, label: "About Me", href: "#about" },
    { icon: Briefcase, label: "Project", href: "#project" },
    { icon: Award, label: "Experience", href: "#experience" },
    { icon: FileText, label: "Certificates", href: "#certificates" },
    { icon: Code, label: "Tech Stack", href: "#tech" },
    { icon: BookOpen, label: "Blog", href: "#blog" },
    { icon: MessageSquare, label: "Chat AI", href: "#chat" },
  ];

  return (
    <div className="relative">
      {/* Hamburger Menu Button - Fixed di kiri atas, selalu ada */}
      <button
        onClick={toggleSidebar}
        className="fixed top-6 left-6 z-[60] p-3 rounded-lg bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 transition-all duration-200 border border-white/10"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay - muncul saat sidebar terbuka */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-[#2D3250] z-40
          flex flex-col
          transition-transform duration-300 ease-in-out
          w-[270px]
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo/Brand - dengan spacing untuk hamburger button */}
        <div className="flex items-center justify-center h-24 border-b border-gray-700/50 mt-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-xl">
            <span className="text-white text-3xl font-bold italic">d</span>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.href}
                onClick={toggleSidebar}
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl
                  transition-all duration-200
                  ${
                    item.active
                      ? "bg-[#424769] text-white shadow-lg"
                      : "text-gray-400 hover:text-white hover:bg-[#363B5E]"
                  }
                `}
              >
                <Icon size={20} />
                <span className="text-base font-medium">{item.label}</span>
              </a>
            );
          })}
          <button className="relative inline-flex h-12 overflow-hidden rounded-md p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 mb-8">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-md bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl ">
              Border Magic
            </span>
          </button>
        </nav>

        {/* Logout Button */}
        <div className="px-4 py-6 border-t border-gray-700/50">
          <button
            className="flex items-center gap-4 px-4 py-3 w-full rounded-xl
                     text-gray-400 hover:text-white hover:bg-[#363B5E]
                     transition-all duration-200"
          >
            <LogOut size={20} />
            <span className="text-base font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
