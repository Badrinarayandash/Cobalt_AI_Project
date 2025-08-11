import React, { useEffect, useState } from 'react';
import { getScheduledMessages, cancelScheduledMessage } from '../api/slackApi';

export default function ScheduledMessages() {
  const [messages, setMessages] = useState([]);

  const load = () => {
    getScheduledMessages().then(setMessages);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-lg mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Scheduled Messages</h1>
      <ul className="space-y-2">
        {messages.map((m: any) => (
          <li key={m._id} className="flex justify-between items-center p-2 border rounded">
            <span>{m.text} - {new Date(m.scheduledTime).toLocaleString()}</span>
            <button onClick={() => { cancelScheduledMessage(m._id).then(load); }} className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700">Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
