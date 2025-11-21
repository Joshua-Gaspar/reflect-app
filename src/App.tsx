import React, { useState } from 'react';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { EntryCard } from './components/EntryCard';
import { NewEntryButton } from './components/NewEntryButton';
import { EntryModal } from './components/EntryModal';
import { LoginPage } from './components/LoginPage';
import { MoodAnalytics } from './components/MoodAnalytics';
// Mock data for journal entries
const mockEntries = [{
  id: 1,
  title: 'Morning Reflection',
  content: "Today I woke up feeling refreshed and motivated. I'm looking forward to tackling my goals for the day.",
  mood: 'happy',
  date: '2023-06-10T08:30:00Z'
}, {
  id: 2,
  title: 'Work Challenges',
  content: 'Had a difficult meeting today. Need to find better ways to communicate my ideas to the team.',
  mood: 'frustrated',
  date: '2023-06-09T16:45:00Z'
}, {
  id: 3,
  title: 'Evening Thoughts',
  content: "Spent the evening reading my favorite book. It's amazing how literature can transport you to different worlds.",
  mood: 'peaceful',
  date: '2023-06-08T21:20:00Z'
}, {
  id: 4,
  title: 'Weekend Plans',
  content: 'Looking forward to hiking this weekend. Nature always helps me clear my mind and gain perspective.',
  mood: 'excited',
  date: '2023-06-07T19:15:00Z'
}, {
  id: 5,
  title: 'Reflection on Goals',
  content: "Reviewing my quarterly goals. I've made progress but need to focus more on my health objectives.",
  mood: 'neutral',
  date: '2023-06-06T14:30:00Z'
}];
export function App() {
  const [entries, setEntries] = useState(mockEntries);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEntry, setCurrentEntry] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  // Filter entries based on search, mood, and date
  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchTerm.toLowerCase()) || entry.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMood = selectedMood ? entry.mood === selectedMood : true;
    const matchesDate = selectedDate ? new Date(entry.date).toDateString() === new Date(selectedDate).toDateString() : true;
    return matchesSearch && matchesMood && matchesDate;
  });
  const handleDelete = (id:number) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };
  const handleEdit = entry => {
    setCurrentEntry(entry);
    setIsModalOpen(true);
  };
  const handleSaveEntry = updatedEntry => {
    if (updatedEntry.id) {
      // Update existing entry
      setEntries(entries.map(entry => entry.id === updatedEntry.id ? updatedEntry : entry));
    } else {
      // Add new entry
      setEntries([updatedEntry, ...entries]);
    }
    // Reset current entry
    setCurrentEntry(null);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentEntry(null);
  };
  const handleLogin = userData => {
    setUser(userData);
    setIsAuthenticated(true);
  };
  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };
  // If not authenticated, show login page
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }
  // Otherwise, show the journal app
  return <div className="min-h-screen bg-gray-50">
      <Header onLogout={handleLogout} user={user} />
      <main className="container mx-auto px-4 py-6">
        <Filters searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedMood={selectedMood} setSelectedMood={setSelectedMood} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        {/* Mood Analytics Section */}
        <MoodAnalytics entries={entries} />
        {filteredEntries.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredEntries.map(entry => <EntryCard key={entry.id} entry={entry} onDelete={handleDelete} onEdit={handleEdit} />)}
          </div> : <div className="flex flex-col items-center justify-center h-64 mt-8">
            <p className="text-xl text-gray-500 mb-4">
              No journal entries found
            </p>
            <p className="text-gray-400">
              Try adjusting your filters or create a new entry
            </p>
          </div>}
      </main>
      <NewEntryButton onClick={() => {
      setCurrentEntry(null);
      setIsModalOpen(true);
    }} />
      <EntryModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={handleSaveEntry} onDelete={handleDelete} entry={currentEntry} />
    </div>;
}