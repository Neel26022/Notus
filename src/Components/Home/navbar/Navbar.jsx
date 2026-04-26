import React, { useState } from "react";
import { useTheme } from "../Theme";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useEffect } from "react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

useEffect(() => {
  if (open) {
    document.body.style.overflow = "hidden"
  } else {
    document.body.style.overflow = "auto"
  }

  return () => {
    document.body.style.overflow = "auto"
  }
}, [open])

  return (
   <div className="sticky top-0 z-50 dark:bg-black backdrop-blur-md">
  
  <div className="max-w-[1180px]  mx-auto px-6 h-14 flex items-center justify-between dark:text-white">

      {/* LEFT: Logo */}
      <div className="flex items-center gap-2">
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
          <path
            d="M0 4.5C0 3.11929 1.11929 2 2.5 2H7.5C8.88071 2 10 3.11929 10 4.5V9.40959C10.0001 9.4396 10.0002 9.46975 10.0002 9.50001C10.0002 10.8787 11.1162 11.9968 12.4942 12H17.5C18.8807 12 20 13.1193 20 14.5V19.5C20 20.8807 18.8807 22 17.5 22H12.5C11.1193 22 10 20.8807 10 19.5V14.5C9.98891 13.1081 8.87394 12 7.50017 12H2.5C1.11929 12 0 10.8807 0 9.5V4.5Z"
            fill="currentColor"
          />
        </svg>
        <h1 className=" text-2xl font-[]">Notus</h1>
      </div>

      {/* CENTER: Desktop Menu */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
        <ul className="flex gap-10">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">Features</li>
          <li className="cursor-pointer">Pricing</li>
          <li className="cursor-pointer">Contact</li>
        </ul>
      </div>

      {/* RIGHT: Desktop Controls */}
      <div className="hidden md:flex items-center gap-4">
        
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className=" p-2 cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* CTA Button */}
        <button className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition">
          Start Building
        </button>
      </div>

      {/* MOBILE: Right side controls */}
      <div className="flex items-center gap-3 md:hidden">
        
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5 " />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Menu Button */}
        <button onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`absolute top-14 left-0 w-full bg-white dark:bg-zinc-900 min-h-screen overflow-hidden px-6 py-6 transition-all duration-300
        ${open ? "block" : "hidden"} md:hidden`}
      >
        <ul className="flex flex-col gap-6 text-lg">
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
      </div>

    </div>
    </div>
  );
};

export default Navbar;