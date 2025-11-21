//import React from 'react';

import { Edit, Trash2 } from 'lucide-react';

// Example entry object type for EntryCard
type Entry = {
  id: string | number;
  title: string;
  content: string; // HTML string
  mood: 'happy' | 'peaceful' | 'neutral' | 'sad' | 'frustrated' | 'excited' | 'anxious' | string;
  date: Date;
  updatedAt?: string | Date;
};

export function EntryCard({
  entry,
  onDelete,
  onEdit
}: {
  entry: Entry;
  onDelete: (id: string | number) => void;
  onEdit: (entry: Entry) => void;
}) {
  
  const getMoodEmoji = (mood:string ) => {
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
  const formatDate = (dateString: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  return <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-medium text-gray-900 line-clamp-1">
            {entry.title}
          </h3>
          <span className="text-xl" title={entry.mood}>
            {getMoodEmoji(entry.mood)}
          </span>
        </div>
        <div className="text-gray-600 mb-4 line-clamp-3" dangerouslySetInnerHTML={{
        __html: entry.content
      }} />
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <span>{formatDate(entry.date)}</span>
            {entry.updatedAt && <span className="text-xs text-gray-400 ml-2">(edited)</span>}
          </div>
          <div className="flex space-x-2">
            <button className="p-1 text-indigo-600 hover:text-indigo-800 transition-colors duration-150" title="Edit" onClick={() => onEdit(entry)}>
              <Edit className="h-5 w-5" />
            </button>
            <button className="p-1 text-red-500 hover:text-red-700 transition-colors duration-150" title="Delete" onClick={() => onDelete(entry.id)}>
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>;
}