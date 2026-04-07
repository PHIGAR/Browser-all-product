import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
        
        <div className="sm:hidden">
          <button className="text-black hover:text-yellow-500 transition transform hover:scale-125">
            ☰
          </button>
        </div>

        <div className="flex-1 flex justify-center sm:justify-start">
          <img
            src="logo.png"
            alt="Logo"
            className="h-10 sm:h-12 object-contain"
          />
        </div>

        <nav className="hidden sm:flex absolute left-1/2 transform -translate-x-1/2 gap-6 text-sm sm:text-base font-sans">
          <a href="/" className="hover:text-yellow-500 transition-colors">Collection</a>
          <a href="/about" className="hover:text-yellow-500 transition-colors">New in</a>
          <a href="/services" className="hover:text-yellow-500 transition-colors">About Us</a>
          <a href="/contact" className="hover:text-yellow-500 transition-colors">Sustainability</a>
        </nav>

        <div className="flex gap-4 items-center">
          <svg
            className="hidden sm:block w-5 h-5 text-black cursor-pointer hover:text-yellow-500 transition transform hover:scale-125"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0ZM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>

          <svg
            className="w-5 h-5 text-black cursor-pointer hover:text-yellow-500 transition transform hover:scale-125"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>

          <svg
            className="w-5 h-5 text-black cursor-pointer hover:text-yellow-500 transition transform hover:scale-125"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993 
              1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 
              0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974
              c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 
              0 11-.75 0 .375.375 0 01.75 0Zm7.5 0a.375.375 
              0 11-.75 0 .375.375 0 01.75 0Z"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
