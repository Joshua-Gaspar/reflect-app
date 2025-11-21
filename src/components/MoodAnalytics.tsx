import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
// Mood scoring for analytics
const moodScores = {
  happy: 5,
  excited: 5,
  peaceful: 4,
  neutral: 3,
  anxious: 2,
  frustrated: 1,
  sad: 1
};
// Colors for different moods
const moodColors = {
  happy: '#4ADE80',
  excited: '#F472B6',
  peaceful: '#60A5FA',
  neutral: '#A1A1AA',
  anxious: '#FBBF24',
  frustrated: '#FB923C',
  sad: '#94A3B8'
};
// Get emoji for each mood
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
export function MoodAnalytics({
  entries
}) {
  // Calculate pie chart data
  const pieChartData = useMemo(() => {
    const moodCounts = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });
    return Object.keys(moodCounts).map(mood => ({
      name: mood,
      value: moodCounts[mood],
      emoji: getMoodEmoji(mood)
    }));
  }, [entries]);
  // Calculate line chart data (mood trends over time)
  const lineChartData = useMemo(() => {
    // Sort entries by date
    const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    // Map entries to data points with mood scores
    return sortedEntries.map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      moodScore: moodScores[entry.mood] || 3,
      mood: entry.mood
    }));
  }, [entries]);
  // Calculate statistics
  const statistics = useMemo(() => {
    const totalEntries = entries.length;
    // Find most frequent mood
    const moodCounts = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });
    let mostFrequentMood = null;
    let maxCount = 0;
    Object.keys(moodCounts).forEach(mood => {
      if (moodCounts[mood] > maxCount) {
        maxCount = moodCounts[mood];
        mostFrequentMood = mood;
      }
    });
    // Calculate average mood score
    const totalScore = entries.reduce((sum, entry) => sum + (moodScores[entry.mood] || 3), 0);
    const averageScore = totalEntries > 0 ? (totalScore / totalEntries).toFixed(1) : 0;
    return {
      totalEntries,
      mostFrequentMood,
      averageScore
    };
  }, [entries]);
  // Custom tooltip for line chart
  const CustomTooltip = ({
    active,
    payload
  }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return <div className="bg-white p-2 border border-gray-200 rounded shadow-sm text-xs">
          <p className="font-medium">{data.date}</p>
          <p className="text-gray-700">
            Mood: {data.mood.charAt(0).toUpperCase() + data.mood.slice(1)}{' '}
            {getMoodEmoji(data.mood)}
          </p>
        </div>;
    }
    return null;
  };
  return <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Mood Analytics
      </h2>
      {/* Statistics Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-500">Total Entries</p>
          <p className="text-2xl font-bold text-indigo-600">
            {statistics.totalEntries}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-500">Most Frequent Mood</p>
          <p className="text-2xl font-bold flex items-center justify-center">
            {statistics.mostFrequentMood ? <>
                <span className="mr-2">
                  {getMoodEmoji(statistics.mostFrequentMood)}
                </span>
                <span className="text-indigo-600 capitalize">
                  {statistics.mostFrequentMood}
                </span>
              </> : 'N/A'}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-500">Average Mood Score</p>
          <p className="text-2xl font-bold text-indigo-600">
            {statistics.averageScore}/5
          </p>
        </div>
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-3 text-center">
            Mood Distribution
          </h3>
          {entries.length > 0 ? <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieChartData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name" label={({
              name,
              percent
            }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={moodColors[entry.name] || '#A1A1AA'} />)}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} entries`, `${name} ${getMoodEmoji(name)}`]} />
              </PieChart>
            </ResponsiveContainer> : <div className="h-[200px] flex items-center justify-center text-gray-400">
              No mood data available
            </div>}
        </div>
        {/* Line Chart */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-3 text-center">
            Mood Trend Over Time
          </h3>
          {entries.length > 1 ? <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineChartData} margin={{
            top: 5,
            right: 20,
            bottom: 5,
            left: 0
          }}>
                <Line type="monotone" dataKey="moodScore" stroke="#8884d8" strokeWidth={2} dot={{
              stroke: '#8884d8',
              strokeWidth: 2,
              fill: 'white',
              r: 4
            }} />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" opacity={0.4} />
                <XAxis dataKey="date" tick={{
              fontSize: 12
            }} tickMargin={5} />
                <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tick={{
              fontSize: 12
            }} tickMargin={5} />
                <Tooltip content={<CustomTooltip />} />
              </LineChart>
            </ResponsiveContainer> : <div className="h-[200px] flex items-center justify-center text-gray-400">
              Need more entries to show trend
            </div>}
        </div>
      </div>
    </div>;
}