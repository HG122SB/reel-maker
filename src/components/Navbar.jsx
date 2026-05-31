import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Video,
  Film,
  User,
  Bell,
  LogIn,
  X,
} from "lucide-react";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">🎥</span>
          </div>
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Tamil Reel
            </span>
            <span className="text-xs text-gray-500 block -mt-1">Motivation AI</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all ${isActive('/') ? 'bg-orange-600 text-white' : 'text-zinc-300 hover:text-white hover:bg-zinc-900'}`}
          >
            <Home size={18} />
            Dashboard
          </Link>

          <Link
            to="/create"
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all ${isActive('/create') ? 'bg-orange-600 text-white' : 'text-zinc-300 hover:text-white hover:bg-zinc-900'}`}
          >
            <Video size={18} />
            Create Reel
          </Link>

          <Link
            to="/reels"
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all ${isActive('/reels') ? 'bg-orange-600 text-white' : 'text-zinc-300 hover:text-white hover:bg-zinc-900'}`}
          >
            <Film size={18} />
            My Reels
          </Link>
        </div>

        {/* Right Side - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden lg:block">
            <input
              type="text"
              placeholder="Search reels..."
              className="bg-zinc-900 border border-zinc-700 rounded-2xl pl-10 py-2.5 w-72 focus:outline-none focus:border-orange-500 text-sm"
            />
            <span className="absolute left-4 top-3 text-zinc-500">🔍</span>
          </div>

          {/* Notifications */}
          <button className="p-3 hover:bg-zinc-900 rounded-2xl transition-all relative">
            <Bell size={22} className="text-zinc-300" />
            <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 bg-zinc-900 px-4 py-2 rounded-3xl cursor-pointer hover:bg-zinc-800 transition-all">
            <div className="w-8 h-8 bg-orange-500 rounded-2xl flex items-center justify-center text-white font-semibold">
              A
            </div>
            <div className="text-sm">
              <p className="font-medium">Admin</p>
              <p className="text-xs text-gray-500 -mt-1">Creator</p>
            </div>
          </div>

          <button className="bg-white text-black px-5 py-2.5 rounded-2xl font-medium flex items-center gap-2 hover:bg-gray-200 transition-all">
            <LogIn size={18} />
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-3 text-white"
        >
          {isMobileOpen ? <X size={28} /> : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 py-6 px-5">
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-3 text-lg py-3 px-4 rounded-2xl hover:bg-zinc-800"
            >
              <Home size={24} /> Dashboard
            </Link>

            <Link
              to="/create"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-3 text-lg py-3 px-4 rounded-2xl hover:bg-zinc-800"
            >
              <Video size={24} /> Create Reel
            </Link>

            <Link
              to="/reels"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-3 text-lg py-3 px-4 rounded-2xl hover:bg-zinc-800"
            >
              <Film size={24} /> My Reels
            </Link>

            <div className="border-t border-zinc-700 my-4"></div>

            <div className="flex items-center justify-between px-4">
              <button className="flex items-center gap-3 text-lg">
                <Bell size={24} /> Notifications
              </button>
              <button className="bg-white text-black px-6 py-3 rounded-2xl font-medium">
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}