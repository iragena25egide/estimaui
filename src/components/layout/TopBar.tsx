import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ChevronDown,
  LogOut,
  Settings as IconSettings,
  Menu,
} from "lucide-react";
import API from "@/context/axios";

type UserType = {
  id: string;
  name: String;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  lastLogin?: string;
};

const TopHeader: React.FC<{
  projectName?: string;
  onOpenSidebar?: () => void;
}> = ({ projectName = "Dashboard", onOpenSidebar }) => {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data);
      } catch (error) {
        console.error("Auth error:", error);
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        window.location.href = "/auth";
      } finally {
        setLoadingUser(false);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      )
        setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    window.location.href = "/auth";
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/dashboard/projects?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const fmt = (iso?: string) =>
    iso ? new Date(iso).toLocaleString() : "";

  if (loadingUser) return null;

  return (
    <header className="fixed top-0 md:left-[260px] left-0 right-0 h-[72px] bg-white border-b border-slate-200 px-6 flex items-center justify-between z-20 transition-all">
      <div className="flex items-center gap-4 flex-1">
        <div className="md:hidden">
          <button onClick={onOpenSidebar} className="p-2 text-slate-500 hover:bg-slate-100 rounded-md">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <div className="hidden md:flex items-center text-sm font-medium text-slate-500 gap-2 whitespace-nowrap">
          <span className="uppercase tracking-wider text-xs">WORKSPACE</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">{projectName}</span>
        </div>

        <div className="relative w-full max-w-md ml-0 md:ml-8 hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            placeholder="Search projects, estimates, staff... (Press Enter)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all placeholder-slate-400"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="hidden lg:inline-flex items-center justify-center h-5 px-1.5 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded">⌘</kbd>
            <kbd className="hidden lg:inline-flex items-center justify-center h-5 px-1.5 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded">K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full border border-slate-200 hover:bg-slate-50 transition-all"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                {user?.name?.[0] || user?.firstName?.[0] || "U"}
              </div>
              <div className="hidden md:flex flex-col text-left mr-1">
                <span className="text-xs font-semibold text-slate-900 leading-tight">
                  {user?.name || user?.firstName}
                </span>
                <span className="text-[10px] text-slate-500 leading-tight">
                  {user?.role === "ESTIMATOR" ? "Estimator" : "Admin"}
                </span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white shadow-xl rounded-xl border border-slate-100 z-50">
              <div className="p-4 border-b border-slate-100">
                <div className="text-sm font-semibold text-slate-900">
                  {user?.name || user?.firstName + " " + user?.lastName}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {user?.email}
                </div>
                {user?.lastLogin && (
                  <div className="text-[10px] text-slate-400 mt-2">
                    Last login: {fmt(user.lastLogin)}
                  </div>
                )}
              </div>

              <div className="p-2">
                <button className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg flex items-center gap-2 text-sm text-slate-700 transition-colors">
                  <IconSettings className="w-4 h-4 text-slate-400" />
                  Account settings
                </button>

                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 hover:bg-red-50 rounded-lg flex items-center gap-2 text-sm text-red-600 transition-colors mt-1"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
