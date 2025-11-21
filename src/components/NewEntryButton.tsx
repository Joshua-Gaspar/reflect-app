import React from 'react';
import { Plus } from 'lucide-react';
export function NewEntryButton({
  onClick
}) {
  return <button className="fixed bottom-8 right-8 bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-colors duration-200 flex items-center justify-center" aria-label="Create new entry" onClick={onClick}>
      <Plus className="h-6 w-6" />
      <span className="ml-2 hidden sm:inline">New Entry</span>
    </button>;
}