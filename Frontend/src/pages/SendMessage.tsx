import React, { useState, useEffect } from 'react';
import { getChannels, sendMessage, scheduleMessage } from '../api/slackApi';

export default function SendMessage() {
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState('');
  const [text, setText] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  useEffect(() => {
    getChannels().then(setChannels);
  }, []);

  const handleSend = () => {
    if (selectedChannel && text) {
      sendMessage(selectedChannel, text);
    }
  };

  const handleSchedule = () => {
    if (selectedChannel && text && scheduleTime) {
      scheduleMessage(selectedChannel, text, scheduleTime);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 space-y-4">
      <h1 className="text-2xl font-bold">Send or Schedule a Message</h1>
      <select value={selectedChannel} onChange={e => setSelectedChannel(e.target.value)} className="w-full border p-2 rounded">
        <option value="">Select a channel</option>
        {channels.map((c: any) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <input placeholder="Message" value={text} onChange={e => setText(e.target.value)} className="w-full border p-2 rounded" />
      <input type="datetime-local" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} className="w-full border p-2 rounded" />
      <div className="flex space-x-2">
        <button onClick={handleSend} className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700">Send Now</button>
        <button onClick={handleSchedule} className="flex-1 bg-yellow-600 text-white py-2 rounded hover:bg-yellow-700">Schedule</button>
      </div>
    </div>
  );
}
