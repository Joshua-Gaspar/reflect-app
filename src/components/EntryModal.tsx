import React, { useEffect, useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
export function EntryModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  entry = null
}) {
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState('happy');
  const isEditMode = !!entry;
  const editor = useEditor({
    extensions: [StarterKit],
    content: '',
    autofocus: 'end'
  });
  // Reset form and load entry data when modal opens or entry changes
  useEffect(() => {
    if (isOpen && editor) {
      if (entry) {
        setTitle(entry.title || '');
        setMood(entry.mood || 'happy');
        editor.commands.setContent(entry.content || '');

      } else {
        setTitle('');
        setMood('happy');
        editor.commands.setContent('');

      }
    }
  }, [isOpen, entry, editor]);
  const moods = ['happy', 'peaceful', 'neutral', 'sad', 'frustrated', 'excited', 'anxious'];
  const getMoodEmoji = (mood: string) => {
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
  const handleSave = () => {
    if (!title.trim()) {
      alert('Please enter a title for your entry');
      return;
    }
    if (!editor?.getText().trim()) {
      alert('Please write some content for your entry');
      return;
    }
    const updatedEntry = {
      title,
      content: editor?.getHTML() || '',
      mood,
      ...(entry ? {
        id: entry.id,
        date: entry.date,
        updatedAt: new Date().toISOString() // Add last updated timestamp
      } : {
        date: new Date().toISOString(),
        id: Date.now() // Simple ID generation for new entries
      })
    };
    onSave(updatedEntry);
    onClose();
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {isEditMode ? 'Edit Journal Entry' : 'New Journal Entry'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        {/* Form */}
        <div className="flex-grow overflow-y-auto p-6">
          {/* Title input */}
          <div className="mb-4">
            <label htmlFor="entry-title" className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input type="text" id="entry-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="What's on your mind?" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          {/* Mood selector */}
          <div className="mb-4">
            <label htmlFor="entry-mood" className="block text-sm font-medium text-gray-700 mb-1">
              Mood
            </label>
            <select id="entry-mood" value={mood} onChange={e => setMood(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {moods.map(moodOption => <option key={moodOption} value={moodOption}>
                  {getMoodEmoji(moodOption)}{' '}
                  {moodOption.charAt(0).toUpperCase() + moodOption.slice(1)}
                </option>)}
            </select>
          </div>
          {/* Rich text editor */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content
            </label>
            <div className="border border-gray-300 rounded-md p-2 min-h-[200px] focus-within:ring-2 focus-within:ring-indigo-500">
              <EditorContent editor={editor} className="prose max-w-none min-h-[200px]" />
            </div>
          </div>
          {/* Last updated timestamp - only show if entry has been updated */}
          {entry && entry.updatedAt && <div className="mt-2 text-sm text-gray-500">
              Last updated: {new Date(entry.updatedAt).toLocaleString()}
            </div>}
        </div>
        {/* Footer with actions */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-between">
          {/* Left side - Delete button (only in edit mode) */}
          <div>
            {isEditMode && onDelete && <button onClick={() => {
            if (window.confirm('Are you sure you want to delete this entry?')) {
              onDelete(entry.id);
              onClose();
            }
          }} className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 flex items-center">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </button>}
          </div>
          {/* Right side - Cancel and Save buttons */}
          <div className="flex space-x-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700">
              {isEditMode ? 'Update' : 'Save'} Entry
            </button>
          </div>
        </div>
      </div>
    </div>;
}