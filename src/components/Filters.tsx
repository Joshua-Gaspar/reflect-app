import React from 'react';
import { Search, Calendar } from 'lucide-react';
export function Filters({
  searchTerm,
  setSearchTerm,
  selectedMood,
  setSelectedMood,
  selectedDate,
  setSelectedDate
}) {
  const moods = ['happy', 'peaceful', 'neutral', 'sad', 'frustrated', 'excited', 'anxious'];
  const getMoodEmoji = mood => {
    switch (mood) {
      case 'happy':
        return '😊';
      case 'peaceful':
        return '😌';
      case 'neutral':
        return '😐';
      case 'sad':
        return '😢';
      case 'frustrated':
        return '😤';
      case 'excited':
        return '😃';
      case 'anxious':
        return '😰';
      default:
        return '';
    }
  };
  return <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Filter Entries
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input type="text" placeholder="Search entries..." className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
        {/* Mood Filter */}
        <div>
          <select className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" value={selectedMood} onChange={e => setSelectedMood(e.target.value)}>
            <option value="">All Moods</option>
            {moods.map(mood => <option key={mood} value={mood}>
                {getMoodEmoji(mood)}{' '}
                {mood.charAt(0).toUpperCase() + mood.slice(1)}
              </option>)}
          </select>
        </div>
        {/* Date Filter */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <input type="date" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
        </div>
      </div>
    </div>;
}