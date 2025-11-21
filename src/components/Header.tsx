import React, { useState } from 'react';
import { UserCircle, ChevronDown, LogOut, Settings } from 'lucide-react';
export function Header({
  onLogout,
  user
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Reflect</h1>
        </div>
        <div className="relative">
          <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <UserCircle className="h-8 w-8 text-indigo-500" />
            <span className="hidden md:inline">
              {user?.email || 'John Doe'}
            </span>
            <ChevronDown className="h-4 w-4" />
          </button>
          {isMenuOpen && <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-100">
              <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                <Settings className="h-4 w-4 mr-2" />
                Profile Settings
              </button>
              <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </button>
            </div>}
        </div>
      </div>
    </header>;
}