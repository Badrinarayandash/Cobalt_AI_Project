import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ConnectSlack from './pages/ConnectSlack';
import SendMessage from './pages/SendMessage';
import ScheduledMessages from './pages/ScheduledMessages';

export default function App() {
  return (
    <div className="p-6 font-sans">
      <nav className="space-x-4 mb-6">
        <Link className="text-blue-600 hover:underline" to="/">Connect</Link>
        <Link className="text-blue-600 hover:underline" to="/send">Send Message</Link>
        <Link className="text-blue-600 hover:underline" to="/scheduled">Scheduled Messages</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ConnectSlack />} />
        <Route path="/send" element={<SendMessage />} />
        <Route path="/scheduled" element={<ScheduledMessages />} />
      </Routes>
    </div>
  );
}
